import Link from "next/link";
import { IntentCard, MotionSection, RecentlyViewedSection, DiscoveryLane } from "@fnp/ui";
import type { DiscoveryItem } from "@fnp/ui";
import { BookOpen, Clock, Timer, Calculator, Droplets, Scale, RefreshCcw, Sunrise } from "lucide-react";

export default function VitalityHomePage() {
  return (
    <main className="flex-1">
      {/* ── Intent Hero ─────────────────────────────────────────────────── */}
      <section className="relative px-6 pt-16 pb-8 md:pt-20 md:pb-12">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-100/30 via-background to-background -z-10" />
        <div className="mx-auto max-w-4xl text-center space-y-5">
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-navy-800 dark:text-navy-200"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Understand Your Body&apos;s Deepest Rhythms
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Water, pH, autophagy, fasting, and circadian biology — transformed
            into personalized 24-hour protocols aligned with your chronotype.
          </p>
        </div>
      </section>

      {/* ── Primary Intent Cards ────────────────────────────────────────── */}
      <MotionSection className="px-6 pb-16">
        <div className="mx-auto max-w-5xl grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <IntentCard
            icon={<BookOpen className="h-5 w-5" />}
            title="Explore the Science"
            description="Peer-reviewed entries on water, pH, autophagy, fasting, and circadian systems."
            cta="Open encyclopedia"
            href="/encyclopedia"
            edition="vitality"
          />
          <IntentCard
            icon={<Clock className="h-5 w-5" />}
            title="Map Circadian Rhythm"
            description="A personalized 24-hour map from cortisol peak to melatonin onset."
            cta="Open atlas"
            href="/circadian-atlas"
            edition="vitality"
          />
          <IntentCard
            icon={<Timer className="h-5 w-5" />}
            title="Build Fasting Protocol"
            description="Stage-by-stage biological effects, adaptation plans, and safety guidance."
            cta="Design protocol"
            href="/fasting"
            edition="vitality"
          />
          <IntentCard
            icon={<Calculator className="h-5 w-5" />}
            title="Calculate PRAL"
            description="Acid or alkaline load of any food or meal using the Remer & Manz formula."
            cta="Open calculator"
            href="/pral"
            edition="vitality"
          />
        </div>
      </MotionSection>

      {/* ── Five Pillars ────────────────────────────────────────────────── */}
      <MotionSection delay={1} className="px-6 py-16 bg-muted/30">
        <div className="mx-auto max-w-6xl">
          <h2
            className="text-2xl md:text-3xl font-bold text-center mb-3"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Five Pillars of Vitality
          </h2>
          <p className="text-center text-muted-foreground mb-10 max-w-xl mx-auto">
            Each pillar represents a dimension of cellular health. Together they
            form an integrated system for understanding your biology.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-border/60 bg-card p-6 transition-shadow hover:shadow-sm"
              >
                <pillar.icon className="h-8 w-8 mb-3 text-primary/70" />
                <h3
                  className="text-lg font-semibold mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {pillar.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      {/* ── Discovery Lanes ────────────────────────────────────────── */}
      <MotionSection delay={1.5} className="px-6 pb-12">
        <div className="mx-auto max-w-5xl space-y-10">
          <DiscoveryLane
            title="Start Here"
            subtitle="Begin with the fundamentals"
            edition="vitality"
            items={beginnerLane}
            seeAllHref="/encyclopedia"
          />
          <DiscoveryLane
            title="Quick Tools"
            subtitle="Jump straight into an interactive tool"
            edition="vitality"
            items={toolLane}
          />
        </div>
      </MotionSection>

      {/* ── Recently Viewed ──────────────────────────────────────────── */}
      <div className="mx-auto max-w-5xl px-6">
        <RecentlyViewedSection edition="vitality" />
      </div>

      {/* ── Toolkit ─────────────────────────────────────────────────────── */}
      <MotionSection delay={2} className="px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2
            className="text-2xl md:text-3xl font-bold text-center mb-10"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Your Vitality Toolkit
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {tools.map((tool) => (
              <a
                key={tool.title}
                href={tool.href}
                className="group rounded-2xl border border-border/60 bg-card p-7 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
              >
                <tool.icon className="h-8 w-8 mb-3 text-primary/70 transition-colors group-hover:text-primary" />
                <h3
                  className="text-lg font-semibold mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {tool.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {tool.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </MotionSection>

      {/* Footer */}
      <footer className="border-t px-6 py-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} FNP Vitality. Educational
            resource — not medical advice. Consult healthcare providers before
            fasting or changing health protocols.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
            <Link href="/evidence-framework" className="hover:text-foreground transition-colors">Evidence Framework</Link>
            <Link href="/disclaimer" className="hover:text-foreground transition-colors">Disclaimer</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

const pillars = [
  {
    icon: Droplets,
    title: "Water Intelligence",
    description:
      "Molecular hydrogen, mineralization, and optimal hydration strategies tied to circadian timing.",
  },
  {
    icon: Scale,
    title: "pH & Alkalinity",
    description:
      "PRAL calculations, acid-base food mapping, urinary pH tracking, and diet-blood buffering interplay.",
  },
  {
    icon: RefreshCcw,
    title: "Autophagy",
    description:
      "Cellular recycling — mTOR, AMPK, spermidine, and compounds that modulate self-cleaning pathways.",
  },
  {
    icon: Timer,
    title: "Fasting Science",
    description:
      "Evidence-based protocols with stage-by-stage biological effects, adaptation plans, and safety guidance.",
  },
  {
    icon: Sunrise,
    title: "Circadian Biology",
    description:
      "Chronotype assessment, circadian phase mapping, and personalized timing for eating, fasting, and sleep.",
  },
];

const tools = [
  {
    icon: Clock,
    title: "Circadian Atlas",
    href: "/circadian-atlas",
    description:
      "A personalized 24-hour map of your physiological windows — cortisol awakening peak to melatonin onset.",
  },
  {
    icon: Calculator,
    title: "PRAL Calculator",
    href: "/pral",
    description:
      "Calculate the acid or alkaline load of any food or meal. Build pH-optimized meal plans.",
  },
  {
    icon: Timer,
    title: "Fasting Protocol Builder",
    href: "/fasting",
    description:
      "Design evidence-based fasting plans with adaptation guidance and safety constraints.",
  },
  {
    icon: BookOpen,
    title: "Vitality Encyclopedia",
    href: "/encyclopedia",
    description:
      "Deep entries on water science, autophagy mechanisms, and circadian optimization strategies.",
  },
];

const beginnerLane: DiscoveryItem[] = [
  { title: "Circadian Clock Fundamentals", description: "The 2017 Nobel Prize clock gene discovery.", href: "/encyclopedia/circadian-clock-fundamentals", icon: <Sunrise className="size-4" />, badge: "Start here" },
  { title: "Fasting Metabolic Stages", description: "Seven stages from glycogen to deep autophagy.", href: "/encyclopedia/fasting-metabolic-stages", icon: <Timer className="size-4" /> },
  { title: "PRAL Formula Explained", description: "How to calculate the acid load of any food.", href: "/encyclopedia/pral-formula-explained", icon: <Scale className="size-4" /> },
  { title: "Autophagy Fundamentals", description: "Your cells' self-cleaning system.", href: "/encyclopedia/autophagy-fundamentals", icon: <RefreshCcw className="size-4" /> },
  { title: "Molecular Hydrogen", description: "The selective antioxidant in water science.", href: "/encyclopedia/molecular-hydrogen", icon: <Droplets className="size-4" /> },
  { title: "Chronotypes Explained", description: "Morning larks to night owls — what's your type?", href: "/encyclopedia/chronotypes-explained", icon: <Clock className="size-4" /> },
];

const toolLane: DiscoveryItem[] = [
  { title: "Circadian Atlas", description: "Map your 24-hour physiological windows.", href: "/circadian-atlas", icon: <Clock className="size-4" />, badge: "Tool" },
  { title: "PRAL Calculator", description: "Calculate acid/alkaline load of any meal.", href: "/pral", icon: <Calculator className="size-4" />, badge: "Tool" },
  { title: "Fasting Protocol Builder", description: "Design an evidence-based fasting plan.", href: "/fasting", icon: <Timer className="size-4" />, badge: "Tool" },
  { title: "Evidence Framework", description: "How we classify scientific evidence.", href: "/evidence-framework", icon: <BookOpen className="size-4" /> },
];
