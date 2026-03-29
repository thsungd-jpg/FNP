import type { Metadata } from "next";
import { Breadcrumbs } from "@fnp/ui";
import { HERBAL_RECIPES } from "../../data/recipes";
import { RecipesGrid } from "./recipes-grid";

export const metadata: Metadata = {
  title: "Recipe Library",
  description:
    "Alkaline recipes, herbal protocols, and globally rooted plant-based dishes — each grounded in traditional foodways and evidence-informed herbal science.",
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
    <main className="readable-text-glow flex-1">
      <section className="relative overflow-hidden px-6 pb-24 pt-6 md:pt-8">
        <div className="absolute inset-0 bg-gradient-to-b from-herbal-100/40 via-background to-background -z-10" />
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Recipes" }]} className="mb-6" />
          <RecipesGrid
            featured={featured}
            all={all}
            allBenefitTags={allBenefitTags}
            allTraditions={allTraditions}
            allSeasons={allSeasons}
            totalCount={all.length}
          />
        </div>
      </section>
    </main>
  );
}
