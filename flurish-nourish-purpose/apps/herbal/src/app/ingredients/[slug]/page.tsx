import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { Badge, CrossEditionBadge } from "@fnp/ui";
import { ingredients, getIngredientBySlug, getSynergisticPairings } from "../../../data/ingredients";
import { NutrientChart } from "../../../components/nutrient-chart";

const editionUrls = {
  herbal: process.env.NEXT_PUBLIC_HERBAL_URL ?? "http://localhost:3000",
  cosmetology: process.env.NEXT_PUBLIC_COSMETOLOGY_URL ?? "http://localhost:3001",
  vitality: process.env.NEXT_PUBLIC_VITALITY_URL ?? "http://localhost:3002",
};

// ---------------------------------------------------------------------------
// Static generation for all 100 slugs
// ---------------------------------------------------------------------------
export function generateStaticParams() {
  return ingredients.map((i) => ({ slug: i.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const ingredient = getIngredientBySlug(params.slug);
  if (!ingredient) return { title: "Not Found" };
  return {
    title: `${ingredient.name_common} — FNP Herbal`,
    description: ingredient.description ?? `Learn about ${ingredient.name_common} in the FNP Herbal Encyclopedia.`,
  };
}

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

const severityColor: Record<string, string> = {
  mild: "text-amber-600 dark:text-amber-400",
  moderate: "text-orange-600 dark:text-orange-400",
  severe: "text-red-600 dark:text-red-400",
};

function label(s?: string) {
  if (!s) return "—";
  return s.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function IngredientDetailPage({ params }: { params: { slug: string } }) {
  const ingredient = getIngredientBySlug(params.slug);
  if (!ingredient) notFound();

  const herbal = ingredient.herbal;
  const pairings = getSynergisticPairings(ingredient.slug, 4);

  return (
    <main className="flex-1">
      {/* Header */}
      <section className="relative overflow-hidden px-6 pt-12 pb-10">
        <div className="absolute inset-0 bg-gradient-to-b from-herbal-100/40 via-background to-background -z-10" />
        <div className="max-w-4xl mx-auto">
          <Link
            href="/ingredients"
            className="inline-flex items-center gap-2 text-sm text-herbal-600 hover:text-herbal-800 transition-colors mb-6"
          >
            ← Back to Encyclopedia
          </Link>

          <div className="flex items-start gap-4">
            <span className="text-5xl">{categoryEmoji[ingredient.category] ?? "🌿"}</span>
            <div className="space-y-2">
              <h1 className="font-heading text-3xl md:text-4xl font-bold text-herbal-800">
                {ingredient.name_common}
              </h1>
              {ingredient.name_scientific && (
                <p className="text-lg italic text-herbal-600">{ingredient.name_scientific}</p>
              )}
              <div className="flex flex-wrap gap-2 pt-1">
                <Badge variant="outline" className="capitalize">
                  {ingredient.category.replace(/_/g, " ")}
                </Badge>
                {ingredient.alkaline_rating && (
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full border font-medium ${
                      ratingColor[ingredient.alkaline_rating] ?? ""
                    }`}
                  >
                    {label(ingredient.alkaline_rating)}
                  </span>
                )}
                {ingredient.ph_value !== undefined && (
                  <Badge variant="secondary">pH {ingredient.ph_value.toFixed(1)}</Badge>
                )}
              </div>
              {ingredient.editions && ingredient.editions.length > 1 && (
                <CrossEditionBadge
                  editions={ingredient.editions}
                  currentEdition="herbal"
                  editionUrls={editionUrls}
                  ingredientSlug={ingredient.slug}
                  className="pt-2"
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
              <p className="text-lg leading-relaxed text-foreground/90">{ingredient.description}</p>
            </div>
          )}

          {/* Quick Facts */}
          <div className="grid sm:grid-cols-2 gap-6">
            {ingredient.plant_family && (
              <InfoCard label="Plant Family" value={ingredient.plant_family} />
            )}
            {ingredient.geographic_origin && ingredient.geographic_origin.length > 0 && (
              <InfoCard label="Geographic Origin" value={ingredient.geographic_origin.join(", ")} />
            )}
            {ingredient.editions && (
              <InfoCard
                label="Editions"
                value={ingredient.editions.map((e) => label(e)).join(", ")}
              />
            )}
          </div>

          {/* Benefits */}
          {ingredient.benefits && ingredient.benefits.length > 0 && (
            <Section title="Benefits">
              <div className="flex flex-wrap gap-2">
                {ingredient.benefits.map((b) => (
                  <Badge key={b} className="bg-herbal-100 text-herbal-800 border-herbal-200 text-sm px-3 py-1">
                    {b}
                  </Badge>
                ))}
              </div>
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
                      <p className="text-xs text-muted-foreground mt-1">{c.description}</p>
                    )}
                    {c.concentration && (
                      <p className="text-xs text-herbal-600 mt-1">Concentration: {c.concentration}</p>
                    )}
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Traditions */}
          {ingredient.traditions && ingredient.traditions.length > 0 && (
            <Section title="Healing Traditions">
              <div className="space-y-4">
                {ingredient.traditions.map((t) => (
                  <div key={t.name} className="rounded-lg border bg-card p-4">
                    <p className="font-semibold text-sm text-herbal-700">{t.name}</p>
                    <p className="text-sm text-muted-foreground mt-1">{t.description}</p>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Preparation Methods (Herbal spoke) */}
          {herbal?.preparation_methods && herbal.preparation_methods.length > 0 && (
            <Section title="Preparation Methods">
              <div className="space-y-4">
                {herbal.preparation_methods.map((m) => (
                  <div key={m.method} className="rounded-lg border bg-card p-4">
                    <p className="font-semibold text-sm">{m.method}</p>
                    <p className="text-sm text-muted-foreground mt-1">{m.instructions}</p>
                    {m.dosage_guidance && (
                      <p className="text-xs text-herbal-600 mt-2">Dosage: {m.dosage_guidance}</p>
                    )}
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Nutrients (Herbal spoke) */}
          {herbal?.nutrients && Object.keys(herbal.nutrients).length > 0 && (
            <Section title="Nutrient Highlights">
              <NutrientChart nutrients={herbal.nutrients} />
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {Object.entries(herbal.nutrients).map(([key, val]) => (
                  <div key={key} className="rounded-lg border bg-card p-3 text-center">
                    <p className="text-xs text-muted-foreground capitalize">{key.replace(/([A-Z])/g, " $1")}</p>
                    <p className="font-semibold text-lg text-herbal-700">
                      {typeof val === "number" ? val : "—"}
                    </p>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {pairings.length > 0 && (
            <Section title="Synergistic Pairings">
              <p className="text-sm text-muted-foreground">
                Ingredients with overlapping benefits, traditions, and phytochemical patterns.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {pairings.map((pair) => (
                  <Link
                    key={pair.id}
                    href={`/ingredients/${pair.slug}`}
                    className="rounded-lg border bg-card p-4 transition-colors hover:border-herbal-300"
                  >
                    <p className="font-semibold text-sm text-herbal-700">{pair.name_common}</p>
                    {pair.name_scientific && (
                      <p className="text-xs italic text-muted-foreground mt-1">{pair.name_scientific}</p>
                    )}
                    {pair.benefits && pair.benefits.length > 0 && (
                      <p className="text-xs text-muted-foreground mt-2">
                        Shared use areas: {pair.benefits.slice(0, 2).join(" • ")}
                      </p>
                    )}
                  </Link>
                ))}
              </div>
            </Section>
          )}

          {/* Quality Markers (Herbal spoke) */}
          {herbal?.quality_markers && herbal.quality_markers.length > 0 && (
            <Section title="Quality Markers">
              <ul className="list-disc list-inside space-y-1 text-sm text-foreground/80">
                {herbal.quality_markers.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </Section>
          )}

          {/* Contraindications */}
          {ingredient.contraindications && ingredient.contraindications.length > 0 && (
            <Section title="Contraindications & Safety">
              <div className="space-y-3">
                {ingredient.contraindications.map((c, idx) => (
                  <div key={idx} className="rounded-lg border border-amber-200 bg-amber-50/50 p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm">⚠️</span>
                      <span className={`text-xs font-semibold uppercase ${severityColor[c.severity]}`}>
                        {c.severity}
                      </span>
                    </div>
                    <p className="text-sm text-foreground/80">{c.description}</p>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Disclaimer */}
          <div className="rounded-xl border bg-muted/50 p-6 text-center">
            <p className="text-xs text-muted-foreground">
              This information is for educational purposes only and is not intended as medical advice.
              Always consult a qualified healthcare practitioner before using any herb or supplement.
            </p>
          </div>
        </div>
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

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <h2 className="font-heading text-xl font-semibold text-herbal-800 border-b border-herbal-100 pb-2">
        {title}
      </h2>
      {children}
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border bg-card p-4">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</p>
      <p className="text-sm font-medium mt-1">{value}</p>
    </div>
  );
}
