"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { initCosmetologySearch, cosmetologySearch } from "@wi-if/search";
import { Input } from "@wi-if/ui";
import type { CosmetologyIngredient } from "../data/ingredients";

interface SearchResult {
  item: CosmetologyIngredient;
  score: number;
}

interface IngredientSearchProps {
  ingredients: CosmetologyIngredient[];
  onResults: (results: CosmetologyIngredient[]) => void;
}

export function IngredientSearch({
  ingredients,
  onResults,
}: IngredientSearchProps) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<CosmetologyIngredient[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Init Fuse.js index once
  useEffect(() => {
    if (ingredients.length > 0) {
      initCosmetologySearch(ingredients);
    }
  }, [ingredients]);

  // Debounced search
  useEffect(() => {
    if (!query.trim()) {
      onResults(ingredients);
      return;
    }

    const timer = setTimeout(() => {
      try {
        const results: SearchResult[] = cosmetologySearch(query, 100) as SearchResult[];
        setSuggestions(
          results.slice(0, 6).map((result) => result.item as CosmetologyIngredient)
        );
        setShowSuggestions(true);
        onResults(results.map((r) => r.item as CosmetologyIngredient));
      } catch {
        setSuggestions([]);
        setShowSuggestions(false);
        onResults(ingredients);
      }
    }, 150);

    return () => clearTimeout(timer);
  }, [query, ingredients, onResults]);

  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [query]);

  return (
    <div className="relative w-full max-w-xl mx-auto">
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
          />
        </svg>
        <Input
          type="search"
          placeholder="Search ingredients, INCI names, concerns…"
          value={query}
          onFocus={() => {
            if (suggestions.length > 0) {
              setShowSuggestions(true);
            }
          }}
          onBlur={() => {
            setTimeout(() => setShowSuggestions(false), 120);
          }}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-10 h-12 text-base rounded-xl border-plum-200 focus:border-plum-500 focus:ring-plum-500/20"
        />
        {query && (
          <button
            onClick={() => {
              setQuery("");
              setSuggestions([]);
              setShowSuggestions(false);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground text-sm"
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute z-30 mt-2 w-full rounded-xl border bg-card shadow-sm">
          <ul className="py-2">
            {suggestions.map((ingredient) => (
              <li key={ingredient.id}>
                <Link
                  href={`/ingredients/${ingredient.slug}/profile`}
                  className="block px-4 py-2 text-sm transition-colors hover:bg-plum-50 dark:hover:bg-plum-900/20"
                >
                  <span className="font-medium">
                    {ingredient.name_common}
                  </span>
                  {ingredient.cosmetology?.inci_name && (
                    <span className="ml-2 text-xs font-mono text-muted-foreground">
                      {ingredient.cosmetology.inci_name}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
