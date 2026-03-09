import type { PralFood } from "@fnp/types";

type FoodGroupKey =
  | "Fruits"
  | "Vegetables"
  | "Legumes"
  | "Grains"
  | "Nuts & Seeds"
  | "Protein"
  | "Dairy"
  | "Beverages"
  | "Herbs & Spices"
  | "Sea Vegetables";

type PralProfile = "strongly-alkaline" | "alkaline" | "neutral" | "mild-acid" | "acid";

interface FoodSeed {
  name: string;
  group: FoodGroupKey;
  profile: PralProfile;
  bias?: number;
}

interface GroupBase {
  serving_size_g: number;
  potassium_mg: number;
  magnesium_mg: number;
  calcium_mg: number;
  phosphorus_mg: number;
  protein_g: number;
}

interface VariantProfile {
  suffix: string;
  servingMultiplier: number;
  pralDelta: number;
  potassiumMultiplier: number;
  magnesiumMultiplier: number;
  calciumMultiplier: number;
  phosphorusMultiplier: number;
  proteinMultiplier: number;
}

const baseByGroup: Record<FoodGroupKey, GroupBase> = {
  Fruits: { serving_size_g: 145, potassium_mg: 260, magnesium_mg: 18, calcium_mg: 20, phosphorus_mg: 24, protein_g: 1.0 },
  Vegetables: { serving_size_g: 95, potassium_mg: 290, magnesium_mg: 24, calcium_mg: 36, phosphorus_mg: 42, protein_g: 2.6 },
  Legumes: { serving_size_g: 170, potassium_mg: 520, magnesium_mg: 74, calcium_mg: 64, phosphorus_mg: 230, protein_g: 13.2 },
  Grains: { serving_size_g: 165, potassium_mg: 130, magnesium_mg: 48, calcium_mg: 18, phosphorus_mg: 165, protein_g: 5.7 },
  "Nuts & Seeds": { serving_size_g: 28, potassium_mg: 185, magnesium_mg: 92, calcium_mg: 60, phosphorus_mg: 185, protein_g: 6.1 },
  Protein: { serving_size_g: 120, potassium_mg: 300, magnesium_mg: 28, calcium_mg: 22, phosphorus_mg: 245, protein_g: 25.0 },
  Dairy: { serving_size_g: 170, potassium_mg: 220, magnesium_mg: 18, calcium_mg: 190, phosphorus_mg: 170, protein_g: 8.4 },
  Beverages: { serving_size_g: 240, potassium_mg: 70, magnesium_mg: 9, calcium_mg: 11, phosphorus_mg: 12, protein_g: 0.5 },
  "Herbs & Spices": { serving_size_g: 12, potassium_mg: 75, magnesium_mg: 16, calcium_mg: 34, phosphorus_mg: 12, protein_g: 1.2 },
  "Sea Vegetables": { serving_size_g: 12, potassium_mg: 130, magnesium_mg: 34, calcium_mg: 120, phosphorus_mg: 24, protein_g: 1.9 },
};

const profileAdjustments: Record<PralProfile, { pral: number; potassium: number; magnesium: number; calcium: number; phosphorus: number; protein: number }> = {
  "strongly-alkaline": { pral: -8.8, potassium: 1.28, magnesium: 1.18, calcium: 1.12, phosphorus: 0.82, protein: 0.72 },
  alkaline: { pral: -4.2, potassium: 1.14, magnesium: 1.08, calcium: 1.04, phosphorus: 0.92, protein: 0.86 },
  neutral: { pral: 0.2, potassium: 1.0, magnesium: 1.0, calcium: 1.0, phosphorus: 1.0, protein: 1.0 },
  "mild-acid": { pral: 4.6, potassium: 0.9, magnesium: 0.94, calcium: 0.9, phosphorus: 1.08, protein: 1.14 },
  acid: { pral: 9.6, potassium: 0.82, magnesium: 0.86, calcium: 0.86, phosphorus: 1.22, protein: 1.34 },
};

const variantsByGroup: Record<FoodGroupKey, VariantProfile[]> = {
  Fruits: [
    { suffix: "", servingMultiplier: 1.0, pralDelta: 0, potassiumMultiplier: 1.0, magnesiumMultiplier: 1.0, calciumMultiplier: 1.0, phosphorusMultiplier: 1.0, proteinMultiplier: 1.0 },
    { suffix: " (frozen)", servingMultiplier: 1.0, pralDelta: -0.2, potassiumMultiplier: 0.98, magnesiumMultiplier: 0.98, calciumMultiplier: 0.98, phosphorusMultiplier: 1.0, proteinMultiplier: 1.0 },
    { suffix: " (dried)", servingMultiplier: 0.34, pralDelta: 1.1, potassiumMultiplier: 1.12, magnesiumMultiplier: 1.06, calciumMultiplier: 1.06, phosphorusMultiplier: 1.14, proteinMultiplier: 1.12 },
    { suffix: " juice", servingMultiplier: 1.15, pralDelta: 0.6, potassiumMultiplier: 0.92, magnesiumMultiplier: 0.82, calciumMultiplier: 0.86, phosphorusMultiplier: 0.92, proteinMultiplier: 0.35 },
  ],
  Vegetables: [
    { suffix: " (raw)", servingMultiplier: 1.0, pralDelta: 0, potassiumMultiplier: 1.0, magnesiumMultiplier: 1.0, calciumMultiplier: 1.0, phosphorusMultiplier: 1.0, proteinMultiplier: 1.0 },
    { suffix: " (steamed)", servingMultiplier: 0.92, pralDelta: 0.2, potassiumMultiplier: 0.96, magnesiumMultiplier: 0.97, calciumMultiplier: 0.98, phosphorusMultiplier: 1.0, proteinMultiplier: 1.0 },
    { suffix: " (roasted)", servingMultiplier: 0.86, pralDelta: 0.7, potassiumMultiplier: 0.94, magnesiumMultiplier: 0.95, calciumMultiplier: 0.95, phosphorusMultiplier: 1.03, proteinMultiplier: 1.02 },
    { suffix: " soup", servingMultiplier: 1.35, pralDelta: 0.1, potassiumMultiplier: 0.88, magnesiumMultiplier: 0.9, calciumMultiplier: 0.9, phosphorusMultiplier: 0.92, proteinMultiplier: 0.9 },
  ],
  Legumes: [
    { suffix: " (cooked)", servingMultiplier: 1.0, pralDelta: 0, potassiumMultiplier: 1.0, magnesiumMultiplier: 1.0, calciumMultiplier: 1.0, phosphorusMultiplier: 1.0, proteinMultiplier: 1.0 },
    { suffix: " (sprouted)", servingMultiplier: 0.88, pralDelta: -0.8, potassiumMultiplier: 1.06, magnesiumMultiplier: 1.03, calciumMultiplier: 1.04, phosphorusMultiplier: 0.94, proteinMultiplier: 0.96 },
    { suffix: " mash", servingMultiplier: 1.05, pralDelta: 0.4, potassiumMultiplier: 0.97, magnesiumMultiplier: 0.98, calciumMultiplier: 0.98, phosphorusMultiplier: 1.02, proteinMultiplier: 0.98 },
    { suffix: " soup", servingMultiplier: 1.4, pralDelta: -0.1, potassiumMultiplier: 0.9, magnesiumMultiplier: 0.92, calciumMultiplier: 0.95, phosphorusMultiplier: 0.9, proteinMultiplier: 0.82 },
  ],
  Grains: [
    { suffix: " (cooked)", servingMultiplier: 1.0, pralDelta: 0, potassiumMultiplier: 1.0, magnesiumMultiplier: 1.0, calciumMultiplier: 1.0, phosphorusMultiplier: 1.0, proteinMultiplier: 1.0 },
    { suffix: " porridge", servingMultiplier: 1.2, pralDelta: -0.2, potassiumMultiplier: 0.96, magnesiumMultiplier: 0.97, calciumMultiplier: 1.0, phosphorusMultiplier: 0.95, proteinMultiplier: 0.9 },
    { suffix: " pilaf", servingMultiplier: 1.05, pralDelta: 0.3, potassiumMultiplier: 0.98, magnesiumMultiplier: 0.98, calciumMultiplier: 0.98, phosphorusMultiplier: 1.02, proteinMultiplier: 1.02 },
    { suffix: " flakes", servingMultiplier: 0.34, pralDelta: 1.0, potassiumMultiplier: 1.08, magnesiumMultiplier: 1.06, calciumMultiplier: 1.0, phosphorusMultiplier: 1.12, proteinMultiplier: 1.1 },
  ],
  "Nuts & Seeds": [
    { suffix: "", servingMultiplier: 1.0, pralDelta: 0, potassiumMultiplier: 1.0, magnesiumMultiplier: 1.0, calciumMultiplier: 1.0, phosphorusMultiplier: 1.0, proteinMultiplier: 1.0 },
    { suffix: " (soaked)", servingMultiplier: 1.0, pralDelta: -0.4, potassiumMultiplier: 0.99, magnesiumMultiplier: 1.0, calciumMultiplier: 1.0, phosphorusMultiplier: 0.96, proteinMultiplier: 0.98 },
    { suffix: " (toasted)", servingMultiplier: 0.96, pralDelta: 0.5, potassiumMultiplier: 0.97, magnesiumMultiplier: 0.97, calciumMultiplier: 0.97, phosphorusMultiplier: 1.03, proteinMultiplier: 1.02 },
    { suffix: " butter", servingMultiplier: 1.15, pralDelta: 0.2, potassiumMultiplier: 0.96, magnesiumMultiplier: 0.97, calciumMultiplier: 0.95, phosphorusMultiplier: 1.02, proteinMultiplier: 1.0 },
  ],
  Protein: [
    { suffix: " (grilled)", servingMultiplier: 1.0, pralDelta: 0, potassiumMultiplier: 1.0, magnesiumMultiplier: 1.0, calciumMultiplier: 1.0, phosphorusMultiplier: 1.0, proteinMultiplier: 1.0 },
    { suffix: " (baked)", servingMultiplier: 1.0, pralDelta: 0.3, potassiumMultiplier: 0.99, magnesiumMultiplier: 0.99, calciumMultiplier: 1.0, phosphorusMultiplier: 1.01, proteinMultiplier: 1.01 },
    { suffix: " broth", servingMultiplier: 1.25, pralDelta: -1.4, potassiumMultiplier: 0.72, magnesiumMultiplier: 0.78, calciumMultiplier: 0.84, phosphorusMultiplier: 0.7, proteinMultiplier: 0.42 },
    { suffix: " (shredded)", servingMultiplier: 1.0, pralDelta: 0.2, potassiumMultiplier: 0.98, magnesiumMultiplier: 0.98, calciumMultiplier: 1.0, phosphorusMultiplier: 1.02, proteinMultiplier: 1.0 },
  ],
  Dairy: [
    { suffix: "", servingMultiplier: 1.0, pralDelta: 0, potassiumMultiplier: 1.0, magnesiumMultiplier: 1.0, calciumMultiplier: 1.0, phosphorusMultiplier: 1.0, proteinMultiplier: 1.0 },
    { suffix: " (cultured)", servingMultiplier: 1.0, pralDelta: -0.4, potassiumMultiplier: 1.02, magnesiumMultiplier: 1.01, calciumMultiplier: 1.0, phosphorusMultiplier: 0.98, proteinMultiplier: 1.0 },
    { suffix: " (strained)", servingMultiplier: 0.82, pralDelta: 0.8, potassiumMultiplier: 0.94, magnesiumMultiplier: 0.96, calciumMultiplier: 1.03, phosphorusMultiplier: 1.06, proteinMultiplier: 1.18 },
    { suffix: " (aged)", servingMultiplier: 0.3, pralDelta: 4.8, potassiumMultiplier: 0.82, magnesiumMultiplier: 0.9, calciumMultiplier: 1.2, phosphorusMultiplier: 1.18, proteinMultiplier: 1.24 },
  ],
  Beverages: [
    { suffix: "", servingMultiplier: 1.0, pralDelta: 0, potassiumMultiplier: 1.0, magnesiumMultiplier: 1.0, calciumMultiplier: 1.0, phosphorusMultiplier: 1.0, proteinMultiplier: 1.0 },
    { suffix: " (iced)", servingMultiplier: 1.0, pralDelta: 0.1, potassiumMultiplier: 1.0, magnesiumMultiplier: 1.0, calciumMultiplier: 1.0, phosphorusMultiplier: 1.0, proteinMultiplier: 1.0 },
    { suffix: " concentrate", servingMultiplier: 0.4, pralDelta: 1.0, potassiumMultiplier: 1.12, magnesiumMultiplier: 1.08, calciumMultiplier: 1.04, phosphorusMultiplier: 1.06, proteinMultiplier: 1.04 },
    { suffix: " tonic", servingMultiplier: 1.05, pralDelta: 0.2, potassiumMultiplier: 0.96, magnesiumMultiplier: 0.96, calciumMultiplier: 0.98, phosphorusMultiplier: 0.96, proteinMultiplier: 0.9 },
  ],
  "Herbs & Spices": [
    { suffix: " (fresh)", servingMultiplier: 1.0, pralDelta: 0, potassiumMultiplier: 1.0, magnesiumMultiplier: 1.0, calciumMultiplier: 1.0, phosphorusMultiplier: 1.0, proteinMultiplier: 1.0 },
    { suffix: " (dried)", servingMultiplier: 0.28, pralDelta: 0.8, potassiumMultiplier: 1.18, magnesiumMultiplier: 1.12, calciumMultiplier: 1.16, phosphorusMultiplier: 1.1, proteinMultiplier: 1.12 },
    { suffix: " paste", servingMultiplier: 0.8, pralDelta: 0.2, potassiumMultiplier: 0.96, magnesiumMultiplier: 0.98, calciumMultiplier: 0.98, phosphorusMultiplier: 0.98, proteinMultiplier: 0.94 },
    { suffix: " infusion", servingMultiplier: 1.3, pralDelta: -0.5, potassiumMultiplier: 0.74, magnesiumMultiplier: 0.72, calciumMultiplier: 0.76, phosphorusMultiplier: 0.7, proteinMultiplier: 0.35 },
  ],
  "Sea Vegetables": [
    { suffix: " (soaked)", servingMultiplier: 1.0, pralDelta: 0, potassiumMultiplier: 1.0, magnesiumMultiplier: 1.0, calciumMultiplier: 1.0, phosphorusMultiplier: 1.0, proteinMultiplier: 1.0 },
    { suffix: " flakes", servingMultiplier: 0.45, pralDelta: 0.6, potassiumMultiplier: 1.08, magnesiumMultiplier: 1.06, calciumMultiplier: 1.08, phosphorusMultiplier: 1.08, proteinMultiplier: 1.04 },
    { suffix: " broth", servingMultiplier: 1.5, pralDelta: -0.8, potassiumMultiplier: 0.82, magnesiumMultiplier: 0.8, calciumMultiplier: 0.82, phosphorusMultiplier: 0.74, proteinMultiplier: 0.46 },
    { suffix: " (dried)", servingMultiplier: 0.28, pralDelta: 0.9, potassiumMultiplier: 1.18, magnesiumMultiplier: 1.12, calciumMultiplier: 1.16, phosphorusMultiplier: 1.12, proteinMultiplier: 1.08 },
  ],
};

const foodSeeds: FoodSeed[] = [
  { name: "Pear", group: "Fruits", profile: "alkaline" },
  { name: "Peach", group: "Fruits", profile: "alkaline" },
  { name: "Nectarine", group: "Fruits", profile: "alkaline" },
  { name: "Plum", group: "Fruits", profile: "alkaline" },
  { name: "Pomegranate", group: "Fruits", profile: "alkaline", bias: -0.4 },
  { name: "Guava", group: "Fruits", profile: "strongly-alkaline" },
  { name: "Passionfruit", group: "Fruits", profile: "alkaline" },
  { name: "Blackberries", group: "Fruits", profile: "alkaline" },
  { name: "Raspberries", group: "Fruits", profile: "alkaline" },
  { name: "Cranberries", group: "Fruits", profile: "neutral", bias: 0.4 },
  { name: "Cherries", group: "Fruits", profile: "alkaline" },
  { name: "Apricot", group: "Fruits", profile: "alkaline" },
  { name: "Fig", group: "Fruits", profile: "strongly-alkaline", bias: -0.5 },
  { name: "Grapefruit", group: "Fruits", profile: "alkaline" },
  { name: "Cantaloupe", group: "Fruits", profile: "strongly-alkaline" },
  { name: "Dragon fruit", group: "Fruits", profile: "alkaline" },
  { name: "Swiss chard", group: "Vegetables", profile: "strongly-alkaline" },
  { name: "Arugula", group: "Vegetables", profile: "strongly-alkaline" },
  { name: "Romaine lettuce", group: "Vegetables", profile: "alkaline" },
  { name: "Bok choy", group: "Vegetables", profile: "strongly-alkaline" },
  { name: "Zucchini", group: "Vegetables", profile: "alkaline" },
  { name: "Asparagus", group: "Vegetables", profile: "alkaline" },
  { name: "Brussels sprouts", group: "Vegetables", profile: "alkaline" },
  { name: "Artichoke", group: "Vegetables", profile: "alkaline" },
  { name: "Radish", group: "Vegetables", profile: "alkaline" },
  { name: "Turnip", group: "Vegetables", profile: "alkaline" },
  { name: "Parsnip", group: "Vegetables", profile: "alkaline" },
  { name: "Okra", group: "Vegetables", profile: "alkaline" },
  { name: "Green beans", group: "Vegetables", profile: "alkaline" },
  { name: "Cabbage", group: "Vegetables", profile: "alkaline" },
  { name: "Collard greens", group: "Vegetables", profile: "strongly-alkaline" },
  { name: "Mustard greens", group: "Vegetables", profile: "strongly-alkaline" },
  { name: "Fennel", group: "Vegetables", profile: "alkaline" },
  { name: "Leek", group: "Vegetables", profile: "alkaline" },
  { name: "Eggplant", group: "Vegetables", profile: "neutral" },
  { name: "Butternut squash", group: "Vegetables", profile: "alkaline" },
  { name: "Aduki beans", group: "Legumes", profile: "neutral", bias: -0.4 },
  { name: "Cannellini beans", group: "Legumes", profile: "neutral" },
  { name: "Navy beans", group: "Legumes", profile: "neutral" },
  { name: "Pinto beans", group: "Legumes", profile: "neutral" },
  { name: "Mung beans", group: "Legumes", profile: "alkaline", bias: -0.6 },
  { name: "Green peas", group: "Legumes", profile: "alkaline", bias: -0.5 },
  { name: "Split peas", group: "Legumes", profile: "neutral" },
  { name: "Kidney beans", group: "Legumes", profile: "mild-acid" },
  { name: "Lupini beans", group: "Legumes", profile: "alkaline", bias: -0.6 },
  { name: "Edamame", group: "Legumes", profile: "alkaline" },
  { name: "Black-eyed peas", group: "Legumes", profile: "neutral" },
  { name: "Soybeans", group: "Legumes", profile: "mild-acid" },
  { name: "Barley", group: "Grains", profile: "mild-acid" },
  { name: "Buckwheat", group: "Grains", profile: "neutral", bias: -0.6 },
  { name: "Amaranth", group: "Grains", profile: "neutral", bias: -0.4 },
  { name: "Rye berries", group: "Grains", profile: "mild-acid" },
  { name: "Spelt", group: "Grains", profile: "mild-acid" },
  { name: "Sorghum", group: "Grains", profile: "mild-acid" },
  { name: "Teff", group: "Grains", profile: "mild-acid" },
  { name: "Farro", group: "Grains", profile: "mild-acid" },
  { name: "Wild rice", group: "Grains", profile: "neutral" },
  { name: "Buckwheat noodles", group: "Grains", profile: "mild-acid" },
  { name: "Pistachios", group: "Nuts & Seeds", profile: "neutral", bias: -0.4 },
  { name: "Hazelnuts", group: "Nuts & Seeds", profile: "mild-acid" },
  { name: "Pecans", group: "Nuts & Seeds", profile: "neutral" },
  { name: "Brazil nuts", group: "Nuts & Seeds", profile: "mild-acid" },
  { name: "Sesame seeds", group: "Nuts & Seeds", profile: "mild-acid" },
  { name: "Poppy seeds", group: "Nuts & Seeds", profile: "mild-acid" },
  { name: "Watermelon seeds", group: "Nuts & Seeds", profile: "mild-acid" },
  { name: "Sacha inchi", group: "Nuts & Seeds", profile: "neutral" },
  { name: "Macadamia nuts", group: "Nuts & Seeds", profile: "neutral" },
  { name: "Pine nuts", group: "Nuts & Seeds", profile: "mild-acid" },
  { name: "Tigernuts", group: "Nuts & Seeds", profile: "neutral" },
  { name: "Sunflower seed", group: "Nuts & Seeds", profile: "mild-acid" },
  { name: "Sardines", group: "Protein", profile: "acid" },
  { name: "Mackerel", group: "Protein", profile: "acid" },
  { name: "Cod", group: "Protein", profile: "acid" },
  { name: "Trout", group: "Protein", profile: "acid" },
  { name: "Lamb", group: "Protein", profile: "acid" },
  { name: "Bison", group: "Protein", profile: "acid" },
  { name: "Pork loin", group: "Protein", profile: "acid" },
  { name: "Chicken thigh", group: "Protein", profile: "acid" },
  { name: "Turkey thigh", group: "Protein", profile: "acid" },
  { name: "Duck breast", group: "Protein", profile: "acid" },
  { name: "Venison", group: "Protein", profile: "acid" },
  { name: "Seitan", group: "Protein", profile: "mild-acid" },
  { name: "Kefir", group: "Dairy", profile: "neutral" },
  { name: "Skyr", group: "Dairy", profile: "mild-acid" },
  { name: "Goat yogurt", group: "Dairy", profile: "neutral" },
  { name: "Sheep yogurt", group: "Dairy", profile: "neutral" },
  { name: "Ricotta", group: "Dairy", profile: "mild-acid" },
  { name: "Feta", group: "Dairy", profile: "acid" },
  { name: "Mozzarella", group: "Dairy", profile: "mild-acid" },
  { name: "Greek yogurt", group: "Dairy", profile: "mild-acid" },
  { name: "Hibiscus tea", group: "Beverages", profile: "alkaline" },
  { name: "Rooibos tea", group: "Beverages", profile: "alkaline" },
  { name: "Ginger tea", group: "Beverages", profile: "alkaline" },
  { name: "Peppermint tea", group: "Beverages", profile: "alkaline" },
  { name: "Nettle infusion", group: "Beverages", profile: "strongly-alkaline" },
  { name: "Dandelion tea", group: "Beverages", profile: "alkaline" },
  { name: "Beet juice", group: "Beverages", profile: "alkaline" },
  { name: "Celery juice", group: "Beverages", profile: "strongly-alkaline" },
  { name: "Tart cherry juice", group: "Beverages", profile: "neutral" },
  { name: "Aloe drink", group: "Beverages", profile: "alkaline" },
  { name: "Parsley", group: "Herbs & Spices", profile: "strongly-alkaline" },
  { name: "Cilantro", group: "Herbs & Spices", profile: "strongly-alkaline" },
  { name: "Basil", group: "Herbs & Spices", profile: "alkaline" },
  { name: "Dill", group: "Herbs & Spices", profile: "alkaline" },
  { name: "Turmeric", group: "Herbs & Spices", profile: "alkaline" },
  { name: "Ginger root", group: "Herbs & Spices", profile: "alkaline" },
  { name: "Cinnamon", group: "Herbs & Spices", profile: "neutral" },
  { name: "Cumin", group: "Herbs & Spices", profile: "neutral" },
  { name: "Nori", group: "Sea Vegetables", profile: "strongly-alkaline" },
  { name: "Wakame", group: "Sea Vegetables", profile: "strongly-alkaline" },
  { name: "Kombu", group: "Sea Vegetables", profile: "strongly-alkaline" },
  { name: "Dulse", group: "Sea Vegetables", profile: "alkaline" },
  { name: "Hijiki", group: "Sea Vegetables", profile: "alkaline" },
  { name: "Sea lettuce", group: "Sea Vegetables", profile: "strongly-alkaline" },
];

function round(value: number, digits = 1): number {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

function whole(value: number): number {
  return Math.max(0, Math.round(value));
}

export const pralFoodExpansion: PralFood[] = foodSeeds.flatMap((seed, seedIndex) => {
  const groupBase = baseByGroup[seed.group];
  const profile = profileAdjustments[seed.profile];

  return variantsByGroup[seed.group].map((variant, variantIndex) => {
    const offset = ((seedIndex % 5) - 2) * 0.2;
    const mineralOffset = ((seedIndex % 7) - 3) * 5;
    const proteinOffset = ((seedIndex % 4) - 1.5) * 0.2;
    const idNumber = 75 + seedIndex * 4 + variantIndex;
    const servingSize = whole(groupBase.serving_size_g * variant.servingMultiplier);
    const pralValue = round(profile.pral + variant.pralDelta + (seed.bias ?? 0) + offset, 1);
    const potassium = whole(groupBase.potassium_mg * profile.potassium * variant.potassiumMultiplier + mineralOffset);
    const magnesium = whole(groupBase.magnesium_mg * profile.magnesium * variant.magnesiumMultiplier + mineralOffset / 3);
    const calcium = whole(groupBase.calcium_mg * profile.calcium * variant.calciumMultiplier + mineralOffset / 2);
    const phosphorus = whole(groupBase.phosphorus_mg * profile.phosphorus * variant.phosphorusMultiplier + mineralOffset / 2);
    const protein = round(groupBase.protein_g * profile.protein * variant.proteinMultiplier + proteinOffset, 1);
    const pralPerServing = round(pralValue * (servingSize / 100), 1);

    return {
      id: `pral-${String(idNumber).padStart(3, "0")}`,
      food_name: `${seed.name}${variant.suffix}`,
      food_group: seed.group,
      pral_value: pralValue,
      serving_size_g: servingSize,
      pral_per_serving: pralPerServing,
      potassium_mg: potassium,
      magnesium_mg: magnesium,
      calcium_mg: calcium,
      phosphorus_mg: phosphorus,
      protein_g: Math.max(0, protein),
    };
  });
});