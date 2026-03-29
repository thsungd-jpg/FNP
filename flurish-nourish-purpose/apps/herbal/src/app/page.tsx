import Link from "next/link";
import { Button, IntentCard, MotionSection, RecentlyViewedSection, DiscoveryLane } from "@fnp/ui";
import type { DiscoveryItem } from "@fnp/ui";
import { Search, FlaskConical, BookOpen, Lightbulb, Leaf, Apple, Sprout, Flame, Moon, Droplets, Globe } from "lucide-react";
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
      {/* ── Intent Hero ─────────────────────────────────────────────────── */}
      <section className="relative px-6 pt-16 pb-8 md:pt-20 md:pb-12">
        <div className="absolute inset-0 bg-gradient-to-b from-herbal-100/40 via-background to-background -z-10" />
        <div className="mx-auto max-w-4xl text-center space-y-5">
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-herbal-800 dark:text-herbal-200"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Nature&apos;s Intelligence, Encyclopedized
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {ingredients.length}+ botanicals with pH values, synergy analysis,
            and AI-powered synthesis — bridging traditional knowledge with modern
            research.
          </p>
        </div>
      </section>

      {/* ── Primary Intent Cards ────────────────────────────────────────── */}
      <MotionSection className="px-6 pb-16">
        <div className="mx-auto max-w-5xl grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <IntentCard
            icon={<Search className="h-5 w-5" />}
            title="Explore Ingredients"
            description="Browse 900+ herbs, roots, and botanicals with pH, nutrients, and cultural context."
            cta="Open catalog"
            href="/ingredients"
            edition="herbal"
          />
          <IntentCard
            icon={<FlaskConical className="h-5 w-5" />}
            title="Synthesizer"
            description="Combine 2–7 ingredients and receive AI-generated synergy analysis and remedies."
            cta="Start combining"
            href="/synthesizer"
            edition="herbal"
          />
          <IntentCard
            icon={<BookOpen className="h-5 w-5" />}
            title="Recipe Library"
            description="Tradition-rooted recipes organized by benefit, season, and healing system."
            cta="Browse recipes"
            href="/recipes"
            edition="herbal"
          />
          <IntentCard
            icon={<Lightbulb className="h-5 w-5" />}
            title="What If Explorer"
            description="Speculative research articles exploring the boundaries of botanical science."
            cta="Read articles"
            href="/what-if"
            edition="herbal"
          />
        </div>
      </MotionSection>

      {/* ── Featured Carousel ───────────────────────────────────────────── */}
      <MotionSection delay={1} className="px-6 pb-16">
        <div className="mx-auto max-w-6xl">
          <FeaturedIngredientsCarousel ingredients={featuredIngredients} />
        </div>
      </MotionSection>

      {/* ── Cross-Edition Spotlight ─────────────────────────────────────── */}
      <MotionSection delay={2} className="px-6 py-16 bg-muted/30">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-2xl md:text-3xl font-bold text-center mb-3"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            One Ingredient, Three Lenses
          </h2>
          <p className="text-center text-muted-foreground mb-10 max-w-xl mx-auto">
            See how a single plant looks through the herbal, cosmetology, and
            vitality perspectives.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {spotlightIngredients.map((item) => (
              <div key={item.name} className="rounded-xl border border-border/60 bg-card p-6">
                <h3
                  className="text-lg font-semibold mb-4"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {item.name}
                </h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-start gap-2">
                    <Leaf className="h-4 w-4 mt-0.5 shrink-0 text-emerald-600" />
                    <p>{item.herbal}</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <FlaskConical className="h-4 w-4 mt-0.5 shrink-0 text-purple-600" />
                    <p>{item.cosmetology}</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Apple className="h-4 w-4 mt-0.5 shrink-0 text-blue-600" />
                    <p>{item.vitality}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      {/* ── Discovery Lanes ────────────────────────────────────────── */}
      <MotionSection delay={2.5} className="px-6 pb-12">
        <div className="mx-auto max-w-6xl space-y-10">
          <DiscoveryLane
            title="Start Here"
            subtitle="Popular entry points for newcomers"
            edition="herbal"
            items={beginnerLane}
            seeAllHref="/ingredients"
          />
          <DiscoveryLane
            title="By Healing Tradition"
            subtitle="Explore botanicals through their cultural origins"
            edition="herbal"
            items={traditionLane}
          />
        </div>
      </MotionSection>

      {/* ── Recently Viewed ──────────────────────────────────────────── */}
      <div className="mx-auto max-w-5xl px-6">
        <RecentlyViewedSection edition="herbal" />
      </div>

      {/* ── Ecosystem Cards ─────────────────────────────────────────────── */}
      <MotionSection delay={3} className="px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2
            className="text-2xl md:text-3xl font-bold text-center mb-10"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Three Editions, One Ecosystem
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {editions.map((ed) => (
              <a
                key={ed.title}
                href={ed.href}
                className="group rounded-2xl border border-border/60 bg-card p-7 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
              >
                <h3
                  className="text-lg font-semibold mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {ed.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  {ed.description}
                </p>
                <span className="text-xs font-medium text-primary">
                  {ed.stat}
                </span>
              </a>
            ))}
          </div>
        </div>
      </MotionSection>

      {/* Footer */}
      <footer className="border-t px-6 py-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Flurish Nourish Purpose. Educational purposes only —
            not medical advice.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
            <Link href="/methodology" className="hover:text-foreground transition-colors">Methodology</Link>
            <Link href="/disclaimer" className="hover:text-foreground transition-colors">Disclaimer</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

const editions = [
  {
    title: "Herbal Edition",
    href: "/",
    description:
      "900+ herbs, roots, and botanicals with pH values, alkaline ratings, nutrient profiles, and AI-powered synergy analysis.",
    stat: "900+ ingredients · Synthesizer · Recipe Library",
  },
  {
    title: "Cosmetology Edition",
    href: cosmetologyUrl,
    description:
      "INCI nomenclature, comedogenic ratings, formulation chemistry, skin & hair intelligence, and cultural beauty traditions.",
    stat: "150+ ingredients · Formulator · Skin & Hair Intelligence",
  },
  {
    title: "Vitality Edition",
    href: vitalityUrl,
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

const beginnerLane: DiscoveryItem[] = [
  { title: "Turmeric", description: "Anti-inflammatory golden root. Pairs with black pepper.", href: "/ingredients/turmeric", icon: <Leaf className="size-4" />, badge: "Popular" },
  { title: "Ashwagandha", description: "Adaptogen for stress and resilience.", href: "/ingredients/ashwagandha", icon: <Sprout className="size-4" /> },
  { title: "Moringa", description: "Complete amino acids and minerals.", href: "/ingredients/moringa", icon: <Leaf className="size-4" />, badge: "Superfood" },
  { title: "Sea Moss", description: "92 of 102 minerals. Alkaline powerhouse.", href: "/ingredients/sea-moss", icon: <Droplets className="size-4" /> },
  { title: "Elderberry", description: "Immune-boosting berry with deep tradition.", href: "/ingredients/elderberry", icon: <Leaf className="size-4" /> },
  { title: "Ginger", description: "Digestive tonic and circulation enhancer.", href: "/ingredients/ginger", icon: <Flame className="size-4" /> },
];

const traditionLane: DiscoveryItem[] = [
  { title: "Ayurvedic Herbs", description: "Ashwagandha, turmeric, holy basil and more.", href: "/ingredients?tradition=ayurvedic", icon: <Globe className="size-4" /> },
  { title: "Dr. Sebi Approved", description: "Alkaline botanicals from the Sebi methodology.", href: "/ingredients?tradition=dr-sebi", icon: <Leaf className="size-4" /> },
  { title: "TCM Botanicals", description: "Traditional Chinese Medicine staples.", href: "/ingredients?tradition=tcm", icon: <Globe className="size-4" /> },
  { title: "European Herbalism", description: "Chamomile, elderflower, valerian and more.", href: "/ingredients?tradition=european", icon: <Globe className="size-4" /> },
  { title: "West African Healing", description: "Moringa, baobab, and shea butter tree.", href: "/ingredients?tradition=west-african", icon: <Globe className="size-4" /> },
  { title: "Fasting-Friendly", description: "Herbs that support fasting and detox.", href: "/ingredients?benefit=detox", icon: <Moon className="size-4" /> },
];
