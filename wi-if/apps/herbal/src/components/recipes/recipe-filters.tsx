"use client";

import { useState } from "react";
import { Button } from "@wi-if/ui";
import type { RecipeComplexity } from "@wi-if/types";

interface RecipeFiltersProps {
  allBenefitTags: string[];
  allTraditions: string[];
  allSeasons: string[];
  onFilterChange: (filters: {
    benefit_tags: string[];
    tradition: string | null;
    complexity: RecipeComplexity[];
    prep_time_max: number | null;
    season: string | null;
  }) => void;
}

const PREP_TIME_OPTIONS = [
  { label: "Any", value: null },
  { label: "≤ 15 min", value: 15 },
  { label: "≤ 30 min", value: 30 },
  { label: "≤ 60 min", value: 60 },
];

const COMPLEXITY_OPTIONS: RecipeComplexity[] = ["simple", "moderate", "advanced"];

export function RecipeFilters({
  allBenefitTags,
  allTraditions,
  allSeasons,
  onFilterChange,
}: RecipeFiltersProps) {
  const [activeBenefits, setActiveBenefits] = useState<string[]>([]);
  const [activeTradition, setActiveTradition] = useState<string | null>(null);
  const [activeComplexity, setActiveComplexity] = useState<RecipeComplexity[]>([]);
  const [prepTimeMax, setPrepTimeMax] = useState<number | null>(null);
  const [activeSeason, setActiveSeason] = useState<string | null>(null);

  const emit = (overrides: Partial<{
    benefit_tags: string[];
    tradition: string | null;
    complexity: RecipeComplexity[];
    prep_time_max: number | null;
    season: string | null;
  }>) => {
    onFilterChange({
      benefit_tags: overrides.benefit_tags ?? activeBenefits,
      tradition: overrides.tradition !== undefined ? overrides.tradition : activeTradition,
      complexity: overrides.complexity ?? activeComplexity,
      prep_time_max: overrides.prep_time_max !== undefined ? overrides.prep_time_max : prepTimeMax,
      season: overrides.season !== undefined ? overrides.season : activeSeason,
    });
  };

  const toggleBenefit = (tag: string) => {
    const next = activeBenefits.includes(tag)
      ? activeBenefits.filter((t) => t !== tag)
      : [...activeBenefits, tag];
    setActiveBenefits(next);
    emit({ benefit_tags: next });
  };

  const toggleComplexity = (c: RecipeComplexity) => {
    const next = activeComplexity.includes(c)
      ? activeComplexity.filter((x) => x !== c)
      : [...activeComplexity, c];
    setActiveComplexity(next);
    emit({ complexity: next });
  };

  const setTradition = (t: string | null) => {
    setActiveTradition(t);
    emit({ tradition: t });
  };

  const setPrepTime = (v: number | null) => {
    setPrepTimeMax(v);
    emit({ prep_time_max: v });
  };

  const setSeason = (s: string | null) => {
    setActiveSeason(s);
    emit({ season: s });
  };

  const clearAll = () => {
    setActiveBenefits([]);
    setActiveTradition(null);
    setActiveComplexity([]);
    setPrepTimeMax(null);
    setActiveSeason(null);
    onFilterChange({
      benefit_tags: [],
      tradition: null,
      complexity: [],
      prep_time_max: null,
      season: null,
    });
  };

  const hasActiveFilters =
    activeBenefits.length > 0 ||
    activeTradition !== null ||
    activeComplexity.length > 0 ||
    prepTimeMax !== null ||
    activeSeason !== null;

  return (
    <div className="space-y-5">
      {/* Complexity */}
      <div>
        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Complexity
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {COMPLEXITY_OPTIONS.map((c) => (
            <button
              key={c}
              onClick={() => toggleComplexity(c)}
              className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors ${
                activeComplexity.includes(c)
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Prep Time */}
      <div>
        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Prep Time
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {PREP_TIME_OPTIONS.map((opt) => (
            <button
              key={opt.label}
              onClick={() => setPrepTime(opt.value)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                prepTimeMax === opt.value
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tradition */}
      <div>
        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Tradition
        </h4>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setTradition(null)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              activeTradition === null
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            All
          </button>
          {allTraditions.map((t) => (
            <button
              key={t}
              onClick={() => setTradition(activeTradition === t ? null : t)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                activeTradition === t
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Season */}
      {allSeasons.length > 0 && (
        <div>
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Season
          </h4>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setSeason(null)}
              className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors ${
                activeSeason === null
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              All
            </button>
            {allSeasons.map((s) => (
              <button
                key={s}
                onClick={() => setSeason(activeSeason === s ? null : s)}
                className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors ${
                  activeSeason === s
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Benefits */}
      <div>
        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Benefits
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {allBenefitTags.map((tag) => (
            <button
              key={tag}
              onClick={() => toggleBenefit(tag)}
              className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors ${
                activeBenefits.includes(tag)
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {tag.replace(/-/g, " ")}
            </button>
          ))}
        </div>
      </div>

      {/* Clear all */}
      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={clearAll} className="text-xs">
          Clear all filters
        </Button>
      )}
    </div>
  );
}
