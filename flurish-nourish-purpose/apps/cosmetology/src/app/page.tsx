import Link from "next/link";
import { IntentCard, MotionSection, RecentlyViewedSection, DiscoveryLane } from "@fnp/ui";
import type { DiscoveryItem } from "@fnp/ui";
import { Search, FlaskConical, ShieldAlert, Sparkles, Droplet, Scissors, Sun, ScanEye } from "lucide-react";
import { ingredients } from "../data/ingredients";
import { FeaturedByConcern } from "../components/featured-by-concern";

export default function CosmetologyHomePage() {
  return (
    <main className="flex-1">
      {/* ── Intent Hero ─────────────────────────────────────────────────── */}
      <section className="relative px-6 pt-16 pb-8 md:pt-20 md:pb-12">
        <div className="absolute inset-0 bg-gradient-to-b from-plum-100/30 via-background to-background -z-10" />
        <div className="mx-auto max-w-4xl text-center space-y-5">
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-plum-800 dark:text-plum-200"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Know What Touches Your Skin
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Decode {ingredients.length} cosmetic ingredients with scientific
            precision — INCI nomenclature, comedogenic ratings, formulation
            chemistry, and cultural beauty traditions.
          </p>
        </div>
      </section>

      {/* ── Primary Intent Cards ────────────────────────────────────────── */}
      <MotionSection className="px-6 pb-16">
        <div className="mx-auto max-w-5xl grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <IntentCard
            icon={<Search className="h-5 w-5" />}
            title="Decode an Ingredient"
            description="INCI names, comedogenic ratings, fatty acid profiles, and safety data."
            cta="Browse ingredients"
            href="/ingredients"
            edition="cosmetology"
          />
          <IntentCard
            icon={<FlaskConical className="h-5 w-5" />}
            title="Build a Formulation"
            description="HLB calculations, phase management, preservation systems, and AI guidance."
            cta="Open formulator"
            href="/formulator"
            edition="cosmetology"
          />
          <IntentCard
            icon={<ShieldAlert className="h-5 w-5" />}
            title="Solve a Concern"
            description="Evidence-based solutions for skin, hair, and scalp concerns."
            cta="Explore concerns"
            href="/concern-database"
            edition="cosmetology"
          />
          <IntentCard
            icon={<Sparkles className="h-5 w-5" />}
            title="Skin & Hair Intelligence"
            description="Personalized recommendations by skin type, hair porosity, and goals."
            cta="Get started"
            href="/skin-hair"
            edition="cosmetology"
          />
        </div>
      </MotionSection>

      {/* ── Featured by Concern ─────────────────────────────────────────── */}
      <MotionSection delay={1} className="px-6 pb-16">
        <div className="mx-auto max-w-6xl">
          <FeaturedByConcern />
        </div>
      </MotionSection>

      {/* ── Discovery Lanes ────────────────────────────────────────── */}
      <MotionSection delay={1.5} className="px-6 pb-12">
        <div className="mx-auto max-w-6xl space-y-10">
          <DiscoveryLane
            title="Start Here"
            subtitle="Common starting points for ingredient research"
            edition="cosmetology"
            items={beginnerLane}
            seeAllHref="/ingredients"
          />
          <DiscoveryLane
            title="By Concern"
            subtitle="Find ingredients for your specific concern"
            edition="cosmetology"
            items={concernLane}
            seeAllHref="/concern-database"
          />
        </div>
      </MotionSection>

      {/* ── Recently Viewed ──────────────────────────────────────────── */}
      <div className="mx-auto max-w-6xl px-6">
        <RecentlyViewedSection edition="cosmetology" />
      </div>

      {/* ── Beauty Intelligence Suite ───────────────────────────────────── */}
      <MotionSection delay={2} className="px-6 py-16 bg-muted/30">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-2xl md:text-3xl font-bold text-center mb-10"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Your Beauty Intelligence Suite
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((mod) => (
              <div
                key={mod.title}
                className="rounded-xl border border-border/60 bg-card p-6 transition-shadow hover:shadow-sm"
              >
                <mod.icon className="h-8 w-8 mb-3 text-primary/70" />
                <h3
                  className="text-lg font-semibold mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {mod.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {mod.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      {/* Footer */}
      <footer className="border-t px-6 py-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} FNP Cosmetology. For educational
            purposes — always patch test new ingredients.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
            <Link href="/concern-database" className="hover:text-foreground transition-colors">Concern Database</Link>
            <Link href="/disclaimer" className="hover:text-foreground transition-colors">Disclaimer</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

const modules = [
  {
    icon: Search,
    title: "Ingredient Intelligence",
    description:
      "INCI names, comedogenic ratings, fatty acid profiles, and safety classifications for hundreds of natural ingredients.",
  },
  {
    icon: FlaskConical,
    title: "Formulation Engine",
    description:
      "AI-powered formulation builder with HLB calculations, phase management, preservation systems, and regulatory awareness.",
  },
  {
    icon: Sparkles,
    title: "Skin & Hair Systems",
    description:
      "Personalized recommendations based on skin type, hair porosity, and specific concerns like hyperpigmentation or scalp health.",
  },
  {
    icon: ShieldAlert,
    title: "Concern Database",
    description:
      "Evidence-based safety profiles for ingredients of concern — endocrine disruptors, allergens, and regulatory status.",
  },
];

const beginnerLane: DiscoveryItem[] = [
  { title: "Jojoba Oil", description: "Mimics sebum. Non-comedogenic. The universal carrier.", href: "/ingredients/jojoba-oil", icon: <Droplet className="size-4" />, badge: "Essential" },
  { title: "Hyaluronic Acid", description: "Holds 1000x its weight in water.", href: "/ingredients/hyaluronic-acid", icon: <Droplet className="size-4" /> },
  { title: "Niacinamide", description: "Barrier repair, pore refinement, and brightening.", href: "/ingredients/niacinamide", icon: <Sparkles className="size-4" />, badge: "Popular" },
  { title: "Shea Butter", description: "Rich emollient from the African karite tree.", href: "/ingredients/shea-butter", icon: <Droplet className="size-4" /> },
  { title: "Rosehip Oil", description: "Retinol alternative. Linoleic-rich, scar correction.", href: "/ingredients/rosehip-oil", icon: <Droplet className="size-4" /> },
  { title: "Tea Tree Oil", description: "Antimicrobial essential oil for blemish-prone skin.", href: "/ingredients/tea-tree-oil", icon: <Droplet className="size-4" /> },
];

const concernLane: DiscoveryItem[] = [
  { title: "Acne & Blemishes", description: "Non-comedogenic ingredients and antimicrobial actives.", href: "/concern-database?concern=acne", icon: <ScanEye className="size-4" /> },
  { title: "Hyperpigmentation", description: "Brightening agents and melanin-regulating actives.", href: "/concern-database?concern=hyperpigmentation", icon: <Sun className="size-4" /> },
  { title: "Scalp Health", description: "Soothing and clarifying ingredients for the scalp.", href: "/concern-database?concern=scalp-health", icon: <Scissors className="size-4" /> },
  { title: "Sensitivity", description: "Gentle, hypoallergenic, and barrier-supporting actives.", href: "/concern-database?concern=sensitivity", icon: <ShieldAlert className="size-4" /> },
  { title: "Anti-Aging", description: "Collagen support, antioxidants, and cellular renewal.", href: "/concern-database?concern=anti-aging", icon: <Sparkles className="size-4" /> },
  { title: "Formulator", description: "Build a complete formulation with AI guidance.", href: "/formulator", icon: <FlaskConical className="size-4" />, badge: "Tool" },
];
