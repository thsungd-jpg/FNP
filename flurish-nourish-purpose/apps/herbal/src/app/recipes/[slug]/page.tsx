import type { Metadata } from "next";
import { notFound } from "next/navigation";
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
    title: recipe.title,
    description: recipe.description ?? `${recipe.title} — a ${recipe.tradition ?? "herbal"} recipe`,
  };
}

export default function RecipeSlugPage({ params }: RecipePageProps) {
  const recipe = HERBAL_RECIPES.find((r) => r.slug === params.slug);
  if (!recipe) notFound();

  // Find related recipes by shared benefit_tags (exclude self)
  const related = HERBAL_RECIPES.filter(
    (r) =>
      r.slug !== recipe.slug &&
      r.benefit_tags.some((tag) => recipe.benefit_tags.includes(tag))
  )
    .sort(
      (a, b) =>
        b.benefit_tags.filter((t) => recipe.benefit_tags.includes(t)).length -
        a.benefit_tags.filter((t) => recipe.benefit_tags.includes(t)).length
    )
    .slice(0, 3);

  return <RecipeDetailView recipe={recipe} related={related} />;
}
