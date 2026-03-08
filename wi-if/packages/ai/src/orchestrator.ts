// ============================================================================
// wi-if AI Synthesizer — Orchestrator
// Routes queries through 3-tier pipeline: Cache → Tag-match → AI
// ============================================================================

import type { Ingredient } from "@wi-if/types";
import type { SynthesizerQuery, SynthesizerResponse } from "./types";
import { getCached, setCache } from "./cache";
import { tagMatch } from "./tag-match";
import { synthesize } from "./synthesizer";

export interface OrchestratorOptions {
  /** The resolved ingredient objects for the query. */
  ingredients: Ingredient[];
  /** Skip cache lookup (force re-generation). */
  skipCache?: boolean;
}

/**
 * Main orchestrator — walks the 3-tier pipeline:
 *
 * 1. **Cache**      → instant, zero cost
 * 2. **Tag-match**  → fast, deterministic, no API call
 * 3. **AI (Claude)**→ highest quality, costs tokens
 *
 * Results from Tier 2 and 3 are cached for future requests.
 */
export async function orchestrate(
  query: SynthesizerQuery,
  options: OrchestratorOptions
): Promise<SynthesizerResponse> {
  const { ingredients, skipCache = false } = options;

  // ── Tier 1: Cache ──────────────────────────────────────────────────────
  if (!skipCache) {
    try {
      const cached = await getCached(query);
      if (cached) {
        return { ...cached, cached: true };
      }
    } catch {
      // Cache miss or error — continue to next tier
    }
  }

  // ── Tier 2: Tag-match ──────────────────────────────────────────────────
  try {
    const tagResult = tagMatch(query, ingredients);
    if (tagResult) {
      // Fire-and-forget cache write
      setCache(query, tagResult).catch(() => {});
      return tagResult;
    }
  } catch {
    // Tag-match error — continue to Tier 3
  }

  // ── Tier 3: AI Generation (Claude) ─────────────────────────────────────
  const aiResult = await synthesize({
    ingredients,
    edition: query.edition,
    outputPreference: query.output_preference,
  });

  const response: SynthesizerResponse = {
    tier: 3,
    cached: false,
    title: `AI Synthesis: ${ingredients.map((i) => i.name_common).join(" + ")}`,
    content: aiResult.content,
    sections: aiResult.sections.length > 0
      ? aiResult.sections
      : [
          {
            heading: "AI-Generated Synthesis",
            body: aiResult.content,
            type: "general",
          },
        ],
    contraindication_flags: aiResult.contraindication_flags,
    sources: [],
    generated_by: "claude",
    model: aiResult.model,
    usage: aiResult.usage,
  };

  // Cache the AI result
  setCache(query, response).catch(() => {});

  return response;
}
