import type { Ingredient } from "@fnp/types";
import { tagMatch } from "./tag-match";
import type {
  ContraindicationFlag,
  SynthesisSection,
  SynthesizerQuery,
  SynthesizerResponse,
} from "./types";

function sanitizePreference(outputPreference?: string): string {
  return (outputPreference ?? "comprehensive").trim().toLowerCase();
}

export function createLocalCacheKey(query: SynthesizerQuery): string {
  const sortedIds = [...query.ingredient_ids].sort().join("|");
  const preference = sanitizePreference(query.output_preference);
  return [query.edition, preference, sortedIds].join("::");
}

function buildBenefitSummary(ingredients: Ingredient[]): Array<[string, number]> {
  const counts = new Map<string, number>();

  for (const ingredient of ingredients) {
    for (const benefit of ingredient.benefits ?? []) {
      counts.set(benefit, (counts.get(benefit) ?? 0) + 1);
    }
  }

  return [...counts.entries()].sort((left, right) => {
    if (right[1] !== left[1]) return right[1] - left[1];
    return left[0].localeCompare(right[0]);
  });
}

function buildTraditionSummary(ingredients: Ingredient[]): Array<[string, number]> {
  const counts = new Map<string, number>();

  for (const ingredient of ingredients) {
    for (const tradition of ingredient.traditions ?? []) {
      counts.set(tradition.name, (counts.get(tradition.name) ?? 0) + 1);
    }
  }

  return [...counts.entries()].sort((left, right) => {
    if (right[1] !== left[1]) return right[1] - left[1];
    return left[0].localeCompare(right[0]);
  });
}

function collectContraindications(ingredients: Ingredient[]): ContraindicationFlag[] {
  const flags: ContraindicationFlag[] = [];

  for (const ingredient of ingredients) {
    for (const contraindication of ingredient.contraindications ?? []) {
      flags.push({
        ingredient_id: ingredient.id,
        ingredient_name: ingredient.name_common,
        description: contraindication.description,
        severity: contraindication.severity,
      });
    }
  }

  return flags;
}

function inferPreparationMethod(ingredient: Ingredient): string {
  if (ingredient.category === "root" || ingredient.category === "seed") {
    return "decoct for 20-30 minutes";
  }

  if (ingredient.category === "fruit") {
    return "simmer gently or fold into a syrup base";
  }

  if (ingredient.category === "fungus" || ingredient.category === "mineral") {
    return "start with a low dose and blend into a longer simmer";
  }

  return "infuse for 10-15 minutes";
}

function buildWeakSynergySection(
  ingredients: Ingredient[],
  benefits: Array<[string, number]>,
  traditions: Array<[string, number]>
): SynthesisSection {
  const ingredientNames = ingredients.map((ingredient) => ingredient.name_common).join(", ");
  const topBenefits = benefits.slice(0, 4).map(([benefit, count]) => `${benefit} (${count})`);
  const topTraditions = traditions.slice(0, 3).map(([name, count]) => `${name} (${count})`);

  const lines = [
    `This blend is being interpreted with the local rules engine because ${ingredientNames} do not share enough direct overlap for a high-confidence tag match.`,
    "Treat the result as an exploratory synthesis: complementary actions may still be useful, but the pairing should be introduced gradually and observed closely.",
  ];

  if (topBenefits.length > 0) {
    lines.push(`Most recurring benefit signals: ${topBenefits.join(", ")}.`);
  }

  if (topTraditions.length > 0) {
    lines.push(`Repeated traditional contexts: ${topTraditions.join(", ")}.`);
  }

  return {
    heading: "Compatibility Overview",
    body: lines.join("\n\n"),
    type: "synergy",
  };
}

function buildExploratoryProtocolSection(
  ingredients: Ingredient[],
  benefits: Array<[string, number]>,
  outputPreference?: string
): SynthesisSection {
  const topBenefit = benefits[0]?.[0] ?? "general resilience";
  const preference = sanitizePreference(outputPreference);
  const dosageMode = preference === "recipe"
    ? "food-like preparation"
    : preference === "synergy_analysis"
      ? "small trial servings"
      : "one small serving";

  const lines = [
    `Primary exploration target: ${topBenefit}.`,
    `Start with ${dosageMode} once daily for 2-3 days before increasing frequency.`,
    "If the blend feels supportive and no contraindication flags are triggered, expand to one morning serving and one early-evening serving for up to 10 days.",
    "Stop the experiment if digestion, sleep, blood pressure, or medication tolerance changes in an unfavorable way.",
  ];

  if (ingredients.some((ingredient) => ingredient.category === "root" || ingredient.category === "seed")) {
    lines.push("Because the blend includes denser plant parts, favor a decoction base over a quick infusion.");
  } else {
    lines.push("Because the blend is dominated by lighter plant parts, begin with an infusion before moving to concentrates or tinctures.");
  }

  return {
    heading: "Exploratory Protocol",
    body: lines.join("\n\n"),
    type: "protocol",
  };
}

function buildExploratoryRecipeSection(ingredients: Ingredient[]): SynthesisSection {
  const lines = ["Suggested starting format:"];

  ingredients.forEach((ingredient) => {
    lines.push(`- ${ingredient.name_common}: ${inferPreparationMethod(ingredient)}`);
  });

  lines.push("- Begin with the gentlest ingredient by flavor or intensity as the base.");
  lines.push("- Add bitter, stimulating, or mineral-dense ingredients in smaller proportions until tolerance is known.");
  lines.push("- Prepare only a one-day batch until the combination feels stable and well tolerated.");

  return {
    heading: "Preparation Strategy",
    body: lines.join("\n"),
    type: "recipe",
  };
}

function buildIngredientSnapshotSection(ingredients: Ingredient[]): SynthesisSection {
  const lines = ingredients.map((ingredient) => {
    const benefits = (ingredient.benefits ?? []).slice(0, 3).join(", ") || "No core benefits listed";
    const alkalineNote = ingredient.alkaline_rating
      ? ` | Alkaline profile: ${ingredient.alkaline_rating}`
      : "";
    return `- ${ingredient.name_common}: ${benefits}${alkalineNote}`;
  });

  return {
    heading: "Ingredient Snapshot",
    body: lines.join("\n"),
    type: "general",
  };
}

function buildSafetySection(flags: ContraindicationFlag[]): SynthesisSection {
  if (flags.length === 0) {
    return {
      heading: "Safety Notes",
      body: "No ingredient-level contraindications were recorded in the bundled dataset. That is not proof of safety. Start with low doses and review medication interactions before use.",
      type: "safety",
    };
  }

  const grouped = {
    severe: flags.filter((flag) => flag.severity === "severe"),
    moderate: flags.filter((flag) => flag.severity === "moderate"),
    mild: flags.filter((flag) => flag.severity === "mild"),
  };

  const lines: string[] = [];

  for (const severity of ["severe", "moderate", "mild"] as const) {
    if (grouped[severity].length === 0) continue;
    lines.push(`${severity.toUpperCase()}:`);
    for (const flag of grouped[severity]) {
      lines.push(`- ${flag.ingredient_name}: ${flag.description}`);
    }
    lines.push("");
  }

  lines.push("Use the lowest practical dose first and avoid stacking this blend with medications or supplements that push in the same physiological direction.");

  return {
    heading: "Safety Notes",
    body: lines.join("\n").trim(),
    type: "safety",
  };
}

function buildFallbackResponse(
  query: SynthesizerQuery,
  ingredients: Ingredient[]
): SynthesizerResponse {
  const benefits = buildBenefitSummary(ingredients);
  const traditions = buildTraditionSummary(ingredients);
  const flags = collectContraindications(ingredients);

  const sections = [
    buildWeakSynergySection(ingredients, benefits, traditions),
    buildIngredientSnapshotSection(ingredients),
    buildExploratoryProtocolSection(ingredients, benefits, query.output_preference),
    buildExploratoryRecipeSection(ingredients),
    buildSafetySection(flags),
  ];

  return {
    tier: 2,
    cached: false,
    title: `${query.edition[0].toUpperCase()}${query.edition.slice(1)} Exploratory Blend: ${ingredients.map((ingredient) => ingredient.name_common).join(" + ")}`,
    content: sections.map((section) => `## ${section.heading}\n\n${section.body}`).join("\n\n---\n\n"),
    sections,
    contraindication_flags: flags,
    sources: ingredients.flatMap((ingredient) => ingredient.sources ?? []),
    generated_by: "tag_engine",
    usage: { input_tokens: 0, output_tokens: 0 },
  };
}

export function synthesizeLocal(
  query: SynthesizerQuery,
  ingredients: Ingredient[]
): SynthesizerResponse {
  return tagMatch(query, ingredients) ?? buildFallbackResponse(query, ingredients);
}

export type {
  ContraindicationFlag,
  SynthesisSection,
  SynthesizerQuery,
  SynthesizerResponse,
} from "./types";