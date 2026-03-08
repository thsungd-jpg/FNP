import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Card, CardContent } from "@wi-if/ui";
import {
  ingredients,
  getIngredientsByConcern,
  concernTags,
  categoryEmoji,
} from "../../data/ingredients";

export const metadata: Metadata = {
  title: "Ingredient Concern Database",
  description:
    "Evidence-based safety profiles for cosmetic ingredients of concern — endocrine disruptors, allergens, sensitizers, and regulatory status.",
};

// ---------------------------------------------------------------------------
// Safety tier data
// ---------------------------------------------------------------------------

interface ConcernIngredient {
  name: string;
  slug: string;
  category: string;
  safetyTier: string;
  safetyLabel: string;
  description: string;
  allergens: string[];
  maxPct?: number;
  comedogenicRating?: number;
}

const SAFETY_TIERS = [
  {
    tier: "caution_advised",
    label: "Caution Advised",
    color:
      "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-300 dark:border-yellow-800",
    icon: "⚠️",
    description:
      "Generally safe at recommended concentrations but may cause irritation for some people.",
  },
  {
    tier: "sensitization_potential",
    label: "Sensitization Potential",
    color:
      "bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/20 dark:text-orange-300 dark:border-orange-800",
    icon: "🔶",
    description:
      "Can cause allergic sensitization — patch test required, avoid in leave-on products for sensitive skin.",
  },
  {
    tier: "evidence_of_harm",
    label: "Evidence of Harm",
    color:
      "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-800",
    icon: "🔴",
    description:
      "Research indicates potential health risks at common exposure levels. Consider alternatives.",
  },
  {
    tier: "avoid",
    label: "Avoid",
    color:
      "bg-red-200 text-red-900 border-red-300 dark:bg-red-900/40 dark:text-red-200 dark:border-red-700",
    icon: "🚫",
    description:
      "Strong evidence of harm or regulatory bans. Not recommended for cosmetic use.",
  },
] as const;

// ---------------------------------------------------------------------------
// Build concern ingredient list from actual data
// ---------------------------------------------------------------------------

function buildConcernIngredients(): ConcernIngredient[] {
  return ingredients
    .filter((ingredient) => {
      const cosm = ingredient.cosmetology;
      // Include if it has: safety_tier, allergens, high comedogenic, or contraindications
      return (
        cosm?.safety_tier ||
        (cosm?.allergens && cosm.allergens.length > 0) ||
        (cosm?.comedogenic_rating !== undefined && cosm.comedogenic_rating >= 4) ||
        (ingredient.contraindications && ingredient.contraindications.length > 0)
      );
    })
    .map((ingredient) => {
      const cosm = ingredient.cosmetology;
      const tier = cosm?.safety_tier ?? "caution_advised";
      const tierInfo = SAFETY_TIERS.find((t) => t.tier === tier) ?? SAFETY_TIERS[0];

      return {
        name: ingredient.name_common,
        slug: ingredient.slug,
        category: ingredient.category,
        safetyTier: tier,
        safetyLabel: tierInfo.label,
        description:
          ingredient.contraindications?.[0]?.description ??
          ingredient.description ??
          "",
        allergens: cosm?.allergens ?? [],
        maxPct: cosm?.formulation_max_pct,
        comedogenicRating: cosm?.comedogenic_rating,
      };
    })
    .sort((a, b) => {
      // Sort by severity (avoid first, then evidence_of_harm, etc.)
      const tierOrder: Record<string, number> = {
        avoid: 0,
        evidence_of_harm: 1,
        sensitization_potential: 2,
        caution_advised: 3,
      };
      return (tierOrder[a.safetyTier] ?? 4) - (tierOrder[b.safetyTier] ?? 4);
    });
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function ConcernDatabasePage() {
  const concernIngredients = buildConcernIngredients();

  // Group by safety tier
  const grouped = SAFETY_TIERS.map((tier) => ({
    ...tier,
    ingredients: concernIngredients.filter((i) => i.safetyTier === tier.tier),
  }));

  // Top concern tags by count
  const topConcerns = concernTags
    .map((tag) => ({
      tag,
      count: getIngredientsByConcern(tag).length,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 12);

  return (
    <main className="flex-1">
      {/* Header */}
      <section className="relative overflow-hidden px-6 pt-16 pb-12">
        <div className="absolute inset-0 bg-gradient-to-b from-plum-100/40 via-background to-background -z-10" />
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-plum-600 hover:text-plum-800 dark:text-plum-400 dark:hover:text-plum-200 transition-colors"
          >
            ← Back to Home
          </Link>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-plum-800 dark:text-plum-200">
            Ingredient Concern Database
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Evidence-based safety profiles — not fearmongering. Context matters:
            concentration, exposure route, and individual sensitivity determine
            actual risk. Always consult a dermatologist for medical concerns.
          </p>
        </div>
      </section>

      {/* Safety Tier Legend */}
      <section className="px-6 max-w-4xl mx-auto mb-12">
        <h2 className="font-heading text-xl font-semibold text-plum-800 dark:text-plum-200 mb-4">
          Safety Classification System
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {SAFETY_TIERS.map((tier) => (
            <div
              key={tier.tier}
              className={`rounded-lg border p-4 ${tier.color}`}
            >
              <div className="flex items-center gap-2 mb-1">
                <span>{tier.icon}</span>
                <span className="font-semibold text-sm">{tier.label}</span>
              </div>
              <p className="text-xs leading-relaxed opacity-80">
                {tier.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Common Concerns */}
      <section className="px-6 max-w-4xl mx-auto mb-12">
        <h2 className="font-heading text-xl font-semibold text-plum-800 dark:text-plum-200 mb-4">
          Common Skin & Hair Concerns
        </h2>
        <div className="flex flex-wrap gap-2">
          {topConcerns.map(({ tag, count }) => (
            <Link
              key={tag}
              href={`/ingredients?concern=${encodeURIComponent(tag)}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm border hover:border-plum-300 hover:bg-plum-50 dark:hover:bg-plum-900/20 transition-all"
            >
              <span>{tag}</span>
              <Badge variant="secondary" className="text-[10px] px-1.5">
                {count}
              </Badge>
            </Link>
          ))}
        </div>
      </section>

      {/* Ingredients by Safety Tier */}
      <section className="px-6 pb-24 max-w-4xl mx-auto space-y-10">
        {grouped
          .filter((g) => g.ingredients.length > 0)
          .map((group) => (
            <div key={group.tier}>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">{group.icon}</span>
                <h2 className="font-heading text-xl font-semibold text-foreground">
                  {group.label}
                </h2>
                <Badge variant="secondary" className="text-xs">
                  {group.ingredients.length}
                </Badge>
              </div>

              <div className="grid gap-3">
                {group.ingredients.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/ingredients/${item.slug}/profile`}
                  >
                    <Card className="hover:shadow-md hover:border-plum-300 dark:hover:border-plum-700 transition-all">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span>
                                {categoryEmoji[item.category] ?? "🧴"}
                              </span>
                              <h3 className="font-heading text-base font-semibold text-foreground">
                                {item.name}
                              </h3>
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {item.description}
                            </p>
                            {item.allergens.length > 0 && (
                              <div className="flex items-center gap-1.5 mt-2">
                                <span className="text-xs text-amber-600 dark:text-amber-400 font-medium">
                                  Allergens:
                                </span>
                                {item.allergens.map((a) => (
                                  <Badge
                                    key={a}
                                    variant="outline"
                                    className="text-[10px] bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-300 dark:border-amber-800"
                                  >
                                    {a}
                                  </Badge>
                                ))}
                              </div>
                            )}
                          </div>
                          <div className="flex flex-col items-end gap-1.5 shrink-0">
                            {item.maxPct !== undefined && (
                              <span className="text-xs text-muted-foreground">
                                Max: {item.maxPct}%
                              </span>
                            )}
                            {item.comedogenicRating !== undefined && (
                              <Badge variant="secondary" className="text-[10px]">
                                Comedogenic: {item.comedogenicRating}/5
                              </Badge>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          ))}

        {concernIngredients.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-4xl mb-4">✅</p>
            <p className="text-lg font-medium">
              All ingredients in the database currently have clean safety
              profiles.
            </p>
          </div>
        )}
      </section>

      {/* Disclaimer */}
      <section className="px-6 pb-12 max-w-4xl mx-auto">
        <div className="rounded-xl border bg-muted/50 p-6 text-center space-y-2">
          <p className="text-xs text-muted-foreground">
            This database is for educational purposes only. Safety classifications
            are based on publicly available research and regulatory guidance (EU
            Cosmetics Regulation, FDA, CIR). Individual reactions vary.
          </p>
          <p className="text-xs text-muted-foreground">
            <strong>Concentration matters.</strong> Many ingredients flagged here
            are perfectly safe at recommended usage rates. Context-free
            fearmongering does not serve consumers.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t px-6 py-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} wi-if Cosmetology. For educational
            purposes — always patch test new ingredients.
          </p>
        </div>
      </footer>
    </main>
  );
}
