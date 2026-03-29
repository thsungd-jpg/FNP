import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs, TrackRecentlyViewed } from "@fnp/ui";
import { HERBAL_RECIPES } from "../../../data/recipes";
import { RecipeDetailView } from "./recipe-detail-view";

interface RecipePageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return HERBAL_RECIPES.map((r) => ({ slug: r.slug }));
}

export function generateMetadata({ params }: RecipePageProps): Metadata {
  const recipe = HERBAL_RECIPES.find((r) => r.slug === params.slug);
  if (!recipe) return { title: "Recipe Not Found" };

  return {
    title: `${recipe.title} - FNP Herbal Recipe Library`,
    description: recipe.description ?? `${recipe.title} — a ${recipe.tradition ?? "herbal"} recipe`,
  };
}

export default function RecipeSlugPage({ params }: RecipePageProps) {
  const recipe = HERBAL_RECIPES.find((r) => r.slug === params.slug);
  if (!recipe) notFound();

  const related = HERBAL_RECIPES.filter((candidate) => candidate.slug !== recipe.slug)
    .map((candidate) => ({
      candidate,
      score:
        candidate.benefit_tags.filter((tag) => recipe.benefit_tags.includes(tag)).length * 3 +
        (candidate.tradition === recipe.tradition ? 2 : 0) +
        (candidate.complexity === recipe.complexity ? 1 : 0) +
        (candidate.season?.filter((season) => recipe.season?.includes(season) ?? false).length ?? 0),
    }))
    .filter(({ score }) => score > 0)
    .sort((left, right) => right.score - left.score || left.candidate.title.localeCompare(right.candidate.title))
    .map(({ candidate }) => candidate)
    .slice(0, 3);

  return (
    <>
      <TrackRecentlyViewed
        slug={recipe.slug}
        name={recipe.title}
        edition="herbal"
        href={`/recipes/${recipe.slug}`}
      />
      <div className="max-w-4xl mx-auto px-6 pt-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Recipes", href: "/recipes" },
            { label: recipe.title },
          ]}
        />
      </div>
      <RecipeDetailView recipe={recipe} related={related} />
    </>
  );
}
