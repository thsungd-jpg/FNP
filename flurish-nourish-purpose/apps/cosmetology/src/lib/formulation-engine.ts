// ============================================================================
// Cosmetology Formulation Engine
// Core computation for HLB, phase sorting, preservation, comedogenicity,
// and regulatory compliance in cosmetic formulations.
// ============================================================================

import type { CosmetologyIngredient } from "../data/ingredients";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type FormulationPhase = "oil_phase" | "water_phase" | "cool_down" | "either";

export interface FormulationEntry {
  ingredient: CosmetologyIngredient;
  percentage: number;
  phase: FormulationPhase;
}

export interface PreservationRecommendation {
  system: string;
  reason: string;
  typicalPct: string;
}

export interface FormulationWarning {
  type: "comedogenic" | "regulatory" | "stability" | "compatibility" | "allergen";
  severity: "info" | "warning" | "critical";
  message: string;
  ingredient?: string;
}

export interface HLBAnalysis {
  requiredHLB: number;
  oilPhasePercent: number;
  emulsionType: "o/w" | "w/o" | "none";
  recommendation: string;
}

export interface FormulationResult {
  entries: FormulationEntry[];
  totalPercent: number;
  phases: {
    oil: FormulationEntry[];
    water: FormulationEntry[];
    coolDown: FormulationEntry[];
  };
  hlb: HLBAnalysis;
  comedogenicityComposite: number;
  comedogenicityLabel: string;
  preservation: PreservationRecommendation;
  warnings: FormulationWarning[];
  isValid: boolean;
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

/** Common emulsifier HLB values for recommendation */
const EMULSIFIER_RECOMMENDATIONS: Record<string, { hlbProvided: number; name: string }> = {
  "polysorbate-60": { hlbProvided: 14.9, name: "Polysorbate 60" },
  "polysorbate-80": { hlbProvided: 15.0, name: "Polysorbate 80" },
  "ceteareth-20": { hlbProvided: 15.7, name: "Ceteareth-20" },
  "glyceryl-stearate": { hlbProvided: 3.8, name: "Glyceryl Stearate" },
  "sorbitan-oleate": { hlbProvided: 4.3, name: "Sorbitan Oleate" },
  "emulsifying-wax": { hlbProvided: 12.0, name: "Emulsifying Wax NF" },
  "lecithin": { hlbProvided: 4.0, name: "Lecithin" },
  "cetyl-alcohol": { hlbProvided: 3.0, name: "Cetyl Alcohol" },
};

const COMEDOGENIC_LABELS: Record<number, string> = {
  0: "Non-Comedogenic",
  1: "Slightly Comedogenic",
  2: "Moderately Low",
  3: "Moderate",
  4: "Fairly High",
  5: "Highly Comedogenic",
};

// ---------------------------------------------------------------------------
// Phase Sorting
// ---------------------------------------------------------------------------

/**
 * Auto-assigns an ingredient to the appropriate formulation phase based on
 * its known phase, category, and HLB value.
 */
export function assignPhase(ingredient: CosmetologyIngredient): FormulationPhase {
  const cosm = ingredient.cosmetology;
  if (cosm?.phase && cosm.phase !== "either") return cosm.phase;

  // Category-based fallback
  const oilCategories = new Set(["oil", "butter", "wax", "essential_oil"]);
  const waterCategories = new Set(["extract", "hydrosol", "active_compound"]);
  const coolDownCategories = new Set(["preservative", "essential_oil"]);

  if (coolDownCategories.has(ingredient.category)) return "cool_down";
  if (oilCategories.has(ingredient.category)) return "oil_phase";
  if (waterCategories.has(ingredient.category)) return "water_phase";

  // HLB-based fallback: higher HLB = more water-soluble
  if (cosm?.hlb_value !== undefined) {
    return cosm.hlb_value > 10 ? "water_phase" : "oil_phase";
  }

  return "either";
}

// ---------------------------------------------------------------------------
// HLB Calculation
// ---------------------------------------------------------------------------

/**
 * Calculate the required HLB of the oil phase using the weighted average
 * method: HLB_required = Σ(wt_fraction_i × HLB_i) for all oil-phase ingredients
 * that have an HLB value.
 */
export function calculateHLB(oilPhaseEntries: FormulationEntry[]): HLBAnalysis {
  const withHLB = oilPhaseEntries.filter(
    (e) => e.ingredient.cosmetology?.hlb_value !== undefined
  );

  if (withHLB.length === 0) {
    return {
      requiredHLB: 0,
      oilPhasePercent: oilPhaseEntries.reduce((s, e) => s + e.percentage, 0),
      emulsionType: "none",
      recommendation: "No HLB data available for oil phase ingredients.",
    };
  }

  const totalOilPct = withHLB.reduce((s, e) => s + e.percentage, 0);
  if (totalOilPct === 0) {
    return {
      requiredHLB: 0,
      oilPhasePercent: 0,
      emulsionType: "none",
      recommendation: "Oil phase is 0% — no emulsifier needed.",
    };
  }

  const requiredHLB = withHLB.reduce(
    (sum, e) =>
      sum + (e.percentage / totalOilPct) * (e.ingredient.cosmetology!.hlb_value!),
    0
  );

  const emulsionType: "o/w" | "w/o" = requiredHLB >= 8 ? "o/w" : "w/o";

  // Find best-matching emulsifier pair
  const sorted = Object.values(EMULSIFIER_RECOMMENDATIONS).sort(
    (a, b) => Math.abs(a.hlbProvided - requiredHLB) - Math.abs(b.hlbProvided - requiredHLB)
  );
  const bestMatch = sorted[0];

  const recommendation =
    emulsionType === "o/w"
      ? `Required HLB ≈ ${requiredHLB.toFixed(1)} → Oil-in-Water emulsion. Consider ${bestMatch?.name ?? "a high-HLB emulsifier"} (HLB ${bestMatch?.hlbProvided ?? "—"}) or a blend.`
      : `Required HLB ≈ ${requiredHLB.toFixed(1)} → Water-in-Oil emulsion. Consider ${bestMatch?.name ?? "a low-HLB emulsifier"} (HLB ${bestMatch?.hlbProvided ?? "—"}) or a blend.`;

  return {
    requiredHLB: Math.round(requiredHLB * 10) / 10,
    oilPhasePercent: totalOilPct,
    emulsionType,
    recommendation,
  };
}

// ---------------------------------------------------------------------------
// Comedogenicity Composite
// ---------------------------------------------------------------------------

/**
 * Calculates a concentration-weighted comedogenic score for the full formula.
 * Score = Σ(percentage_i × comedogenic_rating_i) / Σ(percentage_i)
 * Only counts ingredients that have a comedogenic rating.
 */
export function calculateComedogenicity(entries: FormulationEntry[]): {
  score: number;
  label: string;
} {
  const rated = entries.filter(
    (e) => e.ingredient.cosmetology?.comedogenic_rating !== undefined
  );

  if (rated.length === 0) return { score: 0, label: "No data" };

  const totalPct = rated.reduce((s, e) => s + e.percentage, 0);
  if (totalPct === 0) return { score: 0, label: "No data" };

  const weightedSum = rated.reduce(
    (sum, e) =>
      sum + e.percentage * (e.ingredient.cosmetology!.comedogenic_rating!),
    0
  );

  const raw = weightedSum / totalPct;
  const score = Math.round(raw * 10) / 10;
  const rounded = Math.round(score);
  const label = COMEDOGENIC_LABELS[Math.min(rounded, 5)] ?? "Unknown";

  return { score, label };
}

// ---------------------------------------------------------------------------
// Preservation Recommendation
// ---------------------------------------------------------------------------

/**
 * Recommends a preservation system based on water activity:
 * - Anhydrous (no water phase) → no preservative needed
 * - Low water (< 20%) → antioxidant may suffice
 * - Standard water → broad-spectrum preservative
 */
export function recommendPreservation(
  waterPhasePct: number,
  entries: FormulationEntry[]
): PreservationRecommendation {
  const hasPreservative = entries.some(
    (e) => e.ingredient.category === "preservative"
  );

  if (waterPhasePct === 0) {
    return {
      system: "None (anhydrous)",
      reason: "No water phase — microbial growth unlikely. Consider vitamin E as antioxidant.",
      typicalPct: "0%",
    };
  }

  if (waterPhasePct < 20) {
    return {
      system: hasPreservative ? "Present" : "Antioxidant recommended",
      reason: "Low water activity. Vitamin E (tocopherol) at 0.5–1% may be sufficient, but a broad-spectrum preservative is safer.",
      typicalPct: "0.5–1%",
    };
  }

  return {
    system: hasPreservative ? "Present" : "Broad-spectrum required",
    reason: `Water phase is ${waterPhasePct.toFixed(0)}% — microbial growth risk. Use a broad-spectrum preservative (e.g., Phenoxyethanol + Ethylhexylglycerin at 1%, or Geogard ECT at 0.5–1%).`,
    typicalPct: "0.5–1.5%",
  };
}

// ---------------------------------------------------------------------------
// Regulatory Checks
// ---------------------------------------------------------------------------

/**
 * Validates individual ingredient percentages against known max usage rates.
 * Returns warnings for any that exceed their formulation_max_pct.
 */
export function checkRegulatory(entries: FormulationEntry[]): FormulationWarning[] {
  const warnings: FormulationWarning[] = [];

  for (const entry of entries) {
    const maxPct = entry.ingredient.cosmetology?.formulation_max_pct;
    if (maxPct !== undefined && entry.percentage > maxPct) {
      warnings.push({
        type: "regulatory",
        severity: "critical",
        message: `${entry.ingredient.name_common} at ${entry.percentage}% exceeds max usage rate of ${maxPct}%.`,
        ingredient: entry.ingredient.name_common,
      });
    }
  }

  return warnings;
}

/**
 * Checks for known allergens in the formulation.
 */
export function checkAllergens(entries: FormulationEntry[]): FormulationWarning[] {
  const warnings: FormulationWarning[] = [];

  for (const entry of entries) {
    const allergens = entry.ingredient.cosmetology?.allergens;
    if (allergens && allergens.length > 0) {
      warnings.push({
        type: "allergen",
        severity: "warning",
        message: `${entry.ingredient.name_common} contains potential allergens: ${allergens.join(", ")}.`,
        ingredient: entry.ingredient.name_common,
      });
    }
  }

  return warnings;
}

// ---------------------------------------------------------------------------
// Total Percentage Validation
// ---------------------------------------------------------------------------

function checkTotalPercentage(total: number): FormulationWarning[] {
  const warnings: FormulationWarning[] = [];
  if (total > 100.5) {
    warnings.push({
      type: "regulatory",
      severity: "critical",
      message: `Total formulation is ${total.toFixed(1)}% — exceeds 100%. Reduce ingredient percentages.`,
    });
  } else if (total < 99.5 && total > 0) {
    warnings.push({
      type: "stability",
      severity: "info",
      message: `Total is ${total.toFixed(1)}%. Remaining ${(100 - total).toFixed(1)}% is typically water or a carrier base.`,
    });
  }
  return warnings;
}

// ---------------------------------------------------------------------------
// Full Formulation Analysis
// ---------------------------------------------------------------------------

/**
 * Main entry point: takes a list of ingredients + percentages and returns
 * a comprehensive formulation analysis.
 */
export function analyzeFormulation(
  selections: Array<{ ingredient: CosmetologyIngredient; percentage: number }>
): FormulationResult {
  // Build entries with auto-assigned phases
  const entries: FormulationEntry[] = selections.map((s) => ({
    ingredient: s.ingredient,
    percentage: s.percentage,
    phase: assignPhase(s.ingredient),
  }));

  // Phase sort
  const phases = {
    oil: entries.filter((e) => e.phase === "oil_phase"),
    water: entries.filter((e) => e.phase === "water_phase"),
    coolDown: entries.filter((e) => e.phase === "cool_down" || e.phase === "either"),
  };

  const totalPercent = entries.reduce((s, e) => s + e.percentage, 0);
  const waterPhasePct = phases.water.reduce((s, e) => s + e.percentage, 0);

  // HLB
  const hlb = calculateHLB(phases.oil);

  // Comedogenicity
  const { score: comedogenicityComposite, label: comedogenicityLabel } =
    calculateComedogenicity(entries);

  // Preservation
  const preservation = recommendPreservation(waterPhasePct, entries);

  // Warnings
  const warnings: FormulationWarning[] = [
    ...checkTotalPercentage(totalPercent),
    ...checkRegulatory(entries),
    ...checkAllergens(entries),
  ];

  // High comedogenicity warning
  if (comedogenicityComposite >= 3) {
    warnings.push({
      type: "comedogenic",
      severity: "warning",
      message: `Formulation has a composite comedogenic score of ${comedogenicityComposite.toFixed(1)}/5 — may clog pores. Consider substituting high-comedogenic oils.`,
    });
  }

  // Stability: check if there are both oil and water phases without an emulsifier
  const hasEmulsifier = entries.some(
    (e) => e.ingredient.category === "emulsifier"
  );
  if (phases.oil.length > 0 && phases.water.length > 0 && !hasEmulsifier) {
    warnings.push({
      type: "stability",
      severity: "warning",
      message: "Formula contains both oil and water phases but no emulsifier — the product will separate.",
    });
  }

  const isValid = !warnings.some((w) => w.severity === "critical");

  return {
    entries,
    totalPercent,
    phases,
    hlb,
    comedogenicityComposite,
    comedogenicityLabel,
    preservation,
    warnings,
    isValid,
  };
}

// ---------------------------------------------------------------------------
// Batch Scaling
// ---------------------------------------------------------------------------

/**
 * Scales all percentages to a target batch size in grams.
 */
export function scaleToBatch(
  entries: FormulationEntry[],
  batchSizeGrams: number
): Array<FormulationEntry & { grams: number }> {
  return entries.map((e) => ({
    ...e,
    grams: Math.round((e.percentage / 100) * batchSizeGrams * 100) / 100,
  }));
}

// ---------------------------------------------------------------------------
// INCI Label Generator
// ---------------------------------------------------------------------------

/**
 * Generates an INCI label in descending order of concentration.
 */
export function generateINCILabel(entries: FormulationEntry[]): string {
  return entries
    .filter((e) => e.ingredient.cosmetology?.inci_name)
    .sort((a, b) => b.percentage - a.percentage)
    .map((e) => e.ingredient.cosmetology!.inci_name!)
    .join(", ");
}
