import Link from "next/link";
import { Badge } from "@wi-if/ui";
import {
  concernTags,
  getIngredientsByConcern,
  categoryEmoji,
} from "../data/ingredients";

export function FeaturedByConcern() {
  // Pick top 6 concerns by ingredient count
  const topConcerns = concernTags
    .map((tag) => ({
      tag,
      ingredients: getIngredientsByConcern(tag),
    }))
    .sort((a, b) => b.ingredients.length - a.ingredients.length)
    .slice(0, 6);

  return (
    <section className="px-6 py-20 max-w-6xl mx-auto">
      <h2 className="font-heading text-3xl font-bold text-center mb-4 text-plum-800 dark:text-plum-200">
        Ingredients by Concern
      </h2>
      <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
        Find the right ingredients for your specific skin and hair concerns.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {topConcerns.map(({ tag, ingredients: items }) => (
          <div
            key={tag}
            className="rounded-xl border bg-card p-6 space-y-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-semibold text-plum-700 dark:text-plum-300">
                {tag}
              </h3>
              <Badge variant="secondary" className="text-xs">
                {items.length} ingredient{items.length !== 1 ? "s" : ""}
              </Badge>
            </div>
            <div className="space-y-2">
              {items.slice(0, 3).map((item) => (
                <Link
                  key={item.id}
                  href={`/ingredients/${item.slug}/profile`}
                  className="flex items-center gap-2 text-sm hover:text-plum-600 dark:hover:text-plum-400 transition-colors"
                >
                  <span>{categoryEmoji[item.category] ?? "🧴"}</span>
                  <span>{item.name_common}</span>
                </Link>
              ))}
              {items.length > 3 && (
                <Link
                  href={`/ingredients?concern=${encodeURIComponent(tag)}`}
                  className="text-xs text-plum-500 hover:text-plum-700 dark:text-plum-400 dark:hover:text-plum-200 transition-colors"
                >
                  View all {items.length} →
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
