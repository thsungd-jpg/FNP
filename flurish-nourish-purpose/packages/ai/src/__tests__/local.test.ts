import { describe, expect, it } from "vitest";
import type { Ingredient } from "@fnp/types";
import { createLocalCacheKey, synthesizeLocal } from "../local";
import type { SynthesizerQuery } from "../types";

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
  category: "herb",
  alkaline_rating: "alkaline",
  benefits: ["Immune support", "Digestive health", "Mineral replenishment"],
  compounds: [{ name: "Carrageenan", description: "Gel-forming polysaccharide" }],
  traditions: [{ name: "Caribbean Folk Medicine", description: "Used as a tonic" }],
  contraindications: [{ description: "May affect thyroid medication", severity: "moderate" }],
});

const burdockRoot = makeIngredient({
  id: "ing-002",
  name_common: "Burdock Root",
  name_scientific: "Arctium lappa",
  slug: "burdock-root",
  category: "root",
  alkaline_rating: "alkaline",
  benefits: ["Digestive health", "Skin health", "Blood purification"],
  compounds: [{ name: "Inulin", description: "Prebiotic fiber" }],
  traditions: [{ name: "Caribbean Folk Medicine", description: "Blood cleanser" }],
  contraindications: [],
});

const elderberry = makeIngredient({
  id: "ing-003",
  name_common: "Elderberry",
  slug: "elderberry",
  category: "fruit",
  alkaline_rating: "mildly_acidic",
  benefits: ["Immune support", "Antioxidant"],
  compounds: [{ name: "Anthocyanins", description: "Pigments" }],
  traditions: [{ name: "European Folk Medicine", description: "Cold support" }],
  contraindications: [{ description: "Must be cooked before use", severity: "severe" }],
});

const unrelatedHerb = makeIngredient({
  id: "ing-999",
  name_common: "Unrelated Herb",
  slug: "unrelated-herb",
  category: "extract",
  benefits: ["Mood support"],
  compounds: [{ name: "Unique Compound", description: "Standalone compound" }],
  traditions: [{ name: "Unique Tradition", description: "Standalone tradition" }],
});

describe("synthesizeLocal", () => {
  const baseQuery: SynthesizerQuery = {
    ingredient_ids: [],
    edition: "herbal",
  };

  it("preserves tag-match output for strong pairings", () => {
    const result = synthesizeLocal(
      { ...baseQuery, ingredient_ids: ["ing-001", "ing-002"] },
      [seaMoss, burdockRoot]
    );

    expect(result.generated_by).toBe("tag_engine");
    expect(result.title).toContain("Sea Moss");
    expect(result.sections.some((section) => section.heading === "Synergy Analysis")).toBe(true);
  });

  it("returns an exploratory synthesis for low-overlap combinations", () => {
    const result = synthesizeLocal(
      {
        ...baseQuery,
        ingredient_ids: ["ing-001", "ing-999"],
        output_preference: "comprehensive",
      },
      [seaMoss, unrelatedHerb]
    );

    expect(result.tier).toBe(2);
    expect(result.sections.some((section) => section.heading === "Compatibility Overview")).toBe(true);
    expect(result.sections.some((section) => section.type === "protocol")).toBe(true);
    expect(result.content).toContain("exploratory synthesis");
  });

  it("carries ingredient contraindications into fallback output", () => {
    const result = synthesizeLocal(
      {
        ...baseQuery,
        ingredient_ids: ["ing-003", "ing-999"],
        output_preference: "recipe",
      },
      [elderberry, unrelatedHerb]
    );

    expect(result.contraindication_flags.some((flag) => flag.ingredient_name === "Elderberry")).toBe(true);
    const safetySection = result.sections.find((section) => section.type === "safety");
    expect(safetySection?.body).toContain("SEVERE");
  });
});

describe("createLocalCacheKey", () => {
  it("sorts ingredient ids so key order stays stable", () => {
    const left = createLocalCacheKey({
      ingredient_ids: ["ing-002", "ing-001"],
      edition: "herbal",
      output_preference: "recipe",
    });

    const right = createLocalCacheKey({
      ingredient_ids: ["ing-001", "ing-002"],
      edition: "herbal",
      output_preference: "recipe",
    });

    expect(left).toBe(right);
  });
});