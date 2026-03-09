import type { Metadata } from "next";
import { HERBAL_RECIPES } from "../../data/recipes";
import { RecipesGrid } from "./recipes-grid";

export const metadata: Metadata = {
  title: "Recipe Library",
  description:
    "Alkaline recipes, herbal protocols, and traditional remedies — each rooted in evidence-informed herbal science.",
};

export default function RecipesPage() {
  const featured = HERBAL_RECIPES.filter((r) => r.featured);
  const all = HERBAL_RECIPES;

  // Collect filter facets from static data
  const allBenefitTags = Array.from(
    new Set(HERBAL_RECIPES.flatMap((r) => r.benefit_tags))
  ).sort();

  const allTraditions = Array.from(
    new Set(HERBAL_RECIPES.map((r) => r.tradition).filter(Boolean) as string[])
  ).sort();

  const allSeasons = Array.from(
    new Set(HERBAL_RECIPES.flatMap((r) => r.season ?? []))
  ).sort();

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
          Recipe Library
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          Browse {all.length} alkaline recipes and herbal protocols crafted from
          traditional wisdom and modern nutritional science. Each recipe
          includes ingredient details, step-by-step instructions, and
          health-benefit context.
        </p>
      </div>

      <RecipesGrid
        featured={featured}
        all={all}
        allBenefitTags={allBenefitTags}
        allTraditions={allTraditions}
        allSeasons={allSeasons}
      />
    </main>
  );
}
