import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { Badge, CrossEditionBanner, Breadcrumbs, CrossEditionSpotlight, TrackRecentlyViewed, CategoryIcon } from "@fnp/ui";
import { crossEditionHighlights } from "@fnp/config";
import { formatMeasurementRange, formatSizeMeasurements } from "@fnp/utils";
import { BotanicalImage } from "../../../../components/botanical-image";
import {
  ingredients,
  getIngredientBySlug,
  getCosmetologyPairings,
} from "../../../../data/ingredients";
import { ComedogenicScale } from "../../../../components/comedogenic-scale";
import { FattyAcidChart } from "../../../../components/fatty-acid-chart";
import { SkinHairGrid } from "../../../../components/skin-hair-grid";
import { getCosmetologyIngredientImagePaths } from "../../../../lib/ingredient-image-paths";

const editionUrls = {
  herbal: process.env.NEXT_PUBLIC_HERBAL_URL ?? "http://localhost:3000",
  cosmetology: process.env.NEXT_PUBLIC_COSMETOLOGY_URL ?? "http://localhost:3001",
  vitality: process.env.NEXT_PUBLIC_VITALITY_URL ?? "http://localhost:3002",
};

// ---------------------------------------------------------------------------
// Static generation for all 150 slugs
// ---------------------------------------------------------------------------
export function generateStaticParams() {
  return ingredients.map((i) => ({ slug: i.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const ingredient = getIngredientBySlug(params.slug);
  if (!ingredient) return { title: "Not Found" };
  return {
    title: `${ingredient.name_common} — FNP Cosmetology`,
    description:
      ingredient.description ??
      `Learn about ${ingredient.name_common} in the FNP Cosmetology Ingredient Database.`,
  };
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function label(s?: string) {
  if (!s) return "—";
  return s.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

const phaseColor: Record<string, string> = {
  oil_phase:
    "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800",
  water_phase:
    "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800",
  cool_down:
    "bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-800",
  either:
    "bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-800/40 dark:text-gray-300 dark:border-gray-700",
};

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function IngredientProfilePage({
  params,
}: {
  params: { slug: string };
}) {
  const ingredient = getIngredientBySlug(params.slug);
  if (!ingredient) notFound();
  const imagePaths = getCosmetologyIngredientImagePaths(ingredient);

  const cosm = ingredient.cosmetology;
  const physical = ingredient.physical_characteristics;
  const pairings = getCosmetologyPairings(ingredient.slug, 4);

  return (
    <main className="flex-1">
      <TrackRecentlyViewed
        slug={ingredient.slug}
        name={ingredient.name_common}
        edition="cosmetology"
        href={`/ingredients/${ingredient.slug}/profile`}
      />
      {/* Header */}
      <section className="relative overflow-hidden px-6 pt-12 pb-10">
        <div className="absolute inset-0 bg-gradient-to-b from-plum-100/40 via-background to-background -z-10" />
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Ingredients", href: "/ingredients" },
              { label: ingredient.name_common },
            ]}
          />

          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="relative w-full md:w-56 aspect-square shrink-0 rounded-xl overflow-hidden bg-plum-50/50 dark:bg-plum-900/20 border border-plum-100 dark:border-plum-800">
              <BotanicalImage
                src={imagePaths[0]}
                fallbackSrc={imagePaths.slice(1)}
                alt={`Botanical sketch of ${ingredient.name_common}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 224px"
                priority
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-plum-50/35 via-transparent via-45% to-plum-900/30" />
              <div className="absolute bottom-2 right-2 text-plum-100 dark:text-plum-300 drop-shadow">
                <CategoryIcon category={ingredient.category} className="size-8" />
              </div>
            </div>
            <div className="space-y-2">
              <h1 className="font-heading text-3xl md:text-4xl font-bold text-plum-800 dark:text-plum-200">
                {ingredient.name_common}
              </h1>
              {ingredient.name_scientific && (
                <p className="text-lg italic text-plum-600 dark:text-plum-400">
                  {ingredient.name_scientific}
                </p>
              )}
              {cosm?.inci_name && (
                <p className="text-sm font-mono text-muted-foreground">
                  INCI: {cosm.inci_name}
                </p>
              )}
              <div className="flex flex-wrap gap-2 pt-1">
                <Badge variant="outline" className="capitalize">
                  {ingredient.category.replace(/_/g, " ")}
                </Badge>
                {cosm?.phase && (
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full border font-medium ${
                      phaseColor[cosm.phase] ?? ""
                    }`}
                  >
                    {label(cosm.phase)}
                  </span>
                )}
                {cosm?.hlb_value !== undefined && (
                  <Badge variant="secondary">
                    HLB {cosm.hlb_value.toFixed(1)}
                  </Badge>
                )}
              </div>
              {ingredient.editions && ingredient.editions.length > 1 && (
                <CrossEditionBanner
                  editions={ingredient.editions}
                  currentEdition="cosmetology"
                  editionUrls={editionUrls}
                  ingredientSlug={ingredient.slug}
                  className="mt-4"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="px-6 pb-24">
        <div className="max-w-4xl mx-auto grid gap-10">
          {/* Description */}
          {ingredient.description && (
            <div>
              <p className="text-lg leading-relaxed text-foreground/90">
                {ingredient.description}
              </p>
            </div>
          )}

          {/* Quick Facts */}
          <div className="grid sm:grid-cols-2 gap-6">
            {cosm?.pronunciation && (
              <InfoCard label="Pronunciation" value={cosm.pronunciation} />
            )}
            {cosm?.extraction_method && (
              <InfoCard
                label="Extraction Method"
                value={cosm.extraction_method}
              />
            )}
            {ingredient.plant_family && (
              <InfoCard label="Plant Family" value={ingredient.plant_family} />
            )}
            {ingredient.geographic_origin &&
              ingredient.geographic_origin.length > 0 && (
                <InfoCard
                  label="Geographic Origin"
                  value={ingredient.geographic_origin.join(", ")}
                />
              )}
            {cosm?.shelf_life_months != null && (
              <InfoCard label="Shelf Life" value={`${cosm.shelf_life_months} months`} />
            )}
            {cosm?.formulation_typical_pct && (
              <InfoCard
                label="Typical Usage Rate"
                value={cosm.formulation_typical_pct}
              />
            )}
            {physical?.shape && physical.shape.length > 0 && (
              <InfoCard label="Shape" value={physical.shape.join(", ")} />
            )}
            {physical?.colors && physical.colors.length > 0 && (
              <InfoCard label="Color" value={physical.colors.join(", ")} />
            )}
            {physical?.size && physical.size.length > 0 && (
              <InfoCard label="Size" value={formatSizeMeasurements(physical.size)} />
            )}
            {physical?.weight_g && (
              <InfoCard label="Weight Range" value={formatMeasurementRange(physical.weight_g)} />
            )}
          </div>

          {/* Comedogenic Rating */}
          {cosm?.comedogenic_rating !== undefined && (
            <Section title="Comedogenic Rating">
              <ComedogenicScale rating={cosm.comedogenic_rating} />
            </Section>
          )}

          {/* Skin & Hair Types */}
          {((cosm?.skin_types && cosm.skin_types.length > 0) ||
            (cosm?.hair_types && cosm.hair_types.length > 0)) && (
            <Section title="Skin & Hair Compatibility">
              <SkinHairGrid
                skinTypes={cosm?.skin_types}
                hairTypes={cosm?.hair_types}
              />
            </Section>
          )}

          {/* Benefits */}
          {ingredient.benefits && ingredient.benefits.length > 0 && (
            <Section title="Benefits">
              <div className="flex flex-wrap gap-2">
                {ingredient.benefits.map((b) => (
                  <Badge
                    key={b}
                    className="bg-plum-100 text-plum-800 border-plum-200 dark:bg-plum-900/30 dark:text-plum-300 dark:border-plum-800 text-sm px-3 py-1"
                  >
                    {b}
                  </Badge>
                ))}
              </div>
            </Section>
          )}

          {/* Concern Tags */}
          {cosm?.concern_tags && cosm.concern_tags.length > 0 && (
            <Section title="Addresses Concerns">
              <div className="flex flex-wrap gap-2">
                {cosm.concern_tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-900/20 dark:text-rose-300 dark:border-rose-800 text-sm px-3 py-1"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </Section>
          )}

          {/* Fatty Acid Profile */}
          {cosm?.fatty_acid_profile &&
            Object.keys(cosm.fatty_acid_profile).length > 0 && (
              <Section title="Fatty Acid Profile">
                <FattyAcidChart fattyAcidProfile={cosm.fatty_acid_profile} />
              </Section>
            )}

          {/* Key Compounds */}
          {ingredient.compounds && ingredient.compounds.length > 0 && (
            <Section title="Key Compounds">
              <div className="grid sm:grid-cols-2 gap-3">
                {ingredient.compounds.map((c) => (
                  <div key={c.name} className="rounded-lg border bg-card p-4">
                    <p className="font-semibold text-sm">{c.name}</p>
                    {c.description && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {c.description}
                      </p>
                    )}
                    {c.concentration && (
                      <p className="text-xs text-plum-600 dark:text-plum-400 mt-1">
                        Concentration: {c.concentration}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Formulation Notes */}
          {cosm?.storage_guidance && (
            <Section title="Formulation Notes">
              <div className="rounded-lg border bg-card p-4">
                <p className="text-sm text-foreground/90 leading-relaxed">
                  {cosm.storage_guidance}
                </p>
              </div>
            </Section>
          )}

          {/* Traditions */}
          {ingredient.traditions && ingredient.traditions.length > 0 && (
            <Section title="Cultural Beauty Traditions">
              <div className="space-y-4">
                {ingredient.traditions.map((t) => (
                  <div key={t.name} className="rounded-lg border bg-card p-4">
                    <p className="font-semibold text-sm text-plum-700 dark:text-plum-300">
                      {t.name}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {t.description}
                    </p>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Cosmetology Pairings */}
          {pairings.length > 0 && (
            <Section title="Recommended Pairings">
              <p className="text-sm text-muted-foreground">
                Ingredients with overlapping skin/hair benefits, concern tags,
                and phase compatibility.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {pairings.map((pair) => (
                  <Link
                    key={pair.id}
                    href={`/ingredients/${pair.slug}/profile`}
                    className="rounded-lg border bg-card p-4 transition-colors hover:border-plum-300 dark:hover:border-plum-700"
                  >
                    <p className="font-semibold text-sm text-plum-700 dark:text-plum-300">
                      {pair.name_common}
                    </p>
                    {pair.name_scientific && (
                      <p className="text-xs italic text-muted-foreground mt-1">
                        {pair.name_scientific}
                      </p>
                    )}
                    {pair.benefits && pair.benefits.length > 0 && (
                      <p className="text-xs text-muted-foreground mt-2">
                        Shared benefits:{" "}
                        {pair.benefits.slice(0, 2).join(" • ")}
                      </p>
                    )}
                  </Link>
                ))}
              </div>
            </Section>
          )}

          {/* Contraindications */}
          {ingredient.contraindications &&
            ingredient.contraindications.length > 0 && (
              <Section title="Safety & Contraindications">
                <div className="space-y-3">
                  {ingredient.contraindications.map((c, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-amber-200 bg-amber-50/50 dark:bg-amber-900/10 dark:border-amber-800 p-4"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm">⚠️</span>
                        <span className="text-xs font-semibold uppercase text-amber-700 dark:text-amber-400">
                          {c.severity}
                        </span>
                      </div>
                      <p className="text-sm text-foreground/80">
                        {c.description}
                      </p>
                    </div>
                  ))}
                </div>
              </Section>
            )}

          {/* Cross-Edition Spotlight */}
          {crossEditionHighlights[ingredient.slug] && (
            <CrossEditionSpotlight
              ingredientName={ingredient.name_common}
              ingredientSlug={ingredient.slug}
              currentEdition="cosmetology"
              editionHighlights={crossEditionHighlights[ingredient.slug]}
              editionUrls={editionUrls}
            />
          )}

          {/* Disclaimer */}
          <div className="rounded-xl border bg-muted/50 p-6 text-center">
            <p className="text-xs text-muted-foreground">
              This information is for educational purposes only. Always perform
              a patch test before using new cosmetic ingredients. Consult a
              dermatologist for medical concerns.
            </p>
          </div>
        </div>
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

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------
function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4">
      <h2 className="font-heading text-xl font-semibold text-plum-800 dark:text-plum-200 border-b border-plum-100 dark:border-plum-800 pb-2">
        {title}
      </h2>
      {children}
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border bg-card p-4">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
        {label}
      </p>
      <p className="text-sm font-medium mt-1">{value}</p>
    </div>
  );
}
