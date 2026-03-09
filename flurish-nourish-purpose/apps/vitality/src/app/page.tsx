import Link from "next/link";
import { Button } from "@fnp/ui";

export default function VitalityHomePage() {
  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-100/30 via-background to-background -z-10" />

        <div className="max-w-3xl mx-auto space-y-8">
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-navy-800">
            Flurish Nourish Purpose <span className="text-glacial-500">Vitality</span>
          </h1>
          <p className="text-xl md:text-2xl text-navy-600 font-heading italic">
            Understand Your Body&apos;s Deepest Rhythms
          </p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Explore the interconnected science of water, pH, autophagy, fasting,
            and circadian biology. Transform peer-reviewed research into
            personalized 24-hour protocols aligned with your unique chronotype.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" asChild>
              <Link href="/encyclopedia">
                Explore the Science
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/circadian-atlas">
                Circadian Atlas
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Five Pillars */}
      <section className="px-6 py-24 max-w-6xl mx-auto">
        <h2 className="font-heading text-3xl font-bold text-center mb-4">
          Five Pillars of Vitality
        </h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          Each pillar represents a dimension of cellular health. Together, they
          form an integrated system for understanding your biology.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group rounded-xl border bg-card p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-4xl mb-4">{pillar.icon}</div>
              <h3 className="font-heading text-lg font-semibold mb-2">
                {pillar.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tools Preview */}
      <section className="px-6 py-24 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-3xl font-bold text-center mb-16">
            Your Vitality Toolkit
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {tools.map((tool) => (
              <div
                key={tool.title}
                className="rounded-xl border bg-card p-8 shadow-sm"
              >
                <div className="text-3xl mb-3">{tool.icon}</div>
                <h3 className="font-heading text-xl font-semibold mb-3">
                  {tool.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {tool.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t px-6 py-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} FNP Vitality. Educational
            resource — not medical advice. Consult healthcare providers before
            fasting or changing health protocols.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/about" className="hover:text-foreground transition-colors">
              About
            </Link>
            <Link href="/evidence-framework" className="hover:text-foreground transition-colors">
              Evidence Framework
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

const pillars = [
  {
    icon: "💧",
    title: "Water Intelligence",
    description:
      "Explore water types, molecular hydrogen, mineralization, and optimal hydration strategies tied to circadian timing.",
  },
  {
    icon: "⚖️",
    title: "pH & Alkalinity",
    description:
      "PRAL calculations, acid-base food mapping, urinary pH tracking, and the interplay between diet and blood buffering.",
  },
  {
    icon: "🔄",
    title: "Autophagy",
    description:
      "Cellular recycling mechanisms — mTOR, AMPK, spermidine, and compounds that modulate self-cleaning pathways.",
  },
  {
    icon: "⏳",
    title: "Fasting Science",
    description:
      "Evidence-based fasting protocols with stage-by-stage biological effects, adaptation plans, and safety guidance.",
  },
  {
    icon: "🌅",
    title: "Circadian Biology",
    description:
      "Chronotype assessment, circadian phase mapping, and personalized timing for eating, fasting, light exposure, and sleep.",
  },
];

const tools = [
  {
    icon: "🗺️",
    title: "Circadian Atlas",
    description:
      "A personalized 24-hour map of your physiological windows — from cortisol awakening peak to melatonin onset. Built from your chronotype using the Munich Chronotype Questionnaire methodology.",
  },
  {
    icon: "📊",
    title: "PRAL Calculator",
    description:
      "Calculate the acid or alkaline load of any food or meal using the Remer & Manz PRAL formula. Build pH-optimized meal plans and visualize your daily acid-base balance.",
  },
  {
    icon: "🧬",
    title: "Integration Synthesizer",
    description:
      "Combine your chronotype, fasting preference, dietary goals, and health conditions into a unified 24-hour protocol — with circadian-aligned hydration, eating, and autophagy windows.",
  },
  {
    icon: "📈",
    title: "Interactive Visualizations",
    description:
      "D3.js-powered circadian clocks, fasting timeline charts, PRAL spectrum visualizations, and autophagy cascade diagrams.",
  },
];
