import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Breadcrumbs, Card, CardContent, CategoryIcon } from "@fnp/ui";
import { Droplets, Droplet, Sprout, Leaf, Waves, Link2, Pipette, Zap, ShieldCheck, type LucideIcon } from "lucide-react";
import {
  getIngredientsByHairType,
  hairTypes,
  type CosmetologyIngredient,
} from "../../data/ingredients";

export const metadata: Metadata = {
  title: "Hair Intelligence",
  description:
    "Find the best botanical ingredients for your hair type — from fine and oily to thick, curly, and color-treated.",
};

// ─── Hair type metadata ──────────────────────────────────────────

const HAIR_TYPE_INFO: Record<string, { icon: LucideIcon; label: string; description: string; focus: string[] }> = {
  dry: {
    icon: Droplets,
    label: "Dry Hair",
    description: "Lacking moisture and natural oils. Requires deep conditioning, humectants, and sealing oils to restore hydration and prevent breakage.",
    focus: ["Deep conditioning", "Humectant-rich", "Sealing oils"],
  },
  oily: {
    icon: Droplet,
    label: "Oily Hair",
    description: "Excess scalp sebum production. Benefits from lightweight, clarifying ingredients that balance oil without over-stripping.",
    focus: ["Scalp balance", "Lightweight oils", "Clarifying actives"],
  },
  fine: {
    icon: Sprout,
    label: "Fine Hair",
    description: "Thin strand diameter, easily weighed down. Needs volumizing, lightweight ingredients that add body without buildup.",
    focus: ["Volumizing", "No-buildup", "Lightweight conditioning"],
  },
  thick: {
    icon: Leaf,
    label: "Thick Hair",
    description: "Dense strand structure that can handle richer formulations. Benefits from heavier butters and oils for smoothing and taming.",
    focus: ["Rich emollients", "Smoothing", "Frizz control"],
  },
  curly: {
    icon: Waves,
    label: "Curly Hair",
    description: "Naturally textured with curl pattern. Requires moisture retention, definition, and anti-frizz ingredients. Avoid sulfates and drying alcohols.",
    focus: ["Moisture retention", "Curl definition", "Anti-frizz"],
  },
  straight: {
    icon: Link2,
    label: "Straight Hair",
    description: "Lacks natural texture. Benefits from lightweight conditioning and volumizing ingredients to prevent flat, limp results.",
    focus: ["Lightweight conditioning", "Volume", "Shine"],
  },
  color_treated: {
    icon: Pipette,
    label: "Color-Treated Hair",
    description: "Chemically processed hair with altered cuticle structure. Needs gentle, sulfate-free care with UV protection and bond-repair ingredients.",
    focus: ["Bond repair", "UV protection", "Color preservation"],
  },
  damaged: {
    icon: Zap,
    label: "Damaged Hair",
    description: "Compromised cuticle from heat, chemical, or mechanical stress. Requires protein-rich, restorative ingredients for structural repair.",
    focus: ["Protein repair", "Cuticle sealing", "Deep restoration"],
  },
  normal: {
    icon: Zap,
    label: "Normal Hair",
    description: "Healthy, well-balanced hair. Focus on maintenance, protection, and prevention with versatile botanical ingredients.",
    focus: ["Maintenance", "Protective care", "Versatile botanicals"],
  },
  low_porosity: {
    icon: ShieldCheck,
    label: "Low Porosity",
    description: "Tightly sealed cuticle that resists moisture absorption. Benefits from lightweight, heat-activated, and humectant-based ingredients.",
    focus: ["Lightweight penetration", "Heat-activated care", "Humectants"],
  },
  high_porosity: {
    icon: Waves,
    label: "High Porosity",
    description: "Open cuticle that absorbs and loses moisture quickly. Needs sealing butters, proteins, and layered moisture-lock techniques.",
    focus: ["Sealing butters", "Protein fillers", "Moisture lock"],
  },
};

function formatLabel(s: string): string {
  return s.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

// ─── Ingredient Card ─────────────────────────────────────────────

function IngredientCard({ ingredient }: { ingredient: CosmetologyIngredient }) {
  const cosmo = ingredient.cosmetology;
  return (
    <Link href={`/ingredients/${ingredient.slug}/profile`}>
      <Card className="h-full hover:shadow-md transition-shadow cursor-pointer border-champagne-100 dark:border-champagne-900/30">
        <CardContent className="p-4">
          <div className="flex items-start gap-2">
            <span className="text-lg text-plum-600 dark:text-plum-400">
              <CategoryIcon category={ingredient.category} className="size-5" />
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-plum-800 dark:text-plum-200 truncate">
                {ingredient.name_common}
              </h3>
              {cosmo?.inci_name && (
                <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate italic">
                  {cosmo.inci_name}
                </p>
              )}
            </div>
          </div>

          <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
            {ingredient.description}
          </p>

          <div className="mt-3 flex flex-wrap gap-1">
            {(ingredient.benefits ?? []).slice(0, 3).map((b) => (
              <Badge key={b} variant="outline" className="text-[10px] border-champagne-200 text-champagne-700 dark:border-champagne-800 dark:text-champagne-300">
                {b}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

// ─── Page ────────────────────────────────────────────────────────

export default function HairIntelligencePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-champagne-50/50 to-white dark:from-slate-950 dark:to-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Hair Intelligence" }]}
          className="mb-6"
        />

        <h1 className="text-3xl font-bold tracking-tight text-plum-900 dark:text-plum-100 sm:text-4xl">
          Hair Intelligence
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
          Find the best botanical ingredients for your hair type — matched from our database
          of 150 cosmetic ingredients with porosity data, concern tags, and formulation guidance.
        </p>

        <div className="mt-10 space-y-12">
          {hairTypes.map((hairType) => {
            const info = HAIR_TYPE_INFO[hairType];
            const matched = getIngredientsByHairType(hairType);

            if (matched.length === 0) return null;

            return (
              <section key={hairType} id={hairType}>
                <div className="mb-4">
                  <h2 className="text-xl font-bold text-plum-800 dark:text-plum-200 flex items-center gap-2">
                    {info && <info.icon className="size-5 text-champagne-600 dark:text-champagne-400" />}
                    {info?.label ?? formatLabel(hairType)}
                  </h2>
                  {info && (
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
                      {info.description}
                    </p>
                  )}
                  {info?.focus && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {info.focus.map((f) => (
                        <Badge key={f} variant="outline" className="text-xs border-champagne-200 text-champagne-700 dark:border-champagne-800 dark:text-champagne-300">
                          {f}
                        </Badge>
                      ))}
                    </div>
                  )}
                  <p className="mt-2 text-xs text-slate-500">
                    {matched.length} ingredient{matched.length !== 1 ? "s" : ""} matched
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {matched.slice(0, 12).map((ing) => (
                    <IngredientCard key={ing.id} ingredient={ing} />
                  ))}
                </div>

                {matched.length > 12 && (
                  <p className="mt-3 text-xs text-slate-500">
                    +{matched.length - 12} more — browse the{" "}
                    <Link href="/ingredients" className="text-plum-600 underline hover:text-plum-800">
                      full ingredient library
                    </Link>
                  </p>
                )}
              </section>
            );
          })}
        </div>

        {/* Quick nav anchors */}
        <div className="mt-12 border-t border-slate-200 dark:border-slate-700 pt-6">
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Jump to hair type:</h3>
          <div className="flex flex-wrap gap-2">
            {hairTypes.map((t) => (
              <a
                key={t}
                href={`#${t}`}
                className="rounded-lg border border-champagne-200 dark:border-champagne-800 px-3 py-1.5 text-xs text-champagne-700 dark:text-champagne-300 hover:bg-champagne-50 dark:hover:bg-champagne-900/20 transition"
              >
                {(() => { const I = HAIR_TYPE_INFO[t]?.icon; return I ? <I className="size-3.5 inline mr-1" /> : null; })()} {HAIR_TYPE_INFO[t]?.label ?? formatLabel(t)}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex gap-4 text-sm">
          <Link href="/skin-intelligence" className="text-plum-600 hover:text-plum-800 dark:text-plum-300 transition-colors">
            ← Skin Intelligence
          </Link>
          <Link href="/concern-database" className="text-plum-600 hover:text-plum-800 dark:text-plum-300 transition-colors">
            Concern Database →
          </Link>
        </div>
      </div>
    </main>
  );
}
