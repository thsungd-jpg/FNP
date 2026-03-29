import type { PralFood } from "@fnp/types";
import { enrichPralFoodPhysicalCharacteristics } from "@fnp/utils";
import { pralFoodExpansion } from "./pral-expansion";

// ─── PRAL Food Database ──────────────────────────────────────────
// Values use the Remer & Manz formula:
// PRAL (mEq/day) = 0.49×protein(g) + 0.037×phosphorus(mg)
//                 − 0.021×potassium(mg) − 0.026×calcium(mg) − 0.013×magnesium(mg)
// Positive = acid-forming, Negative = alkaline-forming
// Serving sizes normalized to common household portions

export const pralFoods: PralFood[] = [
  // ── Fruits (strongly alkaline) ───────────────────────────────
  { id: "pral-001", food_name: "Banana", food_group: "Fruits", pral_value: -5.5, serving_size_g: 118, pral_per_serving: -6.5, potassium_mg: 422, magnesium_mg: 32, calcium_mg: 6, phosphorus_mg: 26, protein_g: 1.3 },
  { id: "pral-002", food_name: "Raisins", food_group: "Fruits", pral_value: -21.0, serving_size_g: 43, pral_per_serving: -9.0, potassium_mg: 322, magnesium_mg: 14, calcium_mg: 22, phosphorus_mg: 42, protein_g: 1.4 },
  { id: "pral-003", food_name: "Apple", food_group: "Fruits", pral_value: -2.2, serving_size_g: 182, pral_per_serving: -4.0, potassium_mg: 195, magnesium_mg: 9, calcium_mg: 11, phosphorus_mg: 20, protein_g: 0.5 },
  { id: "pral-004", food_name: "Orange", food_group: "Fruits", pral_value: -2.7, serving_size_g: 131, pral_per_serving: -3.5, potassium_mg: 237, magnesium_mg: 13, calcium_mg: 52, phosphorus_mg: 18, protein_g: 1.2 },
  { id: "pral-005", food_name: "Lemon (juice)", food_group: "Fruits", pral_value: -2.5, serving_size_g: 48, pral_per_serving: -1.2, potassium_mg: 58, magnesium_mg: 3, calcium_mg: 3, phosphorus_mg: 4, protein_g: 0.2 },
  { id: "pral-006", food_name: "Watermelon", food_group: "Fruits", pral_value: -1.9, serving_size_g: 286, pral_per_serving: -5.4, potassium_mg: 320, magnesium_mg: 29, calcium_mg: 20, phosphorus_mg: 31, protein_g: 1.7 },
  { id: "pral-007", food_name: "Avocado", food_group: "Fruits", pral_value: -8.6, serving_size_g: 68, pral_per_serving: -5.8, potassium_mg: 345, magnesium_mg: 20, calcium_mg: 9, phosphorus_mg: 36, protein_g: 1.3 },
  { id: "pral-008", food_name: "Grapes", food_group: "Fruits", pral_value: -3.1, serving_size_g: 92, pral_per_serving: -2.9, potassium_mg: 176, magnesium_mg: 7, calcium_mg: 9, phosphorus_mg: 18, protein_g: 0.7 },
  { id: "pral-009", food_name: "Strawberries", food_group: "Fruits", pral_value: -2.2, serving_size_g: 152, pral_per_serving: -3.3, potassium_mg: 233, magnesium_mg: 20, calcium_mg: 24, phosphorus_mg: 37, protein_g: 1.0 },
  { id: "pral-010", food_name: "Mango", food_group: "Fruits", pral_value: -3.3, serving_size_g: 165, pral_per_serving: -5.4, potassium_mg: 277, magnesium_mg: 15, calcium_mg: 18, phosphorus_mg: 23, protein_g: 1.4 },
  { id: "pral-011", food_name: "Pineapple", food_group: "Fruits", pral_value: -2.7, serving_size_g: 165, pral_per_serving: -4.5, potassium_mg: 180, magnesium_mg: 20, calcium_mg: 21, phosphorus_mg: 13, protein_g: 0.9 },
  { id: "pral-012", food_name: "Papaya", food_group: "Fruits", pral_value: -3.5, serving_size_g: 145, pral_per_serving: -5.1, potassium_mg: 264, magnesium_mg: 14, calcium_mg: 29, phosphorus_mg: 7, protein_g: 0.7 },
  { id: "pral-013", food_name: "Kiwi", food_group: "Fruits", pral_value: -4.1, serving_size_g: 69, pral_per_serving: -2.8, potassium_mg: 215, magnesium_mg: 12, calcium_mg: 23, phosphorus_mg: 24, protein_g: 0.8 },
  { id: "pral-014", food_name: "Blueberries", food_group: "Fruits", pral_value: -1.0, serving_size_g: 148, pral_per_serving: -1.5, potassium_mg: 114, magnesium_mg: 9, calcium_mg: 9, phosphorus_mg: 18, protein_g: 1.1 },
  { id: "pral-015", food_name: "Coconut water", food_group: "Fruits", pral_value: -4.0, serving_size_g: 240, pral_per_serving: -9.6, potassium_mg: 600, magnesium_mg: 60, calcium_mg: 58, phosphorus_mg: 48, protein_g: 1.7 },

  // ── Vegetables (alkaline) ────────────────────────────────────
  { id: "pral-016", food_name: "Spinach (raw)", food_group: "Vegetables", pral_value: -14.0, serving_size_g: 30, pral_per_serving: -4.2, potassium_mg: 167, magnesium_mg: 24, calcium_mg: 30, phosphorus_mg: 15, protein_g: 0.9 },
  { id: "pral-017", food_name: "Kale", food_group: "Vegetables", pral_value: -8.3, serving_size_g: 67, pral_per_serving: -5.6, potassium_mg: 296, magnesium_mg: 23, calcium_mg: 90, phosphorus_mg: 37, protein_g: 2.2 },
  { id: "pral-018", food_name: "Sweet potato", food_group: "Vegetables", pral_value: -5.6, serving_size_g: 130, pral_per_serving: -7.3, potassium_mg: 438, magnesium_mg: 33, calcium_mg: 39, phosphorus_mg: 61, protein_g: 2.1 },
  { id: "pral-019", food_name: "Broccoli", food_group: "Vegetables", pral_value: -3.6, serving_size_g: 91, pral_per_serving: -3.3, potassium_mg: 288, magnesium_mg: 19, calcium_mg: 43, phosphorus_mg: 60, protein_g: 2.6 },
  { id: "pral-020", food_name: "Celery", food_group: "Vegetables", pral_value: -5.2, serving_size_g: 101, pral_per_serving: -5.3, potassium_mg: 263, magnesium_mg: 11, calcium_mg: 40, phosphorus_mg: 24, protein_g: 0.7 },
  { id: "pral-021", food_name: "Cucumber", food_group: "Vegetables", pral_value: -0.8, serving_size_g: 52, pral_per_serving: -0.4, potassium_mg: 76, magnesium_mg: 7, calcium_mg: 8, phosphorus_mg: 12, protein_g: 0.3 },
  { id: "pral-022", food_name: "Carrot", food_group: "Vegetables", pral_value: -4.9, serving_size_g: 61, pral_per_serving: -3.0, potassium_mg: 195, magnesium_mg: 7, calcium_mg: 20, phosphorus_mg: 21, protein_g: 0.6 },
  { id: "pral-023", food_name: "Beet", food_group: "Vegetables", pral_value: -3.1, serving_size_g: 136, pral_per_serving: -4.2, potassium_mg: 442, magnesium_mg: 31, calcium_mg: 22, phosphorus_mg: 55, protein_g: 2.2 },
  { id: "pral-024", food_name: "Cauliflower", food_group: "Vegetables", pral_value: -1.1, serving_size_g: 107, pral_per_serving: -1.2, potassium_mg: 320, magnesium_mg: 16, calcium_mg: 24, phosphorus_mg: 47, protein_g: 2.1 },
  { id: "pral-025", food_name: "Tomato", food_group: "Vegetables", pral_value: -3.1, serving_size_g: 123, pral_per_serving: -3.8, potassium_mg: 292, magnesium_mg: 14, calcium_mg: 12, phosphorus_mg: 30, protein_g: 1.1 },
  { id: "pral-026", food_name: "Bell pepper (red)", food_group: "Vegetables", pral_value: -1.4, serving_size_g: 119, pral_per_serving: -1.7, potassium_mg: 251, magnesium_mg: 14, calcium_mg: 8, phosphorus_mg: 31, protein_g: 1.2 },
  { id: "pral-027", food_name: "Garlic", food_group: "Vegetables", pral_value: -1.7, serving_size_g: 9, pral_per_serving: -0.2, potassium_mg: 36, magnesium_mg: 2, calcium_mg: 16, phosphorus_mg: 14, protein_g: 0.6 },
  { id: "pral-028", food_name: "Onion", food_group: "Vegetables", pral_value: -1.5, serving_size_g: 110, pral_per_serving: -1.7, potassium_mg: 161, magnesium_mg: 11, calcium_mg: 25, phosphorus_mg: 32, protein_g: 1.2 },

  // ── Grains & Cereals (acid-forming) ──────────────────────────
  { id: "pral-029", food_name: "White rice (cooked)", food_group: "Grains", pral_value: 4.6, serving_size_g: 158, pral_per_serving: 7.3, potassium_mg: 55, magnesium_mg: 19, calcium_mg: 16, phosphorus_mg: 68, protein_g: 4.4 },
  { id: "pral-030", food_name: "Brown rice (cooked)", food_group: "Grains", pral_value: 1.7, serving_size_g: 195, pral_per_serving: 3.3, potassium_mg: 154, magnesium_mg: 84, calcium_mg: 20, phosphorus_mg: 162, protein_g: 5.0 },
  { id: "pral-031", food_name: "Whole wheat bread", food_group: "Grains", pral_value: 1.8, serving_size_g: 46, pral_per_serving: 0.8, potassium_mg: 81, magnesium_mg: 26, calcium_mg: 52, phosphorus_mg: 96, protein_g: 4.0 },
  { id: "pral-032", food_name: "White bread", food_group: "Grains", pral_value: 3.7, serving_size_g: 30, pral_per_serving: 1.1, potassium_mg: 37, magnesium_mg: 7, calcium_mg: 36, phosphorus_mg: 31, protein_g: 2.6 },
  { id: "pral-033", food_name: "Oats (rolled, dry)", food_group: "Grains", pral_value: 10.7, serving_size_g: 40, pral_per_serving: 4.3, potassium_mg: 147, magnesium_mg: 44, calcium_mg: 22, phosphorus_mg: 174, protein_g: 5.3 },
  { id: "pral-034", food_name: "Quinoa (cooked)", food_group: "Grains", pral_value: -0.2, serving_size_g: 185, pral_per_serving: -0.4, potassium_mg: 318, magnesium_mg: 118, calcium_mg: 31, phosphorus_mg: 281, protein_g: 8.1 },
  { id: "pral-035", food_name: "Pasta (wheat, cooked)", food_group: "Grains", pral_value: 6.7, serving_size_g: 140, pral_per_serving: 9.4, potassium_mg: 44, magnesium_mg: 18, calcium_mg: 7, phosphorus_mg: 58, protein_g: 5.8 },
  { id: "pral-036", food_name: "Corn tortilla", food_group: "Grains", pral_value: 1.1, serving_size_g: 26, pral_per_serving: 0.3, potassium_mg: 40, magnesium_mg: 17, calcium_mg: 46, phosphorus_mg: 82, protein_g: 1.5 },
  { id: "pral-037", food_name: "Millet (cooked)", food_group: "Grains", pral_value: 0.6, serving_size_g: 174, pral_per_serving: 1.0, potassium_mg: 108, magnesium_mg: 77, calcium_mg: 3, phosphorus_mg: 174, protein_g: 6.1 },

  // ── Protein (acid-forming) ───────────────────────────────────
  { id: "pral-038", food_name: "Chicken breast (cooked)", food_group: "Protein", pral_value: 8.7, serving_size_g: 140, pral_per_serving: 12.2, potassium_mg: 358, magnesium_mg: 37, calcium_mg: 21, phosphorus_mg: 302, protein_g: 43.4 },
  { id: "pral-039", food_name: "Beef (lean, cooked)", food_group: "Protein", pral_value: 7.8, serving_size_g: 113, pral_per_serving: 8.8, potassium_mg: 370, magnesium_mg: 24, calcium_mg: 18, phosphorus_mg: 238, protein_g: 30.2 },
  { id: "pral-040", food_name: "Salmon (cooked)", food_group: "Protein", pral_value: 9.4, serving_size_g: 113, pral_per_serving: 10.6, potassium_mg: 416, magnesium_mg: 33, calcium_mg: 15, phosphorus_mg: 326, protein_g: 28.0 },
  { id: "pral-041", food_name: "Egg (whole, cooked)", food_group: "Protein", pral_value: 8.2, serving_size_g: 50, pral_per_serving: 4.1, potassium_mg: 63, magnesium_mg: 5, calcium_mg: 25, phosphorus_mg: 86, protein_g: 6.3 },
  { id: "pral-042", food_name: "Turkey breast (cooked)", food_group: "Protein", pral_value: 9.9, serving_size_g: 113, pral_per_serving: 11.2, potassium_mg: 309, magnesium_mg: 28, calcium_mg: 16, phosphorus_mg: 262, protein_g: 33.7 },
  { id: "pral-043", food_name: "Tuna (canned)", food_group: "Protein", pral_value: 13.2, serving_size_g: 85, pral_per_serving: 11.2, potassium_mg: 201, magnesium_mg: 22, calcium_mg: 11, phosphorus_mg: 184, protein_g: 22.0 },
  { id: "pral-044", food_name: "Shrimp (cooked)", food_group: "Protein", pral_value: 7.6, serving_size_g: 85, pral_per_serving: 6.5, potassium_mg: 145, magnesium_mg: 29, calcium_mg: 60, phosphorus_mg: 201, protein_g: 17.8 },
  { id: "pral-045", food_name: "Tofu (firm)", food_group: "Protein", pral_value: -0.8, serving_size_g: 126, pral_per_serving: -1.0, potassium_mg: 180, magnesium_mg: 37, calcium_mg: 253, phosphorus_mg: 150, protein_g: 10.3 },
  { id: "pral-046", food_name: "Lentils (cooked)", food_group: "Legumes", pral_value: 0.2, serving_size_g: 198, pral_per_serving: 0.4, potassium_mg: 731, magnesium_mg: 71, calcium_mg: 38, phosphorus_mg: 356, protein_g: 17.9 },
  { id: "pral-047", food_name: "Black beans (cooked)", food_group: "Legumes", pral_value: -1.0, serving_size_g: 172, pral_per_serving: -1.7, potassium_mg: 611, magnesium_mg: 120, calcium_mg: 46, phosphorus_mg: 241, protein_g: 15.2 },
  { id: "pral-048", food_name: "Chickpeas (cooked)", food_group: "Legumes", pral_value: 0.7, serving_size_g: 164, pral_per_serving: 1.1, potassium_mg: 477, magnesium_mg: 79, calcium_mg: 80, phosphorus_mg: 276, protein_g: 14.5 },
  { id: "pral-049", food_name: "Tempeh", food_group: "Protein", pral_value: 1.2, serving_size_g: 84, pral_per_serving: 1.0, potassium_mg: 342, magnesium_mg: 67, calcium_mg: 92, phosphorus_mg: 215, protein_g: 16.0 },

  // ── Dairy (variable) ─────────────────────────────────────────
  { id: "pral-050", food_name: "Whole milk", food_group: "Dairy", pral_value: 0.7, serving_size_g: 244, pral_per_serving: 1.7, potassium_mg: 349, magnesium_mg: 27, calcium_mg: 276, phosphorus_mg: 205, protein_g: 7.9 },
  { id: "pral-051", food_name: "Yogurt (plain)", food_group: "Dairy", pral_value: 1.2, serving_size_g: 170, pral_per_serving: 2.0, potassium_mg: 266, magnesium_mg: 19, calcium_mg: 212, phosphorus_mg: 167, protein_g: 6.0 },
  { id: "pral-052", food_name: "Cheddar cheese", food_group: "Dairy", pral_value: 26.4, serving_size_g: 28, pral_per_serving: 7.4, potassium_mg: 28, magnesium_mg: 8, calcium_mg: 202, phosphorus_mg: 145, protein_g: 7.1 },
  { id: "pral-053", food_name: "Parmesan cheese", food_group: "Dairy", pral_value: 34.2, serving_size_g: 10, pral_per_serving: 3.4, potassium_mg: 26, magnesium_mg: 12, calcium_mg: 331, phosphorus_mg: 197, protein_g: 10.0 },
  { id: "pral-054", food_name: "Cottage cheese", food_group: "Dairy", pral_value: 8.7, serving_size_g: 113, pral_per_serving: 9.8, potassium_mg: 104, magnesium_mg: 6, calcium_mg: 69, phosphorus_mg: 151, protein_g: 12.4 },
  { id: "pral-055", food_name: "Butter", food_group: "Dairy", pral_value: 0.6, serving_size_g: 14, pral_per_serving: 0.1, potassium_mg: 3, magnesium_mg: 0, calcium_mg: 3, phosphorus_mg: 3, protein_g: 0.1 },

  // ── Nuts & Seeds ─────────────────────────────────────────────
  { id: "pral-056", food_name: "Almonds", food_group: "Nuts & Seeds", pral_value: 2.2, serving_size_g: 28, pral_per_serving: 0.6, potassium_mg: 208, magnesium_mg: 77, calcium_mg: 76, phosphorus_mg: 137, protein_g: 6.0 },
  { id: "pral-057", food_name: "Walnuts", food_group: "Nuts & Seeds", pral_value: 6.8, serving_size_g: 28, pral_per_serving: 1.9, potassium_mg: 125, magnesium_mg: 45, calcium_mg: 28, phosphorus_mg: 98, protein_g: 4.3 },
  { id: "pral-058", food_name: "Pumpkin seeds", food_group: "Nuts & Seeds", pral_value: 5.1, serving_size_g: 28, pral_per_serving: 1.4, potassium_mg: 229, magnesium_mg: 168, calcium_mg: 13, phosphorus_mg: 332, protein_g: 8.5 },
  { id: "pral-059", food_name: "Chia seeds", food_group: "Nuts & Seeds", pral_value: -2.1, serving_size_g: 28, pral_per_serving: -0.6, potassium_mg: 115, magnesium_mg: 95, calcium_mg: 177, phosphorus_mg: 244, protein_g: 4.7 },
  { id: "pral-060", food_name: "Flaxseed", food_group: "Nuts & Seeds", pral_value: -0.8, serving_size_g: 10, pral_per_serving: -0.1, potassium_mg: 81, magnesium_mg: 39, calcium_mg: 26, phosphorus_mg: 64, protein_g: 1.8 },
  { id: "pral-061", food_name: "Cashews", food_group: "Nuts & Seeds", pral_value: 3.4, serving_size_g: 28, pral_per_serving: 1.0, potassium_mg: 187, magnesium_mg: 83, calcium_mg: 10, phosphorus_mg: 168, protein_g: 5.2 },
  { id: "pral-062", food_name: "Sunflower seeds", food_group: "Nuts & Seeds", pral_value: 5.0, serving_size_g: 28, pral_per_serving: 1.4, potassium_mg: 186, magnesium_mg: 91, calcium_mg: 22, phosphorus_mg: 186, protein_g: 5.8 },
  { id: "pral-063", food_name: "Hemp seeds", food_group: "Nuts & Seeds", pral_value: -1.2, serving_size_g: 30, pral_per_serving: -0.4, potassium_mg: 330, magnesium_mg: 210, calcium_mg: 21, phosphorus_mg: 495, protein_g: 10.0 },

  // ── Beverages ────────────────────────────────────────────────
  { id: "pral-064", food_name: "Green tea", food_group: "Beverages", pral_value: -0.3, serving_size_g: 245, pral_per_serving: -0.7, potassium_mg: 20, magnesium_mg: 2, calcium_mg: 0, phosphorus_mg: 1, protein_g: 0.0 },
  { id: "pral-065", food_name: "Black coffee", food_group: "Beverages", pral_value: -1.4, serving_size_g: 237, pral_per_serving: -3.3, potassium_mg: 116, magnesium_mg: 7, calcium_mg: 5, phosphorus_mg: 7, protein_g: 0.3 },
  { id: "pral-066", food_name: "Orange juice", food_group: "Beverages", pral_value: -2.9, serving_size_g: 248, pral_per_serving: -7.2, potassium_mg: 496, magnesium_mg: 27, calcium_mg: 27, phosphorus_mg: 42, protein_g: 1.7 },
  { id: "pral-067", food_name: "Cola", food_group: "Beverages", pral_value: 0.4, serving_size_g: 355, pral_per_serving: 1.4, potassium_mg: 4, magnesium_mg: 4, calcium_mg: 11, phosphorus_mg: 42, protein_g: 0.0 },

  // ── Sweeteners & Miscellaneous ───────────────────────────────
  { id: "pral-068", food_name: "Honey", food_group: "Sweeteners", pral_value: -0.3, serving_size_g: 21, pral_per_serving: -0.1, potassium_mg: 11, magnesium_mg: 0, calcium_mg: 1, phosphorus_mg: 1, protein_g: 0.1 },
  { id: "pral-069", food_name: "Dark chocolate (70%+)", food_group: "Sweeteners", pral_value: 0.4, serving_size_g: 28, pral_per_serving: 0.1, potassium_mg: 200, magnesium_mg: 64, calcium_mg: 20, phosphorus_mg: 86, protein_g: 2.2 },
  { id: "pral-070", food_name: "Apple cider vinegar", food_group: "Condiments", pral_value: -1.3, serving_size_g: 15, pral_per_serving: -0.2, potassium_mg: 11, magnesium_mg: 1, calcium_mg: 1, phosphorus_mg: 1, protein_g: 0.0 },
  { id: "pral-071", food_name: "Sea salt", food_group: "Condiments", pral_value: 0.0, serving_size_g: 6, pral_per_serving: 0.0, potassium_mg: 2, magnesium_mg: 1, calcium_mg: 2, phosphorus_mg: 0, protein_g: 0.0 },
  { id: "pral-072", food_name: "Soy sauce", food_group: "Condiments", pral_value: 1.0, serving_size_g: 16, pral_per_serving: 0.2, potassium_mg: 38, magnesium_mg: 4, calcium_mg: 3, phosphorus_mg: 20, protein_g: 1.3 },

  // ── Oils (essentially neutral) ───────────────────────────────
  { id: "pral-073", food_name: "Olive oil", food_group: "Oils", pral_value: 0.0, serving_size_g: 14, pral_per_serving: 0.0, potassium_mg: 0, magnesium_mg: 0, calcium_mg: 0, phosphorus_mg: 0, protein_g: 0.0 },
  { id: "pral-074", food_name: "Coconut oil", food_group: "Oils", pral_value: 0.0, serving_size_g: 14, pral_per_serving: 0.0, potassium_mg: 0, magnesium_mg: 0, calcium_mg: 0, phosphorus_mg: 0, protein_g: 0.0 },
  ...pralFoodExpansion,
].map((food) => enrichPralFoodPhysicalCharacteristics(food));

// ─── Utility Functions ───────────────────────────────────────────
export type PralCategory = "strongly-alkaline" | "mildly-alkaline" | "neutral" | "mildly-acid" | "strongly-acid";

export function classifyPral(pral: number): PralCategory {
  if (pral <= -5) return "strongly-alkaline";
  if (pral < 0) return "mildly-alkaline";
  if (pral <= 1) return "neutral";
  if (pral <= 10) return "mildly-acid";
  return "strongly-acid";
}

export function getPralColor(pral: number): string {
  if (pral <= -5) return "text-emerald-600 bg-emerald-50";
  if (pral < 0) return "text-green-600 bg-green-50";
  if (pral <= 1) return "text-gray-600 bg-gray-50";
  if (pral <= 10) return "text-orange-600 bg-orange-50";
  return "text-red-600 bg-red-50";
}

export function calculateMealPral(items: Array<{ food: PralFood; servings: number }>): number {
  return items.reduce((total, item) => total + (item.food.pral_per_serving ?? item.food.pral_value) * item.servings, 0);
}

export function getFoodsByGroup(group: string): PralFood[] {
  return pralFoods.filter((f) => f.food_group === group);
}

export function searchFoods(query: string): PralFood[] {
  const q = query.toLowerCase();
  return pralFoods.filter((f) =>
    [
      f.food_name,
      f.food_group,
      ...(f.physical_characteristics?.shape ?? []),
      ...(f.physical_characteristics?.colors ?? []),
      f.physical_characteristics?.notes ?? "",
    ]
      .join(" ")
      .toLowerCase()
      .includes(q)
  );
}

export const foodGroups = [...new Set(pralFoods.map((f) => f.food_group))];
