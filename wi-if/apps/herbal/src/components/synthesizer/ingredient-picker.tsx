"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { initSearch, search as fuseSearch } from "@wi-if/search";
import { Input, Badge, ScrollArea } from "@wi-if/ui";
import type { HerbalIngredient } from "../../data/ingredients";
import { categories } from "../../data/ingredients";

interface IngredientPickerProps {
  ingredients: HerbalIngredient[];
  selected: HerbalIngredient[];
  onSelect: (ingredient: HerbalIngredient) => void;
  maxSelections: number;
}

const CATEGORY_ICONS: Record<string, string> = {
  herb: "🌿",
  fruit: "🍇",
  vegetable: "🥬",
  root: "🫚",
  seed: "🌰",
  fungus: "🍄",
  mineral: "💎",
  superfood: "⚡",
  oil: "🫒",
  extract: "💧",
};

export function IngredientPicker({
  ingredients,
  selected,
  onSelect,
  maxSelections,
}: IngredientPickerProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize search index
  useEffect(() => {
    if (ingredients.length > 0) {
      initSearch(ingredients);
    }
  }, [ingredients]);

  const selectedIds = useMemo(() => new Set(selected.map((s) => s.id)), [selected]);
  const isFull = selected.length >= maxSelections;

  // Filtered + searched results
  const filtered = useMemo(() => {
    let pool = ingredients;

    // Apply category filter
    if (activeCategory) {
      pool = pool.filter((i) => i.category === activeCategory);
    }

    // Apply text search
    if (query.trim()) {
      try {
        const results = fuseSearch(query, 50) as Array<{ item: HerbalIngredient; score: number }>;
        const resultIds = new Set(results.map((r) => r.item.id));
        pool = pool.filter((i) => resultIds.has(i.id));
        // Maintain search order
        const order = new Map(results.map((r, idx) => [r.item.id, idx]));
        pool.sort((a, b) => (order.get(a.id) ?? 999) - (order.get(b.id) ?? 999));
      } catch {
        // Fuse not ready yet; fall through
      }
    }

    return pool;
  }, [ingredients, query, activeCategory]);

  return (
    <div className="space-y-4">
      <h3 className="font-heading text-sm font-semibold text-muted-foreground uppercase tracking-wider">
        Choose Ingredients
      </h3>

      {/* Search input */}
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
        <Input
          ref={inputRef}
          type="search"
          placeholder="Search herbs, roots, benefits…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-10 h-11 rounded-xl border-herbal-200 focus:border-herbal-500 focus:ring-herbal-500/20"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground text-xs"
          >
            ✕
          </button>
        )}
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => setActiveCategory(null)}
          className={`px-3 py-1 rounded-full text-xs font-medium transition-all
            ${!activeCategory ? "bg-herbal-600 text-white" : "bg-muted text-muted-foreground hover:bg-herbal-100"}`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-all flex items-center gap-1
              ${activeCategory === cat ? "bg-herbal-600 text-white" : "bg-muted text-muted-foreground hover:bg-herbal-100"}`}
          >
            <span>{CATEGORY_ICONS[cat] ?? "🌱"}</span>
            <span className="capitalize">{cat.replace("_", " ")}</span>
          </button>
        ))}
      </div>

      {/* Ingredient grid */}
      <ScrollArea className="h-[280px] sm:h-[360px] rounded-xl border">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-3">
          {filtered.map((ingredient) => {
            const isSelected = selectedIds.has(ingredient.id);
            const disabled = isFull && !isSelected;

            return (
              <button
                key={ingredient.id}
                onClick={() => !disabled && !isSelected && onSelect(ingredient)}
                disabled={disabled}
                className={`group flex items-start gap-3 rounded-lg border p-3 text-left transition-all
                  ${isSelected
                    ? "border-herbal-500 bg-herbal-50 ring-1 ring-herbal-500/30"
                    : disabled
                      ? "opacity-40 cursor-not-allowed border-border"
                      : "border-border hover:border-herbal-300 hover:bg-herbal-50/50 cursor-pointer"
                  }`}
              >
                {/* Icon */}
                <span className="text-2xl mt-0.5 flex-shrink-0">
                  {CATEGORY_ICONS[ingredient.category] ?? "🌱"}
                </span>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm truncate">
                      {ingredient.name_common}
                    </span>
                    {isSelected && (
                      <span className="flex-shrink-0 h-4 w-4 bg-herbal-600 text-white rounded-full flex items-center justify-center text-[10px]">
                        ✓
                      </span>
                    )}
                  </div>
                  {ingredient.name_scientific && (
                    <p className="text-xs text-muted-foreground italic truncate">
                      {ingredient.name_scientific}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-1 mt-1">
                    {ingredient.alkaline_rating && (
                      <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                        {ingredient.alkaline_rating.replace("_", " ")}
                      </Badge>
                    )}
                    {(ingredient.benefits ?? []).slice(0, 2).map((b) => (
                      <Badge key={b} variant="secondary" className="text-[10px] px-1.5 py-0">
                        {b}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* pH badge */}
                {ingredient.ph_value && (
                  <span className="flex-shrink-0 text-[10px] font-mono text-muted-foreground bg-muted rounded px-1.5 py-0.5">
                    pH {ingredient.ph_value}
                  </span>
                )}
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="col-span-2 py-12 text-center text-muted-foreground text-sm">
              No ingredients match your search.
            </div>
          )}
        </div>
      </ScrollArea>

      <p className="text-xs text-muted-foreground text-center">
        {filtered.length} ingredient{filtered.length !== 1 ? "s" : ""} available
        {activeCategory && ` in ${activeCategory.replace("_", " ")}`}
      </p>
    </div>
  );
}
