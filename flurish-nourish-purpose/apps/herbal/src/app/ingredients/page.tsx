"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Ingredient } from "@fnp/types";
import { Badge, Card, CardContent } from "@fnp/ui";
import { ingredients as allIngredients, alkalineRatings, categories } from "../../data/ingredients";
import { IngredientSearch } from "../../components/ingredient-search";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const ratingColor: Record<string, string> = {
  alkaline: "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800",
  mildly_alkaline: "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800",
  neutral: "bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-800/40 dark:text-gray-300 dark:border-gray-700",
  mildly_acidic: "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800",
  acidic: "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800",
};

const categoryEmoji: Record<string, string> = {
  herb: "🌿",
  root: "🫚",
  seed: "🌱",
  fruit: "🍇",
  fungus: "🍄",
  superfood: "🦠",
  oil: "🫒",
  mineral: "🪨",
  extract: "🧪",
  vegetable: "🥬",
};

function ratingLabel(r?: string) {
  if (!r) return "—";
  return r.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function IngredientsPage() {
  const [searchResults, setSearchResults] = useState<Ingredient[]>(allIngredients);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeAlkalineRating, setActiveAlkalineRating] = useState<string | null>(null);
  const [activeTradition, setActiveTradition] = useState<string | null>(null);

  const traditions = useMemo(() => {
    const allTraditions = allIngredients.flatMap((ingredient) =>
      (ingredient.traditions ?? []).map((tradition) => tradition.name)
    );
    return [...new Set(allTraditions)].sort((a, b) => a.localeCompare(b));
  }, []);

  const filteredIngredients = useMemo(() => {
    return searchResults.filter((ingredient) => {
      if (activeCategory && ingredient.category !== activeCategory) {
        return false;
      }

      if (activeAlkalineRating && ingredient.alkaline_rating !== activeAlkalineRating) {
        return false;
      }

      if (
        activeTradition &&
        !(ingredient.traditions ?? []).some((tradition) => tradition.name === activeTradition)
      ) {
        return false;
      }

      return true;
    });
  }, [searchResults, activeCategory, activeAlkalineRating, activeTradition]);

  const handleCategoryToggle = (cat: string) => {
    if (activeCategory === cat) {
      setActiveCategory(null);
    } else {
      setActiveCategory(cat);
    }
  };

  const handleAlkalineToggle = (rating: string) => {
    setActiveAlkalineRating((prev) => (prev === rating ? null : rating));
  };

  return (
    <main className="flex-1">
      {/* Header */}
      <section className="relative overflow-hidden px-6 pt-16 pb-12">
        <div className="absolute inset-0 bg-gradient-to-b from-herbal-100/40 via-background to-background -z-10" />
        <div className="max-w-6xl mx-auto text-center space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-herbal-600 hover:text-herbal-800 transition-colors mb-4"
          >
            ← Back to Home
          </Link>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-herbal-800">
            Ingredient Encyclopedia
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore {allIngredients.length} herbs, roots, seeds, and superfoods — sorted by tradition,
            science,&nbsp;and alkaline methodology.
          </p>

          {/* Search */}
          <div className="pt-4">
            <IngredientSearch ingredients={allIngredients} onResults={setSearchResults} />
          </div>
        </div>
      </section>

      {/* Category Chips */}
      <section className="px-6 max-w-6xl mx-auto -mt-2 mb-8 space-y-4">
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryToggle(cat)}
              className={`
                inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium
                border transition-all cursor-pointer
                ${
                  activeCategory === cat
                    ? "bg-herbal-500 text-white border-herbal-500 shadow-sm"
                    : "bg-background text-muted-foreground border-border hover:border-herbal-300 hover:bg-herbal-50 dark:hover:bg-herbal-900/30"
                }
              `}
            >
              <span>{categoryEmoji[cat] ?? "🌿"}</span>
              <span className="capitalize">{cat.replace(/_/g, " ")}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 justify-center">
          {alkalineRatings.map((rating) => (
            <button
              key={rating}
              onClick={() => handleAlkalineToggle(rating)}
              className={`
                inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium
                border transition-all cursor-pointer
                ${
                  activeAlkalineRating === rating
                    ? "bg-herbal-700 text-white border-herbal-700"
                    : "bg-background text-muted-foreground border-border hover:border-herbal-300 hover:bg-herbal-50 dark:hover:bg-herbal-900/30"
                }
              `}
            >
              {ratingLabel(rating)}
            </button>
          ))}
        </div>

        <div className="max-w-sm mx-auto">
          <label htmlFor="tradition-filter" className="sr-only">
            Filter by tradition
          </label>
          <select
            id="tradition-filter"
            value={activeTradition ?? ""}
            onChange={(event) => setActiveTradition(event.target.value || null)}
            className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="">All Traditions</option>
            {traditions.map((tradition) => (
              <option key={tradition} value={tradition}>
                {tradition}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Results Count */}
      <section className="px-6 max-w-6xl mx-auto mb-6">
        <p className="text-sm text-muted-foreground">
          Showing <strong>{filteredIngredients.length}</strong> ingredient
          {filteredIngredients.length !== 1 ? "s" : ""}
          {activeCategory && (
            <span>
              {" "}in <strong className="capitalize">{activeCategory.replace(/_/g, " ")}</strong>
            </span>
          )}
          {activeAlkalineRating && (
            <span>
              {" "}• <strong>{ratingLabel(activeAlkalineRating)}</strong>
            </span>
          )}
          {activeTradition && (
            <span>
              {" "}• <strong>{activeTradition}</strong>
            </span>
          )}
        </p>
      </section>

      {/* Grid */}
      <section className="px-6 pb-24 max-w-6xl mx-auto">
        {filteredIngredients.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-4xl mb-4">🔍</p>
            <p className="text-lg font-medium">No ingredients found</p>
            <p className="text-sm mt-1">Try a different search term or remove filters.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredIngredients.map((ingredient) => (
              <Link key={ingredient.id} href={`/ingredients/${ingredient.slug}`}>
                <Card className="group h-full hover:shadow-md hover:border-herbal-300 transition-all cursor-pointer">
                  <CardContent className="p-5 space-y-3">
                    {/* Top row: emoji + category */}
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">
                        {categoryEmoji[ingredient.category] ?? "🌿"}
                      </span>
                      {ingredient.alkaline_rating && (
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full border font-medium ${
                            ratingColor[ingredient.alkaline_rating] ?? ""
                          }`}
                        >
                          {ratingLabel(ingredient.alkaline_rating)}
                        </span>
                      )}
                    </div>

                    {/* Name */}
                    <div>
                      <h3 className="font-heading text-base font-semibold text-foreground group-hover:text-herbal-700 transition-colors leading-snug">
                        {ingredient.name_common}
                      </h3>
                      {ingredient.name_scientific && (
                        <p className="text-xs italic text-muted-foreground mt-0.5">
                          {ingredient.name_scientific}
                        </p>
                      )}
                    </div>

                    {/* Benefits preview */}
                    {ingredient.benefits && ingredient.benefits.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {ingredient.benefits.slice(0, 3).map((b) => (
                          <Badge key={b} variant="secondary" className="text-[10px] px-1.5 py-0">
                            {b}
                          </Badge>
                        ))}
                        {ingredient.benefits.length > 3 && (
                          <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                            +{ingredient.benefits.length - 3}
                          </Badge>
                        )}
                      </div>
                    )}

                    {/* pH */}
                    {ingredient.ph_value !== undefined && (
                      <p className="text-xs text-muted-foreground">
                        pH {ingredient.ph_value.toFixed(1)}
                      </p>
                    )}
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t px-6 py-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Flurish Nourish Purpose. Educational purposes only — not medical advice.
          </p>
        </div>
      </footer>
    </main>
  );
}
