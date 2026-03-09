import Anthropic from "@anthropic-ai/sdk";
import type { Edition, Ingredient } from "@fnp/types";
import type { SynthesisSection, ContraindicationFlag } from "./types";

function getAnthropicClient(): Anthropic {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey || apiKey.includes("your-api-key")) {
    throw new Error(
      "ANTHROPIC_API_KEY is not configured. Set a valid key in .env.local"
    );
  }
  return new Anthropic({ apiKey });
}

export interface SynthesisOptions {
  ingredients: Ingredient[];
  edition: Edition;
  outputPreference?: string;
  maxTokens?: number;
}

export interface SynthesisResult {
  content: string;
  sections: SynthesisSection[];
  contraindication_flags: ContraindicationFlag[];
  model: string;
  usage: { input_tokens: number; output_tokens: number };
  stop_reason: string | null;
}

/**
 * 3-Tier Synthesis Engine (Tier 3 — AI generation)
 *
 * Only called when Tier 1 (cache) and Tier 2 (tag-match) miss.
 * Sends ingredient data to Claude with edition-specific system prompts.
 * Returns structured sections and extracted contraindications.
 */
export async function synthesize(options: SynthesisOptions): Promise<SynthesisResult> {
  const { ingredients, edition, outputPreference, maxTokens = 3072 } = options;

  const systemPrompts: Record<Edition, string> = {
    herbal: `You are the FNP Herbal Synthesizer — an expert in ethnobotany, holistic nutrition, Dr. Sebi's alkaline methodology, Ayurvedic traditions, and Caribbean bush medicine. Given a set of ingredients, generate a detailed synthesis including: synergy analysis, remedy protocol or recipe, preparation guide, and important contraindications. Ground ALL claims in cited research or named traditional systems. Never prescribe — always inform and educate. Include cultural attribution where applicable.`,

    cosmetology: `You are the FNP Cosmetology Formulation Engine — an expert cosmetic chemist specializing in natural, plant-based formulations. Given a set of ingredients, generate: a formulation recipe with precise percentages and phases, HLB calculations, comedogenicity assessment, preservation system recommendation, synergy analysis, and safety notes. Reference INCI nomenclature. Include patch test guidance. Honor cultural beauty traditions with proper attribution.`,

    vitality: `You are the FNP Vitality Integration Synthesizer — an expert in circadian biology, intermittent fasting, autophagy, pH homeostasis, and longevity science. Given user parameters and selected compounds/protocols, generate: a personalized 24-hour protocol integrating hydration, fasting, eating windows, circadian entrainment, and autophagy optimization. Classify all claims by evidence tier. Include adaptation plans and safety contraindications.`,
  };

  const ingredientContext = ingredients
    .map(
      (i) =>
        `- ${i.name_common} (${i.name_scientific ?? "N/A"}): ${i.description ?? ""}\n  pH: ${i.ph_value ?? "N/A"} | Category: ${i.category} | Alkaline rating: ${i.alkaline_rating ?? "N/A"}\n  Benefits: ${(i.benefits ?? []).join(", ")}\n  Compounds: ${(i.compounds ?? []).map((c) => c.name).join(", ") || "N/A"}\n  Traditions: ${(i.traditions ?? []).map((t) => t.name).join(", ") || "N/A"}\n  Contraindications: ${(i.contraindications ?? []).map((c) => `${c.description} [${c.severity}]`).join("; ") || "None known"}`
    )
    .join("\n\n");

  const outputInstructions = outputPreference
    ? `\nFocus the synthesis on: ${outputPreference}`
    : "";

  const structuredFormat = `

IMPORTANT: Structure your response using these exact section markers. Each section should start on its own line with the format: [SECTION:type] Title

Available section types: synergy, protocol, recipe, preparation, safety, general

Example format:
[SECTION:synergy] Synergy Analysis
(content here)

[SECTION:protocol] Remedy Protocol
(content here)

[SECTION:safety] Safety & Contraindications
(content here)

Always include a safety section. For each contraindication, use this inline format:
[CONTRA:ingredient_name:severity] description

Where severity is one of: mild, moderate, severe`;

  const userMessage = `Synthesize the following ${ingredients.length} ingredients:\n\n${ingredientContext}\n${outputInstructions}${structuredFormat}`;

  const anthropic = getAnthropicClient();

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: maxTokens,
    system: systemPrompts[edition],
    messages: [{ role: "user", content: userMessage }],
  });

  const textBlock = response.content.find((b) => b.type === "text");
  const rawContent = textBlock?.text ?? "";

  // Parse structured sections from Claude's response
  const { sections, contraindications } = parseStructuredResponse(rawContent, ingredients);

  return {
    content: rawContent,
    sections,
    contraindication_flags: contraindications,
    model: response.model,
    usage: response.usage,
    stop_reason: response.stop_reason,
  };
}

// ---------------------------------------------------------------------------
// Structured response parser
// ---------------------------------------------------------------------------

function parseStructuredResponse(
  raw: string,
  ingredients: Ingredient[]
): {
  sections: SynthesisSection[];
  contraindications: ContraindicationFlag[];
} {
  const sections: SynthesisSection[] = [];
  const contraindications: ContraindicationFlag[] = [];

  // Try to parse [SECTION:type] markers
  const sectionRegex = /\[SECTION:(\w+)\]\s*(.+?)(?=\n)/g;
  const sectionParts = raw.split(/\[SECTION:\w+\]\s*.+?\n/);
  const sectionHeaders: Array<{ type: string; heading: string }> = [];

  let match: RegExpExecArray | null;
  while ((match = sectionRegex.exec(raw)) !== null) {
    sectionHeaders.push({
      type: match[1] as SynthesisSection["type"],
      heading: match[2].trim(),
    });
  }

  if (sectionHeaders.length > 0 && sectionParts.length > 1) {
    // Remove first part (before first section marker)
    const bodies = sectionParts.slice(1);

    for (let i = 0; i < sectionHeaders.length; i++) {
      const body = (bodies[i] ?? "").trim();
      if (!body) continue;

      const validTypes: SynthesisSection["type"][] = [
        "synergy", "protocol", "recipe", "preparation", "safety", "general",
      ];
      const type = validTypes.includes(sectionHeaders[i].type as SynthesisSection["type"])
        ? (sectionHeaders[i].type as SynthesisSection["type"])
        : "general";

      sections.push({
        heading: sectionHeaders[i].heading,
        body: cleanSectionBody(body),
        type,
      });
    }
  } else {
    // Fallback: split by ## headings
    const headingParts = raw.split(/^## /m);
    if (headingParts.length > 1) {
      for (const part of headingParts.slice(1)) {
        const nlIdx = part.indexOf("\n");
        const heading = nlIdx !== -1 ? part.slice(0, nlIdx).trim() : part.trim();
        const body = nlIdx !== -1 ? part.slice(nlIdx + 1).trim() : "";

        if (!body) continue;

        const type = inferSectionType(heading);
        sections.push({ heading, body: cleanSectionBody(body), type });
      }
    } else {
      // No structure found — wrap entire content
      sections.push({
        heading: "AI-Generated Synthesis",
        body: cleanSectionBody(raw),
        type: "general",
      });
    }
  }

  // Extract [CONTRA:...] markers
  const contraRegex = /\[CONTRA:([^:]+):(\w+)\]\s*(.+)/g;
  let contraMatch: RegExpExecArray | null;
  while ((contraMatch = contraRegex.exec(raw)) !== null) {
    const ingredientName = contraMatch[1].trim();
    const severity = contraMatch[2].trim() as ContraindicationFlag["severity"];
    const description = contraMatch[3].trim();

    const ingredient = ingredients.find(
      (i) => i.name_common.toLowerCase() === ingredientName.toLowerCase()
    );

    if (["mild", "moderate", "severe"].includes(severity)) {
      contraindications.push({
        ingredient_id: ingredient?.id ?? "unknown",
        ingredient_name: ingredientName,
        description,
        severity,
      });
    }
  }

  // Also pick up contraindications from ingredient data if Claude didn't tag them
  if (contraindications.length === 0) {
    for (const ing of ingredients) {
      for (const c of ing.contraindications ?? []) {
        contraindications.push({
          ingredient_id: ing.id,
          ingredient_name: ing.name_common,
          description: c.description,
          severity: c.severity,
        });
      }
    }
  }

  return { sections, contraindications };
}

function cleanSectionBody(body: string): string {
  // Remove [CONTRA:...] markers from body text
  return body.replace(/\[CONTRA:[^\]]+\]\s*/g, "").trim();
}

function inferSectionType(heading: string): SynthesisSection["type"] {
  const lower = heading.toLowerCase();
  if (lower.includes("synerg")) return "synergy";
  if (lower.includes("protocol") || lower.includes("remed")) return "protocol";
  if (lower.includes("recipe") || lower.includes("formul")) return "recipe";
  if (lower.includes("prepar") || lower.includes("method") || lower.includes("dosage")) return "preparation";
  if (lower.includes("safe") || lower.includes("contra") || lower.includes("warning") || lower.includes("caution")) return "safety";
  return "general";
}
