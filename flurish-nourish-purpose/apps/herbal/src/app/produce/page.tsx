"use client";

import { useEffect, useMemo, useState } from "react";
import { Badge, Breadcrumbs, Card, CardContent, ContentRailLayout, Dialog, DialogContent, DialogDescription, DialogTitle, useViewMode } from "@fnp/ui";
import { formatMeasurementRange, formatSizeMeasurements } from "@fnp/utils";
import { BotanicalImage } from "../../components/botanical-image";
import { produce as allProduce, produceGroups } from "../../data/produce";
import { ProduceTree } from "../../components/produce-tree";
import type { ProduceCompendiumEntry } from "../../data/produce-compendium";
import { getColorSwatches } from "./color-swatches";

const ratingColor: Record<string, string> = {
  alkaline: "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800",
  mildly_alkaline: "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800",
  neutral: "bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-800/40 dark:text-gray-300 dark:border-gray-700",
  mildly_acidic: "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800",
  acidic: "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800",
};

const scarcityLabel: Record<string, string> = {
  common: "Common",
  moderate: "Moderate",
  rare: "Rare",
  very_rare: "Very Rare",
};

const scarcityColor: Record<string, string> = {
  common: "text-green-700 dark:text-green-400",
  moderate: "text-amber-700 dark:text-amber-400",
  rare: "text-orange-700 dark:text-orange-400",
  very_rare: "text-red-700 dark:text-red-400",
};

export default function ProducePage() {
  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [showGroupMenu, setShowGroupMenu] = useState(false);
  const [compendiumIndex, setCompendiumIndex] = useState<Map<string, ProduceCompendiumEntry> | null>(null);
  const [selectedProduce, setSelectedProduce] = useState<(typeof allProduce)[number] | null>(null);
  const { mode } = useViewMode();
  const isAdvancedMode = mode === "advanced";

  useEffect(() => {
    if (compendiumIndex || (!isAdvancedMode && !query.trim() && !selectedProduce)) {
      return;
    }

    let isCancelled = false;

    import("../../data/produce-compendium").then((module) => {
      if (!isCancelled) {
        setCompendiumIndex(module.produceCompendiumIndex);
      }
    });

    return () => {
      isCancelled = true;
    };
  }, [compendiumIndex, isAdvancedMode, query, selectedProduce]);

  const filteredProduce = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return allProduce.filter((item) => {
      if (activeGroup && item.produce_group !== activeGroup) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      const compendiumEntry = compendiumIndex?.get(item.slug);

      return [
        item.name,
        item.botanical_name,
        item.produce_group,
        item.color,
        item.origin,
        ...item.physical_characteristics.shape,
        ...item.physical_characteristics.colors,
        ...item.best_uses,
        ...item.key_nutrients,
        compendiumEntry?.entry_overview.abstract,
        compendiumEntry?.taxonomy.broad_family,
        compendiumEntry?.classification.alkaline_context,
        compendiumEntry?.seasonality.seasonality_narrative,
        compendiumEntry?.seasonality.procurement_posture,
        compendiumEntry?.sensory_profile.flavor,
        compendiumEntry?.sensory_profile.ripeness_or_cooking_arc,
        compendiumEntry?.nutrition_profile.interpretive_narrative,
        ...(compendiumEntry?.nutrition_profile.likely_support_areas ?? []),
        ...(compendiumEntry?.culinary_intelligence.expanded_uses ?? []),
        ...(compendiumEntry?.culinary_intelligence.pairing_affinities ?? []),
        compendiumEntry?.culinary_intelligence.kitchen_strategy,
        compendiumEntry?.origin_and_context.origin_narrative,
        compendiumEntry?.wellness_context.food_strategy_reading,
        ...(compendiumEntry?.wellness_context.cautions ?? []),
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [activeGroup, compendiumIndex, query]);

  const railContent = (
    <div className="space-y-6">
      <section className="space-y-3 rounded-2xl border border-border/80 bg-card/40 p-4">
        <h3 className="font-heading text-base font-semibold text-foreground">
          Search Produce
        </h3>
        <div className="relative">
          <div className="relative">
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search produce, nutrients, or best uses…"
              className="h-11 w-full rounded-lg border bg-background px-4 pr-14 text-sm outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
            <button
              type="button"
              aria-label="Toggle produce group filters"
              aria-expanded={showGroupMenu}
              onClick={() => setShowGroupMenu((current) => !current)}
              className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md border border-border/80 bg-card text-foreground transition-colors hover:bg-muted"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="1" y="3" width="14" height="1.5" rx="0.75" fill="currentColor" />
                <rect x="1" y="7.25" width="14" height="1.5" rx="0.75" fill="currentColor" />
                <rect x="1" y="11.5" width="14" height="1.5" rx="0.75" fill="currentColor" />
              </svg>
            </button>
          </div>

          {showGroupMenu ? (
            <div className="mt-3 rounded-xl border border-border bg-background/95 p-3 shadow-sm backdrop-blur-sm">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Produce Groups
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveGroup(null);
                    setShowGroupMenu(false);
                  }}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    activeGroup === null
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  All
                </button>
                {produceGroups.map((group) => (
                  <button
                    key={group}
                    type="button"
                    onClick={() => {
                      setActiveGroup((current) => (current === group ? null : group));
                      setShowGroupMenu(false);
                    }}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                      activeGroup === group
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {formatLabel(group)}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
        {activeGroup ? (
          <button
            type="button"
            onClick={() => setActiveGroup(null)}
            className="w-full rounded-lg border border-border px-3 py-2 text-left text-sm font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            Clear group: {formatLabel(activeGroup)}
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
            mobileTabLabel="Produce"
            railAriaLabel="Produce navigation rail"
            railInnerClassName="md:top-20"
            contentClassName="space-y-8"
            wrapUnder
          >
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Produce" }]} className="mb-4" />
            <section className="space-y-6 pt-1 text-center md:pt-2 md:text-left">
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-herbal-800">
                Produce Library
              </h1>
            </section>
            <section>
              <p className="text-sm text-muted-foreground">
                Showing <strong>{filteredProduce.length}</strong> produce entr{filteredProduce.length === 1 ? "y" : "ies"}
                {activeGroup && (
                  <span>
                    {" "}in <strong>{formatLabel(activeGroup)}</strong>
                  </span>
                )}
              </p>
            </section>

            <section>
              {filteredProduce.length === 0 ? (
                <div className="text-center py-16 text-muted-foreground">
                  <p className="text-4xl mb-4">🥬</p>
                  <p className="text-lg font-medium">No produce entries found</p>
                  <p className="text-sm mt-1">Try a different search term or remove the active group filter.</p>
                </div>
              ) : (
                <div className="mt-8 grid grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] gap-5 overflow-hidden">
                  {filteredProduce.map((item) => (
                    <div key={item.id} id={item.slug} className="scroll-mt-24">
                      {(() => {
                        const compendiumEntry = compendiumIndex?.get(item.slug);

                        return (
                    <button
                      type="button"
                      onClick={() => setSelectedProduce(item)}
                      className="block h-full w-full text-left"
                      aria-haspopup="dialog"
                      aria-label={`Open ${item.name} preview`}
                    >
                    <Card className="group h-full hover:shadow-md hover:border-herbal-300 transition-all overflow-hidden">
                      <div className="relative w-full aspect-square bg-herbal-50/50 dark:bg-herbal-900/20">
                        <BotanicalImage
                          src={getProduceImagePath(item.slug)}
                          fallbackSrc={getProduceImageFallbackPaths(item.slug)}
                          alt={`Botanical sketch of ${item.name}`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-amber-50/35 via-transparent via-45% to-herbal-900/30" />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-herbal-950/35 via-herbal-800/10 to-transparent" />
                      </div>
                      <CardContent className="p-4 space-y-2 h-44 overflow-hidden">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="outline" className="text-[10px] uppercase tracking-wide">
                        {formatLabel(item.produce_group)}
                      </Badge>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full border font-medium ${ratingColor[item.alkaline_rating] ?? ""}`}
                      >
                        {formatLabel(item.alkaline_rating)}
                      </span>
                    </div>

                    <div>
                      <h2 className="font-heading text-sm font-semibold text-foreground leading-snug">
                        {item.name}
                      </h2>
                      {item.botanical_name !== "—" && (
                        <p className="text-[11px] italic text-muted-foreground mt-0.5">
                          {item.botanical_name}
                        </p>
                      )}
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                      {item.notes}
                    </p>

                    <InlineColorSwatches value={item.color} />

                    <p className="text-xs font-medium text-herbal-700">Open quick view →</p>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {buildProduceOverview(item, compendiumEntry, isAdvancedMode)}
                    </p>

                    {isAdvancedMode && compendiumEntry?.entry_overview.abstract && (
                      <p className="text-xs leading-relaxed text-foreground/85 bg-herbal-50/70 dark:bg-herbal-900/20 rounded-md px-3 py-2 border border-herbal-100 dark:border-herbal-900/40">
                        {compendiumEntry.entry_overview.abstract}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-1.5">
                      {item.key_nutrients.map((nutrient) => (
                        <Badge key={nutrient} variant="secondary" className="text-[10px] px-1.5 py-0">
                          {nutrient}
                        </Badge>
                      ))}
                    </div>

                    <div className="border-t pt-3 mt-3 space-y-2 text-xs text-muted-foreground">
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                        <span>pH Balance</span>
                        <span className="font-medium text-foreground">{item.ph_balance}</span>
                        <span>Scarcity</span>
                        <span className={`font-medium ${scarcityColor[item.scarcity] ?? ""}`}>
                          {scarcityLabel[item.scarcity] ?? item.scarcity}
                        </span>
                        <span>Peak Season</span>
                        <span className="font-medium text-foreground capitalize">{item.peak_season.join(", ")}</span>
                      </div>

                      {isAdvancedMode && (
                        <>
                          {compendiumEntry && (
                            <div className="pt-1 space-y-2">
                              <p><span className="font-medium text-foreground">Compendium overview:</span> {compendiumEntry.entry_overview.primary_culinary_role.replace(/_/g, " ")}, {compendiumEntry.entry_overview.raw_cooked_posture.replace(/_/g, " ")}</p>
                              <p><span className="font-medium text-foreground">Nutrition reading:</span> {compendiumEntry.nutrition_profile.interpretive_narrative}</p>
                              <p><span className="font-medium text-foreground">Kitchen strategy:</span> {compendiumEntry.culinary_intelligence.kitchen_strategy}</p>
                              <p><span className="font-medium text-foreground">Procurement:</span> {compendiumEntry.seasonality.procurement_posture}</p>
                              <p><span className="font-medium text-foreground">Origin narrative:</span> {compendiumEntry.origin_and_context.origin_narrative}</p>
                              <p><span className="font-medium text-foreground">Food strategy:</span> {compendiumEntry.wellness_context.food_strategy_reading}</p>
                              {compendiumEntry.wellness_context.cautions.length > 0 && (
                                <p><span className="font-medium text-foreground">Cautions:</span> {compendiumEntry.wellness_context.cautions.join(" ")}</p>
                              )}
                            </div>
                          )}

                          <div className="pt-1">
                            <p className="font-medium text-foreground mb-1">Nutrition per 100 g</p>
                            <div className="flex gap-3 flex-wrap">
                              <span>{item.nutrition_per_100g.calories} kcal</span>
                              <span>{item.nutrition_per_100g.protein_g}g protein</span>
                              <span>{item.nutrition_per_100g.fiber_g}g fiber</span>
                              <span>{item.nutrition_per_100g.carbs_g}g carbs</span>
                            </div>
                          </div>

                          <p><span className="font-medium text-foreground">Origin:</span> {item.origin}</p>
                          <p><span className="font-medium text-foreground">Best uses:</span> {item.best_uses.join(", ")}</p>
                          <p><span className="font-medium text-foreground">Shape:</span> {item.physical_characteristics.shape.join(", ")}</p>
                          <p><span className="font-medium text-foreground">Color:</span> {item.physical_characteristics.colors.join(", ")}</p>
                          {item.physical_characteristics.size && item.physical_characteristics.size.length > 0 && (
                            <p><span className="font-medium text-foreground">Size:</span> {formatSizeMeasurements(item.physical_characteristics.size)}</p>
                          )}
                          {item.physical_characteristics.weight_g && (
                            <p><span className="font-medium text-foreground">Weight:</span> {formatMeasurementRange(item.physical_characteristics.weight_g)}</p>
                          )}
                          <p><span className="font-medium text-foreground">Growing:</span> {item.grow_harvest_season}</p>
                        </>
                      )}
                    </div>
                      </CardContent>
                    </Card>
                    </button>
                        );
                      })()}
                    </div>
                  ))}
                </div>
              )}
            </section>
          </ContentRailLayout>
        </div>
      </section>

      <Dialog open={Boolean(selectedProduce)} onOpenChange={(open) => !open && setSelectedProduce(null)}>
        {selectedProduce && (
          <DialogContent className="w-[min(96vw,1440px)] max-w-[1440px] gap-0 overflow-hidden border-white/20 bg-slate-900/95 p-0 text-white shadow-[0_30px_90px_rgba(15,23,42,0.45)] backdrop-blur-2xl">
            <div className="flex max-h-[88vh]">
              <div className="relative hidden w-[42%] shrink-0 md:block">
                <BotanicalImage
                  src={getProduceImagePath(selectedProduce.slug)}
                  fallbackSrc={getProduceImageFallbackPaths(selectedProduce.slug)}
                  alt={`Botanical sketch of ${selectedProduce.name}`}
                  fill
                  className="object-cover"
                  sizes="600px"
                  priority
                />
              </div>
              <div className="flex-1 overflow-y-auto px-3 py-3 md:px-4 md:py-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                <ProducePreviewPanel
                  item={selectedProduce}
                  compendiumEntry={compendiumIndex?.get(selectedProduce.slug)}
                  isAdvancedMode={isAdvancedMode}
                />
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </main>
  );
}

function formatLabel(value: string) {
  return value.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

function buildProduceOverview(
  item: (typeof allProduce)[number],
  compendiumEntry: ProduceCompendiumEntry | undefined,
  isAdvancedMode: boolean
) {
  const usePreview = item.best_uses.slice(0, isAdvancedMode ? 3 : 2).join(", ");
  const seasonPreview = item.peak_season.join(", ");

  if (isAdvancedMode) {
    if (compendiumEntry) {
      return `${item.name} is best known for ${usePreview}. ${compendiumEntry.seasonality.seasonality_narrative}`;
    }

    return `${item.name} is best known for ${usePreview}. It is typically sourced from or associated with ${item.origin} and is most often in season during ${seasonPreview}.`;
  }

  return `Best for ${usePreview}. Usually in season during ${seasonPreview}.`;
}

function InlineColorSwatches({ value }: { value: string }) {
  const swatches = getColorSwatches(value);

  return (
    <div className="flex items-center justify-between gap-3 rounded-md border border-border/70 bg-muted/30 px-3 py-2">
      <span className="text-xs font-medium capitalize text-foreground/85">{value}</span>
      <div className="flex shrink-0 items-center gap-1.5">
        {swatches.map((swatch, index) => (
          <span
            key={`${swatch}-${index}`}
            className="h-3.5 w-3.5 rounded-full border border-border/80 shadow-sm"
            style={{ backgroundColor: swatch }}
            aria-hidden="true"
            title={value}
          />
        ))}
      </div>
    </div>
  );
}

function getProduceImagePath(slug: string) {
  return `/images/produce/${slug.replace(/-/g, "_")}_sketch.png`;
}

function getProduceImageFallbackPaths(slug: string) {
  const normalizedBase = slug.replace(/-fruit$/, "");

  return [
    ...(normalizedBase !== slug
      ? [`/images/produce/${normalizedBase.replace(/-/g, "_")}_sketch.png`]
      : []),
    "/images/produce/cabbage_sketch.png",
  ];
}

function ProducePreviewPanel({
  item,
  compendiumEntry,
  isAdvancedMode,
}: {
  item: (typeof allProduce)[number];
  compendiumEntry: ProduceCompendiumEntry | undefined;
  isAdvancedMode: boolean;
}) {
  return (
    <div className="grid items-stretch gap-2 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.92fr)] xl:grid-cols-[minmax(0,1.02fr)_minmax(360px,0.94fr)]">
      <div className="min-w-0 space-y-2">
        <div className="min-w-0 rounded-[1.5rem] border border-white/15 bg-white/10 p-3 backdrop-blur-md shadow-[0_18px_50px_rgba(15,23,42,0.28)] md:p-4">
          <DialogTitle className="font-heading text-xl font-semibold text-white md:text-2xl">
            {item.name}
          </DialogTitle>
          {item.botanical_name !== "—" && (
            <p className="mt-1 break-words text-xs italic text-white/80 md:text-sm">{item.botanical_name}</p>
          )}
          <DialogDescription className="mt-2 max-w-2xl break-words text-xs leading-relaxed text-white/78 md:text-sm">
            {compendiumEntry?.entry_overview.abstract ?? item.notes}
          </DialogDescription>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <Badge variant="outline" className="border-white/25 bg-white/10 text-white text-[11px]">
              {formatLabel(item.produce_group)}
            </Badge>
            <span className={`text-[11px] px-2 py-0.5 rounded-full border font-medium ${ratingColor[item.alkaline_rating] ?? ""}`}>
              {formatLabel(item.alkaline_rating)}
            </span>
            <Badge variant="outline" className="border-white/25 bg-white/10 text-white text-[11px]">
              pH {item.ph_balance.toFixed(1)}
            </Badge>
            <Badge variant="outline" className="border-white/25 bg-white/10 text-white text-[11px]">
              {scarcityLabel[item.scarcity] ?? formatLabel(item.scarcity)}
            </Badge>
          </div>
        </div>

        <div className="min-w-0 rounded-[1.35rem] border border-white/15 bg-white/10 p-3 backdrop-blur-md shadow-[0_18px_50px_rgba(15,23,42,0.28)]">
          <p className="text-[11px] uppercase tracking-[0.24em] text-white/60">Kitchen + Color</p>
          <p className="mt-2 break-words text-xs leading-relaxed text-white/82">
            {buildProduceOverview(item, compendiumEntry, isAdvancedMode)}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {item.best_uses.slice(0, 6).map((use) => (
              <Badge key={use} className="border-white/20 bg-white/12 text-white text-[11px] hover:bg-white/12">
                {use}
              </Badge>
            ))}
          </div>
          <div className="mt-2">
            <InlineColorSwatches value={item.color} />
          </div>
        </div>

        {compendiumEntry && isAdvancedMode && (
          <div className="min-w-0 rounded-[1.35rem] border border-white/15 bg-white/10 p-3 backdrop-blur-md shadow-[0_18px_50px_rgba(15,23,42,0.28)]">
            <p className="text-[11px] uppercase tracking-[0.24em] text-white/60">Compendium Reading</p>
            <div className="mt-2 space-y-2 text-xs text-white/82">
              <GlassDetailRow label="Seasonality" value={compendiumEntry.seasonality.seasonality_narrative} />
              <GlassDetailRow label="Kitchen strategy" value={compendiumEntry.culinary_intelligence.kitchen_strategy} />
              <GlassDetailRow label="Food strategy" value={compendiumEntry.wellness_context.food_strategy_reading} />
            </div>
          </div>
        )}
      </div>

      <div className="min-w-0 space-y-2">
        <div className="min-w-0 rounded-[1.35rem] border border-white/15 bg-white/10 p-3 backdrop-blur-md shadow-[0_18px_50px_rgba(15,23,42,0.28)]">
          <p className="text-[11px] uppercase tracking-[0.24em] text-white/60">Quick Facts</p>
          <div className="mt-2 grid grid-cols-1 gap-2 text-sm text-white/82 sm:grid-cols-2 sm:auto-rows-fr lg:grid-cols-1 xl:grid-cols-2">
            <GlassFact label="Origin" value={item.origin} />
            <GlassFact label="Peak season" value={item.peak_season.join(", ")} />
            <GlassFact label="Key nutrients" value={item.key_nutrients.join(", ")} />
            <GlassFact label="Grow + harvest" value={item.grow_harvest_season} />
          </div>
        </div>

        <div className="min-w-0 rounded-[1.35rem] border border-white/15 bg-white/10 p-3 backdrop-blur-md shadow-[0_18px_50px_rgba(15,23,42,0.28)]">
          <p className="text-[11px] uppercase tracking-[0.24em] text-white/60">Nutrition Per 100 g</p>
          <div className="mt-2 grid grid-cols-2 gap-2 auto-rows-fr">
            <GlassFact label="Calories" value={`${item.nutrition_per_100g.calories} kcal`} />
            <GlassFact label="Protein" value={`${item.nutrition_per_100g.protein_g} g`} />
            <GlassFact label="Fiber" value={`${item.nutrition_per_100g.fiber_g} g`} />
            <GlassFact label="Carbs" value={`${item.nutrition_per_100g.carbs_g} g`} />
          </div>
        </div>
      </div>
    </div>
  );
}

function GlassFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex h-full min-h-[60px] min-w-0 flex-col justify-start rounded-[1.15rem] border border-white/12 bg-black/10 px-3 py-2.5 sm:min-h-[66px]">
      <p className="text-[10px] uppercase tracking-[0.22em] text-white/55">{label}</p>
      <p className="mt-0.5 break-words text-xs leading-relaxed text-white/84">{value}</p>
    </div>
  );
}

function GlassDetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-[1.15rem] border border-white/12 bg-black/10 px-3 py-2">
      <p className="text-[10px] uppercase tracking-[0.22em] text-white/55">{label}</p>
      <p className="mt-0.5 break-words text-xs leading-relaxed text-white/82">{value}</p>
    </div>
  );
}