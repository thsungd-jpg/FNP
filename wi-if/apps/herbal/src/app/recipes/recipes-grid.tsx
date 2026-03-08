"use client";

import { useState, useMemo } from "react";
import type { HerbalRecipe, RecipeComplexity } from "@wi-if/types";
import { RecipeCard, RecipeFilters } from "../../components/recipes";

type RecipeData = Omit<HerbalRecipe, "id" | "created_at" | "updated_at">;

interface RecipesGridProps {
  featured: RecipeData[];
  all: RecipeData[];
  allBenefitTags: string[];
  allTraditions: string[];
  allSeasons: string[];
}

interface ActiveFilters {
  benefit_tags: string[];
  tradition: string | null;
  complexity: RecipeComplexity[];
  prep_time_max: number | null;
  season: string | null;
}

export function RecipesGrid({
  featured: _featured,
  all,
  allBenefitTags,
  allTraditions,
  allSeasons,
}: RecipesGridProps) {
  const [filters, setFilters] = useState<ActiveFilters>({
    benefit_tags: [],
    tradition: null,
    complexity: [],
    prep_time_max: null,
    season: null,
  });

  const [showFilters, setShowFilters] = useState(false);

  const hasActiveFilters =
    filters.benefit_tags.length > 0 ||
    filters.tradition !== null ||
    filters.complexity.length > 0 ||
    filters.prep_time_max !== null ||
    filters.season !== null;

  const filtered = useMemo(() => {
    let result = all;

    if (filters.benefit_tags.length > 0) {
      result = result.filter((r) =>
        filters.benefit_tags.some((t) => r.benefit_tags.includes(t))
      );
    }

    if (filters.tradition) {
      result = result.filter((r) => r.tradition === filters.tradition);
    }

    if (filters.complexity.length > 0) {
      result = result.filter((r) =>
        filters.complexity.includes(r.complexity)
      );
    }

    if (filters.prep_time_max !== null) {
      result = result.filter(
        (r) => (r.prep_time_minutes ?? 999) <= filters.prep_time_max!
      );
    }

    if (filters.season) {
      result = result.filter((r) =>
        r.season?.includes(filters.season!)
      );
    }

    return result;
  }, [all, filters]);

  const filteredFeatured = useMemo(
    () => filtered.filter((r) => r.featured),
    [filtered]
  );

  const filteredRegular = useMemo(
    () => filtered.filter((r) => !r.featured),
    [filtered]
  );

  return (
    <div>
      {/* Filter toggle */}
      <div className="mb-6 flex items-center gap-3">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75"
            />
          </svg>
          Filters
          {hasActiveFilters && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
              {[
                filters.benefit_tags.length,
                filters.tradition ? 1 : 0,
                filters.complexity.length,
                filters.prep_time_max ? 1 : 0,
                filters.season ? 1 : 0,
              ].reduce((a, b) => a + b, 0)}
            </span>
          )}
        </button>

        <span className="text-sm text-muted-foreground">
          {filtered.length} recipe{filtered.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Filter panel */}
      {showFilters && (
        <div className="mb-8 rounded-xl border border-border bg-card p-5">
          <RecipeFilters
            allBenefitTags={allBenefitTags}
            allTraditions={allTraditions}
            allSeasons={allSeasons}
            onFilterChange={setFilters}
          />
        </div>
      )}

      {/* Featured section */}
      {filteredFeatured.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 font-heading text-xl font-semibold text-foreground">
            Featured Recipes
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {filteredFeatured.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        </section>
      )}

      {/* All recipes */}
      {filteredRegular.length > 0 ? (
        <section>
          <h2 className="mb-4 font-heading text-xl font-semibold text-foreground">
            {hasActiveFilters ? "Matching Recipes" : "All Recipes"}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRegular.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        </section>
      ) : filteredFeatured.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-3 text-4xl">🍵</div>
          <h3 className="text-lg font-semibold text-foreground">
            No recipes match your filters
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Try expanding your criteria to discover more recipes.
          </p>
        </div>
      ) : null}
    </div>
  );
}
