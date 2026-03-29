import crypto from "crypto";
import type {
  Ingredient,
  IngredientCategory,
  PhysicalCharacteristics,
  PhysicalMeasurementRange,
  PhysicalSizeMeasurement,
  PralFood,
} from "@fnp/types";

type PhysicalProfileSeed = Omit<PhysicalCharacteristics, "colors"> & {
  defaultColors?: string[];
};

const COLOR_KEYWORDS = [
  "black",
  "blue",
  "brown",
  "cream",
  "gold",
  "golden",
  "gray",
  "green",
  "orange",
  "pink",
  "purple",
  "red",
  "ruby",
  "silver",
  "tan",
  "white",
  "yellow",
] as const;

const COLOR_NORMALIZATION: Record<string, string> = {
  golden: "gold",
  gray: "gray",
  ruby: "red",
};

function range(
  min: number,
  max: number,
  unit: PhysicalMeasurementRange["unit"],
  typical?: number,
): PhysicalMeasurementRange {
  return { min, max, unit, typical };
}

function size(
  label: string,
  min: number,
  max: number,
  unit: PhysicalMeasurementRange["unit"],
  typical?: number,
): PhysicalSizeMeasurement {
  return { label, range: range(min, max, unit, typical) };
}

function dedupe(values: string[]): string[] {
  return [...new Set(values.map((value) => value.trim()).filter(Boolean))];
}

function extractColors(...values: Array<string | undefined>): string[] {
  const content = values.filter(Boolean).join(" ").toLowerCase();
  const colors = COLOR_KEYWORDS.filter((keyword) => content.includes(keyword)).map(
    (keyword) => COLOR_NORMALIZATION[keyword] ?? keyword,
  );
  return dedupe(colors);
}

const ingredientProfiles: Record<IngredientCategory, PhysicalProfileSeed> = {
  herb: {
    shape: ["leafy sprigs", "cut leaf fragments"],
    size: [size("length", 8, 35, "cm", 18), size("leaf width", 1, 10, "cm", 4)],
    weight_g: range(5, 60, "g", 18),
    defaultColors: ["green"],
  },
  fruit: {
    shape: ["rounded fruit", "oval fruit"],
    size: [size("diameter", 2, 15, "cm", 7)],
    weight_g: range(20, 450, "g", 140),
    defaultColors: ["green", "yellow", "orange", "red", "purple"],
  },
  vegetable: {
    shape: ["leafy bunch", "compact stem"],
    size: [size("length", 8, 30, "cm", 18), size("width", 2, 15, "cm", 7)],
    weight_g: range(20, 400, "g", 120),
    defaultColors: ["green"],
  },
  root: {
    shape: ["tapered root", "knobby rhizome"],
    size: [size("length", 4, 25, "cm", 12), size("diameter", 1, 8, "cm", 3)],
    weight_g: range(15, 350, "g", 90),
    defaultColors: ["brown", "tan", "gold"],
  },
  seed: {
    shape: ["small seed", "oval kernel"],
    size: [size("length", 2, 12, "mm", 5), size("width", 1, 8, "mm", 3)],
    weight_g: range(0.05, 2, "g", 0.4),
    defaultColors: ["brown", "black", "cream"],
  },
  fungus: {
    shape: ["cap and stem", "shelf-like fruiting body"],
    size: [size("cap diameter", 2, 20, "cm", 8), size("stem length", 1, 12, "cm", 4)],
    weight_g: range(5, 180, "g", 40),
    defaultColors: ["brown", "cream", "white"],
  },
  mineral: {
    shape: ["granular crystals", "irregular chunks"],
    size: [size("particle span", 1, 25, "mm", 6)],
    weight_g: range(1, 80, "g", 12),
    defaultColors: ["white", "gray", "brown"],
  },
  superfood: {
    shape: ["fine powder", "granulated powder"],
    size: [size("particle span", 0.1, 2, "mm", 0.5)],
    weight_g: range(3, 25, "g", 8),
    defaultColors: ["green", "brown", "gold"],
    notes: "Powders are described by particle span rather than whole-plant dimensions.",
  },
  oil: {
    shape: ["free-flowing liquid", "viscous liquid"],
    weight_g: range(5, 250, "g", 30),
    defaultColors: ["gold", "amber", "green"],
    notes: "Liquids have no fixed dimensions; weight reflects common handling portions.",
  },
  butter: {
    shape: ["semi-solid mass", "soft block"],
    size: [size("block width", 3, 10, "cm", 6)],
    weight_g: range(15, 250, "g", 60),
    defaultColors: ["cream", "yellow", "white"],
  },
  extract: {
    shape: ["liquid extract", "powdered extract"],
    weight_g: range(2, 60, "g", 10),
    defaultColors: ["brown", "gold", "amber"],
    notes: "Extracts vary between tinctures, soft extracts, and powders, so size is formulation-dependent.",
  },
  clay: {
    shape: ["fine powder", "crumbled mineral powder"],
    size: [size("particle span", 0.05, 1, "mm", 0.2)],
    weight_g: range(10, 200, "g", 40),
    defaultColors: ["white", "gray", "green", "brown"],
  },
  wax: {
    shape: ["pellets", "flakes", "solid block"],
    size: [size("flake span", 2, 20, "mm", 8)],
    weight_g: range(5, 150, "g", 25),
    defaultColors: ["cream", "yellow", "white"],
  },
  essential_oil: {
    shape: ["volatile liquid"],
    weight_g: range(1, 30, "g", 5),
    defaultColors: ["clear", "pale yellow", "amber"],
    notes: "Essential oils are dimensionless liquids; weight reflects common dropper and bottle quantities.",
  },
  hydrosol: {
    shape: ["water-light liquid"],
    weight_g: range(10, 250, "g", 60),
    defaultColors: ["clear"],
    notes: "Hydrosols have no fixed dimensions; weight reflects common ritual and formulation portions.",
  },
  active_compound: {
    shape: ["fine powder", "crystalline powder"],
    size: [size("particle span", 0.05, 1, "mm", 0.2)],
    weight_g: range(0.5, 25, "g", 3),
    defaultColors: ["white", "cream", "gold"],
  },
  emulsifier: {
    shape: ["flakes", "pellets", "viscous liquid"],
    size: [size("flake span", 1, 12, "mm", 4)],
    weight_g: range(2, 100, "g", 12),
    defaultColors: ["white", "cream"],
  },
  surfactant: {
    shape: ["liquid concentrate", "powdered granules"],
    weight_g: range(5, 120, "g", 20),
    defaultColors: ["clear", "amber", "white"],
    notes: "Surfactants vary between liquids and granules; weight reflects common formulation amounts.",
  },
  preservative: {
    shape: ["liquid concentrate", "powdered crystals"],
    weight_g: range(0.5, 30, "g", 4),
    defaultColors: ["clear", "white", "amber"],
    notes: "Preservatives are typically measured by dosing weight rather than fixed dimensions.",
  },
};

function buildPhysicalCharacteristics(
  seed: PhysicalProfileSeed,
  colors: string[],
): PhysicalCharacteristics {
  return {
    shape: dedupe(seed.shape),
    colors: dedupe(colors.length > 0 ? colors : seed.defaultColors ?? []),
    size: seed.size,
    weight_g: seed.weight_g,
    notes: seed.notes,
  };
}

type ProducePhysicalInput = {
  name: string;
  produceGroup: string;
  color?: string;
  notes?: string;
};

export function inferProducePhysicalCharacteristics(
  input: ProducePhysicalInput,
): PhysicalCharacteristics {
  const group = input.produceGroup.toLowerCase();
  const colors = extractColors(input.color, input.name, input.notes);

  if (group.includes("leaf") || group.includes("herb")) {
    return buildPhysicalCharacteristics(
      {
        shape: ["leafy bunch", "tender leaves"],
        size: [size("length", 8, 35, "cm", 18), size("leaf width", 2, 18, "cm", 8)],
        weight_g: range(20, 300, "g", 90),
        defaultColors: ["green"],
      },
      colors,
    );
  }

  if (group.includes("root") || group.includes("allium")) {
    return buildPhysicalCharacteristics(
      {
        shape: ["tapered root", "bulbous root"],
        size: [size("length", 4, 35, "cm", 12), size("diameter", 2, 14, "cm", 5)],
        weight_g: range(30, 900, "g", 160),
        defaultColors: ["brown", "white", "orange", "purple"],
      },
      colors,
    );
  }

  if (group.includes("brassica") || group.includes("flower")) {
    return buildPhysicalCharacteristics(
      {
        shape: ["compact head", "clustered florets"],
        size: [size("diameter", 6, 28, "cm", 14), size("height", 5, 24, "cm", 12)],
        weight_g: range(120, 1500, "g", 450),
        defaultColors: ["green", "white", "purple"],
      },
      colors,
    );
  }

  if (group.includes("gourd") || group.includes("nightshade") || group.includes("pod")) {
    return buildPhysicalCharacteristics(
      {
        shape: ["elongated fruit", "rounded pepo"],
        size: [size("length", 6, 45, "cm", 16), size("diameter", 3, 25, "cm", 8)],
        weight_g: range(40, 3000, "g", 300),
        defaultColors: ["green", "red", "orange", "yellow", "purple"],
      },
      colors,
    );
  }

  if (group.includes("fruit") || group.includes("cactus") || group.includes("spring_vegetable")) {
    return buildPhysicalCharacteristics(
      {
        shape: ["rounded fruit", "oval fruit"],
        size: [size("diameter", 3, 18, "cm", 8)],
        weight_g: range(40, 600, "g", 180),
        defaultColors: ["green", "yellow", "orange", "red", "purple"],
      },
      colors,
    );
  }

  return buildPhysicalCharacteristics(
    {
      shape: ["whole produce item"],
      size: [size("span", 4, 24, "cm", 10)],
      weight_g: range(20, 600, "g", 140),
      defaultColors: ["green"],
    },
    colors,
  );
}

export function enrichIngredientPhysicalCharacteristics<T extends Ingredient>(
  ingredient: T,
): T {
  const colors = extractColors(
    ingredient.name_common,
    ingredient.description,
    ingredient.name_scientific,
  );
  const seed = ingredientProfiles[ingredient.category] ?? ingredientProfiles.herb;

  return {
    ...ingredient,
    physical_characteristics: ingredient.physical_characteristics ?? buildPhysicalCharacteristics(seed, colors),
  };
}

function inferPralShape(food: PralFood): PhysicalProfileSeed {
  const group = food.food_group.toLowerCase();
  const name = food.food_name.toLowerCase();
  const serving = Math.max(food.serving_size_g, 1);

  if (/(juice|tea|coffee|cola|water|oil|vinegar|soy sauce|milk)/.test(name) || group === "beverages") {
    return {
      shape: ["free-flowing liquid"],
      weight_g: range(serving * 0.75, serving * 1.25, "g", serving),
      defaultColors: ["clear", "amber", "brown"],
      notes: "Liquids are represented by serving-weight ranges rather than fixed dimensions.",
    };
  }

  if (/(yogurt|cottage cheese)/.test(name)) {
    return {
      shape: ["soft cultured mass"],
      weight_g: range(serving * 0.75, serving * 1.25, "g", serving),
      defaultColors: ["white", "cream"],
    };
  }

  if (/(cheese|butter)/.test(name) || group === "dairy") {
    return {
      shape: ["sliceable block", "solid pat"],
      size: [size("block width", 2, 10, "cm", 5)],
      weight_g: range(serving * 0.75, serving * 1.25, "g", serving),
      defaultColors: ["cream", "yellow", "white"],
    };
  }

  if (group === "fruits") {
    return {
      shape: ["rounded fruit", "oval fruit"],
      size: [size("diameter", 3, 18, "cm", 8)],
      weight_g: range(serving * 0.75, serving * 1.25, "g", serving),
      defaultColors: ["green", "yellow", "orange", "red", "purple"],
    };
  }

  if (group === "vegetables") {
    return {
      shape: ["whole vegetable", "leafy or stalked portion"],
      size: [size("length", 4, 35, "cm", 14), size("diameter", 2, 12, "cm", 5)],
      weight_g: range(serving * 0.75, serving * 1.25, "g", serving),
      defaultColors: ["green", "red", "orange", "white"],
    };
  }

  if (group === "grains" || group === "legumes") {
    return {
      shape: ["small kernels", "cooked grains"],
      size: [size("grain length", 2, 10, "mm", 5)],
      weight_g: range(serving * 0.75, serving * 1.25, "g", serving),
      defaultColors: ["white", "brown", "tan"],
    };
  }

  if (group === "nuts & seeds") {
    return {
      shape: ["small nut", "compact seed"],
      size: [size("length", 4, 30, "mm", 12), size("width", 2, 18, "mm", 7)],
      weight_g: range(serving * 0.75, serving * 1.25, "g", serving),
      defaultColors: ["brown", "cream", "green"],
    };
  }

  if (group === "protein") {
    return {
      shape: ["fillet", "cutlet", "formed block"],
      size: [size("length", 5, 20, "cm", 11), size("thickness", 1, 5, "cm", 2)],
      weight_g: range(serving * 0.75, serving * 1.25, "g", serving),
      defaultColors: ["pink", "tan", "brown"],
    };
  }

  if (group === "sweeteners" || group === "condiments" || group === "oils") {
    return {
      shape: ["pourable concentrate", "granules or syrup"],
      weight_g: range(serving * 0.75, serving * 1.25, "g", serving),
      defaultColors: ["amber", "brown", "white", "gold"],
      notes: "Condensed pantry items are described by serving weight rather than fixed dimensions.",
    };
  }

  return {
    shape: ["serving portion"],
    weight_g: range(serving * 0.75, serving * 1.25, "g", serving),
    defaultColors: ["brown", "cream"],
  };
}

export function enrichPralFoodPhysicalCharacteristics<T extends PralFood>(food: T): T {
  const seed = inferPralShape(food);
  const colors = extractColors(food.food_name, food.food_group);

  return {
    ...food,
    physical_characteristics: food.physical_characteristics ?? buildPhysicalCharacteristics(seed, colors),
  };
}

export function formatMeasurementRange(measurement: PhysicalMeasurementRange): string {
  const min = Number.isInteger(measurement.min) ? measurement.min.toString() : measurement.min.toFixed(1);
  const max = Number.isInteger(measurement.max) ? measurement.max.toString() : measurement.max.toFixed(1);
  return `${min}-${max} ${measurement.unit}`;
}

export function formatSizeMeasurements(measurements?: PhysicalSizeMeasurement[]): string {
  if (!measurements || measurements.length === 0) return "";

  return measurements
    .map((measurement) => `${measurement.label}: ${formatMeasurementRange(measurement.range)}`)
    .join("; ");
}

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
