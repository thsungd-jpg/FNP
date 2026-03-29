"use client";

import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Ingredient } from "@fnp/types";
import { Badge, Breadcrumbs, Card, CardContent, CategoryIcon, ContentRailLayout, Dialog, DialogContent, DialogDescription, DialogTitle, useViewMode } from "@fnp/ui";
import { BotanicalImage } from "../../components/botanical-image";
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
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);
  const { mode } = useViewMode();
  const isAdvancedMode = mode === "advanced";
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    category: true,
    alkaline: true,
    region: true,
  });
  const toggleSection = (key: string) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  const regions = useMemo(() => {
    const allRegions = allIngredients.flatMap((ingredient) =>
      ingredient.geographic_origin ?? []
    );
    return [...new Set(allRegions)].sort((a, b) => a.localeCompare(b));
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
        activeRegion &&
        !(ingredient.geographic_origin ?? []).includes(activeRegion)
      ) {
        return false;
      }

      return true;
    });
  }, [searchResults, activeCategory, activeAlkalineRating, activeRegion]);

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

  const clearFilters = () => {
    setActiveCategory(null);
    setActiveAlkalineRating(null);
    setActiveRegion(null);
  };

  const hasActiveFilters =
    activeCategory !== null ||
    activeAlkalineRating !== null ||
    activeRegion !== null;

  const railContent = (
    <div className="space-y-6">
      <section className="space-y-3 rounded-2xl border border-border/80 bg-card/40 p-4">
        <h3 className="font-heading text-base font-semibold text-foreground">
          Search Ingredients
        </h3>
        <div className="relative">
          <IngredientSearch
            ingredients={allIngredients}
            onResults={setSearchResults}
            actionSlot={(
              <button
                type="button"
                aria-label="Toggle ingredient filters"
                aria-expanded={showFilterMenu}
                onClick={() => setShowFilterMenu((current) => !current)}
                className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-herbal-200 bg-background text-foreground transition-colors hover:bg-muted"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <rect x="1" y="3" width="14" height="1.5" rx="0.75" fill="currentColor" />
                  <rect x="1" y="7.25" width="14" height="1.5" rx="0.75" fill="currentColor" />
                  <rect x="1" y="11.5" width="14" height="1.5" rx="0.75" fill="currentColor" />
                </svg>
              </button>
            )}
          />

          {showFilterMenu ? (
            <div className="mt-3 space-y-3 rounded-xl border border-border bg-background/95 p-3 shadow-sm backdrop-blur-sm">
              <section className="space-y-2">
                <button
                  type="button"
                  onClick={() => toggleSection("category")}
                  className="flex w-full items-center justify-between text-left"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Categories</span>
                  <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${openSections.category ? "rotate-180" : ""}`} />
                </button>
                {openSections.category ? (
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        type="button"
                        onClick={() => handleCategoryToggle(category)}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                          activeCategory === category
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {category.replace(/_/g, " ")}
                      </button>
                    ))}
                  </div>
                ) : null}
              </section>

              <section className="space-y-2">
                <button
                  type="button"
                  onClick={() => toggleSection("alkaline")}
                  className="flex w-full items-center justify-between text-left"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Alkaline Rating</span>
                  <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${openSections.alkaline ? "rotate-180" : ""}`} />
                </button>
                {openSections.alkaline ? (
                  <div className="flex flex-wrap gap-2">
                    {alkalineRatings.map((rating) => (
                      <button
                        key={rating}
                        type="button"
                        onClick={() => handleAlkalineToggle(rating)}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                          activeAlkalineRating === rating
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {ratingLabel(rating)}
                      </button>
                    ))}
                  </div>
                ) : null}
              </section>

              <section className="space-y-2">
                <button
                  type="button"
                  onClick={() => toggleSection("region")}
                  className="flex w-full items-center justify-between text-left"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Regions</span>
                  <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${openSections.region ? "rotate-180" : ""}`} />
                </button>
                {openSections.region ? (
                  <div className="flex flex-wrap gap-2">
                    {regions.map((region) => (
                      <button
                        key={region}
                        type="button"
                        onClick={() => setActiveRegion((current) => (current === region ? null : region))}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                          activeRegion === region
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {region}
                      </button>
                    ))}
                  </div>
                ) : null}
              </section>
            </div>
          ) : null}
        </div>
        {hasActiveFilters ? (
          <button
            type="button"
            onClick={clearFilters}
            className="w-full rounded-lg border border-border px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            Clear active filters
          </button>
        ) : null}
      </section>
    </div>
  );

  return (
    <main className="readable-text-glow flex-1">
      <section className="relative overflow-hidden px-6 pb-24 pt-6 md:pt-8">
        <div className="absolute inset-0 bg-gradient-to-b from-herbal-100/40 via-background to-background -z-10" />
        <div className="mx-auto max-w-[100rem]">
          <ContentRailLayout
            rail={railContent}
            mobileTabLabel="Ingredients"
            railAriaLabel="Ingredient navigation rail"
            railInnerClassName="md:top-20"
            contentClassName="space-y-8"
            wrapUnder
          >
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Ingredients" }]} className="mb-4" />
            <section className="space-y-6 pt-1 text-center md:pt-2 md:text-left">
              <h1 className="font-heading text-4xl font-bold text-herbal-800 md:text-5xl">
                Ingredient Encyclopedia
              </h1>
            </section>

            <section>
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
                {activeRegion && (
                  <span>
                    {" "}• <strong>{activeRegion}</strong>
                  </span>
                )}
              </p>
            </section>

            <section>
              {filteredIngredients.length === 0 ? (
                <div className="text-center py-16 text-muted-foreground">
                  <p className="text-4xl mb-4">🔍</p>
                  <p className="text-lg font-medium">No ingredients found</p>
                  <p className="text-sm mt-1">Try a different search term or remove filters.</p>
                </div>
              ) : (
                <div className="mt-8 grid grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] gap-5 overflow-hidden">
                  {filteredIngredients.map((ingredient) => (
                    <button
                      key={ingredient.id}
                      type="button"
                      onClick={() => setSelectedIngredient(ingredient)}
                      className="block h-full text-left"
                      aria-haspopup="dialog"
                      aria-label={`Open ${ingredient.name_common} preview`}
                    >
                      <Card className="group h-full w-full hover:shadow-md hover:border-herbal-300 transition-all cursor-pointer overflow-hidden">
                        <div className="relative w-full aspect-square bg-herbal-50/50 dark:bg-herbal-900/20">
                          <BotanicalImage
                            src={getIngredientImagePath(ingredient)}
                            alt={`Botanical sketch of ${ingredient.name_common}`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-amber-50/35 via-transparent via-45% to-herbal-900/30" />
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-herbal-950/35 via-herbal-800/10 to-transparent" />
                        </div>
                        <CardContent className="p-4 space-y-2 h-44 overflow-hidden">
                    {/* Top row: category + rating */}
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="capitalize text-[10px]">
                        {ingredient.category.replace(/_/g, " ")}
                      </Badge>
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
                      <h3 className="font-heading text-sm font-semibold text-foreground group-hover:text-herbal-700 transition-colors leading-snug">
                        {ingredient.name_common}
                      </h3>
                      {ingredient.name_scientific && (
                        <p className="text-[11px] italic text-muted-foreground mt-0.5">
                          {ingredient.name_scientific}
                        </p>
                      )}
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                      {buildHerbalIngredientPreview(ingredient, isAdvancedMode)}
                    </p>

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

                    <p className="text-xs font-medium text-herbal-700">Open quick view →</p>

                    {isAdvancedMode && (
                      <div className="space-y-1 text-xs text-muted-foreground">
                        {ingredient.plant_family && (
                          <p><span className="font-medium text-foreground">Family:</span> {ingredient.plant_family}</p>
                        )}
                        {ingredient.geographic_origin && ingredient.geographic_origin.length > 0 && (
                          <p><span className="font-medium text-foreground">Origin:</span> {ingredient.geographic_origin.slice(0, 3).join(", ")}</p>
                        )}
                        {ingredient.traditions && ingredient.traditions.length > 0 && (
                          <p><span className="font-medium text-foreground">Traditions:</span> {ingredient.traditions.slice(0, 2).map((tradition) => tradition.name).join(", ")}</p>
                        )}
                      </div>
                    )}
                        </CardContent>
                      </Card>
                    </button>
                  ))}
                </div>
              )}
            </section>
          </ContentRailLayout>
        </div>
      </section>

      <Dialog open={Boolean(selectedIngredient)} onOpenChange={(open) => !open && setSelectedIngredient(null)}>
        {selectedIngredient && (
          <DialogContent className="w-[min(96vw,1440px)] max-w-[1440px] gap-0 overflow-hidden border-white/20 bg-slate-900/95 p-0 text-white shadow-[0_30px_90px_rgba(15,23,42,0.45)] backdrop-blur-2xl">
            <div className="flex max-h-[88vh]">
              <div className="relative hidden w-[42%] shrink-0 md:block">
                <BotanicalImage
                  src={getIngredientImagePath(selectedIngredient)}
                  alt={`Botanical sketch of ${selectedIngredient.name_common}`}
                  fill
                  className="object-cover"
                  sizes="600px"
                  priority
                />
              </div>
              <div className="flex-1 overflow-y-auto px-3 py-3 md:px-4 md:py-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                <div className="grid items-stretch gap-2 lg:grid-cols-[minmax(0,1.08fr)_minmax(320px,0.9fr)] xl:grid-cols-[minmax(0,1.04fr)_minmax(360px,0.92fr)]">
                  <div className="min-w-0 space-y-2">
                    <div className="min-w-0 rounded-[1.5rem] border border-white/15 bg-white/10 p-3 backdrop-blur-md shadow-[0_18px_50px_rgba(15,23,42,0.28)] md:p-4">
                      <DialogTitle className="font-heading text-xl font-semibold text-white md:text-2xl">
                        {selectedIngredient.name_common}
                      </DialogTitle>
                      {selectedIngredient.name_scientific && (
                        <p className="mt-1 break-words text-xs italic text-white/80 md:text-sm">{selectedIngredient.name_scientific}</p>
                      )}
                      <DialogDescription className="mt-2 max-w-2xl break-words text-xs leading-relaxed text-white/78 md:text-sm">
                        {selectedIngredient.description ?? buildHerbalIngredientPreview(selectedIngredient, isAdvancedMode)}
                      </DialogDescription>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <Badge variant="outline" className="border-white/25 bg-white/10 capitalize text-white">
                          {selectedIngredient.category.replace(/_/g, " ")}
                        </Badge>
                        {selectedIngredient.alkaline_rating && (
                          <span
                            className={`text-xs px-2.5 py-1 rounded-full border font-medium ${ratingColor[selectedIngredient.alkaline_rating] ?? ""}`}
                          >
                            {ratingLabel(selectedIngredient.alkaline_rating)}
                          </span>
                        )}
                        {selectedIngredient.ph_value !== undefined && (
                          <Badge variant="outline" className="border-white/25 bg-white/10 text-white">
                            pH {selectedIngredient.ph_value.toFixed(1)}
                          </Badge>
                        )}
                      </div>
                    </div>

                    {selectedIngredient.benefits && selectedIngredient.benefits.length > 0 && (
                      <div className="min-w-0 rounded-[1.35rem] border border-white/15 bg-white/10 p-3 backdrop-blur-md shadow-[0_18px_50px_rgba(15,23,42,0.28)]">
                        <p className="text-[11px] uppercase tracking-[0.24em] text-white/60">Benefits</p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {selectedIngredient.benefits.slice(0, 8).map((benefit) => (
                            <Badge key={benefit} className="border-white/20 bg-white/12 text-white hover:bg-white/12">
                              {benefit}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {selectedIngredient.traditions && selectedIngredient.traditions.length > 0 && (
                      <div className="min-w-0 rounded-[1.35rem] border border-white/15 bg-white/10 p-3 backdrop-blur-md shadow-[0_18px_50px_rgba(15,23,42,0.28)]">
                        <p className="text-[11px] uppercase tracking-[0.24em] text-white/60">Healing Traditions</p>
                        <div className="mt-2 space-y-2 text-xs text-white/82">
                          {selectedIngredient.traditions.slice(0, 3).map((tradition) => (
                            <div key={tradition.name} className="min-w-0 rounded-[1.15rem] border border-white/12 bg-black/10 p-2.5">
                              <p className="break-words font-medium text-white">{tradition.name}</p>
                              <p className="mt-1 break-words text-white/72">{tradition.description}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 space-y-2">
                    <div className="min-w-0 rounded-[1.35rem] border border-white/15 bg-white/10 p-3 backdrop-blur-md shadow-[0_18px_50px_rgba(15,23,42,0.28)]">
                      <p className="text-[11px] uppercase tracking-[0.24em] text-white/60">Quick Facts</p>
                      <div className="mt-2 grid grid-cols-1 gap-2 text-sm text-white/82 sm:grid-cols-2 sm:auto-rows-fr lg:grid-cols-1 xl:grid-cols-2">
                        {selectedIngredient.plant_family && <GlassFact label="Family" value={selectedIngredient.plant_family} />}
                        {selectedIngredient.geographic_origin && selectedIngredient.geographic_origin.length > 0 && (
                          <GlassFact label="Origin" value={selectedIngredient.geographic_origin.join(", ")} />
                        )}
                        {selectedIngredient.physical_characteristics?.shape && selectedIngredient.physical_characteristics.shape.length > 0 && (
                          <GlassFact label="Shape" value={selectedIngredient.physical_characteristics.shape.join(", ")} />
                        )}
                        {selectedIngredient.compounds && selectedIngredient.compounds.length > 0 && (
                          <GlassFact label="Key compounds" value={selectedIngredient.compounds.slice(0, 3).map((compound) => compound.name).join(", ")} />
                        )}
                      </div>
                    </div>

                    {isAdvancedMode && selectedIngredient.contraindications && selectedIngredient.contraindications.length > 0 && (
                      <div className="min-w-0 rounded-[1.35rem] border border-white/15 bg-white/10 p-3 backdrop-blur-md shadow-[0_18px_50px_rgba(15,23,42,0.28)]">
                        <p className="text-[11px] uppercase tracking-[0.24em] text-white/60">Cautions</p>
                        <div className="mt-2 space-y-2 text-xs text-white/82">
                          {selectedIngredient.contraindications.slice(0, 2).map((contra, index) => (
                            <div key={`${contra.severity}-${index}`} className="min-w-0 rounded-[1.15rem] border border-amber-200/25 bg-black/10 p-2.5">
                              <p className="text-xs font-semibold uppercase tracking-wide text-amber-100/90">{contra.severity}</p>
                              <p className="mt-1 break-words text-white/75">{contra.description}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>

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

function buildHerbalIngredientPreview(
  ingredient: Ingredient,
  isAdvancedMode: boolean
) {
  if (ingredient.description) {
    return ingredient.description;
  }

  const benefits = ingredient.benefits?.slice(0, isAdvancedMode ? 3 : 2).join(", ");
  const traditions = ingredient.traditions?.slice(0, 2).map((tradition) => tradition.name).join(", ");

  if (isAdvancedMode) {
    return `${ingredient.name_common} is cataloged as a ${ingredient.category.replace(/_/g, " ")}${benefits ? ` with common use areas such as ${benefits}` : ""}${traditions ? `. It also appears in ${traditions}` : "."}`;
  }

  return `${ingredient.name_common} is a ${ingredient.category.replace(/_/g, " ")}${benefits ? ` often associated with ${benefits}` : ""}.`;
}

function getIngredientImagePath(ingredient: Pick<Ingredient, "slug"> & { artwork_url?: string | null }) {
  return ingredient.artwork_url ?? `/images/ingredients/${ingredient.slug.replace(/-/g, "_")}_sketch.png`;
}

function GlassFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex h-full min-h-[60px] min-w-0 flex-col justify-start rounded-[1.15rem] border border-white/12 bg-black/10 px-3 py-2.5 sm:min-h-[66px]">
      <p className="text-[10px] uppercase tracking-[0.22em] text-white/55">{label}</p>
      <p className="mt-0.5 break-words text-xs leading-relaxed text-white/84">{value}</p>
    </div>
  );
}
