import { beforeEach, describe, expect, it } from "vitest";
import {
  formulationSearch,
  initFormulationSearch,
  initProduceSearch,
  produceSearch,
} from "../index";
import { ingredients as herbalIngredients } from "../../../../apps/herbal/src/data/ingredients";
import { HERBAL_RECIPES } from "../../../../apps/herbal/src/data/recipes";
import { produce } from "../../../../apps/herbal/src/data/produce";
import { ingredients as cosmetologyIngredients } from "../../../../apps/cosmetology/src/data/ingredients";
import {
  formulationSearchDocuments,
  hydrateFormulationSelections,
  presetFormulations,
} from "../../../../apps/cosmetology/src/data/formulations";

describe("produceSearch", () => {
  beforeEach(() => {
    initProduceSearch(produce);
  });

  it("matches produce by nutrient and culinary use", () => {
    const nutrientResults = produceSearch("lutein", 10);
    const useResults = produceSearch("smoothies", 10);

    expect(nutrientResults.some((result) => result.item.slug.startsWith("kale"))).toBe(true);
    expect(useResults.some((result) => result.item.slug.startsWith("spinach"))).toBe(true);
  });
});

describe("formulationSearch", () => {
  beforeEach(() => {
    initFormulationSearch(formulationSearchDocuments);
  });

  it("matches formulations by concern and product type", () => {
    const concernResults = formulationSearch("barrier repair", 10);
    const typeResults = formulationSearch("scalp tonic", 10);

    expect(concernResults[0]?.item.slug).toBe("rose-barrier-mist");
    expect(typeResults.some((result) => result.item.slug === "brahmi-scalp-tonic")).toBe(true);
  });
});

describe("expanded dataset integrity", () => {
  it("validates herbal counts and duplicate-safe identifiers", () => {
    expect(herbalIngredients).toHaveLength(500);
    expect(HERBAL_RECIPES).toHaveLength(210);
    expect(produce).toHaveLength(248);

    assertUnique(herbalIngredients.map((ingredient) => ingredient.id), "herbal ingredient ids");
    assertUnique(herbalIngredients.map((ingredient) => ingredient.slug), "herbal ingredient slugs");
    assertUnique(HERBAL_RECIPES.map((recipe) => recipe.slug), "herbal recipe slugs");
    assertUnique(produce.map((item) => item.id), "produce ids");
    assertUnique(produce.map((item) => item.slug), "produce slugs");

    for (const ingredient of herbalIngredients) {
      expect(ingredient.name_common.trim().length).toBeGreaterThan(0);
      expect(ingredient.slug.trim().length).toBeGreaterThan(0);
      expect(ingredient.category.trim().length).toBeGreaterThan(0);
    }

    for (const recipe of HERBAL_RECIPES) {
      expect(recipe.title.trim().length).toBeGreaterThan(0);
      expect(recipe.ingredients_detail.length).toBeGreaterThan(0);
      expect(recipe.instructions.length).toBeGreaterThan(0);
    }

    for (const item of produce) {
      expect(item.name.trim().length).toBeGreaterThan(0);
      expect(item.botanical_name.trim().length).toBeGreaterThan(0);
      expect(item.produce_group.trim().length).toBeGreaterThan(0);
      expect(item.best_uses.length).toBeGreaterThan(0);
      expect(item.key_nutrients.length).toBeGreaterThan(0);
    }
  });

  it("validates cosmetology counts, uniqueness, and preset integrity", () => {
    expect(cosmetologyIngredients).toHaveLength(518);
    expect(presetFormulations).toHaveLength(14);

    assertUnique(cosmetologyIngredients.map((ingredient) => ingredient.id), "cosmetology ingredient ids");
    assertUnique(cosmetologyIngredients.map((ingredient) => ingredient.slug), "cosmetology ingredient slugs");
    assertUnique(presetFormulations.map((preset) => preset.id), "formulation ids");
    assertUnique(presetFormulations.map((preset) => preset.slug), "formulation slugs");

    for (const ingredient of cosmetologyIngredients) {
      expect(ingredient.name_common.trim().length).toBeGreaterThan(0);
      expect(ingredient.slug.trim().length).toBeGreaterThan(0);
      expect(ingredient.category.trim().length).toBeGreaterThan(0);
    }

    for (const preset of presetFormulations) {
      expect(preset.title.trim().length).toBeGreaterThan(0);
      expect(preset.description.trim().length).toBeGreaterThan(0);
      expect(preset.product_type.trim().length).toBeGreaterThan(0);
      expect(preset.target_concern.trim().length).toBeGreaterThan(0);
      expect(preset.recipe.length).toBeGreaterThan(0);
      expect(preset.instructions.length).toBeGreaterThan(0);
      expect(preset.ingredient_ids).toHaveLength(preset.recipe.length);
      expect(Math.round(sumPercentages(preset.recipe))).toBe(100);
      expect(hydrateFormulationSelections(preset)).toHaveLength(preset.recipe.length);
    }
  });
});

function assertUnique(values: string[], label: string) {
  expect(new Set(values).size, `${label} should be unique`).toBe(values.length);
}

function sumPercentages(entries: Array<{ percentage: number }>) {
  return entries.reduce((total, entry) => total + entry.percentage, 0);
}