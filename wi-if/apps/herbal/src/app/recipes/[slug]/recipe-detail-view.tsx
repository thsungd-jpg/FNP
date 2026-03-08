"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, Badge } from "@wi-if/ui";
import type { HerbalRecipe } from "@wi-if/types";
import { RecipeCard } from "../../../components/recipes";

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
    <main className="mx-auto w-full max-w-4xl px-6 py-12">
      {/* Back link */}
      <a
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
      </a>

      {/* Header */}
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

        {/* Benefit tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          {recipe.benefit_tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="capitalize">
              {tag.replace(/-/g, " ")}
            </Badge>
          ))}
        </div>

        {/* Season */}
        {recipe.season && recipe.season.length > 0 && (
          <p className="mt-3 text-sm text-muted-foreground">
            <span className="font-medium">Best seasons:</span>{" "}
            {recipe.season.map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join(", ")}
          </p>
        )}
      </motion.div>

      {/* Two-column layout: Ingredients + Instructions */}
      <div className="mt-10 grid gap-8 lg:grid-cols-5">
        {/* Ingredients — sticky sidebar */}
        <motion.div
          className="lg:col-span-2"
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

        {/* Instructions */}
        <motion.div
          className="lg:col-span-3"
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <h2 className="mb-4 font-heading text-lg font-semibold text-foreground">
            Instructions
          </h2>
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
                      💡 {step.tip}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>

      {/* Disclaimer */}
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

      {/* Related recipes */}
      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-4 font-heading text-xl font-semibold text-foreground">
            Related Recipes
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <RecipeCard key={r.slug} recipe={r} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
