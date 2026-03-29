import type { Edition } from "@fnp/types";

// ---------------------------------------------------------------------------
// Edition Configuration
// ---------------------------------------------------------------------------
export interface EditionConfig {
  id: Edition;
  name: string;
  tagline: string;
  domain: string;
  description: string;
  modules: string[];
  ogImage: string;
}

export const editions: Record<Edition, EditionConfig> = {
  herbal: {
    id: "herbal",
    name: "FNP Herbal",
    tagline: "Nature's Intelligence, Encyclopedized",
    domain: "fnp.com",
    description:
      "A living botanical encyclopedia exploring the science, tradition, and potential of herbs, roots, and plant-based ingredients through the lens of pH balance and alkaline methodology.",
    modules: [
      "Ingredient Encyclopedia",
      "Synthesizer",
      "What If Explorer",
      "Recipe Library",
    ],
    ogImage: "/og/herbal.png",
  },
  cosmetology: {
    id: "cosmetology",
    name: "FNP Cosmetology",
    tagline: "Know What Touches Your Skin",
    domain: "cosmetology.fnp.com",
    description:
      "An ingredient intelligence platform for natural beauty — empowering consumers and formulators with scientific insight into plant-based cosmetic ingredients, formulation chemistry, and cultural beauty traditions.",
    modules: [
      "Ingredient Intelligence",
      "Formulation Engine",
      "Skin & Hair Systems",
      "Concern Database",
      "Ritual Library",
    ],
    ogImage: "/og/cosmetology.png",
  },
  vitality: {
    id: "vitality",
    name: "FNP Vitality",
    tagline: "Understand Your Body's Deepest Rhythms",
    domain: "vitality.fnp.com",
    description:
      "An intelligence platform exploring the science of water, pH, autophagy, fasting, and circadian biology — turning complex physiological research into actionable personal protocols.",
    modules: [
      "Vitality Encyclopedia",
      "Circadian Atlas",
      "Fasting Stage Engine",
      "PRAL Calculator",
      "Integration Synthesizer",
    ],
    ogImage: "/og/vitality.png",
  },
};

// ---------------------------------------------------------------------------
// Site-wide Configuration
// ---------------------------------------------------------------------------
export const siteConfig = {
  name: "Flurish Nourish Purpose",
  description: "What-If Ingredient Intelligence — Herbal · Cosmetology · Vitality",
  url: "https://fnp.com",
  creator: "FNP Team",
  keywords: [
    "ingredients",
    "herbal",
    "alkaline",
    "cosmetology",
    "natural beauty",
    "vitality",
    "fasting",
    "circadian",
    "autophagy",
    "pH",
    "holistic health",
  ],
  links: {
    hub: "https://fnp.com",
    herbal: "https://fnp.com",
    cosmetology: "https://cosmetology.fnp.com",
    vitality: "https://vitality.fnp.com",
  },
};

// ---------------------------------------------------------------------------
// Limits & Constants
// ---------------------------------------------------------------------------
export const limits = {
  /** Maximum ingredients per synthesis request */
  maxSynthesisIngredients: 7,
  /** Minimum ingredients per synthesis request */
  minSynthesisIngredients: 2,
  /** Maximum collections per free user */
  maxCollectionsFree: 5,
  /** Maximum collections per pro user */
  maxCollectionsPro: 50,
  /** Maximum AI calls per day (free tier) */
  maxAiCallsFreePerDay: 10,
  /** Maximum AI calls per day (pro tier) */
  maxAiCallsProPerDay: 100,
  /** Search results per page */
  searchResultsPerPage: 24,
  /** Max file upload size (avatar, images) in bytes */
  maxUploadSize: 5 * 1024 * 1024, // 5 MB
};

// ---------------------------------------------------------------------------
// Feature Flags (MVP)
// ---------------------------------------------------------------------------
export const features = {
  /** Enable AI synthesis (set to false to disable during development) */
  aiSynthesis: true,
  /** Enable Algolia search (false = use Fuse.js fallback) */
  algoliaSearch: false,
  /** Enable dark mode toggle */
  darkMode: true,
  /** Enable user authentication */
  auth: true,
  /** Enable collections / save functionality */
  collections: true,
  /** Enable Stripe payments (V2+) */
  payments: false,
  /** Enable community features (V2+) */
  community: false,
  /** Enable i18n / Spanish translation */
  i18n: false,
};

// ---------------------------------------------------------------------------
// Cross-Edition Highlights (curated multi-edition ingredient spotlights)
// ---------------------------------------------------------------------------
export interface CrossEditionHighlight {
  edition: Edition;
  angle: string;
  highlights: string[];
}

export const crossEditionHighlights: Record<string, CrossEditionHighlight[]> = {
  turmeric: [
    { edition: "herbal", angle: "Botanical Intelligence", highlights: ["Curcumin compound profiling", "Gold milk preparation methods", "Alkaline-forming classification"] },
    { edition: "cosmetology", angle: "Skin & Formulation", highlights: ["Brightening active in ubtan masks", "Anti-inflammatory for sensitive skin", "Formulation at 1–3% concentration"] },
    { edition: "vitality", angle: "Physiological Science", highlights: ["Systemic anti-inflammatory protocols", "Bioavailability optimization with piperine", "PRAL-favorable mineral profile"] },
  ],
  "sea-moss": [
    { edition: "herbal", angle: "Botanical Intelligence", highlights: ["92 of 102 essential minerals", "Irish and Caribbean healing traditions", "Alkaline gel preparation"] },
    { edition: "vitality", angle: "Physiological Science", highlights: ["Thyroid-supporting iodine source", "Electrolyte and mineral replenishment", "Gut-lining support via mucilage"] },
  ],
  neem: [
    { edition: "herbal", angle: "Botanical Intelligence", highlights: ["Blood purification in Ayurvedic use", "Powerful bitter herb classification", "Anti-parasitic compound analysis"] },
    { edition: "cosmetology", angle: "Skin & Formulation", highlights: ["Acne-fighting antibacterial properties", "Scalp health and dandruff treatment", "Cold-pressed oil for sensitive formulations"] },
  ],
  ashwagandha: [
    { edition: "herbal", angle: "Botanical Intelligence", highlights: ["Premier adaptogen classification", "Withanolide compound profiling", "Traditional Rasayana tonic use"] },
    { edition: "vitality", angle: "Physiological Science", highlights: ["Cortisol regulation protocols", "Sleep architecture improvement", "Exercise recovery and endurance"] },
  ],
  moringa: [
    { edition: "herbal", angle: "Botanical Intelligence", highlights: ["Complete amino acid profile in a plant", "Exceptionally nutrient-dense leaf powder", "Traditional use across 4 continents"] },
    { edition: "cosmetology", angle: "Skin & Formulation", highlights: ["Moringa oil as lightweight carrier", "Rich in oleic acid for skin barrier", "Egyptian beauty tradition ingredient"] },
    { edition: "vitality", angle: "Physiological Science", highlights: ["Anti-inflammatory marker reduction", "Blood sugar regulation support", "Mineral density for alkaline balance"] },
  ],
  ginger: [
    { edition: "herbal", angle: "Botanical Intelligence", highlights: ["Digestive system support champion", "Gingerol and shogaol compound analysis", "Warming circulatory herb"] },
    { edition: "vitality", angle: "Physiological Science", highlights: ["Metabolic rate enhancement", "Nausea and motion sickness protocols", "Anti-inflammatory pathway activation"] },
  ],
  "rosehip-seed-oil": [
    { edition: "herbal", angle: "Botanical Intelligence", highlights: ["Rich in vitamins A and C", "Traditional wound healing use", "Provitamin A retinoid source"] },
    { edition: "cosmetology", angle: "Skin & Formulation", highlights: ["Scar and hyperpigmentation treatment", "Anti-aging essential fatty acid profile", "Dry oil texture for layering"] },
  ],
  "castor-oil": [
    { edition: "herbal", angle: "Botanical Intelligence", highlights: ["Ricinoleic acid compound profiling", "Traditional pack therapy applications", "Lymphatic system support use"] },
    { edition: "cosmetology", angle: "Skin & Formulation", highlights: ["Hair growth stimulation protocols", "Deep conditioning treatment base", "Thick viscosity for mascara formulation"] },
  ],
};
