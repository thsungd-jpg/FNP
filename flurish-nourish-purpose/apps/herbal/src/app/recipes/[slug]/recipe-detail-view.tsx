"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, Badge } from "@fnp/ui";
import type { HerbalRecipe } from "@fnp/types";
import { RecipeCard } from "../../../components/recipes";
import { deriveRecipeIntelligence } from "../../../data/recipe-intelligence";

type RecipeData = Omit<HerbalRecipe, "id" | "created_at" | "updated_at">;

interface RecipeDetailViewProps {
  recipe: RecipeData;
  related: RecipeData[];
}

const complexityColors: Record<string, string> = {
  simple: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  moderate: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
  advanced: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
};

export function RecipeDetailView({ recipe, related }: RecipeDetailViewProps) {
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(
    new Set()
  );

  const ingredientCount = recipe.ingredients_detail.length;
  const stepCount = recipe.instructions.length;
  const leadBenefit = formatTag(recipe.benefit_tags[0] ?? "plant-based");
  const intelligence = deriveRecipeIntelligence(recipe);

  const toggleIngredient = (idx: number) => {
    setCheckedIngredients((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };

  return (
    <main className="flex-1">
      <section className="relative overflow-hidden px-6 pb-10 pt-12">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-herbal-100/40 via-background to-background" />
        <div className="mx-auto w-full max-w-5xl">
      <Link
        href="/recipes"
        className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 19.5L8.25 12l7.5-7.5"
          />
        </svg>
        Back to Recipes
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
              complexityColors[recipe.complexity] ?? ""
            }`}
          >
            {recipe.complexity}
          </span>
          {recipe.prep_time_minutes && (
            <span className="text-sm text-muted-foreground">
              ⏱ {recipe.prep_time_minutes} min
            </span>
          )}
          {recipe.tradition && (
            <span className="text-sm text-muted-foreground">
              🌿 {recipe.tradition}
            </span>
          )}
        </div>

        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          {recipe.title}
        </h1>

        {recipe.description && (
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {recipe.description}
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {recipe.benefit_tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="capitalize">
              {tag.replace(/-/g, " ")}
            </Badge>
          ))}
        </div>

        {recipe.season && recipe.season.length > 0 && (
          <p className="mt-3 text-sm text-muted-foreground">
            <span className="font-medium">Best seasons:</span>{" "}
            {recipe.season.map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join(", ")}
          </p>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          {[
            ["Overview", "recipe-overview"],
            ["Context", "context-and-nutrition"],
            ["Ingredients", "ingredients"],
            ["Method", "method"],
            ["Related", "related-recipes"],
          ].map(([label, sectionId]) => (
            <Link
              key={sectionId}
              href={`#${sectionId}`}
              className="inline-flex items-center rounded-full border border-herbal-200 bg-background/80 px-3 py-1 text-xs font-medium text-herbal-700 transition-colors hover:border-herbal-300 hover:bg-herbal-50"
            >
              {label}
            </Link>
          ))}
        </div>
      </motion.div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <InfoCard label="Tradition" value={recipe.tradition ?? "Herbal Kitchen"} />
        <InfoCard label="Prep Time" value={recipe.prep_time_minutes ? `${recipe.prep_time_minutes} min` : "Flexible"} />
        <InfoCard label="Ingredients" value={`${ingredientCount} total`} />
        <InfoCard label="Primary Focus" value={leadBenefit} />
      </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto mt-2 grid w-full max-w-5xl gap-8">
          <Section id="recipe-overview" title="Recipe Overview" defaultOpen>
            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <CardContent className="space-y-4 p-5">
                  <DetailRow label="Description" value={recipe.description ?? `${recipe.title} is a plant-based recipe grounded in ${recipe.tradition ?? "herbal kitchen"} practice.`} />
                  <DetailRow label="Cultural frame" value={intelligence.culturalContext} />
                  <DetailRow label="Preparation posture" value={buildPreparationNote(recipe)} />
                </CardContent>
              </Card>
              <Card>
                <CardContent className="space-y-4 p-5">
                  <DetailRow label="Benefit focus" value={recipe.benefit_tags.map(formatTag).join(", ")} />
                  <DetailRow label="Seasonal fit" value={recipe.season?.map(formatTag).join(", ") ?? "Year-round"} />
                  <DetailRow label="Kitchen reading" value={`This recipe uses ${ingredientCount} ingredients across ${stepCount} steps, making it a ${recipe.complexity} build suited to ${recipe.prep_time_minutes ? `${recipe.prep_time_minutes}-minute` : "flexible"} preparation windows.`} />
                  <DetailRow label="Technique focus" value={intelligence.techniqueFocus} />
                </CardContent>
              </Card>
            </div>
          </Section>

          <Section id="context-and-nutrition" title="Context and Nutrition">
            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <CardContent className="space-y-4 p-5">
                  <DetailRow label="Cultural context" value={intelligence.culturalContext} />
                  <DetailRow label="Pantry profile" value={intelligence.pantryProfile} />
                  <DetailRow label="Serving suggestion" value={intelligence.servingSuggestion} />
                </CardContent>
              </Card>
              <Card>
                <CardContent className="space-y-4 p-5">
                  <DetailRow label="Nutrition perspective" value={intelligence.nutritionPerspective} />
                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">Ingredient highlights</p>
                    <ul className="space-y-2">
                      {intelligence.ingredientHighlights.map((highlight) => (
                        <li key={highlight} className="text-sm leading-relaxed text-foreground/90">
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </Section>

      <div className="grid gap-8 lg:grid-cols-5">
        <motion.div
          id="ingredients"
          className="scroll-mt-24 lg:col-span-2"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <Card className="lg:sticky lg:top-24">
            <CardContent className="p-5">
              <h2 className="mb-4 font-heading text-lg font-semibold text-foreground">
                Ingredients
              </h2>
              <p className="mb-3 text-xs text-muted-foreground">
                Tap to check off as you gather
              </p>
              <ul className="space-y-2">
                {recipe.ingredients_detail.map((ing, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => toggleIngredient(idx)}
                      className={`flex w-full items-start gap-3 rounded-lg px-2 py-1.5 text-left text-sm transition-colors hover:bg-muted/50 ${
                        checkedIngredients.has(idx)
                          ? "text-muted-foreground line-through"
                          : "text-foreground"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] ${
                          checkedIngredients.has(idx)
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border"
                        }`}
                      >
                        {checkedIngredients.has(idx) && "✓"}
                      </span>
                      <span>
                        <strong>{ing.amount} {ing.unit}</strong>{" "}
                        {ing.name ?? "ingredient"}
                        {ing.preparation && (
                          <span className="text-muted-foreground">
                            {" "}— {ing.preparation}
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              {checkedIngredients.size > 0 && (
                <p className="mt-3 text-xs text-muted-foreground">
                  {checkedIngredients.size}/{recipe.ingredients_detail.length} gathered
                </p>
              )}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          id="method"
          className="scroll-mt-24 lg:col-span-3"
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Section title="Method" defaultOpen>
            <ol className="space-y-6">
              {recipe.instructions.map((step) => (
                <li key={step.step_number} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                    {step.step_number}
                  </span>
                  <div className="pt-1">
                    <p className="text-sm leading-relaxed text-foreground">
                      {step.instruction}
                    </p>
                    {step.tip && (
                      <p className="mt-1.5 text-xs italic text-muted-foreground">
                        Tip: {step.tip}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </Section>
        </motion.div>
      </div>

      <div className="mt-12 rounded-xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-800/50 dark:bg-amber-950/20">
        <h3 className="mb-1 text-sm font-semibold text-amber-900 dark:text-amber-200">
          Educational Disclaimer
        </h3>
        <p className="text-xs leading-relaxed text-amber-800 dark:text-amber-300/80">
          This recipe is provided for educational and informational purposes
          only. It is not intended as medical or dietary advice. Consult a
          qualified healthcare provider before making changes to your diet,
          especially if you are pregnant, nursing, taking medication, or have a
          medical condition.
        </p>
      </div>

      {related.length > 0 && (
        <Section id="related-recipes" title="Related Recipes">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <RecipeCard key={r.slug} recipe={r} />
            ))}
          </div>
        </Section>
      )}
        </div>
      </section>
    </main>
  );
}

function Section({
  id,
  title,
  children,
  defaultOpen = false,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <details
        open={defaultOpen}
        className="group rounded-2xl border border-border/80 bg-card/40 open:bg-card/60"
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4">
          <h2 className="font-heading text-2xl font-semibold text-herbal-800">{title}</h2>
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground transition-transform group-open:rotate-45">
            +
          </span>
        </summary>
        <div className="px-5 pb-5 pt-1">{children}</div>
      </details>
    </section>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <CardContent className="space-y-1 p-4">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
        <p className="text-sm font-medium leading-relaxed text-foreground">{value}</p>
      </CardContent>
    </Card>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="text-sm leading-relaxed text-foreground/90">{value}</p>
    </div>
  );
}

function formatTag(value: string) {
  return value
    .split(/[-_]/g)
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(" ");
}

function buildPreparationNote(recipe: RecipeData) {
  if (recipe.complexity === "advanced") {
    return "Plan ahead for layering flavor and technique; this recipe rewards slower preparation and close attention to texture.";
  }

  if (recipe.complexity === "moderate") {
    return "This is a practical mid-effort recipe: enough technique to build depth, without requiring a long project window.";
  }

  return "This recipe is designed for straightforward preparation with minimal friction, making it suitable for repeat everyday use.";
}
