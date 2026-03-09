import crypto from "crypto";

/**
 * Generate a URL-safe slug from a string.
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .trim();
}

/**
 * Compute the SHA-256 combination hash for synthesis cache lookups.
 * Sorts ingredient IDs to ensure consistent hashing regardless of selection order.
 */
export function computeCombinationHash(ingredientIds: string[]): string {
  const sorted = [...ingredientIds].sort();
  return crypto.createHash("sha256").update(sorted.join(",")).digest("hex");
}

/**
 * Format a pH value into a human-readable label with rating.
 */
export function formatPhValue(ph: number): { label: string; rating: string } {
  if (ph >= 0 && ph < 3) return { label: ph.toFixed(1), rating: "Strongly Acidic" };
  if (ph >= 3 && ph < 6) return { label: ph.toFixed(1), rating: "Mildly Acidic" };
  if (ph >= 6 && ph <= 8) return { label: ph.toFixed(1), rating: "Neutral" };
  if (ph > 8 && ph <= 11) return { label: ph.toFixed(1), rating: "Mildly Alkaline" };
  if (ph > 11 && ph <= 14) return { label: ph.toFixed(1), rating: "Strongly Alkaline" };
  return { label: ph.toFixed(1), rating: "Unknown" };
}

/**
 * Truncate text to a maximum length, adding an ellipsis.
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 1).trimEnd() + "…";
}

/**
 * Delay utility for rate limiting / debouncing.
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Format a date for display.
 */
export function formatDate(date: string | Date, locale = "en-US"): string {
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

/**
 * Calculate PRAL value from mineral data.
 * Formula: PRAL = 0.49 × protein + 0.037 × phosphorus − 0.021 × potassium − 0.026 × magnesium − 0.013 × calcium
 */
export function calculatePral(data: {
  protein_g: number;
  phosphorus_mg: number;
  potassium_mg: number;
  magnesium_mg: number;
  calcium_mg: number;
}): number {
  return (
    0.49 * data.protein_g +
    0.037 * data.phosphorus_mg -
    0.021 * data.potassium_mg -
    0.026 * data.magnesium_mg -
    0.013 * data.calcium_mg
  );
}

/**
 * Get the edition-specific color class prefix.
 */
export function editionColorPrefix(edition: "herbal" | "cosmetology" | "vitality"): string {
  const map = { herbal: "green", cosmetology: "pink", vitality: "blue" };
  return map[edition];
}
