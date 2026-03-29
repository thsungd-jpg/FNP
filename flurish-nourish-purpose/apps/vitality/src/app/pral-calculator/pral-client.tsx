"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ContentRailLayout } from "@fnp/ui";
import { formatMeasurementRange, formatSizeMeasurements } from "@fnp/utils";
import {
  pralFoods,
  foodGroups,
  searchFoods,
  classifyPral,
  getPralColor,
  calculateMealPral,
  type PralCategory,
} from "../../data/pral-foods";
import type { PralFood } from "@fnp/types";

// ─── Types ───────────────────────────────────────────────────────
interface MealItem {
  food: PralFood;
  servings: number;
}

// ─── Category display ────────────────────────────────────────────
const CATEGORY_LABELS: Record<PralCategory, string> = {
  "strongly-alkaline": "Strongly Alkaline",
  "mildly-alkaline": "Mildly Alkaline",
  neutral: "Neutral",
  "mildly-acid": "Mildly Acid",
  "strongly-acid": "Strongly Acid",
};

function buildPhysicalPreview(food: PralFood) {
  const physical = food.physical_characteristics;
  if (!physical) return "";

  const parts = [
    physical.shape.length > 0 ? `Shape: ${physical.shape.join(", ")}` : "",
    physical.colors.length > 0 ? `Color: ${physical.colors.join(", ")}` : "",
    physical.size && physical.size.length > 0 ? `Size: ${formatSizeMeasurements(physical.size)}` : "",
    physical.weight_g ? `Weight: ${formatMeasurementRange(physical.weight_g)}` : "",
  ].filter(Boolean);

  return parts.join(" • ");
}

// ─── PRAL Gauge Component ────────────────────────────────────────
function PralGauge({ value }: { value: number }) {
  // Scale: -40 (max alkaline) to +40 (max acid), clamp to range
  const clamped = Math.max(-40, Math.min(40, value));
  const pct = ((clamped + 40) / 80) * 100;
  const category = classifyPral(value);

  return (
    <div className="space-y-2">
      <div className="relative h-8 rounded-full overflow-hidden bg-gradient-to-r from-emerald-500 via-emerald-300 via-30% via-gray-200 via-50% via-orange-300 via-70% to-red-500">
        <motion.div
          className="absolute top-0 h-full w-1 bg-white shadow-md border border-slate-400 rounded"
          animate={{ left: `${pct}%` }}
          transition={{ type: "spring", stiffness: 200, damping: 25 }}
        />
        {/* Center marker */}
        <div className="absolute top-0 left-1/2 h-full w-px bg-slate-600/30" />
      </div>
      <div className="flex justify-between text-xs text-slate-500">
        <span>← Alkaline</span>
        <span className="font-semibold text-slate-700">
          {value >= 0 ? "+" : ""}
          {value.toFixed(1)} mEq/day — {CATEGORY_LABELS[category]}
        </span>
        <span>Acid →</span>
      </div>
    </div>
  );
}

// ─── Food Picker ─────────────────────────────────────────────────
function FoodPicker({ onAdd }: { onAdd: (food: PralFood) => void }) {
  const [search, setSearch] = useState("");
  const [activeGroup, setActiveGroup] = useState<string>("All");

  const filtered = useMemo(() => {
    let foods = search.length >= 2 ? searchFoods(search) : pralFoods;
    if (activeGroup !== "All") {
      foods = foods.filter((f) => f.food_group === activeGroup);
    }
    return foods;
  }, [search, activeGroup]);

  return (
    <div className="space-y-3">
      {/* Search */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search foods..."
        className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm focus:border-navy-400 focus:ring-2 focus:ring-navy-100 outline-none transition"
      />

      {/* Group tabs */}
      <div className="flex flex-wrap gap-1.5">
        {["All", ...foodGroups].map((group) => (
          <button
            key={group}
            onClick={() => setActiveGroup(group)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              activeGroup === group
                ? "bg-navy-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {group}
          </button>
        ))}
      </div>

      {/* Food list */}
      <div className="max-h-64 overflow-y-auto rounded-lg border border-slate-200 bg-white divide-y divide-slate-100">
        {filtered.length === 0 ? (
          <div className="p-4 text-center text-sm text-slate-400">No foods found</div>
        ) : (
          filtered.map((food) => (
            <button
              key={food.id}
              onClick={() => onAdd(food)}
              className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-slate-50 transition group"
            >
              <div className="min-w-0 flex-1">
                <span className="text-sm font-medium text-slate-800">{food.food_name}</span>
                <span className="ml-2 text-xs text-slate-400">{food.food_group}</span>
                {food.physical_characteristics && (
                  <p className="mt-1 text-xs text-slate-500 leading-relaxed line-clamp-2">
                    {buildPhysicalPreview(food)}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${getPralColor(food.pral_per_serving ?? food.pral_value)}`}>
                  {(food.pral_per_serving ?? food.pral_value) >= 0 ? "+" : ""}
                  {(food.pral_per_serving ?? food.pral_value).toFixed(1)}
                </span>
                <span className="text-slate-300 group-hover:text-navy-500 transition text-lg">+</span>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}

// ─── Meal List ───────────────────────────────────────────────────
function MealList({
  items,
  onUpdateServings,
  onRemove,
}: {
  items: MealItem[];
  onUpdateServings: (index: number, servings: number) => void;
  onRemove: (index: number) => void;
}) {
  if (items.length === 0) {
    return (
      <div className="rounded-lg border-2 border-dashed border-slate-200 p-8 text-center">
        <p className="text-slate-400 text-sm">
          Add foods from the picker to calculate your meal&apos;s PRAL score
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
      <AnimatePresence mode="popLayout">
        {items.map((item, i) => {
          const itemPral = (item.food.pral_per_serving ?? item.food.pral_value) * item.servings;
          return (
            <motion.div
              key={`${item.food.id}-${i}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex items-center gap-3 px-4 py-3 border-b border-slate-100 last:border-b-0"
            >
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-slate-800 truncate">
                  {item.food.food_name}
                </div>
                <div className="text-xs text-slate-400">
                  {item.food.serving_size_g}g per serving
                </div>
                {item.food.physical_characteristics && (
                  <div className="mt-1 space-y-0.5 text-[11px] text-slate-500 leading-relaxed">
                    <p>{buildPhysicalPreview(item.food)}</p>
                  </div>
                )}
              </div>

              {/* Servings control */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => onUpdateServings(i, Math.max(0.5, item.servings - 0.5))}
                  className="h-7 w-7 rounded bg-slate-100 text-slate-600 hover:bg-slate-200 transition text-sm font-bold"
                >
                  −
                </button>
                <span className="w-10 text-center text-sm font-medium">{item.servings}</span>
                <button
                  onClick={() => onUpdateServings(i, item.servings + 0.5)}
                  className="h-7 w-7 rounded bg-slate-100 text-slate-600 hover:bg-slate-200 transition text-sm font-bold"
                >
                  +
                </button>
              </div>

              {/* Item PRAL */}
              <span className={`rounded-full px-2 py-0.5 text-xs font-semibold w-16 text-center ${getPralColor(itemPral)}`}>
                {itemPral >= 0 ? "+" : ""}{itemPral.toFixed(1)}
              </span>

              {/* Remove */}
              <button
                onClick={() => onRemove(i)}
                className="text-slate-300 hover:text-red-500 transition text-sm"
                aria-label="Remove item"
              >
                ✕
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

// ─── Nutrition Summary ───────────────────────────────────────────
function NutritionSummary({ items }: { items: MealItem[] }) {
  const totals = items.reduce(
    (acc, item) => ({
      potassium: acc.potassium + (item.food.potassium_mg ?? 0) * item.servings,
      magnesium: acc.magnesium + (item.food.magnesium_mg ?? 0) * item.servings,
      calcium: acc.calcium + (item.food.calcium_mg ?? 0) * item.servings,
      phosphorus: acc.phosphorus + (item.food.phosphorus_mg ?? 0) * item.servings,
      protein: acc.protein + (item.food.protein_g ?? 0) * item.servings,
    }),
    { potassium: 0, magnesium: 0, calcium: 0, phosphorus: 0, protein: 0 },
  );

  const stats = [
    { label: "Potassium", value: totals.potassium, unit: "mg", effect: "alkaline" },
    { label: "Magnesium", value: totals.magnesium, unit: "mg", effect: "alkaline" },
    { label: "Calcium", value: totals.calcium, unit: "mg", effect: "alkaline" },
    { label: "Phosphorus", value: totals.phosphorus, unit: "mg", effect: "acid" },
    { label: "Protein", value: totals.protein, unit: "g", effect: "acid" },
  ];

  return (
    <div className="grid grid-cols-5 gap-2">
      {stats.map((s) => (
        <div key={s.label} className="rounded-lg bg-slate-50 p-2.5 text-center">
          <div className="text-xs text-slate-500">{s.label}</div>
          <div className="text-sm font-semibold text-slate-800">
            {s.value.toFixed(0)}
            <span className="text-xs font-normal text-slate-400 ml-0.5">{s.unit}</span>
          </div>
          <div className={`text-[10px] font-medium ${s.effect === "alkaline" ? "text-emerald-500" : "text-orange-500"}`}>
            {s.effect === "alkaline" ? "↓ alkalizing" : "↑ acidifying"}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────
export default function PralCalculatorPage() {
  const [mealItems, setMealItems] = useState<MealItem[]>([]);

  const mealPral = calculateMealPral(mealItems);

  function addFood(food: PralFood) {
    setMealItems((prev) => {
      const existing = prev.findIndex((item) => item.food.id === food.id);
      if (existing >= 0) {
        const updated = [...prev];
        updated[existing] = { ...updated[existing], servings: updated[existing].servings + 1 };
        return updated;
      }
      return [...prev, { food, servings: 1 }];
    });
  }

  function updateServings(index: number, servings: number) {
    setMealItems((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], servings };
      return updated;
    });
  }

  function removeItem(index: number) {
    setMealItems((prev) => prev.filter((_, i) => i !== index));
  }

  const railContent = (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold text-slate-800">Add Foods</h2>
      <FoodPicker onAdd={addFood} />
    </div>
  );

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            PRAL Calculator
          </h1>
          <p className="mt-2 text-slate-600 leading-relaxed max-w-2xl">
            Calculate the Potential Renal Acid Load of your meals using the Remer &amp; Manz
            formula. Negative values are alkaline-forming; positive values are acid-forming.
          </p>
        </div>

        <ContentRailLayout
          rail={railContent}
          railTitle="Food Picker"
          railDescription="Search and add foods to your meal to calculate the PRAL score."
          mobileTabLabel="Add Foods"
          railAriaLabel="Food picker rail"
          railInnerClassName="md:top-20"
          contentClassName="space-y-8"
        >
          {/* Gauge */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-slate-700">Meal PRAL Score</h2>
              {mealItems.length > 0 && (
                <button
                  onClick={() => setMealItems([])}
                  className="text-xs text-slate-400 hover:text-red-500 transition"
                >
                  Clear all
                </button>
              )}
            </div>
            <PralGauge value={mealPral} />
          </div>

          {/* Meal builder */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-slate-800">
                Your Meal
                {mealItems.length > 0 && (
                  <span className="ml-2 text-sm font-normal text-slate-400">
                    ({mealItems.length} item{mealItems.length !== 1 && "s"})
                  </span>
                )}
              </h2>
            </div>
            <MealList
              items={mealItems}
              onUpdateServings={updateServings}
              onRemove={removeItem}
            />
          </div>

          {/* Nutrition breakdown */}
          {mealItems.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-lg font-semibold text-slate-800 mb-3">
                PRAL Mineral Breakdown
              </h2>
              <NutritionSummary items={mealItems} />

              {/* Explanation */}
              <div className="mt-4 rounded-lg bg-slate-50 p-4 text-xs text-slate-500 leading-relaxed">
                <strong>Formula:</strong> PRAL (mEq/day) = 0.49 × protein (g) + 0.037 × phosphorus (mg)
                − 0.021 × potassium (mg) − 0.026 × calcium (mg) − 0.013 × magnesium (mg).
                {" "}Potassium, magnesium, and calcium push alkaline; phosphorus and protein push acid.
                {"  "}
                <Link href="/evidence-framework" className="text-navy-600 hover:underline">
                  See our evidence framework →
                </Link>
              </div>
            </motion.div>
          )}
        </ContentRailLayout>
      </div>
    </main>
  );
}
