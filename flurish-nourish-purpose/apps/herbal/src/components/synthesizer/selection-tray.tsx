"use client";

import { Badge } from "@fnp/ui";
import type { HerbalIngredient } from "../../data/ingredients";

interface SelectionTrayProps {
  selected: HerbalIngredient[];
  onRemove: (id: string) => void;
  onClear: () => void;
  max: number;
}

export function SelectionTray({ selected, onRemove, onClear, max }: SelectionTrayProps) {
  if (selected.length === 0) {
    return (
      <div className="rounded-xl border-2 border-dashed border-herbal-200 p-6 text-center">
        <p className="text-muted-foreground text-sm">
          Click ingredients above to add them to your synthesis.
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Select 2–{max} ingredients to begin.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-herbal-200 bg-herbal-50/30 p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-heading text-sm font-semibold text-herbal-700">
          Selected ({selected.length}/{max})
        </h3>
        <button
          onClick={onClear}
          className="text-xs text-muted-foreground hover:text-red-600 dark:hover:text-red-400 transition-colors"
        >
          Clear all
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {selected.map((ingredient, index) => (
          <div
            key={ingredient.id}
            className="group flex items-center gap-1.5 rounded-full border border-herbal-300 bg-background pl-1.5 pr-2 py-1 shadow-sm animate-in slide-in-from-bottom-1 fade-in duration-200"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <span className="flex items-center justify-center h-5 w-5 rounded-full bg-herbal-600 text-white text-[10px] font-bold">
              {index + 1}
            </span>
            <span className="text-sm font-medium text-herbal-800">
              {ingredient.name_common}
            </span>
            {ingredient.ph_value && (
              <Badge variant="outline" className="text-[9px] px-1 py-0 ml-0.5">
                pH {ingredient.ph_value.toFixed(1)}
              </Badge>
            )}
            <button
              onClick={() => onRemove(ingredient.id)}
              className="ml-0.5 text-muted-foreground hover:text-red-500 transition-colors text-xs"
              aria-label={`Remove ${ingredient.name_common}`}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* Selection progress bar */}
      <div className="h-1.5 bg-herbal-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-herbal-500 rounded-full transition-all duration-300"
          style={{ width: `${(selected.length / max) * 100}%` }}
        />
      </div>
    </div>
  );
}
