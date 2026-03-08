// ============================================================================
// wi-if AI Synthesizer — Tier 2: Tag-Match Engine
// Deterministic synthesis with templates — target latency < 500ms
// ============================================================================

import type { Ingredient, Edition, Source } from "@wi-if/types";
import type {
  SynthesizerQuery,
  SynthesizerResponse,
  SynthesisSection,
  ContraindicationFlag,
} from "./types";

// ---------------------------------------------------------------------------
// Keyword / tag extraction
// ---------------------------------------------------------------------------
function extractTags(ingredient: Ingredient): string[] {
  const tags: string[] = [];

  // Benefits
  if (ingredient.benefits) tags.push(...ingredient.benefits);

  // Traditions
  if (ingredient.traditions) {
    tags.push(...ingredient.traditions.map((t) => t.name));
  }

  // Compounds
  if (ingredient.compounds) {
    tags.push(...ingredient.compounds.map((c) => c.name));
  }

  // Category
  tags.push(ingredient.category);

  // Alkaline rating
  if (ingredient.alkaline_rating) tags.push(ingredient.alkaline_rating);

  return tags.map((t) => t.toLowerCase().trim());
}

// ---------------------------------------------------------------------------
// Overlap scoring
// ---------------------------------------------------------------------------
function computeOverlap(tagsA: string[], tagsB: string[]): number {
  const setA = new Set(tagsA);
  const intersection = tagsB.filter((t) => setA.has(t));
  const union = new Set([...tagsA, ...tagsB]);
  return union.size > 0 ? intersection.length / union.size : 0;
}

// ---------------------------------------------------------------------------
// Template generators for deterministic sections
// ---------------------------------------------------------------------------

function buildSynergySection(
  ingredients: Ingredient[],
  allTags: string[][],
  pairSynergies: string[]
): SynthesisSection | null {
  if (pairSynergies.length === 0) return null;

  // Build a richer synergy narrative
  const lines: string[] = [];
  lines.push(
    `This combination of ${ingredients.length} ingredients exhibits notable synergistic potential based on shared therapeutic profiles.\n`
  );
  lines.push(...pairSynergies);

  // Compound overlap analysis
  const allCompounds = new Map<string, string[]>();
  for (const ing of ingredients) {
    for (const c of ing.compounds ?? []) {
      const key = c.name.toLowerCase();
      if (!allCompounds.has(key)) allCompounds.set(key, []);
      allCompounds.get(key)!.push(ing.name_common);
    }
  }
  const sharedCompounds = [...allCompounds.entries()].filter(
    ([, ings]) => ings.length >= 2
  );
  if (sharedCompounds.length > 0) {
    lines.push("\n**Shared Bioactive Compounds:**");
    for (const [compound, ings] of sharedCompounds) {
      lines.push(
        `- **${compound}** — present in ${ings.join(", ")}`
      );
    }
  }

  return {
    heading: "Synergy Analysis",
    body: lines.join("\n"),
    type: "synergy",
  };
}

function buildProtocolSection(
  ingredients: Ingredient[],
  sharedBenefits: Array<[string, number]>
): SynthesisSection | null {
  if (sharedBenefits.length === 0) return null;

  const lines: string[] = [];
  const primary = sharedBenefits[0][0];

  lines.push(
    `**Primary Indication:** ${primary} (supported by ${sharedBenefits[0][1]}/${ingredients.length} ingredients)\n`
  );

  // Build a simple protocol template
  lines.push("**Suggested Protocol:**\n");
  lines.push("- **Morning:** Herbal infusion combining the milder ingredients in this blend");
  lines.push("- **Midday:** If using roots or barks, prepare as a decoction (20–30 min simmer)");
  lines.push("- **Evening:** Tincture or capsule form for sustained overnight action\n");

  // Duration guidance
  lines.push("**Duration:** 2–4 week course, then reassess. Start with smaller doses to observe individual response.\n");

  // Benefits ladder
  lines.push("**Therapeutic Coverage:**");
  for (const [benefit, count] of sharedBenefits) {
    const bar = "█".repeat(count) + "░".repeat(ingredients.length - count);
    lines.push(`- ${benefit}: ${bar} (${count}/${ingredients.length})`);
  }

  return {
    heading: "Remedy Protocol",
    body: lines.join("\n"),
    type: "protocol",
  };
}

function buildPreparationSection(
  ingredients: Ingredient[]
): SynthesisSection | null {
  const lines: string[] = [];
  lines.push("**Ingredient Preparation Guide:**\n");
  let hasPrep = false;

  for (const ing of ingredients) {
    // Access herbal extension data if available (HerbalIngredient extends Ingredient)
    const herbal = (ing as unknown as Record<string, unknown>).herbal as
      | Record<string, unknown>
      | undefined;
    const methods = herbal?.preparation_methods as
      | Array<{ method: string; instructions: string; dosage_guidance?: string }>
      | undefined;

    if (methods && methods.length > 0) {
      hasPrep = true;
      lines.push(`**${ing.name_common}** (*${ing.name_scientific ?? ""}*)`);
      for (const m of methods) {
        lines.push(`- *${m.method}:* ${m.instructions}`);
        if (m.dosage_guidance) lines.push(`  Dosage: ${m.dosage_guidance}`);
      }
      lines.push("");
    } else {
      lines.push(
        `**${ing.name_common}** — Consult a qualified herbalist for preparation guidance.\n`
      );
    }
  }

  if (!hasPrep) return null;

  return {
    heading: "Preparation Guide",
    body: lines.join("\n"),
    type: "preparation",
  };
}

function buildRecipeSection(
  ingredients: Ingredient[]
): SynthesisSection | null {
  if (ingredients.length < 2) return null;

  const lines: string[] = [];
  const isDecoction = ingredients.some((i) =>
    ["root", "seed", "mineral", "fungus"].includes(i.category)
  );
  const method = isDecoction ? "Decoction" : "Infusion";

  lines.push(`**Herbal ${method} Recipe**\n`);
  lines.push("**Ingredients:**");

  for (const ing of ingredients) {
    const amount = ["root", "seed"].includes(ing.category)
      ? "1 tablespoon dried, chopped"
      : ["fungus", "mineral"].includes(ing.category)
        ? "1 teaspoon powdered"
        : "2 teaspoons dried leaf/flower";
    lines.push(`- ${ing.name_common} — ${amount}`);
  }

  lines.push(`- ${isDecoction ? "3 cups" : "2 cups"} spring or filtered water`);
  lines.push("- Raw honey or key lime to taste (optional)\n");

  lines.push("**Method:**");
  if (isDecoction) {
    lines.push("1. Add harder ingredients (roots, seeds, bark) to cold water");
    lines.push("2. Bring to a gentle boil, then reduce to simmer for 20–30 minutes");
    lines.push("3. Add softer herbs (leaves, flowers) in the last 5 minutes");
    lines.push("4. Strain through fine mesh, allow to cool slightly");
    lines.push("5. Add honey or lime after cooling below 40°C to preserve enzymes");
  } else {
    lines.push("1. Bring water to just below boiling (85–95°C)");
    lines.push("2. Place all herbs in a teapot or mason jar");
    lines.push("3. Pour water over herbs, cover, and steep 10–15 minutes");
    lines.push("4. Strain and serve warm");
    lines.push("5. Can be refrigerated for iced version (consume within 48 hours)");
  }

  lines.push("\n**Yield:** 2–3 servings | **Best consumed:** Morning or early afternoon");

  return {
    heading: "Recipe",
    body: lines.join("\n"),
    type: "recipe",
  };
}

function buildSafetySection(
  flags: ContraindicationFlag[]
): SynthesisSection | null {
  if (flags.length === 0) return null;

  const lines: string[] = [];

  const severeFlags = flags.filter((f) => f.severity === "severe");
  const moderateFlags = flags.filter((f) => f.severity === "moderate");
  const mildFlags = flags.filter((f) => f.severity === "mild");

  if (severeFlags.length > 0) {
    lines.push("🚨 **Severe — Requires Immediate Attention:**");
    for (const f of severeFlags) {
      lines.push(`- **${f.ingredient_name}**: ${f.description}`);
    }
    lines.push("");
  }

  if (moderateFlags.length > 0) {
    lines.push("⚠️ **Moderate — Exercise Caution:**");
    for (const f of moderateFlags) {
      lines.push(`- **${f.ingredient_name}**: ${f.description}`);
    }
    lines.push("");
  }

  if (mildFlags.length > 0) {
    lines.push("ℹ️ **Mild — Be Aware:**");
    for (const f of mildFlags) {
      lines.push(`- **${f.ingredient_name}**: ${f.description}`);
    }
    lines.push("");
  }

  lines.push(
    "**General Guidance:** Start with small doses. If any adverse reaction occurs, discontinue use and consult a healthcare practitioner."
  );

  return {
    heading: "Safety & Contraindications",
    body: lines.join("\n"),
    type: "safety",
  };
}

// ---------------------------------------------------------------------------
// Main tag-match function
// ---------------------------------------------------------------------------

/** Minimum Jaccard similarity to consider a valid match. */
const MIN_SCORE = 0.15;

/**
 * Attempt to build a synthesis response from tag overlap alone.
 * Returns null if the combination doesn't have enough shared context.
 *
 * Performance target: < 500ms for any combination of up to 6 ingredients.
 */
export function tagMatch(
  query: SynthesizerQuery,
  ingredients: Ingredient[]
): SynthesizerResponse | null {
  if (ingredients.length < 2) return null;

  const start = performance.now();

  // Build pairwise overlap scores
  const allTags = ingredients.map(extractTags);
  let totalScore = 0;
  let pairCount = 0;
  const pairSynergies: string[] = [];

  for (let i = 0; i < ingredients.length; i++) {
    for (let j = i + 1; j < ingredients.length; j++) {
      const score = computeOverlap(allTags[i], allTags[j]);
      totalScore += score;
      pairCount++;

      if (score >= MIN_SCORE) {
        const shared = allTags[i].filter((t) => new Set(allTags[j]).has(t));
        pairSynergies.push(
          `**${ingredients[i].name_common}** + **${ingredients[j].name_common}** — shared: ${shared.join(", ")} (score: ${(score * 100).toFixed(0)}%)`
        );
      }
    }
  }

  const avgScore = pairCount > 0 ? totalScore / pairCount : 0;

  // If average overlap is too low, bail to Tier 3
  if (avgScore < MIN_SCORE) return null;

  // ── Build sections from templates ────────────────────────────────────
  const sections: SynthesisSection[] = [];

  // 1. Synergy Analysis
  const synergySection = buildSynergySection(ingredients, allTags, pairSynergies);
  if (synergySection) sections.push(synergySection);

  // 2. Shared Benefits → Protocol
  const benefitCounts = new Map<string, number>();
  for (const ing of ingredients) {
    for (const b of ing.benefits ?? []) {
      benefitCounts.set(b, (benefitCounts.get(b) ?? 0) + 1);
    }
  }
  const sharedBenefits = [...benefitCounts.entries()]
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1]);

  if (sharedBenefits.length > 0) {
    sections.push({
      heading: "Shared Benefits",
      body: sharedBenefits
        .map(([b, c]) => `- ${b} (${c}/${ingredients.length} ingredients)`)
        .join("\n"),
      type: "general",
    });
  }

  // 3. Remedy Protocol
  const protocolSection = buildProtocolSection(ingredients, sharedBenefits);
  if (protocolSection) sections.push(protocolSection);

  // 4. Recipe
  const recipeSection = buildRecipeSection(ingredients);
  if (recipeSection) sections.push(recipeSection);

  // 5. Preparation Guide
  const prepSection = buildPreparationSection(ingredients);
  if (prepSection) sections.push(prepSection);

  // 6. Contraindication flags
  const flags: ContraindicationFlag[] = [];
  for (const ing of ingredients) {
    for (const c of ing.contraindications ?? []) {
      flags.push({
        ingredient_id: ing.id,
        ingredient_name: ing.name_common,
        description: c.description,
        severity: c.severity,
      });
    }
  }

  // 7. Safety section
  const safetySection = buildSafetySection(flags);
  if (safetySection) sections.push(safetySection);

  // Collect sources
  const sources: Source[] = ingredients.flatMap((i) => i.sources ?? []);

  const title = `${editionLabel(query.edition)} Synergy: ${ingredients.map((i) => i.name_common).join(" + ")}`;

  const elapsed = performance.now() - start;

  return {
    tier: 2,
    cached: false,
    title,
    content: sections.map((s) => `## ${s.heading}\n\n${s.body}`).join("\n\n---\n\n"),
    sections,
    contraindication_flags: flags,
    sources,
    generated_by: "tag_engine",
    // Attach latency for observability (non-standard but useful)
    ...(elapsed > 0 ? { usage: { input_tokens: 0, output_tokens: 0 } } : {}),
  };
}

function editionLabel(edition: Edition): string {
  const labels: Record<Edition, string> = {
    herbal: "Herbal",
    cosmetology: "Cosmetology",
    vitality: "Vitality",
  };
  return labels[edition];
}
