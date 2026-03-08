"use client";

import { useState, useCallback } from "react";
import type { Edition } from "@wi-if/types";
import type { SynthesizerResponse } from "@wi-if/ai";

interface UseSynthesizerOptions {
  edition?: Edition;
}

interface UseSynthesizerReturn {
  result: SynthesizerResponse | null;
  isLoading: boolean;
  error: string | null;
  synthesize: (ingredientIds: string[], outputPreference?: string) => Promise<void>;
  reset: () => void;
}

export function useSynthesizer(
  options: UseSynthesizerOptions = {}
): UseSynthesizerReturn {
  const { edition = "herbal" } = options;
  const [result, setResult] = useState<SynthesizerResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const synthesize = useCallback(
    async (ingredientIds: string[], outputPreference?: string) => {
      setIsLoading(true);
      setError(null);
      setResult(null);

      try {
        const res = await fetch("/api/synthesize", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ingredient_ids: ingredientIds,
            edition,
            output_preference: outputPreference,
          }),
        });

        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.error ?? `Synthesis failed (${res.status})`);
        }

        const data: SynthesizerResponse = await res.json();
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
