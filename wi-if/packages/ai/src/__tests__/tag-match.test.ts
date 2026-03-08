// ============================================================================
// Tag-Match Engine — Unit Tests
// ============================================================================

import { describe, it, expect } from "vitest";
import { tagMatch } from "../tag-match";
import type { Ingredient } from "@wi-if/types";
import type { SynthesizerQuery } from "../types";

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------
const makeIngredient = (overrides: Partial<Ingredient>): Ingredient => ({
  id: "test-001",
  name_common: "Test Herb",
  name_scientific: "Testus herbalis",
  slug: "test-herb",
  category: "herb",
  benefits: [],
  compounds: [],
  traditions: [],
  contraindications: [],
  editions: ["herbal"],
  status: "published",
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  sources: [],
  ...overrides,
});

const seaMoss = makeIngredient({
  id: "ing-001",
  name_common: "Sea Moss",
  name_scientific: "Chondrus crispus",
  slug: "sea-moss",
  category: "mineral",
  alkaline_rating: "alkaline",
  benefits: ["immune support", "thyroid health", "digestive health", "mineral replenishment"],
  compounds: [{ name: "Carrageenan", description: "Gel-forming polysaccharide" }],
  traditions: [{ name: "Caribbean Bush Medicine", description: "Widely used tonic" }],
  contraindications: [{ description: "May affect thyroid medication", severity: "moderate" }],
});

const burdockRoot = makeIngredient({
  id: "ing-002",
  name_common: "Burdock Root",
  name_scientific: "Arctium lappa",
  slug: "burdock-root",
  category: "root",
  alkaline_rating: "alkaline",
  benefits: ["blood purification", "digestive health", "skin health", "liver support"],
  compounds: [{ name: "Inulin", description: "Prebiotic fiber" }],
  traditions: [
    { name: "Caribbean Bush Medicine", description: "Blood cleanser" },
    { name: "Traditional Chinese Medicine", description: "Niu bang zi" },
  ],
  contraindications: [],
});

const sarsaparilla = makeIngredient({
  id: "ing-003",
  name_common: "Sarsaparilla",
  name_scientific: "Smilax ornata",
  slug: "sarsaparilla",
  category: "root",
  alkaline_rating: "alkaline",
  benefits: ["blood purification", "immune support", "skin health", "hormone balance"],
  compounds: [{ name: "Saponins", description: "Anti-inflammatory" }],
  traditions: [
    { name: "Caribbean Bush Medicine", description: "Tonic" },
  ],
  contraindications: [],
});

const unrelatedHerb = makeIngredient({
  id: "ing-999",
  name_common: "Unrelated Herb",
  slug: "unrelated-herb",
  category: "extract",
  benefits: ["mood support"],
  compounds: [{ name: "Unique Compound", description: "Not found elsewhere" }],
  traditions: [{ name: "Unique Tradition", description: "Test" }],
});

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("tagMatch", () => {
  const baseQuery: SynthesizerQuery = {
    ingredient_ids: [],
    edition: "herbal",
  };

  it("returns null for fewer than 2 ingredients", () => {
    const result = tagMatch(
      { ...baseQuery, ingredient_ids: ["ing-001"] },
      [seaMoss]
    );
    expect(result).toBeNull();
  });

  it("returns a Tier 2 response for a strong pairing", () => {
    const query = {
      ...baseQuery,
      ingredient_ids: ["ing-001", "ing-002"],
    };
    const result = tagMatch(query, [seaMoss, burdockRoot]);

    expect(result).not.toBeNull();
    expect(result!.tier).toBe(2);
    expect(result!.generated_by).toBe("tag_engine");
    expect(result!.cached).toBe(false);
  });

  it("includes the ingredients in the title", () => {
    const result = tagMatch(
      { ...baseQuery, ingredient_ids: ["ing-001", "ing-002"] },
      [seaMoss, burdockRoot]
    );

    expect(result!.title).toContain("Sea Moss");
    expect(result!.title).toContain("Burdock Root");
  });

  it("builds synergy sections for overlapping ingredients", () => {
    const result = tagMatch(
      { ...baseQuery, ingredient_ids: ["ing-001", "ing-002", "ing-003"] },
      [seaMoss, burdockRoot, sarsaparilla]
    );

    expect(result).not.toBeNull();
    const headings = result!.sections.map((s) => s.heading);
    expect(headings).toContain("Synergy Analysis");
    expect(headings).toContain("Shared Benefits");
  });

  it("extracts contraindication flags from ingredients", () => {
    const result = tagMatch(
      { ...baseQuery, ingredient_ids: ["ing-001", "ing-002"] },
      [seaMoss, burdockRoot]
    );

    expect(result).not.toBeNull();
    expect(result!.contraindication_flags.length).toBeGreaterThanOrEqual(1);
    const thyroidFlag = result!.contraindication_flags.find(
      (f) => f.ingredient_id === "ing-001"
    );
    expect(thyroidFlag).toBeDefined();
    expect(thyroidFlag!.severity).toBe("moderate");
  });

  it("returns null when ingredients share no tags (low overlap)", () => {
    const result = tagMatch(
      { ...baseQuery, ingredient_ids: ["ing-001", "ing-999"] },
      [seaMoss, unrelatedHerb]
    );

    // Should be null because Jaccard similarity is below MIN_SCORE (0.15)
    expect(result).toBeNull();
  });

  it("generates a recipe section for 2+ ingredients", () => {
    const result = tagMatch(
      { ...baseQuery, ingredient_ids: ["ing-001", "ing-002", "ing-003"] },
      [seaMoss, burdockRoot, sarsaparilla]
    );

    expect(result).not.toBeNull();
    const recipeSection = result!.sections.find((s) => s.type === "recipe");
    expect(recipeSection).toBeDefined();
    // Should detect roots and suggest decoction
    expect(recipeSection!.body).toContain("Decoction");
  });

  it("uses the edition label in the title", () => {
    const result = tagMatch(
      { ...baseQuery, edition: "herbal", ingredient_ids: ["ing-001", "ing-002"] },
      [seaMoss, burdockRoot]
    );

    expect(result).not.toBeNull();
    expect(result!.title).toMatch(/^Herbal/);
  });

  it("builds protocol section when shared benefits exist", () => {
    const result = tagMatch(
      { ...baseQuery, ingredient_ids: ["ing-001", "ing-002", "ing-003"] },
      [seaMoss, burdockRoot, sarsaparilla]
    );

    expect(result).not.toBeNull();
    const protocol = result!.sections.find((s) => s.type === "protocol");
    expect(protocol).toBeDefined();
    expect(protocol!.body).toContain("Suggested Protocol");
  });

  it("builds safety section when contraindications exist", () => {
    const result = tagMatch(
      { ...baseQuery, ingredient_ids: ["ing-001", "ing-002"] },
      [seaMoss, burdockRoot]
    );

    expect(result).not.toBeNull();
    const safety = result!.sections.find((s) => s.type === "safety");
    expect(safety).toBeDefined();
    expect(safety!.body).toContain("Moderate");
  });

  it("completes within performance budget (< 500ms)", () => {
    const start = performance.now();
    tagMatch(
      { ...baseQuery, ingredient_ids: ["ing-001", "ing-002", "ing-003"] },
      [seaMoss, burdockRoot, sarsaparilla]
    );
    const elapsed = performance.now() - start;

    expect(elapsed).toBeLessThan(500);
  });
});
