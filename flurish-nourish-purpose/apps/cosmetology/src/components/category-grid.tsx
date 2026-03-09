import Link from "next/link";
import {
  categories,
  categoryEmoji,
  getIngredientsByCategory,
} from "../data/ingredients";

export function CategoryGrid() {
  const categoryData = categories.map((cat) => ({
    name: cat,
    emoji: categoryEmoji[cat] ?? "🧴",
    count: getIngredientsByCategory(cat).length,
  }));

  return (
    <section className="px-6 py-20 max-w-6xl mx-auto">
      <h2 className="font-heading text-3xl font-bold text-center mb-4 text-plum-800 dark:text-plum-200">
        Browse by Category
      </h2>
      <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
        {categoryData.reduce((sum, c) => sum + c.count, 0)} ingredients across{" "}
        {categoryData.length} categories.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {categoryData.map(({ name, emoji, count }) => (
          <Link
            key={name}
            href={`/ingredients?category=${name}`}
            className="group flex flex-col items-center gap-3 rounded-xl border bg-card p-5 hover:shadow-md hover:border-plum-300 dark:hover:border-plum-700 transition-all"
          >
            <span className="text-4xl group-hover:scale-110 transition-transform">
              {emoji}
            </span>
            <div className="text-center">
              <p className="font-heading text-sm font-semibold capitalize text-foreground group-hover:text-plum-700 dark:group-hover:text-plum-300 transition-colors">
                {name.replace(/_/g, " ")}
              </p>
              <p className="text-xs text-muted-foreground">
                {count} ingredient{count !== 1 ? "s" : ""}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
