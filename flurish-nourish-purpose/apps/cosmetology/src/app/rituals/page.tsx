import { Breadcrumbs } from "@fnp/ui";
import { ingredients } from "../../data/ingredients";
import Link from "next/link";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface Ritual {
  tradition: string;
  description: string;
  attribution: string;
  ingredientName: string;
  ingredientSlug: string;
  category: string;
}

interface RitualRegion {
  name: string;
  emoji: string;
  keywords: string[];
}

// ---------------------------------------------------------------------------
// Region classification
// ---------------------------------------------------------------------------
const REGIONS: RitualRegion[] = [
  { name: "South & Southeast Asia", emoji: "🪷", keywords: ["ayurvedic", "indian", "south asian", "goan", "konkani", "tamil", "thai", "bornean", "dayak", "sri lankan"] },
  { name: "East Asia", emoji: "🎎", keywords: ["japanese", "korean", "chinese", "k-beauty", "j-beauty", "imperial chinese", "fujian"] },
  { name: "Africa", emoji: "🌍", keywords: ["african", "west african", "north african", "egyptian", "moroccan", "amazigh", "berber", "hammam"] },
  { name: "Americas", emoji: "🌎", keywords: ["amazonian", "brazilian", "mesoamerican", "native american", "sonoran", "mapuche", "chilean", "maya", "aztec"] },
  { name: "Middle East & Mediterranean", emoji: "🕌", keywords: ["persian", "middle east", "mediterranean", "ottoman", "arabian", "levant"] },
  { name: "Europe", emoji: "🏰", keywords: ["european", "greek", "roman", "medieval", "french", "english", "cleopatra"] },
];

function classifyRegion(attribution: string, description: string): string {
  const text = `${attribution} ${description}`.toLowerCase();
  for (const region of REGIONS) {
    if (region.keywords.some((kw) => text.includes(kw))) {
      return region.name;
    }
  }
  return "Global Traditions";
}

function getRegionEmoji(regionName: string): string {
  const region = REGIONS.find((r) => r.name === regionName);
  return region?.emoji ?? "🌐";
}

// ---------------------------------------------------------------------------
// Extract rituals from ingredient data
// ---------------------------------------------------------------------------
function extractRituals(): Ritual[] {
  const rituals: Ritual[] = [];

  for (const ing of ingredients) {
    const traditions = ing.cosmetology?.cultural_beauty_traditions;
    if (!traditions || traditions.length === 0) continue;

    for (const t of traditions) {
      rituals.push({
        tradition: t.tradition,
        description: t.description,
        attribution: t.attribution ?? "",
        ingredientName: ing.name_common,
        ingredientSlug: ing.slug,
        category: ing.category,
      });
    }
  }

  return rituals;
}

function groupByRegion(rituals: Ritual[]): Record<string, Ritual[]> {
  const groups: Record<string, Ritual[]> = {};

  for (const ritual of rituals) {
    const region = classifyRegion(ritual.attribution, ritual.description);
    if (!groups[region]) groups[region] = [];
    groups[region].push(ritual);
  }

  // Sort regions by number of rituals (descending)
  const sorted: Record<string, Ritual[]> = {};
  Object.keys(groups)
    .sort((a, b) => groups[b].length - groups[a].length)
    .forEach((key) => {
      sorted[key] = groups[key];
    });

  return sorted;
}

// ---------------------------------------------------------------------------
// Page component (Server Component — static at build time)
// ---------------------------------------------------------------------------
export default function RitualsPage() {
  const rituals = extractRituals();
  const byRegion = groupByRegion(rituals);
  const regionNames = Object.keys(byRegion);

  // Unique attributions for stats
  const uniqueAttributions = new Set(rituals.map((r) => r.attribution));

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Rituals" }]} className="mb-6" />
      {/* Header */}
      <div className="mb-10">
        <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground">
          Cultural Beauty Rituals
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          Beauty traditions passed down through generations — documented with
          scientific context and respectful attribution to the cultures that
          created them.
        </p>

        {/* Stats */}
        <div className="mt-6 flex flex-wrap gap-6 text-sm">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
              {rituals.length}
            </span>
            <span className="text-muted-foreground">Documented rituals</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
              {regionNames.length}
            </span>
            <span className="text-muted-foreground">Cultural regions</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
              {uniqueAttributions.size}
            </span>
            <span className="text-muted-foreground">Distinct traditions</span>
          </div>
        </div>
      </div>

      {/* Respect notice */}
      <div className="mb-10 rounded-xl border border-border bg-muted/30 px-5 py-4 text-sm text-muted-foreground">
        <strong className="text-foreground">A note on cultural respect:</strong>{" "}
        These rituals belong to the communities that developed them over
        centuries and millennia. We document them to honor and preserve this
        knowledge — never to appropriate it. Each entry includes attribution to
        the originating culture or tradition.
      </div>

      {/* Regions */}
      <div className="space-y-12">
        {regionNames.map((regionName) => {
          const regionRituals = byRegion[regionName];
          const emoji = getRegionEmoji(regionName);

          return (
            <section key={regionName}>
              <div className="mb-5 flex items-center gap-3">
                <span className="text-2xl">{emoji}</span>
                <h2 className="font-heading text-2xl font-semibold text-foreground">
                  {regionName}
                </h2>
                <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                  {regionRituals.length} ritual{regionRituals.length !== 1 ? "s" : ""}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {regionRituals.map((ritual, idx) => (
                  <article
                    key={`${ritual.ingredientSlug}-${idx}`}
                    className="group rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:shadow-md hover:border-primary/30"
                  >
                    <h3 className="font-heading text-base font-semibold text-foreground">
                      {ritual.tradition}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {ritual.description}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="text-xs italic text-muted-foreground/70">
                        — {ritual.attribution}
                      </span>
                      <Link
                        href={`/ingredients/${ritual.ingredientSlug}/profile`}
                        className="text-xs font-medium text-primary underline-offset-4 hover:underline opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        {ritual.ingredientName} →
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Footer CTA */}
      <div className="mt-16 rounded-xl border border-border bg-muted/20 p-8 text-center">
        <h3 className="font-heading text-xl font-semibold text-foreground">
          From tradition to formulation
        </h3>
        <p className="mt-2 text-sm text-muted-foreground max-w-lg mx-auto">
          Explore the ingredients behind these rituals in our encyclopedia, or
          combine them in the Formulator to create your own modern
          interpretations.
        </p>
        <div className="mt-5 flex items-center justify-center gap-3">
          <Link
            href="/ingredients"
            className="inline-flex items-center rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground shadow-sm hover:bg-muted transition-colors"
          >
            Ingredient Encyclopedia
          </Link>
          <Link
            href="/formulator"
            className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
          >
            Open Formulator
          </Link>
        </div>
      </div>
    </main>
  );
}
