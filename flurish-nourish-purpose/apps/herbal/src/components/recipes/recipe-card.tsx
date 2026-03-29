"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent, Badge } from "@fnp/ui";
import type { HerbalRecipe } from "@fnp/types";

interface RecipeCardProps {
  recipe: Omit<HerbalRecipe, "id" | "created_at" | "updated_at">;
}

const complexityColors: Record<string, string> = {
  simple: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  moderate: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
  advanced: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
};

export function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Link href={`/recipes/${recipe.slug}`} className="block group h-full">
        <Card className="h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-border/60">
          <CardContent className="p-5">
            {/* Header: complexity + prep time */}
            <div className="flex items-center justify-between mb-3">
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                  complexityColors[recipe.complexity] ?? ""
                }`}
              >
                {recipe.complexity}
              </span>
              {recipe.prep_time_minutes && (
                <span className="text-xs text-muted-foreground">
                  {recipe.prep_time_minutes} min
                </span>
              )}
            </div>

            {/* Title */}
            <h3 className="font-heading text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2">
              {recipe.title}
            </h3>

            {/* Description */}
            {recipe.description && (
              <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                {recipe.description}
              </p>
            )}

            {/* Tradition */}
            {recipe.tradition && (
              <p className="text-xs text-muted-foreground mb-3">
                <span className="font-medium">Tradition:</span> {recipe.tradition}
              </p>
            )}

            {/* Benefit tags */}
            <div className="flex flex-wrap gap-1">
              {recipe.benefit_tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs capitalize">
                  {tag.replace(/-/g, " ")}
                </Badge>
              ))}
              {recipe.benefit_tags.length > 3 && (
                <Badge variant="secondary" className="text-xs">
                  +{recipe.benefit_tags.length - 3}
                </Badge>
              )}
            </div>

            {/* Season pills */}
            {recipe.season && recipe.season.length > 0 && recipe.season.length < 4 && (
              <div className="mt-3 flex gap-1">
                {recipe.season.map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-muted px-2 py-0.5 text-[10px] capitalize text-muted-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
