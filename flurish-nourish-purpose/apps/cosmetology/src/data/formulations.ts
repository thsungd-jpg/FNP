import type { FormulationSearchDocument } from "@fnp/search";
import type { CosmetologyFormulation, FormulationPhase } from "@fnp/types";
import { analyzeFormulation } from "../lib/formulation-engine";
import {
  ingredients,
  getIngredientBySlug,
  type CosmetologyIngredient,
} from "./ingredients";

type PresetRecipeSeed = {
  slug: string;
  percentage: number;
  phase?: FormulationPhase;
  notes?: string;
};

type PresetSeed = {
  slug: string;
  title: string;
  description: string;
  productType: string;
  targetConcern: string;
  featured?: boolean;
  instructions: string[];
  recipe: PresetRecipeSeed[];
};

export interface FormulationPreset extends CosmetologyFormulation {
  slug: string;
  description: string;
  featured: boolean;
  instructions: string[];
}

export type HydratedFormulationSelection = {
  ingredient: CosmetologyIngredient;
  percentage: number;
};

function resolveIngredientBySlug(slug: string): CosmetologyIngredient {
  const ingredient = getIngredientBySlug(slug);

  if (!ingredient) {
    throw new Error(`Unknown cosmetology ingredient slug: ${slug}`);
  }

  return ingredient;
}

function defaultPhase(ingredient: CosmetologyIngredient): FormulationPhase {
  return ingredient.cosmetology?.phase ?? "either";
}

function hydrateSelections(recipe: PresetRecipeSeed[]): HydratedFormulationSelection[] {
  return recipe.map((entry) => ({
    ingredient: resolveIngredientBySlug(entry.slug),
    percentage: entry.percentage,
  }));
}

function buildPreset(seed: PresetSeed): FormulationPreset {
  const selections = hydrateSelections(seed.recipe);
  const analysis = analyzeFormulation(selections);

  return {
    id: `preset-${seed.slug}`,
    slug: seed.slug,
    ingredient_ids: selections.map((selection) => selection.ingredient.id),
    combination_hash: seed.recipe.map((entry) => entry.slug).join("__"),
    tier: 2,
    target_concern: seed.targetConcern,
    product_type: seed.productType,
    title: seed.title,
    description: seed.description,
    recipe: seed.recipe.map((entry) => {
      const ingredient = resolveIngredientBySlug(entry.slug);
      return {
        ingredient_id: ingredient.id,
        percentage: entry.percentage,
        phase: entry.phase ?? defaultPhase(ingredient),
        notes: entry.notes,
      };
    }),
    hlb_required: analysis.hlb.requiredHLB,
    hlb_calculated: analysis.hlb.requiredHLB,
    comedogenicity_composite: analysis.comedogenicityComposite,
    synergy_analysis: analysis.warnings.length
      ? analysis.warnings.map((warning) => warning.message).join(" ")
      : "Balanced pre-cached formulation for rapid iteration.",
    generated_by: "manual",
    reviewed: true,
    featured: seed.featured ?? false,
    instructions: seed.instructions,
  };
}

const presetSeeds: PresetSeed[] = [
  {
    slug: "rose-barrier-mist",
    title: "Rose Barrier Mist",
    description: "A soft hydrating mist built around floral waters, humectants, and barrier-friendly support actives.",
    productType: "mist",
    targetConcern: "barrier-repair",
    featured: true,
    instructions: [
      "Blend the hydrosols and aloe vera in a sanitized vessel.",
      "Pre-disperse the powders in glycerin, then whisk into the water phase.",
      "Add preservative last, bottle into a fine-mist sprayer, and shake before use.",
    ],
    recipe: [
      { slug: "rose-hydrosol", percentage: 60 },
      { slug: "elderflower-hydrosol", percentage: 18 },
      { slug: "aloe-vera-extract", percentage: 8 },
      { slug: "glycerin-vegetable", percentage: 4 },
      { slug: "panthenol", percentage: 3 },
      { slug: "allantoin", percentage: 1 },
      { slug: "niacinamide-powder", percentage: 2 },
      { slug: "leucidal-liquid", percentage: 4 },
    ],
  },
  {
    slug: "elderflower-clarifying-toner",
    title: "Elderflower Clarifying Toner",
    description: "A balancing toner for shine, visible pores, and congestion-prone skin that still needs hydration.",
    productType: "toner",
    targetConcern: "oil-control",
    featured: true,
    instructions: [
      "Combine all water-phase ingredients until fully uniform.",
      "Check that niacinamide and salicylic acid are fully dissolved before bottling.",
      "Bottle in an opaque container and use after cleansing on resilient skin types.",
    ],
    recipe: [
      { slug: "elderflower-hydrosol", percentage: 48 },
      { slug: "sea-fennel-hydrosol", percentage: 18 },
      { slug: "aloe-vera-extract", percentage: 10 },
      { slug: "gotu-kola-hydrosol", percentage: 5 },
      { slug: "niacinamide-powder", percentage: 5 },
      { slug: "salicylic-acid", percentage: 1 },
      { slug: "glycerin-vegetable", percentage: 3 },
      { slug: "panthenol", percentage: 2 },
      { slug: "guava-leaf-glycerite", percentage: 4 },
      { slug: "leucidal-liquid", percentage: 4 },
    ],
  },
  {
    slug: "tremella-cica-hydration-serum",
    title: "Tremella Cica Hydration Serum",
    description: "A water-gel serum focused on plumping hydration, redness support, and barrier comfort.",
    productType: "serum",
    targetConcern: "dehydration",
    featured: true,
    instructions: [
      "Prepare the tremella and cica waters first, then stir in humectants and support actives.",
      "Add ceramide and any lipid-soluble support into a pre-made micro-emulsion if desired.",
      "Package in an airless pump for best stability and daily layering use.",
    ],
    recipe: [
      { slug: "tremella-hydrosol", percentage: 48 },
      { slug: "gotu-kola-hydrosol", percentage: 16 },
      { slug: "blue-lotus-hydrosol", percentage: 5 },
      { slug: "aloe-vera-extract", percentage: 8 },
      { slug: "hyaluronic-acid", percentage: 4 },
      { slug: "glycerin-vegetable", percentage: 3 },
      { slug: "panthenol", percentage: 3 },
      { slug: "allantoin", percentage: 1 },
      { slug: "gotu-kola-glycerite", percentage: 4 },
      { slug: "ceramide-np", percentage: 2 },
      { slug: "leucidal-liquid", percentage: 6 },
    ],
  },
  {
    slug: "saffron-brightening-serum",
    title: "Saffron Brightening Serum",
    description: "A radiance serum pairing saffron, niacinamide, and alpha arbutin with a soft floral water base.",
    productType: "serum",
    targetConcern: "hyperpigmentation",
    featured: true,
    instructions: [
      "Dissolve the brightening actives fully before adding the preserved hydrosol blend.",
      "Keep the finished serum away from direct light to protect color and antioxidants.",
      "Use under sunscreen rather than as a standalone daytime treatment.",
    ],
    recipe: [
      { slug: "saffron-hydrosol", percentage: 46 },
      { slug: "rose-hydrosol", percentage: 18 },
      { slug: "aloe-vera-extract", percentage: 8 },
      { slug: "glycerin-vegetable", percentage: 4 },
      { slug: "niacinamide-powder", percentage: 4 },
      { slug: "alpha-arbutin", percentage: 2 },
      { slug: "saffron-glycerite", percentage: 5 },
      { slug: "sea-fennel-glycerite", percentage: 6 },
      { slug: "panthenol", percentage: 3 },
      { slug: "leucidal-liquid", percentage: 4 },
    ],
  },
  {
    slug: "white-peony-barrier-cream",
    title: "White Peony Barrier Cream",
    description: "A medium-weight cream for compromised or over-exfoliated skin that needs moisture and calm structure.",
    productType: "cream",
    targetConcern: "barrier-repair",
    featured: true,
    instructions: [
      "Heat the oil and water phases separately, then emulsify while both are warm.",
      "Cool under gentle stirring before adding heat-sensitive ingredients and preservative.",
      "Allow the cream to mature for 24 hours before final texture assessment.",
    ],
    recipe: [
      { slug: "rose-hydrosol", percentage: 34 },
      { slug: "blue-lotus-hydrosol", percentage: 8 },
      { slug: "gotu-kola-hydrosol", percentage: 10 },
      { slug: "aloe-vera-extract", percentage: 12 },
      { slug: "jojoba-oil", percentage: 7 },
      { slug: "squalane-olive", percentage: 6 },
      { slug: "shea-butter", percentage: 4 },
      { slug: "emulsifying-wax-nf", percentage: 4 },
      { slug: "cetyl-alcohol", percentage: 2 },
      { slug: "ceramide-np", percentage: 2 },
      { slug: "glycerin-vegetable", percentage: 3 },
      { slug: "panthenol", percentage: 3 },
      { slug: "allantoin", percentage: 1 },
      { slug: "leucidal-liquid", percentage: 4 },
    ],
  },
  {
    slug: "blue-lotus-recovery-cream",
    title: "Blue Lotus Recovery Cream",
    description: "A richer recovery cream designed for tired complexions, night repair, and comfort-first rituals.",
    productType: "night-cream",
    targetConcern: "recovery",
    featured: true,
    instructions: [
      "Build the emulsion with the butter, emulsifier, and oil phase first.",
      "Cool below warm-room temperature before adding the blue lotus and reishi support layer.",
      "Jar or pump package depending on viscosity preference.",
    ],
    recipe: [
      { slug: "blue-lotus-hydrosol", percentage: 30 },
      { slug: "rose-hydrosol", percentage: 15 },
      { slug: "tremella-hydrosol", percentage: 6 },
      { slug: "aloe-vera-extract", percentage: 10 },
      { slug: "squalane-olive", percentage: 6 },
      { slug: "prickly-pear-infused-oil", percentage: 5 },
      { slug: "mango-butter", percentage: 4 },
      { slug: "emulsifying-wax-nf", percentage: 4 },
      { slug: "cetyl-alcohol", percentage: 2 },
      { slug: "blue-lotus-glycerite", percentage: 4 },
      { slug: "reishi-glycerite", percentage: 6 },
      { slug: "panthenol", percentage: 3 },
      { slug: "allantoin", percentage: 1 },
      { slug: "leucidal-liquid", percentage: 4 },
    ],
  },
  {
    slug: "tamarind-polish-mask",
    title: "Tamarind Polish Mask",
    description: "A creamy resurfacing mask for texture and glow using fruit acids balanced by clays and humectants.",
    productType: "mask",
    targetConcern: "texture",
    featured: false,
    instructions: [
      "Combine clays first, then wet slowly with the hydrosol blend to avoid lumps.",
      "Add tamarind support and humectants once the mask is fully smooth.",
      "Use as a short-contact treatment and follow with barrier care.",
    ],
    recipe: [
      { slug: "rose-hydrosol", percentage: 28 },
      { slug: "tamarind-hydrosol", percentage: 15 },
      { slug: "blue-lotus-hydrosol", percentage: 4 },
      { slug: "kaolin-clay", percentage: 15 },
      { slug: "rhassoul-clay", percentage: 10 },
      { slug: "aloe-vera-extract", percentage: 5 },
      { slug: "tamarind-glycerite", percentage: 6 },
      { slug: "tremella-glycerite", percentage: 4 },
      { slug: "glycerin-vegetable", percentage: 4 },
      { slug: "niacinamide-powder", percentage: 3 },
      { slug: "panthenol", percentage: 2 },
      { slug: "leucidal-liquid", percentage: 4 },
    ],
  },
  {
    slug: "reishi-detox-clay-mask",
    title: "Reishi Detox Clay Mask",
    description: "A deeper reset mask blending clays, charcoal, and fungal support for congestion-prone skin.",
    productType: "mask",
    targetConcern: "congestion",
    featured: false,
    instructions: [
      "Hydrate the powders in stages until the mask reaches a spreadable texture.",
      "Add the tea tree and preservation system at the end of blending.",
      "Keep contact time short on sensitive or very dry skin.",
    ],
    recipe: [
      { slug: "reishi-hydrosol", percentage: 24 },
      { slug: "guava-leaf-hydrosol", percentage: 14 },
      { slug: "tulsi-hydrosol", percentage: 4 },
      { slug: "bentonite-clay", percentage: 15 },
      { slug: "kaolin-clay", percentage: 10 },
      { slug: "activated-charcoal", percentage: 6 },
      { slug: "aloe-vera-extract", percentage: 6 },
      { slug: "glycerin-vegetable", percentage: 4 },
      { slug: "panthenol", percentage: 4 },
      { slug: "reishi-glycerite", percentage: 5 },
      { slug: "guava-leaf-glycerite", percentage: 4 },
      { slug: "tea-tree-essential-oil", percentage: 1 },
      { slug: "leucidal-liquid", percentage: 3 },
    ],
  },
  {
    slug: "brahmi-scalp-tonic",
    title: "Brahmi Scalp Tonic",
    description: "A leave-on scalp tonic focused on soothing, hydration, and keeping the scalp environment balanced.",
    productType: "scalp-tonic",
    targetConcern: "scalp-health",
    featured: true,
    instructions: [
      "Blend the hydrosols and aloe first, then add humectants and hair-support actives.",
      "Use a treatment bottle with a scalp applicator tip for direct placement.",
      "Massage lightly after application rather than saturating the lengths.",
    ],
    recipe: [
      { slug: "brahmi-hydrosol", percentage: 42 },
      { slug: "nettle-hydrosol", percentage: 18 },
      { slug: "tulsi-hydrosol", percentage: 5 },
      { slug: "aloe-vera-extract", percentage: 10 },
      { slug: "glycerin-vegetable", percentage: 5 },
      { slug: "panthenol", percentage: 6 },
      { slug: "brahmi-glycerite", percentage: 4 },
      { slug: "horsetail-glycerite", percentage: 4 },
      { slug: "rosemary-essential-oil", percentage: 2 },
      { slug: "leucidal-liquid", percentage: 4 },
    ],
  },
  {
    slug: "horsetail-growth-oil",
    title: "Horsetail Growth Oil",
    description: "A dense scalp oil blend for massage, breakage reduction, and protective length care.",
    productType: "scalp-oil",
    targetConcern: "hair-breakage",
    featured: true,
    instructions: [
      "Blend the fixed oils fully before adding the essential oil and antioxidant.",
      "Use as a pre-shampoo scalp massage or light overnight treatment depending on tolerance.",
      "Protect the bottle from heat to slow oxidation.",
    ],
    recipe: [
      { slug: "jojoba-oil", percentage: 28 },
      { slug: "castor-oil", percentage: 18 },
      { slug: "argan-oil", percentage: 15 },
      { slug: "horsetail-infused-oil", percentage: 10 },
      { slug: "nettle-infused-oil", percentage: 10 },
      { slug: "brahmi-infused-oil", percentage: 6 },
      { slug: "blue-lotus-infused-oil", percentage: 5 },
      { slug: "prickly-pear-infused-oil", percentage: 5 },
      { slug: "rosemary-essential-oil", percentage: 1 },
      { slug: "vitamin-e-tocopherol", percentage: 2 },
    ],
  },
  {
    slug: "prickly-pear-facial-oil",
    title: "Prickly Pear Facial Oil",
    description: "A light facial oil for mature, dry, or sun-stressed skin that still wants slip without heaviness.",
    productType: "facial-oil",
    targetConcern: "mature-skin",
    featured: true,
    instructions: [
      "Blend the oils gently and bottle into a UV-protective dropper or treatment pump.",
      "Use on damp skin after water-based hydration for best spread and comfort.",
      "Keep the bottle topped and sealed to limit oxygen exposure.",
    ],
    recipe: [
      { slug: "squalane-olive", percentage: 32 },
      { slug: "rosehip-seed-oil", percentage: 18 },
      { slug: "jojoba-oil", percentage: 15 },
      { slug: "prickly-pear-infused-oil", percentage: 12 },
      { slug: "schisandra-infused-oil", percentage: 8 },
      { slug: "saffron-infused-oil", percentage: 6 },
      { slug: "blue-lotus-infused-oil", percentage: 5 },
      { slug: "marula-oil", percentage: 2 },
      { slug: "vitamin-e-tocopherol", percentage: 2 },
    ],
  },
  {
    slug: "tulsi-balance-cleanser",
    title: "Tulsi Balance Cleanser",
    description: "A gentle gel cleanser for combination skin that needs cleansing power without an overly stripped finish.",
    productType: "cleanser",
    targetConcern: "combination-skin",
    featured: false,
    instructions: [
      "Combine hydrosols and aloe, then add gums or humectants if thickening further.",
      "Fold in the surfactants slowly to keep foam low during batching.",
      "Preserve, bottle, and allow trapped air bubbles to settle before evaluating viscosity.",
    ],
    recipe: [
      { slug: "elderflower-hydrosol", percentage: 45 },
      { slug: "tulsi-hydrosol", percentage: 2 },
      { slug: "aloe-vera-extract", percentage: 15 },
      { slug: "decyl-glucoside", percentage: 10 },
      { slug: "cocamidopropyl-betaine", percentage: 8 },
      { slug: "glycerin-vegetable", percentage: 4 },
      { slug: "tulsi-glycerite", percentage: 4 },
      { slug: "guava-leaf-glycerite", percentage: 4 },
      { slug: "panthenol", percentage: 2 },
      { slug: "allantoin", percentage: 2 },
      { slug: "leucidal-liquid", percentage: 4 },
    ],
  },
  {
    slug: "marshmallow-slip-conditioner",
    title: "Marshmallow Slip Conditioner",
    description: "A creamy conditioner for detangling, softness, and reducing drag on textured or high-porosity hair.",
    productType: "conditioner",
    targetConcern: "detangling",
    featured: true,
    instructions: [
      "Heat the marshmallow-rich water phase and the conditioning oil phase separately.",
      "Emulsify with BTMS while warm, then cool before adding preservative and panthenol.",
      "Evaluate slip on damp hair after the formula sets overnight.",
    ],
    recipe: [
      { slug: "marshmallow-root-hydrosol", percentage: 38 },
      { slug: "horsetail-hydrosol", percentage: 4 },
      { slug: "aloe-vera-extract", percentage: 12 },
      { slug: "btms-50", percentage: 8 },
      { slug: "cetyl-alcohol", percentage: 6 },
      { slug: "argan-oil", percentage: 6 },
      { slug: "jojoba-oil", percentage: 5 },
      { slug: "squalane-olive", percentage: 3 },
      { slug: "marshmallow-root-glycerite", percentage: 4 },
      { slug: "brahmi-glycerite", percentage: 3 },
      { slug: "glycerin-vegetable", percentage: 3 },
      { slug: "panthenol", percentage: 4 },
      { slug: "leucidal-liquid", percentage: 4 },
    ],
  },
  {
    slug: "nettle-refresh-spray",
    title: "Nettle Refresh Spray",
    description: "A light hair and scalp refresher for second-day revival, scalp clarity, and midweek resetting.",
    productType: "hair-mist",
    targetConcern: "second-day-refresh",
    featured: false,
    instructions: [
      "Blend all water-phase ingredients fully before adding the preservative.",
      "Bottle in a continuous mist sprayer for even application across scalp and lengths.",
      "Use lightly at the roots and massage in only where needed.",
    ],
    recipe: [
      { slug: "nettle-hydrosol", percentage: 50 },
      { slug: "elderflower-hydrosol", percentage: 7 },
      { slug: "aloe-vera-extract", percentage: 8 },
      { slug: "rosemary-extract", percentage: 12 },
      { slug: "glycerin-vegetable", percentage: 4 },
      { slug: "panthenol", percentage: 3 },
      { slug: "tulsi-hydrosol", percentage: 4 },
      { slug: "guava-leaf-glycerite", percentage: 3 },
      { slug: "brahmi-glycerite", percentage: 3 },
      { slug: "niacinamide-powder", percentage: 2 },
      { slug: "leucidal-liquid", percentage: 4 },
    ],
  },
];

export const presetFormulations: FormulationPreset[] = presetSeeds.map((seed) =>
  buildPreset(seed),
);

export const formulationSearchDocuments: FormulationSearchDocument[] = presetFormulations.map(
  (formulation) => ({
    id: formulation.id,
    slug: formulation.slug,
    title: formulation.title ?? formulation.slug,
    description: formulation.description,
    target_concern: formulation.target_concern ?? "general-support",
    product_type: formulation.product_type ?? "treatment",
  }),
);

export const featuredFormulations = presetFormulations.filter(
  (formulation) => formulation.featured,
);

export function getFormulationBySlug(slug: string): FormulationPreset | undefined {
  return presetFormulations.find((formulation) => formulation.slug === slug);
}

export function hydrateFormulationSelections(
  formulation: FormulationPreset,
): HydratedFormulationSelection[] {
  return formulation.recipe.map((entry) => ({
    ingredient: resolveIngredientById(entry.ingredient_id),
    percentage: entry.percentage,
  }));
}

const ingredientsById = new Map(ingredients.map((ingredient) => [ingredient.id, ingredient] as const));

function resolveIngredientById(id: string): CosmetologyIngredient {
  const ingredient = ingredientsById.get(id);
  if (ingredient) {
    return ingredient;
  }

  throw new Error(`Unknown cosmetology ingredient id: ${id}`);
}
