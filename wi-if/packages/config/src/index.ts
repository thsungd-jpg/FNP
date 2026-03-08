import type { Edition } from "@wi-if/types";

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
    name: "wi-if Herbal",
    tagline: "Nature's Intelligence, Encyclopedized",
    domain: "wi-if.com",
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
    name: "wi-if Cosmetology",
    tagline: "Know What Touches Your Skin",
    domain: "cosmetology.wi-if.com",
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
    name: "wi-if Vitality",
    tagline: "Understand Your Body's Deepest Rhythms",
    domain: "vitality.wi-if.com",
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
  name: "wi-if",
  description: "What-If Ingredient Intelligence — Herbal · Cosmetology · Vitality",
  url: "https://wi-if.com",
  creator: "wi-if Team",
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
    hub: "https://wi-if.com",
    herbal: "https://wi-if.com",
    cosmetology: "https://cosmetology.wi-if.com",
    vitality: "https://vitality.wi-if.com",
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
