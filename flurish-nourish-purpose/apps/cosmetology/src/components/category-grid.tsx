import Link from "next/link";
import { CategoryIcon, categoryIcons } from "@fnp/ui";
import {
  categories,
  getIngredientsByCategory,
} from "../data/ingredients";

export function CategoryGrid() {
  const categoryData = categories.map((cat) => ({
    name: cat,
    count: getIngredientsByCategory(cat).length,
  }));

  return (
    <section>
      <h2 className="font-heading text-3xl font-bold text-center md:text-left mb-4 text-plum-800 dark:text-plum-200">
        Browse by Category
      </h2>
      <p className="text-center md:text-left text-muted-foreground mb-12 max-w-xl">
        {categoryData.reduce((sum, c) => sum + c.count, 0)} ingredients across{" "}
        {categoryData.length} categories.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {categoryData.map(({ name, count }) => (
          <Link
            key={name}
            href={`/ingredients?category=${name}`}
            className="group flex flex-col items-center gap-3 rounded-xl border bg-card p-5 hover:shadow-md hover:border-plum-300 dark:hover:border-plum-700 transition-all"
          >
            <span className="group-hover:scale-110 transition-transform text-plum-600 dark:text-plum-400">
              <CategoryIcon category={name} className="size-8" />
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
