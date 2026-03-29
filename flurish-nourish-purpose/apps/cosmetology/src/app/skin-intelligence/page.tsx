import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Breadcrumbs, Card, CardContent, CategoryIcon, SkinTypeIcon, skinTypeIcons } from "@fnp/ui";
import { Droplets, Droplet, Waves, Flower2, Zap, CircleDot, type LucideIcon } from "lucide-react";
import {
  getIngredientsBySkinType,
  skinTypes,
  type CosmetologyIngredient,
} from "../../data/ingredients";

export const metadata: Metadata = {
  title: "Skin Intelligence",
  description:
    "Discover the best botanical ingredients for your skin type — evidence-based matching across oils, butters, extracts, and actives.",
};

// ─── Skin type metadata ──────────────────────────────────────────

const SKIN_TYPE_INFO: Record<string, { icon: LucideIcon; label: string; description: string; focus: string[] }> = {
  dry: {
    icon: Droplets,
    label: "Dry Skin",
    description: "Lacks natural sebum production. Needs rich emollients, occlusives, and humectants to restore barrier function and prevent transepidermal water loss (TEWL).",
    focus: ["Barrier repair", "Occlusive protection", "Humectant layering"],
  },
  oily: {
    icon: Droplet,
    label: "Oily Skin",
    description: "Overactive sebaceous glands producing excess sebum. Benefits from lightweight, non-comedogenic ingredients that regulate oil production without stripping.",
    focus: ["Sebum regulation", "Non-comedogenic oils", "Clay absorption"],
  },
  combination: {
    icon: Waves,
    label: "Combination Skin",
    description: "Mix of oily T-zone and dry cheeks. Requires balanced formulations — lightweight moisture with targeted treatment.",
    focus: ["Zone-specific treatment", "Balanced hydration", "Adaptogenic oils"],
  },
  sensitive: {
    icon: Flower2,
    label: "Sensitive Skin",
    description: "Reactive skin prone to redness, irritation, and inflammation. Requires gentle, anti-inflammatory ingredients with minimal sensitization potential.",
    focus: ["Anti-inflammatory", "Barrier support", "Fragrance-free formulation"],
  },
  normal: {
    icon: Zap,
    label: "Normal Skin",
    description: "Well-balanced sebum production and hydration. Can tolerate a wide range of ingredients — focus on maintenance and prevention.",
    focus: ["Antioxidant protection", "Collagen support", "UV defense"],
  },
  mature: {
    icon: Flower2,
    label: "Mature Skin",
    description: "Age-related changes: reduced collagen, elastin loss, slower cell turnover. Benefits from regenerative, firming, and deeply nourishing ingredients.",
    focus: ["Collagen stimulation", "Cell turnover", "Deep nourishment"],
  },
  acne_prone: {
    icon: CircleDot,
    label: "Acne-Prone Skin",
    description: "Prone to breakouts from excess sebum, bacteria, and inflammation. Requires non-comedogenic (rating ≤1), antibacterial, and anti-inflammatory ingredients.",
    focus: ["Comedogenic rating ≤1", "Antibacterial", "Pore-clearing"],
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
      <Card className="h-full hover:shadow-md transition-shadow cursor-pointer border-rose-100 dark:border-rose-900/30">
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
            {cosmo?.comedogenic_rating !== undefined && (
              <Badge
                variant="outline"
                className={`text-[10px] ${
                  cosmo.comedogenic_rating <= 1
                    ? "border-emerald-200 text-emerald-700 dark:border-emerald-800 dark:text-emerald-300"
                    : cosmo.comedogenic_rating <= 3
                    ? "border-yellow-200 text-yellow-700 dark:border-yellow-800 dark:text-yellow-300"
                    : "border-red-200 text-red-700 dark:border-red-800 dark:text-red-300"
                }`}
              >
                Comedogenic: {cosmo.comedogenic_rating}
              </Badge>
            )}
            {(ingredient.benefits ?? []).slice(0, 2).map((b) => (
              <Badge key={b} variant="outline" className="text-[10px] border-plum-200 text-plum-600 dark:border-plum-800 dark:text-plum-300">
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

export default function SkinIntelligencePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-50/50 to-white dark:from-slate-950 dark:to-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Skin Intelligence" }]}
          className="mb-6"
        />

        <h1 className="text-3xl font-bold tracking-tight text-plum-900 dark:text-plum-100 sm:text-4xl">
          Skin Intelligence
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
          Discover the best botanical ingredients for your skin type — matched from our database
          of 150 cosmetic ingredients with comedogenic ratings, concern tags, and formulation data.
        </p>

        <div className="mt-10 space-y-12">
          {skinTypes.map((skinType) => {
            const info = SKIN_TYPE_INFO[skinType];
            const matched = getIngredientsBySkinType(skinType);

            if (matched.length === 0) return null;

            return (
              <section key={skinType} id={skinType}>
                <div className="mb-4">
                  <h2 className="text-xl font-bold text-plum-800 dark:text-plum-200 flex items-center gap-2">
                    {info && <info.icon className="size-5 text-rose-600 dark:text-rose-400" />}
                    {info?.label ?? formatLabel(skinType)}
                  </h2>
                  {info && (
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
                      {info.description}
                    </p>
                  )}
                  {info?.focus && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {info.focus.map((f) => (
                        <Badge key={f} variant="outline" className="text-xs border-rose-200 text-rose-700 dark:border-rose-800 dark:text-rose-300">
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
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Jump to skin type:</h3>
          <div className="flex flex-wrap gap-2">
            {skinTypes.map((t) => (
              <a
                key={t}
                href={`#${t}`}
                className="rounded-lg border border-rose-200 dark:border-rose-800 px-3 py-1.5 text-xs text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition"
              >
                {(() => { const I = SKIN_TYPE_INFO[t]?.icon; return I ? <I className="size-3.5 inline mr-1" /> : null; })()} {SKIN_TYPE_INFO[t]?.label ?? formatLabel(t)}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex gap-4 text-sm">
          <Link href="/hair-intelligence" className="text-plum-600 hover:text-plum-800 dark:text-plum-300 transition-colors">
            Hair Intelligence →
          </Link>
          <Link href="/concern-database" className="text-plum-600 hover:text-plum-800 dark:text-plum-300 transition-colors">
            Concern Database →
          </Link>
        </div>
      </div>
    </main>
  );
}
