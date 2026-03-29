"use client";

import { useState, useMemo, useEffect } from "react";
import type { HerbalIngredient } from "../../data/ingredients";
import { IngredientPicker } from "./ingredient-picker";
import { SelectionTray } from "./selection-tray";
import { LivePreview } from "./live-preview";
import { SynthesisOutputCard } from "./synthesis-output-card";
import { useSynthesizer } from "../../hooks/use-synthesizer";
import { Button, useLocalStorage } from "@fnp/ui";
import { Microscope, Pipette, Utensils, BarChart3, type LucideIcon } from "lucide-react";

interface SynthesizerWorkbenchProps {
  ingredients: HerbalIngredient[];
}

const MAX_INGREDIENTS = 6;
const MIN_INGREDIENTS = 2;

const OUTPUT_PREFERENCES: { value: string; label: string; icon: LucideIcon }[] = [
  { value: "synergy_analysis", label: "Synergy Analysis", icon: Microscope },
  { value: "remedy_protocol", label: "Remedy Protocol", icon: Pipette },
  { value: "recipe", label: "Recipe / Preparation", icon: Utensils },
  { value: "comprehensive", label: "Comprehensive Report", icon: BarChart3 },
];

export function SynthesizerWorkbench({ ingredients }: SynthesizerWorkbenchProps) {
  const [persistedIds, setPersistedIds] = useLocalStorage<string[]>("fnp:herbal-synth:selected", []);
  const [selected, setSelected] = useState<HerbalIngredient[]>([]);
  const [outputPreference, setOutputPreference] = useLocalStorage<string>("fnp:herbal-synth:output", "comprehensive");
  const { result, isLoading, error, synthesize, reset } = useSynthesizer({
    edition: "herbal",
  });

  // Rehydrate selected ingredients from persisted IDs on mount
  useEffect(() => {
    if (persistedIds.length > 0 && selected.length === 0) {
      const rehydrated = persistedIds
        .map((id) => ingredients.find((i) => i.id === id))
        .filter((i): i is HerbalIngredient => i !== undefined);
      if (rehydrated.length > 0) setSelected(rehydrated);
    }
  }, [persistedIds, ingredients]); // eslint-disable-line react-hooks/exhaustive-deps

  const canSynthesize =
    selected.length >= MIN_INGREDIENTS && selected.length <= MAX_INGREDIENTS;

  const handleSelect = (ingredient: HerbalIngredient) => {
    if (selected.length >= MAX_INGREDIENTS) return;
    if (selected.find((s) => s.id === ingredient.id)) return;
    setSelected((prev) => {
      const next = [...prev, ingredient];
      setPersistedIds(next.map((i) => i.id));
      return next;
    });
    if (result) reset();
  };

  const handleRemove = (ingredientId: string) => {
    setSelected((prev) => {
      const next = prev.filter((s) => s.id !== ingredientId);
      setPersistedIds(next.map((i) => i.id));
      return next;
    });
    if (result) reset();
  };

  const handleClear = () => {
    setSelected([]);
    setPersistedIds([]);
    reset();
  };

  const handleSynthesize = async () => {
    if (!canSynthesize) return;
    await synthesize(selected, outputPreference);
  };

  // Compute shared benefits for live preview
  const sharedBenefits = useMemo(() => {
    if (selected.length < 2) return [];
    const benefitCounts = new Map<string, number>();
    for (const ing of selected) {
      for (const b of ing.benefits ?? []) {
        benefitCounts.set(b, (benefitCounts.get(b) ?? 0) + 1);
      }
    }
    return [...benefitCounts.entries()]
      .filter(([, count]) => count >= 2)
      .sort((a, b) => b[1] - a[1])
      .map(([benefit, count]) => ({ benefit, count }));
  }, [selected]);

  // Compute shared traditions for live preview
  const sharedTraditions = useMemo(() => {
    if (selected.length < 2) return [];
    const tradCounts = new Map<string, number>();
    for (const ing of selected) {
      for (const t of ing.traditions ?? []) {
        tradCounts.set(t.name, (tradCounts.get(t.name) ?? 0) + 1);
      }
    }
    return [...tradCounts.entries()]
      .filter(([, count]) => count >= 2)
      .sort((a, b) => b[1] - a[1])
      .map(([tradition, count]) => ({ tradition, count }));
  }, [selected]);

  // Collect all contraindications
  const allContraindications = useMemo(() => {
    return selected.flatMap((ing) =>
      (ing.contraindications ?? []).map((c) => ({
        ingredient: ing.name_common,
        ...c,
      }))
    );
  }, [selected]);

  return (
    <div className="space-y-8">
      {/* Two-column layout: Picker + Preview */}
      <div className="grid lg:grid-cols-5 gap-8">
        {/* Left: Picker (3 cols) */}
        <div className="lg:col-span-3 space-y-6">
          <IngredientPicker
            ingredients={ingredients}
            selected={selected}
            onSelect={handleSelect}
            maxSelections={MAX_INGREDIENTS}
          />

          {/* Selection tray */}
          <SelectionTray
            selected={selected}
            onRemove={handleRemove}
            onClear={handleClear}
            max={MAX_INGREDIENTS}
          />

          {/* Output preference */}
          <div className="space-y-3">
            <h3 className="font-heading text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              Output Type
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {OUTPUT_PREFERENCES.map((pref) => (
                <button
                  key={pref.value}
                  onClick={() => setOutputPreference(pref.value)}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-all
                    ${
                      outputPreference === pref.value
                        ? "border-herbal-500 bg-herbal-50 text-herbal-700 ring-1 ring-herbal-500/30"
                        : "border-border hover:border-herbal-300 hover:bg-herbal-50/50 text-muted-foreground"
                    }`}
                >
                  <pref.icon className="size-4" />
                  <span>{pref.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Synthesize button */}
          <Button
            size="lg"
            onClick={handleSynthesize}
            disabled={!canSynthesize || isLoading}
            className="w-full text-base h-14 rounded-xl font-heading font-semibold"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Synthesizing…
              </span>
            ) : (
              `Synthesize ${selected.length} Ingredient${selected.length !== 1 ? "s" : ""}`
            )}
          </Button>

          {!canSynthesize && selected.length > 0 && selected.length < MIN_INGREDIENTS && (
            <p className="text-sm text-muted-foreground text-center">
              Select at least {MIN_INGREDIENTS} ingredients to begin synthesis.
            </p>
          )}

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 dark:border-red-800/50 dark:bg-red-900/20 p-4 text-sm text-red-700 dark:text-red-300">
              <strong>Error:</strong> {error}
            </div>
          )}
        </div>

        {/* Right: Live Preview (2 cols) */}
        <div className="lg:col-span-2">
          <LivePreview
            selected={selected}
            sharedBenefits={sharedBenefits}
            sharedTraditions={sharedTraditions}
            contraindications={allContraindications}
            isLoading={isLoading}
          />
        </div>
      </div>

      {/* Synthesis result */}
      {result && (
        <SynthesisOutputCard
          result={result}
          ingredients={selected}
        />
      )}
    </div>
  );
}
