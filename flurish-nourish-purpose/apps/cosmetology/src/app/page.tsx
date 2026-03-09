import Link from "next/link";
import { Button } from "@fnp/ui";
import { ingredients } from "../data/ingredients";
import { FeaturedByConcern } from "../components/featured-by-concern";
import { CategoryGrid } from "../components/category-grid";

export default function CosmetologyHomePage() {
  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-plum-100/30 via-background to-background -z-10" />

        <div className="max-w-3xl mx-auto space-y-8">
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-plum-800 dark:text-plum-200">
            Flurish Nourish Purpose <span className="text-champagne-500">Cosmetology</span>
          </h1>
          <p className="text-xl md:text-2xl text-plum-600 dark:text-plum-400 font-heading italic">
            Know What Touches Your Skin
          </p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Decode {ingredients.length} cosmetic ingredients with scientific
            precision. Explore INCI nomenclature, comedogenic ratings,
            formulation chemistry, and cultural beauty traditions from around
            the world.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" asChild>
              <Link href="/ingredients">
                Explore {ingredients.length} Ingredients
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/formulator">Formulation Engine</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <CategoryGrid />

      {/* Featured by Concern */}
      <FeaturedByConcern />

      {/* Modules Preview */}
      <section className="px-6 py-24 max-w-6xl mx-auto">
        <h2 className="font-heading text-3xl font-bold text-center mb-16 text-plum-800 dark:text-plum-200">
          Your Beauty Intelligence Suite
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
            &copy; {new Date().getFullYear()} FNP Cosmetology. For educational
            purposes — always patch test new ingredients.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link
              href="/about"
              className="hover:text-foreground transition-colors"
            >
              About
            </Link>
            <Link
              href="/concern-database"
              className="hover:text-foreground transition-colors"
            >
              Concern Database
            </Link>
            <Link
              href="/disclaimer"
              className="hover:text-foreground transition-colors"
            >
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
    icon: "🧴",
    title: "Ingredient Intelligence",
    description:
      "INCI names, comedogenic ratings, fatty acid profiles, and safety classifications for hundreds of natural ingredients.",
  },
  {
    icon: "⚗️",
    title: "Formulation Engine",
    description:
      "AI-powered formulation builder with HLB calculations, phase management, preservation systems, and regulatory awareness.",
  },
  {
    icon: "✨",
    title: "Skin & Hair Systems",
    description:
      "Personalized recommendations based on skin type, hair porosity, and specific concerns like hyperpigmentation or scalp health.",
  },
  {
    icon: "⚠️",
    title: "Concern Database",
    description:
      "Evidence-based safety profiles for ingredients of concern — endocrine disruptors, allergens, and regulatory status.",
  },
  {
    icon: "🪷",
    title: "Ritual Library",
    description:
      "Cultural beauty rituals from global traditions with proper attribution, modern adaptations, and the science behind them.",
  },
];
