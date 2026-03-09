"use client";

import { useState, useCallback } from "react";
import { createLocalCacheKey, synthesizeLocal } from "@fnp/ai/local";
import type { SynthesizerQuery, SynthesizerResponse } from "@fnp/ai/local";
import type { Edition } from "@fnp/types";
import type { Ingredient } from "@fnp/types";

interface UseSynthesizerOptions {
  edition?: Edition;
}

interface UseSynthesizerReturn {
  result: SynthesizerResponse | null;
  isLoading: boolean;
  error: string | null;
  synthesize: (ingredients: Ingredient[], outputPreference?: string) => Promise<void>;
  reset: () => void;
}

const LOCAL_CACHE_PREFIX = "fnp-local-synthesis:";

function readCachedResult(query: SynthesizerQuery): SynthesizerResponse | null {
  if (typeof window === "undefined") return null;

  const raw = window.localStorage.getItem(`${LOCAL_CACHE_PREFIX}${createLocalCacheKey(query)}`);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as SynthesizerResponse;
    return {
      ...parsed,
      tier: 1,
      cached: true,
      generated_by: "cache",
    };
  } catch {
    window.localStorage.removeItem(`${LOCAL_CACHE_PREFIX}${createLocalCacheKey(query)}`);
    return null;
  }
}

function writeCachedResult(query: SynthesizerQuery, result: SynthesizerResponse) {
  if (typeof window === "undefined") return;

  const cacheable: SynthesizerResponse = {
    ...result,
    cached: false,
  };

  window.localStorage.setItem(
    `${LOCAL_CACHE_PREFIX}${createLocalCacheKey(query)}`,
    JSON.stringify(cacheable)
  );
}

export function useSynthesizer(
  options: UseSynthesizerOptions = {}
): UseSynthesizerReturn {
  const { edition = "herbal" } = options;
  const [result, setResult] = useState<SynthesizerResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const synthesize = useCallback(
    async (ingredients: Ingredient[], outputPreference?: string) => {
      const query: SynthesizerQuery = {
        ingredient_ids: ingredients.map((ingredient) => ingredient.id),
        edition,
        output_preference: outputPreference,
      };

      setIsLoading(true);
      setError(null);
      setResult(null);

      try {
        const cached = readCachedResult(query);
        if (cached) {
          setResult(cached);
          return;
        }

        const data = synthesizeLocal(query, ingredients);
        writeCachedResult(query, data);
        setResult(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setIsLoading(false);
      }
    },
    [edition]
  );

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
    setIsLoading(false);
  }, []);

  return { result, isLoading, error, synthesize, reset };
}
