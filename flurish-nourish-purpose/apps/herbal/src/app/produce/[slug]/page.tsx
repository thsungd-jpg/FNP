import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Badge, Breadcrumbs, Card, CardContent, TrackRecentlyViewed } from "@fnp/ui";
import { formatMeasurementRange, formatSizeMeasurements } from "@fnp/utils";
import { BotanicalImage } from "../../../components/botanical-image";
import { getProduceBySlug, produce } from "../../../data/produce";
import { produceCompendiumIndex } from "../../../data/produce-compendium";
import { getColorSwatches } from "../color-swatches";

interface ProducePageProps {
  params: { slug: string };
}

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

function getProduceImageFallbackPaths(slug: string) {
  const normalizedBase = slug.replace(/-fruit$/, "");

  return [
    ...(normalizedBase !== slug
      ? [`/images/produce/${normalizedBase.replace(/-/g, "_")}_sketch.png`]
      : []),
    "/images/produce/cabbage_sketch.png",
  ];
}

export function generateStaticParams() {
  return produce.map((item) => ({ slug: item.slug }));
}

export function generateMetadata({ params }: ProducePageProps): Metadata {
  const item = getProduceBySlug(params.slug);
  const compendiumEntry = produceCompendiumIndex.get(params.slug);

  if (!item) {
    return { title: "Produce Not Found" };
  }

  return {
    title: `${item.name} - FNP Herbal Produce Library`,
    description:
      compendiumEntry?.entry_overview.abstract ??
      `${item.name} produce profile with seasonality, nutrition, sourcing, and kitchen guidance.`,
  };
}

export default function ProduceDetailPage({ params }: ProducePageProps) {
  const item = getProduceBySlug(params.slug);

  if (!item) {
    notFound();
  }

  const compendiumEntry = produceCompendiumIndex.get(item.slug);
  const relatedProduce = produce
    .filter((candidate) => candidate.slug !== item.slug)
    .map((candidate) => ({
      candidate,
      score:
        (candidate.produce_group === item.produce_group ? 4 : 0) +
        candidate.key_nutrients.filter((nutrient) => item.key_nutrients.includes(nutrient)).length +
        candidate.best_uses.filter((use) => item.best_uses.includes(use)).length,
    }))
    .filter(({ score }) => score > 0)
    .sort((left, right) => right.score - left.score || left.candidate.name.localeCompare(right.candidate.name))
    .slice(0, 3)
    .map(({ candidate }) => candidate);

  return (
    <main className="flex-1">
      <TrackRecentlyViewed
        slug={item.slug}
        name={item.name}
        edition="herbal"
        href={`/produce/${item.slug}`}
      />
      <section className="relative overflow-hidden px-6 pt-12 pb-10">
        <div className="absolute inset-0 bg-gradient-to-b from-herbal-100/40 via-background to-background -z-10" />
        <div className="max-w-5xl mx-auto">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Produce", href: "/produce" },
              { label: item.name },
            ]}
            className="mb-6"
          />

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="relative w-full md:w-64 aspect-square shrink-0 rounded-xl overflow-hidden bg-herbal-50/50 dark:bg-herbal-900/20 border border-herbal-100 dark:border-herbal-800">
              <BotanicalImage
                src={`/images/produce/${item.slug.replace(/-/g, "_")}_sketch.png`}
                fallbackSrc={getProduceImageFallbackPaths(item.slug)}
                alt={`Botanical sketch of ${item.name}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 256px"
                priority
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-amber-50/35 via-transparent via-45% to-herbal-900/30" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-herbal-950/35 via-herbal-800/10 to-transparent" />
            </div>

          <div className="space-y-4 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="capitalize">
                {formatLabel(item.produce_group)}
              </Badge>
              <span
                className={`text-xs px-2.5 py-1 rounded-full border font-medium ${ratingColor[item.alkaline_rating] ?? ""}`}
              >
                {formatLabel(item.alkaline_rating)}
              </span>
              <Badge variant="secondary">pH {item.ph_balance.toFixed(1)}</Badge>
              <Badge variant="secondary">{scarcityLabel[item.scarcity] ?? formatLabel(item.scarcity)}</Badge>
            </div>

            <div className="space-y-2">
              <h1 className="font-heading text-3xl md:text-5xl font-bold text-herbal-800">{item.name}</h1>
              {item.botanical_name !== "—" && (
                <p className="text-lg italic text-herbal-600">{item.botanical_name}</p>
              )}
            </div>

            <p className="text-lg leading-relaxed text-foreground/90 max-w-4xl">
              {compendiumEntry?.entry_overview.abstract ?? item.notes}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {[
                ["Kitchen", "kitchen-snapshot"],
                ["Nutrition", "nutrition-and-food-strategy"],
                ["Seasonality", "seasonality-and-sourcing"],
                ["Context", "classification-and-context"],
                ["Related", "related-produce"],
              ].map(([label, sectionId]) => (
                <Link
                  key={sectionId}
                  href={`#${sectionId}`}
                  className="inline-flex items-center rounded-full border border-herbal-200 bg-background/80 px-3 py-1 text-xs font-medium text-herbal-700 transition-colors hover:border-herbal-300 hover:bg-herbal-50"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="max-w-5xl mx-auto grid gap-8">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <InfoCard label="Peak Season" value={formatList(item.peak_season)} />
            <InfoCard label="Origin" value={item.origin} />
            <InfoCard label="Best Uses" value={formatList(item.best_uses)} />
            <InfoCard label="Key Nutrients" value={formatList(item.key_nutrients)} />
            {item.physical_characteristics.shape.length > 0 && (
              <InfoCard label="Shape" value={formatList(item.physical_characteristics.shape)} />
            )}
            {item.physical_characteristics.colors.length > 0 && (
              <InfoCard label="Observed Colors" value={formatList(item.physical_characteristics.colors)} />
            )}
            {item.physical_characteristics.size && item.physical_characteristics.size.length > 0 && (
              <InfoCard label="Typical Size" value={formatSizeMeasurements(item.physical_characteristics.size)} />
            )}
            {item.physical_characteristics.weight_g && (
              <InfoCard label="Typical Weight" value={formatMeasurementRange(item.physical_characteristics.weight_g)} />
            )}
          </div>

          <Section id="kitchen-snapshot" title="Kitchen Snapshot" defaultOpen>
            <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
              <Card>
                <CardContent className="p-5 space-y-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.notes}</p>
                  {compendiumEntry && (
                    <>
                      <DetailRow label="Role" value={formatLabel(compendiumEntry.entry_overview.primary_culinary_role)} />
                      <DetailRow label="Raw or cooked posture" value={formatLabel(compendiumEntry.entry_overview.raw_cooked_posture)} />
                      <DetailRow label="Kitchen strategy" value={compendiumEntry.culinary_intelligence.kitchen_strategy} />
                      <DetailRow label="Preparation guidance" value={compendiumEntry.culinary_intelligence.preparation_guidance} />
                      <DetailRow label="Selection guidance" value={compendiumEntry.culinary_intelligence.selection_guidance} />
                      <DetailRow label="Storage guidance" value={compendiumEntry.culinary_intelligence.storage_guidance} />
                    </>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-5 space-y-4">
                  <div>
                    <p className="text-sm font-medium text-foreground mb-2">Expanded Uses</p>
                    <div className="flex flex-wrap gap-2">
                      {(compendiumEntry?.culinary_intelligence.expanded_uses ?? item.best_uses).map((use) => (
                        <Badge key={use} variant="secondary" className="text-xs">
                          {use}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {compendiumEntry && compendiumEntry.culinary_intelligence.pairing_affinities.length > 0 && (
                    <div>
                      <p className="text-sm font-medium text-foreground mb-2">Pairing Affinities</p>
                      <div className="flex flex-wrap gap-2">
                        {compendiumEntry.culinary_intelligence.pairing_affinities.map((pairing) => (
                          <Badge key={pairing} variant="outline" className="text-xs">
                            {pairing}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </Section>

          <Section id="nutrition-and-food-strategy" title="Nutrition and Food Strategy" defaultOpen>
            <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
              <Card>
                <CardContent className="p-5 space-y-3">
                  <p className="text-sm font-medium text-foreground">Per 100 g</p>
                  <MacroGrid
                    calories={item.nutrition_per_100g.calories}
                    protein={item.nutrition_per_100g.protein_g}
                    fiber={item.nutrition_per_100g.fiber_g}
                    carbs={item.nutrition_per_100g.carbs_g}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-5 space-y-4">
                  {compendiumEntry ? (
                    <>
                      <DetailRow label="Summary" value={compendiumEntry.nutrition_profile.summary} />
                      <DetailRow label="Interpretive narrative" value={compendiumEntry.nutrition_profile.interpretive_narrative} />
                      <DetailRow label="Likely support areas" value={formatList(compendiumEntry.nutrition_profile.likely_support_areas)} />
                      <DetailRow label="Food strategy reading" value={compendiumEntry.wellness_context.food_strategy_reading} />
                    </>
                  ) : (
                    <DetailRow label="Notes" value={item.notes} />
                  )}
                </CardContent>
              </Card>
            </div>
          </Section>

          <Section id="seasonality-and-sourcing" title="Seasonality and Sourcing">
            <Card>
              <CardContent className="p-5 space-y-4">
                {compendiumEntry ? (
                  <>
                    <DetailRow label="Harvest window" value={compendiumEntry.seasonality.harvest_window_summary} />
                    <DetailRow label="Seasonality narrative" value={compendiumEntry.seasonality.seasonality_narrative} />
                    <DetailRow label="Climate profile" value={compendiumEntry.seasonality.climate_profile} />
                    <DetailRow label="Availability profile" value={compendiumEntry.seasonality.availability_profile} />
                    <DetailRow label="Procurement posture" value={compendiumEntry.seasonality.procurement_posture} />
                  </>
                ) : null}
                <DetailRow label="Grow and harvest pattern" value={item.grow_harvest_season} />
                <DetailRow label="Origin narrative" value={compendiumEntry?.origin_and_context.origin_narrative ?? item.origin} />
              </CardContent>
            </Card>
          </Section>

          <Section id="classification-and-context" title="Classification and Context">
            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <CardContent className="p-5 space-y-4">
                  <DetailRow label="Produce group" value={formatLabel(item.produce_group)} />
                  <ColorDetailRow label="Color" value={item.color} />
                  {compendiumEntry && (
                    <>
                      <DetailRow label="Broad family" value={compendiumEntry.taxonomy.broad_family} />
                      <DetailRow label="Alkaline context" value={compendiumEntry.classification.alkaline_context} />
                      <DetailRow label="Orientation" value={compendiumEntry.wellness_context.orientation} />
                    </>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-5 space-y-4">
                  <DetailRow label="Source note" value={item.notes} />
                  {compendiumEntry && (
                    <>
                      <DetailRow label="Regional reading" value={compendiumEntry.origin_and_context.regional_reading} />
                      <DetailRow label="Scarcity reading" value={compendiumEntry.origin_and_context.scarcity_reading} />
                      {compendiumEntry.wellness_context.cautions.length > 0 && (
                        <DetailRow label="Cautions" value={formatList(compendiumEntry.wellness_context.cautions)} />
                      )}
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          </Section>

          {relatedProduce.length > 0 && (
            <Section id="related-produce" title="Related Produce">
              <div className="grid gap-4 md:grid-cols-3">
                {relatedProduce.map((related) => (
                  <Link key={related.slug} href={`/produce/${related.slug}`} className="block h-full">
                    <Card className="h-full transition-colors hover:border-herbal-300 hover:shadow-sm overflow-hidden">
                      <div className="relative w-full aspect-[4/3] bg-herbal-50/50 dark:bg-herbal-900/20">
                        <BotanicalImage
                          src={`/images/produce/${related.slug.replace(/-/g, "_")}_sketch.png`}
                          fallbackSrc={getProduceImageFallbackPaths(related.slug)}
                          alt={`Botanical sketch of ${related.name}`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-amber-50/35 via-transparent via-45% to-herbal-900/30" />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-herbal-950/35 via-herbal-800/10 to-transparent" />
                      </div>
                      <CardContent className="p-5 space-y-2">
                        <div className="flex items-center justify-between gap-3">
                          <Badge variant="outline" className="text-[10px] uppercase tracking-wide">
                            {formatLabel(related.produce_group)}
                          </Badge>
                          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                            {getColorSwatches(related.color).map((swatch, index) => (
                              <span
                                key={`${related.slug}-${swatch}-${index}`}
                                className="h-3.5 w-3.5 rounded-full border border-border/80 shadow-sm"
                                style={{ backgroundColor: swatch }}
                                title={related.color}
                              />
                            ))}
                          </div>
                        </div>
                        <h2 className="font-heading text-lg font-semibold text-foreground">{related.name}</h2>
                        <p className="text-sm text-muted-foreground line-clamp-3">{related.notes}</p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </Section>
          )}
        </div>
      </section>
    </main>
  );
}

function Section({
  id,
  title,
  children,
  defaultOpen = false,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <details
        open={defaultOpen}
        className="group rounded-2xl border border-border/80 bg-card/40 open:bg-card/60"
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4">
          <h2 className="font-heading text-2xl font-semibold text-herbal-800">{title}</h2>
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground transition-transform group-open:rotate-45">
            +
          </span>
        </summary>
        <div className="px-5 pb-5 pt-1">{children}</div>
      </details>
    </section>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <CardContent className="p-4 space-y-1">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
        <p className="text-sm font-medium text-foreground leading-relaxed">{value}</p>
      </CardContent>
    </Card>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="text-sm leading-relaxed text-foreground/90">{value}</p>
    </div>
  );
}

function ColorDetailRow({ label, value }: { label: string; value: string }) {
  const swatches = getColorSwatches(value);

  return (
    <div className="space-y-1">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm leading-relaxed text-foreground/90">{value}</p>
        {swatches.length > 0 && (
          <div className="flex shrink-0 items-center gap-1.5">
            {swatches.map((swatch, index) => (
              <span
                key={`${swatch}-${index}`}
                className="h-4 w-4 rounded-full border border-border/80 shadow-sm"
                style={{ backgroundColor: swatch }}
                aria-hidden="true"
                title={value}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function MacroGrid({
  calories,
  protein,
  fiber,
  carbs,
}: {
  calories: number;
  protein: number;
  fiber: number;
  carbs: number;
}) {
  const metrics = [
    { label: "Calories", value: `${calories} kcal` },
    { label: "Protein", value: `${protein} g` },
    { label: "Fiber", value: `${fiber} g` },
    { label: "Carbs", value: `${carbs} g` },
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {metrics.map((metric) => (
        <div key={metric.label} className="rounded-lg border bg-background p-3">
          <p className="text-xs text-muted-foreground">{metric.label}</p>
          <p className="text-base font-semibold text-herbal-700">{metric.value}</p>
        </div>
      ))}
    </div>
  );
}

function formatLabel(value: string) {
  return value.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

function formatList(values: string[]) {
  return values.join(", ");
}