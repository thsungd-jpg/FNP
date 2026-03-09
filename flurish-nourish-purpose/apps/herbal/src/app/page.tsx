import Link from "next/link";
import { Button } from "@fnp/ui";
import { ingredients } from "../data/ingredients";
import { FeaturedIngredientsCarousel } from "../components/featured-ingredients-carousel";

const featuredIngredientSlugs = [
  "sea-moss",
  "burdock-root",
  "turmeric",
  "moringa",
  "ashwagandha",
  "elderberry",
];

const featuredIngredients = ingredients.filter((ingredient) =>
  featuredIngredientSlugs.includes(ingredient.slug)
);

const cosmetologyUrl = process.env.NEXT_PUBLIC_COSMETOLOGY_URL ?? "http://localhost:3001";
const vitalityUrl = process.env.NEXT_PUBLIC_VITALITY_URL ?? "http://localhost:3002";

export default function HerbalHomePage() {
  return (
    <main className="flex-1">
      {/* ── Ecosystem Hero ──────────────────────────────────────────────── */}
      <section className="relative flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-herbal-100/40 via-background to-background -z-10" />

        <div className="max-w-3xl mx-auto space-y-8">
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-herbal-800">
            Flurish Nourish Purpose
          </h1>
          <p className="text-xl md:text-2xl text-herbal-600 font-heading italic">
            Nature&apos;s Intelligence, Encyclopedized
          </p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            An ingredient intelligence ecosystem spanning herbal science,
            cosmetic formulation, and human vitality — bridging traditional
            knowledge with modern research.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" asChild>
              <Link href="/ingredients">Explore Ingredients</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/synthesizer">Try the Synthesizer</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Three Editions ──────────────────────────────────────────────── */}
      <section className="px-6 py-24 max-w-6xl mx-auto">
        <h2 className="font-heading text-3xl font-bold text-center mb-4">
          Three Lenses, One Ecosystem
        </h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          Every ingredient is multi-dimensional. FNP explores each dimension
          through a dedicated edition — interconnected by shared data and
          cross-edition intelligence.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {editions.map((ed) => (
            <a
              key={ed.title}
              href={ed.href}
              className="group relative rounded-2xl border bg-card p-8 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity ${ed.gradient}`} />
              <div className="relative">
                <div className="text-5xl mb-5">{ed.icon}</div>
                <h3 className="font-heading text-xl font-bold mb-2">{ed.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {ed.description}
                </p>
                <span className="text-xs font-medium text-primary">
                  {ed.stat}
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ── Cross-Edition Spotlight ─────────────────────────────────────── */}
      <section className="px-6 py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-3xl font-bold text-center mb-4">
            Cross-Edition Ingredient Spotlight
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Some ingredients span all three dimensions. Here&apos;s how a single
            plant looks through each lens.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {spotlightIngredients.map((item) => (
              <div key={item.name} className="rounded-xl border bg-card p-6 shadow-sm">
                <h3 className="font-heading text-lg font-semibold mb-4">{item.name}</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <span className="text-lg shrink-0">🌿</span>
                    <p className="text-sm text-muted-foreground">{item.herbal}</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-lg shrink-0">🧴</span>
                    <p className="text-sm text-muted-foreground">{item.cosmetology}</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-lg shrink-0">⚡</span>
                    <p className="text-sm text-muted-foreground">{item.vitality}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission ─────────────────────────────────────────────────────── */}
      <section className="px-6 py-24 max-w-4xl mx-auto text-center">
        <h2 className="font-heading text-3xl font-bold mb-6">Our Philosophy</h2>
        <p className="text-lg text-muted-foreground leading-relaxed mb-4">
          Flurish Nourish Purpose is built on a simple premise: <strong className="text-foreground">you deserve to understand what you consume,
          apply, and practice</strong>. Every ingredient, every protocol, every formulation
          should be transparent, evidence-grounded, and culturally respectful.
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed">
          We combine AI synthesis, peer-reviewed research, and traditional
          knowledge into an open platform — empowering you to ask &ldquo;what
          if?&rdquo; and find answers worth trusting.
        </p>
      </section>

      {/* ── Herbal Featured Carousel ────────────────────────────────────── */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <FeaturedIngredientsCarousel ingredients={featuredIngredients} />
      </section>

      {/* ── Herbal Modules ──────────────────────────────────────────────── */}
      <section className="px-6 py-24 max-w-6xl mx-auto">
        <h2 className="font-heading text-3xl font-bold text-center mb-16">
          Discover What&apos;s Inside
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {modules.map((mod) => (
            <div
              key={mod.title}
              className="group rounded-xl border bg-card p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-4xl mb-4">{mod.icon}</div>
              <h3 className="font-heading text-lg font-semibold mb-2">
                {mod.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {mod.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t px-6 py-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Flurish Nourish Purpose. Educational purposes only —
            not medical advice.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/about" className="hover:text-foreground transition-colors">
              About
            </Link>
            <Link href="/methodology" className="hover:text-foreground transition-colors">
              Methodology
            </Link>
            <Link href="/disclaimer" className="hover:text-foreground transition-colors">
              Disclaimer
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

const modules = [
  {
    icon: "🌿",
    title: "Ingredient Encyclopedia",
    description:
      "900+ botanicals with pH values, alkaline ratings, nutrient profiles, and cultural histories.",
  },
  {
    icon: "⚗️",
    title: "Synthesizer",
    description:
      "Combine 2–7 ingredients and receive AI-generated remedies, recipes, and synergy analyses.",
  },
  {
    icon: "💭",
    title: "What If Explorer",
    description:
      'Speculative research articles — "What if sea moss is the most complete food on Earth?"',
  },
  {
    icon: "📖",
    title: "Recipe Library",
    description:
      "Tradition-rooted recipes organized by benefit, season, and healing system.",
  },
];

const editions = [
  {
    icon: "🌿",
    title: "Herbal Edition",
    href: "/",
    gradient: "bg-gradient-to-br from-herbal-100/20 to-transparent",
    description:
      "900+ herbs, roots, and botanicals with pH values, alkaline ratings, nutrient profiles, and AI-powered synergy analysis.",
    stat: "900+ ingredients · Synthesizer · Recipe Library",
  },
  {
    icon: "🧴",
    title: "Cosmetology Edition",
    href: cosmetologyUrl,
    gradient: "bg-gradient-to-br from-plum-100/20 to-transparent",
    description:
      "INCI nomenclature, comedogenic ratings, formulation chemistry, skin & hair intelligence, and cultural beauty traditions.",
    stat: "150+ ingredients · Formulator · Skin & Hair Intelligence",
  },
  {
    icon: "⚡",
    title: "Vitality Edition",
    href: vitalityUrl,
    gradient: "bg-gradient-to-br from-navy-100/20 to-transparent",
    description:
      "Water, pH, autophagy, fasting, and circadian biology — transformed into personalized 24-hour protocols.",
    stat: "5 Pillars · Circadian Atlas · PRAL Calculator",
  },
];

const spotlightIngredients = [
  {
    name: "Turmeric (Curcuma longa)",
    herbal: "Anti-inflammatory powerhouse with curcumin bioactivity. Alkaline-forming, synergistic with black pepper.",
    cosmetology: "Brightening agent for hyperpigmentation. Used in traditional Haldi ceremonies and modern serums.",
    vitality: "Autophagy inducer via mTOR inhibition. Circadian-relevant: absorption peaks with morning meals.",
  },
  {
    name: "Moringa (Moringa oleifera)",
    herbal: "Complete amino acid profile, high mineral density. Traditional use across Ayurveda and African healing.",
    cosmetology: "Oleic acid–rich seed oil. Scalp nourishment, anti-pollution antioxidant protection.",
    vitality: "Rich in quercetin — fasting-compatible compound that supports AMPK activation and cellular cleanup.",
  },
  {
    name: "Rosehip (Rosa canina)",
    herbal: "Vitamin C–dense adaptogen support. Traditional use in European and Andean herbalism.",
    cosmetology: "Retinol-alternative oil for skin regeneration. Linoleic-rich, non-comedogenic. Scar and tone correction.",
    vitality: "Polyphenol profile supports pH buffering. Anti-inflammatory compounds synchronize with post-fast refeeding.",
  },
];
