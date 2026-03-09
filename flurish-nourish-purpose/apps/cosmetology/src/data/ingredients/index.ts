import type { Ingredient, CosmetologyIngredientData } from "@fnp/types";

// ============================================================================
// 150 Core Botanical Cosmetology Ingredients — Static Data
// Covers oils, butters, extracts, clays, waxes, essential oils, emulsifiers,
// surfactants, preservatives, herbs/roots/actives
//
// Split by category for maintainability; barrel re-exports a unified array.
//
// Dual data source pattern:
//   - This static TS file drives SSG (generateStaticParams, build-time pages)
//   - Supabase mirrors this data for API / dynamic queries
// ============================================================================

export interface CosmetologyIngredient extends Ingredient {
  cosmetology?: Partial<CosmetologyIngredientData>;
}

// ── Category imports ────────────────────────────────────────────────────────
import { oils } from "./oils";
import { butters } from "./butters";
import { extracts } from "./extracts";
import { clays } from "./clays";
import { waxes } from "./waxes";
import { essentialOils } from "./essential-oils";
import { emulsifiers } from "./emulsifiers";
import { surfactants } from "./surfactants";
import { preservatives } from "./preservatives";
import { herbsActives } from "./herbs-actives";
import { expandedIngredients } from "./ingredient-expansion";
import { expandedIngredients2 } from "./ingredient-expansion-2";

// ── Unified array (curated core + generated phase-2 expansion) ─────────────
export const ingredients: CosmetologyIngredient[] = [
  ...oils,
  ...butters,
  ...extracts,
  ...clays,
  ...waxes,
  ...essentialOils,
  ...emulsifiers,
  ...surfactants,
  ...preservatives,
  ...herbsActives,
  ...expandedIngredients,
  ...expandedIngredients2,
];

// ── Quick-access helpers ────────────────────────────────────────────────────
export function getIngredientBySlug(
  slug: string,
): CosmetologyIngredient | undefined {
  return ingredients.find((i) => i.slug === slug);
}

export function getIngredientsByCategory(
  category: string,
): CosmetologyIngredient[] {
  return ingredients.filter((i) => i.category === category);
}

export function getIngredientsByConcern(
  concern: string,
): CosmetologyIngredient[] {
  return ingredients.filter((i) =>
    (i.cosmetology?.concern_tags ?? []).includes(concern),
  );
}

export function getIngredientsBySkinType(
  skinType: string,
): CosmetologyIngredient[] {
  return ingredients.filter((i) =>
    (i.cosmetology?.skin_types ?? []).includes(skinType),
  );
}

export function getIngredientsByHairType(
  hairType: string,
): CosmetologyIngredient[] {
  return ingredients.filter((i) =>
    (i.cosmetology?.hair_types ?? []).includes(hairType),
  );
}

/**
 * Compute cosmetology-specific pairings by overlap scoring:
 *   concern_tags overlap ×3, skin_types overlap ×2,
 *   phase compatibility ×2, category match ×1, benefits overlap ×1
 */
export function getCosmetologyPairings(
  slug: string,
  limit = 4,
): CosmetologyIngredient[] {
  const anchor = getIngredientBySlug(slug);
  if (!anchor) return [];

  const anchorConcerns = new Set(
    (anchor.cosmetology?.concern_tags ?? []).map((t) => t.toLowerCase()),
  );
  const anchorSkinTypes = new Set(
    (anchor.cosmetology?.skin_types ?? []).map((t) => t.toLowerCase()),
  );
  const anchorPhase = anchor.cosmetology?.phase;
  const anchorCategory = anchor.category;
  const anchorBenefits = new Set(
    (anchor.benefits ?? []).map((b) => b.toLowerCase()),
  );

  return ingredients
    .filter((c) => c.slug !== slug)
    .map((candidate) => {
      const concernOverlap = (
        candidate.cosmetology?.concern_tags ?? []
      ).filter((t) => anchorConcerns.has(t.toLowerCase())).length;

      const skinOverlap = (candidate.cosmetology?.skin_types ?? []).filter(
        (t) => anchorSkinTypes.has(t.toLowerCase()),
      ).length;

      const phaseCompat =
        anchorPhase &&
        candidate.cosmetology?.phase &&
        anchorPhase !== candidate.cosmetology.phase
          ? 2
          : 0;

      const categoryMatch = candidate.category === anchorCategory ? 1 : 0;

      const benefitOverlap = (candidate.benefits ?? []).filter((b) =>
        anchorBenefits.has(b.toLowerCase()),
      ).length;

      const score =
        concernOverlap * 3 +
        skinOverlap * 2 +
        phaseCompat +
        categoryMatch +
        benefitOverlap;

      return { candidate, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.candidate);
}

// ── Derived filter arrays (computed from full 150-ingredient dataset) ────────
export const categories = [
  ...new Set(ingredients.map((i) => i.category)),
] as string[];

export const skinTypes = [
  ...new Set(ingredients.flatMap((i) => i.cosmetology?.skin_types ?? [])),
].sort() as string[];

export const hairTypes = [
  ...new Set(ingredients.flatMap((i) => i.cosmetology?.hair_types ?? [])),
].sort() as string[];

export const concernTags = [
  ...new Set(ingredients.flatMap((i) => i.cosmetology?.concern_tags ?? [])),
].sort() as string[];

export const comedogenicRatings = [0, 1, 2, 3, 4, 5] as const;

export const categoryEmoji: Record<string, string> = {
  oil: "🫒",
  butter: "🧈",
  extract: "🧪",
  clay: "🏺",
  wax: "🕯️",
  essential_oil: "💧",
  emulsifier: "🔗",
  surfactant: "🫧",
  preservative: "🛡️",
  herb: "🌿",
  root: "🫚",
  active_compound: "⚡",
  hydrosol: "💦",
  mineral: "🪨",
};
