"use client";

import { useDeferredValue, useMemo, useState } from "react";
import type { HerbalRecipe, RecipeComplexity } from "@fnp/types";
import { RecipeCard, RecipeFilters } from "../../components/recipes";
import { ContentRailLayout } from "@fnp/ui";
import {
  matchesPrepTimeRange,
  type RecipePrepTimeRange,
} from "../../components/recipes/prep-time";

type RecipeData = Omit<HerbalRecipe, "id" | "created_at" | "updated_at">;

const TRADITION_SPOTLIGHTS: Array<{
  title: string;
  description: string;
  traditions: string[];
}> = [
  {
    title: "Africa",
    description: "West, East, and North African dishes plus broader African food-medicine threads.",
    traditions: ["West African", "East African", "North African", "African Food Medicine"],
  },
  {
    title: "Caribbean",
    description: "Island-rooted ital, mineral, and coconut-rich preparations with strong herbal crossover.",
    traditions: ["Caribbean", "Dr. Sebi", "Coastal Food Medicine"],
  },
  {
    title: "Americas",
    description: "Mexican, Central American, Andean, Brazilian, Native American, and South American plant-based traditions.",
    traditions: ["Mexican", "Central American", "Andean", "Brazilian", "Native American", "South American", "American Eclectic"],
  },
  {
    title: "Asia",
    description: "South, Southeast, and East Asian kitchens alongside Ayurvedic and Traditional Chinese Medicine lineages.",
    traditions: ["South Asian", "Southeast Asian", "East Asian", "Traditional Chinese Medicine", "Ayurvedic", "Ayurveda", "Kitchen Ayurveda"],
  },
];

interface RecipesGridProps {
  featured: RecipeData[];
  all: RecipeData[];
  allBenefitTags: string[];
  allTraditions: string[];
  allSeasons: string[];
  totalCount: number;
}

interface ActiveFilters {
  benefit_tags: string[];
  tradition: string | null;
  complexity: RecipeComplexity[];
  prep_time_range: RecipePrepTimeRange | null;
  season: string | null;
}

export function RecipesGrid({
  featured: _featured,
  all,
  allBenefitTags,
  allTraditions,
  allSeasons,
  totalCount,
}: RecipesGridProps) {
  const [filters, setFilters] = useState<ActiveFilters>({
    benefit_tags: [],
    tradition: null,
    complexity: [],
    prep_time_range: null,
    season: null,
  });

  const [showFilters, setShowFilters] = useState(false);
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [spotlightTraditions, setSpotlightTraditions] = useState<string[]>([]);

  const setTraditionFilter = (tradition: string | null) => {
    setFilters((current) => ({
      ...current,
      tradition,
    }));
    setSpotlightTraditions([]);
  };

  const hasActiveFilters =
    query.trim().length > 0 ||
    filters.benefit_tags.length > 0 ||
    filters.tradition !== null ||
    spotlightTraditions.length > 0 ||
    filters.complexity.length > 0 ||
    filters.prep_time_range !== null ||
    filters.season !== null;

  const filtered = useMemo(() => {
    let result = all;
    const normalizedQuery = deferredQuery.trim().toLowerCase();

    if (normalizedQuery) {
      result = result.filter((recipe) => {
        const searchableText = [
          recipe.title,
          recipe.description,
          recipe.tradition,
          ...recipe.benefit_tags,
          ...recipe.season ?? [],
          ...recipe.ingredient_ids,
          ...recipe.ingredients_detail.flatMap((ingredient) => [
            ingredient.name,
            ingredient.amount,
            ingredient.unit,
            ingredient.preparation,
          ]),
          ...recipe.instructions.flatMap((step) => [step.instruction, step.tip]),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(normalizedQuery);
      });
    }

    if (filters.benefit_tags.length > 0) {
      result = result.filter((r) =>
        filters.benefit_tags.some((t) => r.benefit_tags.includes(t))
      );
    }

    if (filters.tradition) {
      result = result.filter((r) => r.tradition === filters.tradition);
    }

    if (spotlightTraditions.length > 0) {
      result = result.filter((r) =>
        r.tradition ? spotlightTraditions.includes(r.tradition) : false
      );
    }

    if (filters.complexity.length > 0) {
      result = result.filter((r) =>
        filters.complexity.includes(r.complexity)
      );
    }

    if (filters.prep_time_range !== null) {
      result = result.filter((r) =>
        matchesPrepTimeRange(r.prep_time_minutes, filters.prep_time_range)
      );
    }

    if (filters.season) {
      result = result.filter((r) =>
        r.season?.includes(filters.season!)
      );
    }

    return [...result].sort((left, right) => {
      return Number(right.featured) - Number(left.featured)
        || (right.community_saves ?? 0) - (left.community_saves ?? 0)
        || left.title.localeCompare(right.title);
    });
  }, [all, deferredQuery, filters, spotlightTraditions]);

  const filteredFeatured = useMemo(
    () => filtered.filter((r) => r.featured),
    [filtered]
  );

  const filteredRegular = useMemo(
    () => filtered.filter((r) => !r.featured),
    [filtered]
  );

  const spotlightCollections = useMemo(
    () =>
      TRADITION_SPOTLIGHTS.map((spotlight) => ({
        ...spotlight,
        recipes: all.filter((recipe) =>
          recipe.tradition ? spotlight.traditions.includes(recipe.tradition) : false
        ),
      })).filter((spotlight) => spotlight.recipes.length > 0),
    [all]
  );

  const activeFilterCount = [
    query.trim() ? 1 : 0,
    filters.benefit_tags.length,
    filters.tradition ? 1 : 0,
    spotlightTraditions.length > 0 ? 1 : 0,
    filters.complexity.length,
    filters.prep_time_range ? 1 : 0,
    filters.season ? 1 : 0,
  ].reduce((total, value) => total + value, 0);

  const railContent = (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="relative">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search recipes, traditions, benefits, or ingredients..."
            className="h-11 w-full rounded-lg border bg-background px-4 pr-14 text-sm outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          />
          <button
            type="button"
            aria-label="Toggle recipe filters"
            aria-expanded={showFilters}
            onClick={() => setShowFilters((current) => !current)}
            className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md border border-border/80 bg-card text-foreground transition-colors hover:bg-muted"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <rect x="1" y="3" width="14" height="1.5" rx="0.75" fill="currentColor" />
              <rect x="1" y="7.25" width="14" height="1.5" rx="0.75" fill="currentColor" />
              <rect x="1" y="11.5" width="14" height="1.5" rx="0.75" fill="currentColor" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3">
        {hasActiveFilters ? (
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
            {activeFilterCount}
          </span>
        ) : null}
        <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          {filtered.length} recipe{filtered.length !== 1 ? "s" : ""}
        </span>
      </div>

      {filters.tradition ? (
        <button
          onClick={() => setTraditionFilter(null)}
          className="w-full rounded-lg border border-border px-3 py-2 text-left text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
        >
          Clear tradition: {filters.tradition}
        </button>
      ) : null}

      {spotlightTraditions.length > 0 ? (
        <button
          onClick={() => setSpotlightTraditions([])}
          className="w-full rounded-lg border border-border px-3 py-2 text-left text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
        >
          Clear region filter
        </button>
      ) : null}

      {showFilters ? (
        <div className="rounded-xl border border-border bg-card p-4">
          <RecipeFilters
            allBenefitTags={allBenefitTags}
            allTraditions={allTraditions}
            allSeasons={allSeasons}
            onFilterChange={setFilters}
          />
        </div>
      ) : null}

      {!hasActiveFilters && spotlightCollections.length > 0 ? (
        <section className="space-y-3 rounded-2xl border border-border/80 bg-card/40 p-4">
          <div>
            <h3 className="font-heading text-base font-semibold text-foreground">
              Regional Spotlights
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Use regional clusters to jump into broader recipe lineages.
            </p>
          </div>
          <div className="space-y-3">
            {spotlightCollections.map((spotlight) => (
              <div
                key={spotlight.title}
                className="rounded-xl border border-border/70 bg-background/70 p-3"
              >
                <button
                  type="button"
                  onClick={() => {
                    const matchingTraditions = spotlight.traditions.filter(
                      (t) => all.some((r) => r.tradition === t)
                    );
                    setSpotlightTraditions(matchingTraditions);
                  }}
                  className="mb-2 flex w-full items-center justify-between gap-3 text-left transition-colors hover:text-primary"
                >
                  <h4 className="font-heading text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                    {spotlight.title}
                  </h4>
                  <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                    {spotlight.recipes.length}
                  </span>
                </button>
                <p className="mb-3 text-xs leading-relaxed text-muted-foreground">
                  {spotlight.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {spotlight.traditions
                    .filter((tradition) => all.some((recipe) => recipe.tradition === tradition))
                    .map((tradition) => (
                      <button
                        key={tradition}
                        onClick={() => setTraditionFilter(tradition)}
                        className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                      >
                        {tradition}
                      </button>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );

  return (
    <ContentRailLayout
      rail={railContent}
      railTitle="Recipe Navigator"
      railDescription="Filter the library, browse traditions, and jump into regional recipe clusters from a persistent left rail."
      mobileTabLabel="Recipes"
      railAriaLabel="Recipe navigation rail"
      railInnerClassName="md:top-20"
      contentClassName="space-y-8"
    >
      <section className="space-y-6 pt-1 text-center md:pt-2 md:text-left">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-herbal-800">
          Recipe Library
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground md:mx-0">
          Browse {totalCount} alkaline recipes, herbal protocols, and globally
          rooted plant-based dishes shaped by traditional food wisdom and
          modern nutritional science. Each recipe includes ingredient details,
          step-by-step instructions, and health-benefit context.
        </p>
      </section>

      {filteredFeatured.length > 0 ? (
        <section>
          <h2 className="mb-4 font-heading text-xl font-semibold text-foreground">
            Featured Recipes
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {filteredFeatured.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        </section>
      ) : null}

      {filteredRegular.length > 0 ? (
        <section>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <h2 className="font-heading text-xl font-semibold text-foreground">
              {hasActiveFilters ? "Matching Recipes" : "All Recipes"}
            </h2>
            {query.trim() ? (
              <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                Search: {query.trim()}
              </span>
            ) : null}
            {sortBy !== "featured" ? (
              <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                Sort: {formatSortLabel(sortBy)}
              </span>
            ) : null}
            {filters.tradition ? (
              <button
                onClick={() => setTraditionFilter(null)}
                className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                Clear tradition: {filters.tradition}
              </button>
            ) : null}
          </div>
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
            Try a broader search term or remove some filters to discover more recipes.
          </p>
        </div>
      ) : null}
    </ContentRailLayout>
  );
}

function formatSortLabel(sortBy: RecipeSortOption) {
  switch (sortBy) {
    case "title":
      return "Title A-Z";
    case "quickest":
      return "Quickest Prep";
    case "longest":
      return "Longest Prep";
    default:
      return "Featured First";
  }
}
