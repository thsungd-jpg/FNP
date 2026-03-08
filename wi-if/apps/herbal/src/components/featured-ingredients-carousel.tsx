"use client";

import * as React from "react";
import Link from "next/link";
import type { Ingredient } from "@wi-if/types";
import { Badge, Button, ScrollArea } from "@wi-if/ui";

type FeaturedIngredientsCarouselProps = {
  ingredients: Ingredient[];
};

export function FeaturedIngredientsCarousel({ ingredients }: FeaturedIngredientsCarouselProps) {
  const viewportRef = React.useRef<HTMLDivElement | null>(null);

  const scrollByAmount = (direction: "left" | "right") => {
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }

    const amount = viewport.clientWidth * 0.85;
    viewport.scrollBy({ left: direction === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-heading text-3xl font-bold">Featured Ingredients</h2>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => scrollByAmount("left")}>←</Button>
          <Button variant="outline" size="sm" onClick={() => scrollByAmount("right")}>→</Button>
        </div>
      </div>

      <ScrollArea className="w-full rounded-xl border bg-card">
        <div ref={viewportRef} className="flex gap-4 overflow-x-auto p-4 snap-x snap-mandatory">
          {ingredients.map((ingredient) => (
            <Link
              key={ingredient.id}
              href={`/ingredients/${ingredient.slug}`}
              className="min-w-[260px] sm:min-w-[280px] max-w-[280px] rounded-xl border bg-background p-4 snap-start transition-colors hover:border-herbal-300"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground capitalize">{ingredient.category.replace(/_/g, " ")}</p>
                  {ingredient.alkaline_rating && (
                    <Badge variant="secondary" className="text-[11px]">
                      {ingredient.alkaline_rating.replace(/_/g, " ")}
                    </Badge>
                  )}
                </div>
                <div>
                  <p className="font-heading text-xl font-semibold text-herbal-800">{ingredient.name_common}</p>
                  {ingredient.name_scientific && (
                    <p className="text-xs italic text-muted-foreground mt-1">{ingredient.name_scientific}</p>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  {ingredient.description ?? "Explore profile, traditions, benefits, and usage guidance."}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
