"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { initSearch, search as fuseSearch } from "@fnp/search";
import type { Ingredient } from "@fnp/types";
import { Input } from "@fnp/ui";

interface SearchResult {
  item: Ingredient;
  score: number;
}

interface IngredientSearchProps {
  ingredients: Ingredient[];
  onResults: (results: Ingredient[]) => void;
  actionSlot?: React.ReactNode;
}

export function IngredientSearch({ ingredients, onResults, actionSlot }: IngredientSearchProps) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Ingredient[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Init Fuse.js index once
  useEffect(() => {
    if (ingredients.length > 0) {
      initSearch(ingredients);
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
        const results: SearchResult[] = fuseSearch(query, 100);
        setSuggestions(results.slice(0, 6).map((result) => result.item));
        setShowSuggestions(true);
        onResults(results.map((r) => r.item));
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
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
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
          placeholder="Search herbs, roots, benefits…"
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
          className="pl-10 h-12 text-base rounded-xl border-herbal-200 focus:border-herbal-500 focus:ring-herbal-500/20"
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
        {actionSlot ? <div className="shrink-0">{actionSlot}</div> : null}
      </div>

      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute z-30 mt-2 w-full rounded-xl border bg-card shadow-sm">
          <ul className="py-2">
            {suggestions.map((ingredient) => (
              <li key={ingredient.id}>
                <Link
                  href={`/ingredients/${ingredient.slug}`}
                  className="block px-4 py-2 text-sm transition-colors hover:bg-herbal-50"
                >
                  <span className="font-medium">{ingredient.name_common}</span>
                  {ingredient.name_scientific && (
                    <span className="ml-2 text-xs italic text-muted-foreground">
                      {ingredient.name_scientific}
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
