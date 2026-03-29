"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Badge, Card, CardContent, useViewMode } from "@fnp/ui";
import {
  ingredients as allIngredients,
  categories,
  skinTypes,
  hairTypes,
  concernTags,
  comedogenicRatings,
  categoryEmoji,
  type CosmetologyIngredient,
} from "../../data/ingredients";
import { IngredientSearch } from "../../components/ingredient-search";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function formatLabel(s: string) {
  return s
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

const comedogenicColor: Record<number, string> = {
  0: "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300",
  1: "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300",
  2: "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300",
  3: "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300",
  4: "bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/30 dark:text-orange-300",
  5: "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300",
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function IngredientsPage() {
  const [searchResults, setSearchResults] =
    useState<CosmetologyIngredient[]>(allIngredients);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeSkinType, setActiveSkinType] = useState<string | null>(null);
  const [activeHairType, setActiveHairType] = useState<string | null>(null);
  const [activeConcern, setActiveConcern] = useState<string | null>(null);
  const [activeComedogenic, setActiveComedogenic] = useState<number | null>(
    null
  );
  const { mode } = useViewMode();
  const isAdvancedMode = mode === "advanced";

  const filteredIngredients = useMemo(() => {
    return searchResults.filter((ingredient) => {
      if (activeCategory && ingredient.category !== activeCategory) return false;
      if (
        activeSkinType &&
        !(ingredient.cosmetology?.skin_types ?? []).includes(activeSkinType)
      )
        return false;
      if (
        activeHairType &&
        !(ingredient.cosmetology?.hair_types ?? []).includes(activeHairType)
      )
        return false;
      if (
        activeConcern &&
        !(ingredient.cosmetology?.concern_tags ?? []).includes(activeConcern)
      )
        return false;
      if (
        activeComedogenic !== null &&
        ingredient.cosmetology?.comedogenic_rating !== activeComedogenic
      )
        return false;
      return true;
    });
  }, [
    searchResults,
    activeCategory,
    activeSkinType,
    activeHairType,
    activeConcern,
    activeComedogenic,
  ]);

  const toggle = <T,>(
    setter: React.Dispatch<React.SetStateAction<T | null>>,
    value: T
  ) => {
    setter((prev) => (prev === value ? null : value));
  };

  const hasFilters =
    activeCategory ||
    activeSkinType ||
    activeHairType ||
    activeConcern ||
    activeComedogenic !== null;

  return (
    <main className="flex-1">
      {/* Header */}
      <section className="relative overflow-hidden px-6 pt-16 pb-12">
        <div className="absolute inset-0 bg-gradient-to-b from-plum-100/40 via-background to-background -z-10" />
        <div className="max-w-6xl mx-auto text-center space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-plum-600 hover:text-plum-800 dark:text-plum-400 dark:hover:text-plum-200 transition-colors mb-4"
          >
            ← Back to Home
          </Link>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-plum-800 dark:text-plum-200">
            Ingredient Database
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore {allIngredients.length} cosmetic ingredients — oils,
            butters, extracts, clays, waxes, essential oils, emulsifiers,
            surfactants, preservatives, and active ingredients.
          </p>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            {isAdvancedMode
              ? "Advanced mode surfaces formulation role, compatibility, usage-rate context, and fuller ingredient descriptions."
              : "Simple mode keeps ingredient cards shorter and easier to compare at a glance."}
          </p>
          <div className="pt-4">
            <IngredientSearch
              ingredients={allIngredients}
              onResults={setSearchResults}
            />
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="px-6 max-w-6xl mx-auto -mt-2 mb-8 space-y-4">
        {/* Category chips */}
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => toggle(setActiveCategory, cat)}
              className={`
                inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium
                border transition-all cursor-pointer
                ${
                  activeCategory === cat
                    ? "bg-plum-500 text-white border-plum-500 shadow-sm"
                    : "bg-background text-muted-foreground border-border hover:border-plum-300 hover:bg-plum-50 dark:hover:bg-plum-900/30"
                }
              `}
            >
              <span>{categoryEmoji[cat] ?? "🧴"}</span>
              <span className="capitalize">{cat.replace(/_/g, " ")}</span>
            </button>
          ))}
        </div>

        {/* Skin type chips */}
        <div className="flex flex-wrap gap-2 justify-center">
          <span className="text-xs text-muted-foreground self-center mr-1">
            Skin:
          </span>
          {skinTypes.map((type) => (
            <button
              key={type}
              onClick={() => toggle(setActiveSkinType, type)}
              className={`
                px-2.5 py-1 rounded-full text-xs font-medium border transition-all cursor-pointer
                ${
                  activeSkinType === type
                    ? "bg-rose-500 text-white border-rose-500"
                    : "bg-background text-muted-foreground border-border hover:border-rose-300 hover:bg-rose-50 dark:hover:bg-rose-900/20"
                }
              `}
            >
              {formatLabel(type)}
            </button>
          ))}
        </div>

        {/* Hair type chips */}
        <div className="flex flex-wrap gap-2 justify-center">
          <span className="text-xs text-muted-foreground self-center mr-1">
            Hair:
          </span>
          {hairTypes.map((type) => (
            <button
              key={type}
              onClick={() => toggle(setActiveHairType, type)}
              className={`
                px-2.5 py-1 rounded-full text-xs font-medium border transition-all cursor-pointer
                ${
                  activeHairType === type
                    ? "bg-champagne-500 text-white border-champagne-500"
                    : "bg-background text-muted-foreground border-border hover:border-champagne-300 hover:bg-champagne-50 dark:hover:bg-champagne-900/20"
                }
              `}
            >
              {formatLabel(type)}
            </button>
          ))}
        </div>

        {/* Concern chips */}
        {concernTags.length > 0 && (
          <div className="max-w-4xl mx-auto">
            <details className="group">
              <summary className="text-xs text-muted-foreground cursor-pointer text-center hover:text-foreground transition-colors">
                Filter by concern{" "}
                <span className="group-open:rotate-180 inline-block transition-transform">
                  ▾
                </span>
              </summary>
              <div className="flex flex-wrap gap-2 justify-center pt-3">
                {concernTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => toggle(setActiveConcern, tag)}
                    className={`
                      px-2.5 py-1 rounded-full text-xs font-medium border transition-all cursor-pointer
                      ${
                        activeConcern === tag
                          ? "bg-plum-700 text-white border-plum-700"
                          : "bg-background text-muted-foreground border-border hover:border-plum-300 hover:bg-plum-50 dark:hover:bg-plum-900/20"
                      }
                    `}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </details>
          </div>
        )}

        {/* Comedogenic rating chips */}
        <div className="flex flex-wrap gap-2 justify-center">
          <span className="text-xs text-muted-foreground self-center mr-1">
            Comedogenic:
          </span>
          {comedogenicRatings.map((rating) => (
            <button
              key={rating}
              onClick={() => toggle(setActiveComedogenic, rating as number)}
              className={`
                px-2.5 py-1 rounded-full text-xs font-medium border transition-all cursor-pointer
                ${
                  activeComedogenic === rating
                    ? `${comedogenicColor[rating]} font-bold`
                    : "bg-background text-muted-foreground border-border hover:border-plum-300"
                }
              `}
            >
              {rating}/5
            </button>
          ))}
        </div>

        {/* Clear filters */}
        {hasFilters && (
          <div className="text-center">
            <button
              onClick={() => {
                setActiveCategory(null);
                setActiveSkinType(null);
                setActiveHairType(null);
                setActiveConcern(null);
                setActiveComedogenic(null);
              }}
              className="text-xs text-plum-600 hover:text-plum-800 dark:text-plum-400 dark:hover:text-plum-200 underline transition-colors"
            >
              Clear all filters
            </button>
          </div>
        )}
      </section>

      {/* Results Count */}
      <section className="px-6 max-w-6xl mx-auto mb-6">
        <p className="text-sm text-muted-foreground">
          Showing{" "}
          <strong>{filteredIngredients.length}</strong> ingredient
          {filteredIngredients.length !== 1 ? "s" : ""}
          {activeCategory && (
            <span>
              {" "}
              in{" "}
              <strong className="capitalize">
                {activeCategory.replace(/_/g, " ")}
              </strong>
            </span>
          )}
          {activeSkinType && (
            <span>
              {" "}
              • <strong>{formatLabel(activeSkinType)} skin</strong>
            </span>
          )}
          {activeHairType && (
            <span>
              {" "}
              • <strong>{formatLabel(activeHairType)} hair</strong>
            </span>
          )}
          {activeConcern && (
            <span>
              {" "}
              • <strong>{activeConcern}</strong>
            </span>
          )}
          {activeComedogenic !== null && (
            <span>
              {" "}
              • Comedogenic <strong>{activeComedogenic}/5</strong>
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
            <p className="text-sm mt-1">
              Try a different search term or remove filters.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredIngredients.map((ingredient) => (
              <Link
                key={ingredient.id}
                href={`/ingredients/${ingredient.slug}/profile`}
              >
                <Card className="group h-full hover:shadow-md hover:border-plum-300 dark:hover:border-plum-700 transition-all cursor-pointer">
                  <CardContent className="p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">
                        {categoryEmoji[ingredient.category] ?? "🧴"}
                      </span>
                      {ingredient.cosmetology?.comedogenic_rating !==
                        undefined && (
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full border font-medium ${
                            comedogenicColor[
                              ingredient.cosmetology.comedogenic_rating
                            ] ?? ""
                          }`}
                        >
                          {ingredient.cosmetology.comedogenic_rating}/5
                        </span>
                      )}
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-semibold text-foreground group-hover:text-plum-700 dark:group-hover:text-plum-300 transition-colors leading-snug">
                        {ingredient.name_common}
                      </h3>
                      {ingredient.cosmetology?.inci_name && (
                        <p className="text-xs font-mono text-muted-foreground mt-0.5 truncate">
                          {ingredient.cosmetology.inci_name}
                        </p>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {buildCosmetologyPreview(ingredient, isAdvancedMode)}
                    </p>
                    {ingredient.benefits &&
                      ingredient.benefits.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {ingredient.benefits.slice(0, 3).map((b) => (
                            <Badge
                              key={b}
                              variant="secondary"
                              className="text-[10px] px-1.5 py-0"
                            >
                              {b}
                            </Badge>
                          ))}
                          {ingredient.benefits.length > 3 && (
                            <Badge
                              variant="secondary"
                              className="text-[10px] px-1.5 py-0"
                            >
                              +{ingredient.benefits.length - 3}
                            </Badge>
                          )}
                        </div>
                      )}
                    {ingredient.cosmetology?.phase && (
                      <p className="text-xs text-muted-foreground capitalize">
                        {ingredient.cosmetology.phase.replace(/_/g, " ")}
                      </p>
                    )}
                    {isAdvancedMode && (
                      <div className="space-y-1 text-xs text-muted-foreground">
                        {ingredient.cosmetology?.skin_types && ingredient.cosmetology.skin_types.length > 0 && (
                          <p><span className="font-medium text-foreground">Skin:</span> {ingredient.cosmetology.skin_types.slice(0, 3).map(formatLabel).join(", ")}</p>
                        )}
                        {ingredient.cosmetology?.hair_types && ingredient.cosmetology.hair_types.length > 0 && (
                          <p><span className="font-medium text-foreground">Hair:</span> {ingredient.cosmetology.hair_types.slice(0, 3).map(formatLabel).join(", ")}</p>
                        )}
                        {ingredient.cosmetology?.formulation_typical_pct && (
                          <p><span className="font-medium text-foreground">Typical use:</span> {ingredient.cosmetology.formulation_typical_pct}</p>
                        )}
                      </div>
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
            &copy; {new Date().getFullYear()} FNP Cosmetology. For
            educational purposes — always patch test new ingredients.
          </p>
        </div>
      </footer>
    </main>
  );
}

function buildCosmetologyPreview(
  ingredient: CosmetologyIngredient,
  isAdvancedMode: boolean
) {
  const description = ingredient.description ?? "";

  if (isAdvancedMode) {
    return description || `${ingredient.name_common} is cataloged as a ${formatLabel(ingredient.category)} ingredient.`;
  }

  const firstSentence = description.split(".")[0]?.trim();
  if (firstSentence) {
    return `${firstSentence}.`;
  }

  return `${ingredient.name_common} is cataloged as a ${formatLabel(ingredient.category)} ingredient.`;
}
