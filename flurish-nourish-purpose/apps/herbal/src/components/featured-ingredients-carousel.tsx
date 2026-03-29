import Link from "next/link";
import type { Ingredient } from "@fnp/types";
import { Badge } from "@fnp/ui";
import { BotanicalImage } from "./botanical-image";

type FeaturedIngredientsCarouselProps = {
  ingredients: Ingredient[];
};

export function FeaturedIngredientsCarousel({ ingredients }: FeaturedIngredientsCarouselProps) {
  return (
    <div className="space-y-5">
      <h2 className="font-heading text-3xl font-bold">Featured Ingredients</h2>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {ingredients.map((ingredient) => (
          <Link
            key={ingredient.id}
            href={`/ingredients/${ingredient.slug}`}
            className="rounded-2xl border border-border/50 bg-background/80 backdrop-blur-sm p-5 transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-xl hover:shadow-herbal-900/5 hover:border-herbal-200"
          >
            <div className="space-y-4">
              <div className="w-full aspect-square rounded-xl overflow-hidden bg-herbal-50/30 dark:bg-card relative">
                <BotanicalImage
                  src={ingredient.artwork_url ?? `/images/ingredients/${ingredient.slug.replace(/-/g, "_")}_sketch.png`}
                  alt={`${ingredient.name_common} botanical sketch`}
                  fill
                  className="object-cover mix-blend-multiply dark:mix-blend-lighten opacity-90 transition-transform duration-700 ease-out hover:scale-105"
                  sizes="300px"
                />
              </div>
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground capitalize">{ingredient.category.replace(/_/g, " ")}</p>
                {ingredient.alkaline_rating && (
                  <Badge variant="secondary" className="text-[11px]">
                    {ingredient.alkaline_rating.replace(/_/g, " ")}
                  </Badge>
                )}
              </div>
              <div>
                <p className="font-heading text-xl font-semibold text-herbal-800">{ingredient.name_common}</p>
                {ingredient.name_scientific && (
                  <p className="text-xs italic text-muted-foreground mt-1">{ingredient.name_scientific}</p>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                {ingredient.description ?? "Explore profile, traditions, benefits, and usage guidance."}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
