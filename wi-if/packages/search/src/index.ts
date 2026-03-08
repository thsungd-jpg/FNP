import Fuse, { type IFuseOptions, type FuseResultMatch } from "fuse.js";
import type { Ingredient } from "@wi-if/types";

/**
 * MVP client-side fuzzy search using Fuse.js
 * Will be replaced by Algolia in Sprint 11 (production search).
 */

const FUSE_OPTIONS: IFuseOptions<Ingredient> = {
  keys: [
    { name: "name_common", weight: 0.4 },
    { name: "name_scientific", weight: 0.25 },
    { name: "benefits", weight: 0.2 },
    { name: "category", weight: 0.15 },
  ],
  threshold: 0.35,
  includeScore: true,
  includeMatches: true,
  minMatchCharLength: 2,
};

// ---------------------------------------------------------------------------
// Cosmetology-specific search configuration
// Includes INCI name, concern tags, skin/hair type facets
// ---------------------------------------------------------------------------
const COSMETOLOGY_FUSE_OPTIONS: IFuseOptions<Ingredient> = {
  keys: [
    { name: "name_common", weight: 0.3 },
    { name: "cosmetology.inci_name", weight: 0.25 },
    { name: "name_scientific", weight: 0.15 },
    { name: "benefits", weight: 0.1 },
    { name: "cosmetology.concern_tags", weight: 0.1 },
    { name: "cosmetology.skin_types", weight: 0.05 },
    { name: "cosmetology.hair_types", weight: 0.05 },
  ],
  threshold: 0.35,
  includeScore: true,
  includeMatches: true,
  minMatchCharLength: 2,
};

let fuseInstance: Fuse<Ingredient> | null = null;
let cosmetologyFuseInstance: Fuse<Ingredient> | null = null;

/**
 * Initialize the search index with a collection of ingredients.
 * Call once after data loads (or on each update).
 */
export function initSearch(ingredients: Ingredient[]) {
  fuseInstance = new Fuse(ingredients, FUSE_OPTIONS);
  return fuseInstance;
}

/**
 * Search ingredients using fuzzy matching.
 */
export function search(query: string, limit = 20) {
  if (!fuseInstance) {
    throw new Error("Search not initialized — call initSearch() first.");
  }
  return fuseInstance.search(query, { limit }).map((result) => ({
    item: result.item,
    score: result.score ?? 1,
    matches: result.matches,
  }));
}

/**
 * Get the Fuse.js instance for advanced usage.
 */
export function getSearchInstance() {
  return fuseInstance;
}

// ---------------------------------------------------------------------------
// Cosmetology Edition Search
// ---------------------------------------------------------------------------

/**
 * Initialize the cosmetology search index with extended keys.
 * Ingredients should have a `cosmetology` property for spoke data.
 */
export function initCosmetologySearch(ingredients: Ingredient[]) {
  cosmetologyFuseInstance = new Fuse(ingredients, COSMETOLOGY_FUSE_OPTIONS);
  return cosmetologyFuseInstance;
}

/**
 * Search cosmetology ingredients using fuzzy matching on INCI, name, concern tags, etc.
 */
export function cosmetologySearch(query: string, limit = 20) {
  if (!cosmetologyFuseInstance) {
    throw new Error("Cosmetology search not initialized — call initCosmetologySearch() first.");
  }
  return cosmetologyFuseInstance.search(query, { limit }).map((result) => ({
    item: result.item,
    score: result.score ?? 1,
    matches: result.matches,
  }));
}

/**
 * Get the Cosmetology Fuse.js instance for advanced usage.
 */
export function getCosmetologySearchInstance() {
  return cosmetologyFuseInstance;
}

// ---------------------------------------------------------------------------
// Vitality Edition Search
// ---------------------------------------------------------------------------
const VITALITY_FUSE_OPTIONS: IFuseOptions<Ingredient> = {
  keys: [
    { name: "name_common", weight: 0.3 },
    { name: "name_scientific", weight: 0.2 },
    { name: "benefits", weight: 0.15 },
    { name: "vitality.compound_class", weight: 0.15 },
    { name: "vitality.autophagy_effect", weight: 0.1 },
    { name: "category", weight: 0.1 },
  ],
  threshold: 0.35,
  includeScore: true,
  includeMatches: true,
  minMatchCharLength: 2,
};

let vitalityFuseInstance: Fuse<Ingredient> | null = null;

export function initVitalitySearch(ingredients: Ingredient[]) {
  vitalityFuseInstance = new Fuse(ingredients, VITALITY_FUSE_OPTIONS);
  return vitalityFuseInstance;
}

export function vitalitySearch(query: string, limit = 20) {
  if (!vitalityFuseInstance) {
    throw new Error("Vitality search not initialized — call initVitalitySearch() first.");
  }
  return vitalityFuseInstance.search(query, { limit }).map((result) => ({
    item: result.item,
    score: result.score ?? 1,
    matches: result.matches,
  }));
}

export function getVitalitySearchInstance() {
  return vitalityFuseInstance;
}

// ---------------------------------------------------------------------------
// Unified Cross-Edition Search
// ---------------------------------------------------------------------------
export type Edition = "herbal" | "cosmetology" | "vitality";

export interface UnifiedSearchResult {
  item: Ingredient;
  score: number;
  matches: readonly FuseResultMatch[] | undefined;
  edition: Edition;
}

export function unifiedSearch(
  query: string,
  options: { editions?: Edition[]; limit?: number } = {}
): UnifiedSearchResult[] {
  const { editions = ["herbal", "cosmetology", "vitality"], limit = 30 } = options;
  const results: UnifiedSearchResult[] = [];

  if (editions.includes("herbal") && fuseInstance) {
    results.push(
      ...fuseInstance.search(query, { limit }).map((r) => ({
        item: r.item,
        score: r.score ?? 1,
        matches: r.matches,
        edition: "herbal" as Edition,
      }))
    );
  }
  if (editions.includes("cosmetology") && cosmetologyFuseInstance) {
    results.push(
      ...cosmetologyFuseInstance.search(query, { limit }).map((r) => ({
        item: r.item,
        score: r.score ?? 1,
        matches: r.matches,
        edition: "cosmetology" as Edition,
      }))
    );
  }
  if (editions.includes("vitality") && vitalityFuseInstance) {
    results.push(
      ...vitalityFuseInstance.search(query, { limit }).map((r) => ({
        item: r.item,
        score: r.score ?? 1,
        matches: r.matches,
        edition: "vitality" as Edition,
      }))
    );
  }

  // Deduplicate by ingredient id, keeping best score
  const seen = new Map<string, UnifiedSearchResult>();
  for (const r of results) {
    const key = r.item.id;
    const existing = seen.get(key);
    if (!existing || r.score < existing.score) {
      seen.set(key, r);
    }
  }

  return Array.from(seen.values())
    .sort((a, b) => a.score - b.score)
    .slice(0, limit);
}
