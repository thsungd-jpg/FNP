import type {
  AlkalineRating,
  CosmetologyIngredientData,
  Ingredient,
  IngredientCategory,
  OxidationRate,
} from "@fnp/types";

type ExpandedCosmetologyIngredient = Ingredient & {
  cosmetology?: Partial<CosmetologyIngredientData>;
};

type ProfileCategory = "herb" | "root" | "fungus" | "fruit";
type ProfilePart = "flower" | "leaf" | "root" | "fruit" | "fruiting_body" | "stigma" | "stem";
type ExpansionForm = "powder" | "glycerite" | "hydrosol" | "infused_oil";

type BotanicalProfile = {
  slug: string;
  name: string;
  scientific: string;
  family: string;
  origins: string[];
  traditionName: string;
  traditionUse: string;
  profileCategory: ProfileCategory;
  part: ProfilePart;
  phValue: number;
  alkalineRating: AlkalineRating;
  compounds: string[];
  benefits: string[];
  concernTags: string[];
  skinTypes: string[];
  hairTypes: string[];
  comedogenicRating: number;
};

const DATA_DATE = "2026-03-08";

const expansionForms: ExpansionForm[] = [
  "powder",
  "glycerite",
  "hydrosol",
  "infused_oil",
];

function toId(index: number): string {
  return `cos-${String(index + 151).padStart(3, "0")}`;
}

function titleCasePart(part: ProfilePart): string {
  return part.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

function buildSlug(slug: string, form: ExpansionForm): string {
  if (form === "powder") return `${slug}-powder`;
  if (form === "glycerite") return `${slug}-glycerite`;
  if (form === "hydrosol") return `${slug}-hydrosol`;
  return `${slug}-infused-oil`;
}

function buildName(name: string, form: ExpansionForm): string {
  if (form === "powder") return `${name} Powder`;
  if (form === "glycerite") return `${name} Glycerite`;
  if (form === "hydrosol") return `${name} Hydrosol`;
  return `${name} Infused Oil`;
}

function buildCategory(profileCategory: ProfileCategory, form: ExpansionForm): IngredientCategory {
  if (form === "powder") return profileCategory;
  if (form === "glycerite") return "extract";
  if (form === "hydrosol") return "hydrosol";
  return "oil";
}

function buildDescription(profile: BotanicalProfile, form: ExpansionForm): string {
  const traditionLine = `${profile.name} is used in ${profile.traditionName.toLowerCase()} for ${profile.traditionUse.toLowerCase()}.`;

  if (form === "powder") {
    return `${traditionLine} This finely milled format is suited to masks, cleansing pastes, scalp packs, and water-based treatment bases.`;
  }

  if (form === "glycerite") {
    return `${traditionLine} This glycerin-based extract format is designed for water-phase serums, toners, essences, and leave-on treatments.`;
  }

  if (form === "hydrosol") {
    return `${traditionLine} This aromatic distillate offers a gentle water-phase base for mists, toners, masks, and compresses.`;
  }

  return `${traditionLine} This infused oil format supports balms, facial oils, scalp treatments, and lipid-rich repair formulas.`;
}

function buildInciName(profile: BotanicalProfile, form: ExpansionForm): string {
  const partName = titleCasePart(profile.part);

  if (form === "powder") return `${profile.scientific} ${partName} Powder`;
  if (form === "glycerite") return `${profile.scientific} ${partName} Extract`;
  if (form === "hydrosol") return `${profile.scientific} ${partName} Water`;
  return `${profile.scientific} ${partName} Extract`;
}

function buildExtractionMethod(form: ExpansionForm) {
  if (form === "hydrosol") return "steam_distilled" as const;
  if (form === "glycerite") return "solvent_extracted" as const;
  if (form === "infused_oil") return "macerated" as const;
  return "other" as const;
}

function buildRefinement(form: ExpansionForm): string {
  if (form === "hydrosol") return "distillate";
  if (form === "glycerite") return "glycerite";
  if (form === "infused_oil") return "infused";
  return "milled";
}

function buildTypicalPct(form: ExpansionForm): string {
  if (form === "hydrosol") return "10-100%";
  if (form === "glycerite") return "1-8%";
  if (form === "infused_oil") return "3-20%";
  return "1-10%";
}

function buildMaxPct(form: ExpansionForm): number {
  if (form === "hydrosol") return 100;
  if (form === "glycerite") return 15;
  if (form === "infused_oil") return 25;
  return 12;
}

function buildPhase(form: ExpansionForm) {
  if (form === "infused_oil") return "oil_phase" as const;
  return "water_phase" as const;
}

function buildShelfLife(form: ExpansionForm): number {
  if (form === "hydrosol") return 12;
  if (form === "glycerite") return 18;
  if (form === "infused_oil") return 12;
  return 18;
}

function buildOxidationRate(form: ExpansionForm): OxidationRate {
  if (form === "infused_oil") return "medium";
  if (form === "powder") return "medium";
  return "low";
}

function buildStorageGuidance(form: ExpansionForm): string {
  if (form === "hydrosol") {
    return "Keep tightly sealed, protected from light, and refrigerated after opening when possible.";
  }

  if (form === "glycerite") {
    return "Store cool and dark; avoid repeated contamination from wet droppers or fingers.";
  }

  if (form === "infused_oil") {
    return "Store away from heat and light and add an antioxidant for longer shelf stability when desired.";
  }

  return "Keep dry, sealed, and away from humidity to prevent clumping and potency loss.";
}

function buildBenefits(profile: BotanicalProfile, form: ExpansionForm): string[] {
  if (form === "hydrosol") return [...profile.benefits, "Gentle water-phase support"];
  if (form === "glycerite") return [...profile.benefits, "Concentrated leave-on support"];
  if (form === "infused_oil") return [...profile.benefits, "Lipid-phase nourishment"];
  return [...profile.benefits, "Mask and paste versatility"];
}

function buildContraindications(form: ExpansionForm) {
  if (form === "hydrosol") {
    return [
      {
        description:
          "Preserve properly in finished formulas and discontinue use if odor, cloudiness, or visible contamination appears.",
        severity: "mild" as const,
      },
    ];
  }

  if (form === "glycerite") {
    return [
      {
        description:
          "Use within the recommended percentage range to avoid tackiness or destabilizing water-light formulations.",
        severity: "mild" as const,
      },
    ];
  }

  if (form === "infused_oil") {
    return [
      {
        description:
          "Patch test before facial or scalp use, especially in reactive skin or when blending with essential oils.",
        severity: "mild" as const,
      },
    ];
  }

  return [
    {
      description:
        "Powders should be fully dispersed to reduce grittiness and should not be inhaled during blending.",
      severity: "mild" as const,
    },
  ];
}

function expandProfile(profile: BotanicalProfile): ExpandedCosmetologyIngredient[] {
  return expansionForms.map((form) => ({
    id: "",
    slug: buildSlug(profile.slug, form),
    name_common: buildName(profile.name, form),
    name_scientific: profile.scientific,
    category: buildCategory(profile.profileCategory, form),
    description: buildDescription(profile, form),
    plant_family: profile.family,
    geographic_origin: profile.origins,
    ph_value: form === "infused_oil" ? profile.phValue + 0.4 : profile.phValue,
    alkaline_rating: form === "hydrosol" ? "mildly_acidic" : profile.alkalineRating,
    traditions: [
      {
        name: profile.traditionName,
        description: `${profile.name} is used for ${profile.traditionUse.toLowerCase()}.`,
      },
    ],
    compounds: profile.compounds.map((compound) => ({ name: compound })),
    benefits: buildBenefits(profile, form),
    contraindications: buildContraindications(form),
    editions: form === "infused_oil" ? ["herbal", "cosmetology"] : ["cosmetology"],
    status: "published",
    created_at: DATA_DATE,
    updated_at: DATA_DATE,
    cosmetology: {
      inci_name: buildInciName(profile, form),
      extraction_method: buildExtractionMethod(form),
      refinement: buildRefinement(form),
      fatty_acid_profile: form === "infused_oil" ? {} : undefined,
      comedogenic_rating: form === "infused_oil" ? profile.comedogenicRating : 0,
      skin_types: profile.skinTypes,
      hair_types: profile.hairTypes,
      formulation_max_pct: buildMaxPct(form),
      formulation_typical_pct: buildTypicalPct(form),
      phase: buildPhase(form),
      hlb_value: form === "infused_oil" ? 7 : undefined,
      preservation_compatible:
        form === "infused_oil"
          ? ["antioxidants"]
          : ["broad-spectrum preservatives", "ferment-based systems"],
      shelf_life_months: buildShelfLife(form),
      oxidation_rate: buildOxidationRate(form),
      storage_guidance: buildStorageGuidance(form),
      allergens: [],
      certifications: ["Vegan", "Cruelty-free"],
      concern_tags:
        form === "hydrosol"
          ? [...profile.concernTags, "mist-base"]
          : form === "glycerite"
            ? [...profile.concernTags, "serum-booster"]
            : form === "infused_oil"
              ? [...profile.concernTags, "oil-serum"]
              : [...profile.concernTags, "mask-base"],
      cultural_beauty_traditions: [
        {
          tradition: profile.traditionName,
          description: `${profile.name} appears in ${profile.traditionName.toLowerCase()} for ${profile.traditionUse.toLowerCase()}.`,
        },
      ],
    },
  }));
}

const profiles: BotanicalProfile[] = [
  { slug: "rose", name: "Rose", scientific: "Rosa damascena", family: "Rosaceae", origins: ["Bulgaria", "Turkey", "Morocco"], traditionName: "Persian Beauty", traditionUse: "complexion softening, cooling mists, and ceremonial skin care", profileCategory: "herb", part: "flower", phValue: 5.2, alkalineRating: "mildly_acidic", compounds: ["geraniol", "citronellol", "polyphenols"], benefits: ["soothing", "toning", "aroma ritual"], concernTags: ["redness", "dehydration", "sensitive-skin"], skinTypes: ["sensitive", "dry", "normal", "mature"], hairTypes: ["fine", "medium", "coarse"], comedogenicRating: 1 },
  { slug: "elderflower", name: "Elderflower", scientific: "Sambucus nigra", family: "Adoxaceae", origins: ["Europe", "North Africa"], traditionName: "European Herbal Skin Care", traditionUse: "brightening rinses and calming compresses", profileCategory: "herb", part: "flower", phValue: 5.4, alkalineRating: "mildly_acidic", compounds: ["rutin", "quercetin", "chlorogenic acid"], benefits: ["brightening", "calming", "pore-softening"], concernTags: ["dullness", "sensitivity", "tone-evening"], skinTypes: ["sensitive", "normal", "combination", "mature"], hairTypes: ["fine", "medium"], comedogenicRating: 1 },
  { slug: "cornflower", name: "Cornflower", scientific: "Centaurea cyanus", family: "Asteraceae", origins: ["Europe"], traditionName: "French Apothecary Beauty", traditionUse: "eye compresses and delicate-skin tonics", profileCategory: "herb", part: "flower", phValue: 5.5, alkalineRating: "mildly_acidic", compounds: ["anthocyanins", "flavonoids", "trace tannins"], benefits: ["de-puffing", "cooling", "delicate-eye support"], concernTags: ["puffiness", "sensitivity", "under-eye care"], skinTypes: ["sensitive", "dry", "normal"], hairTypes: ["fine", "medium"], comedogenicRating: 1 },
  { slug: "blue-lotus", name: "Blue Lotus", scientific: "Nymphaea caerulea", family: "Nymphaeaceae", origins: ["Egypt", "North Africa"], traditionName: "Nile Beauty Rituals", traditionUse: "luxury bathing, perfumed oils, and luminous skin rituals", profileCategory: "herb", part: "flower", phValue: 5.3, alkalineRating: "mildly_acidic", compounds: ["aporphine alkaloids", "flavonoids", "aromatic esters"], benefits: ["sensory luxury", "softening", "skin comfort"], concernTags: ["stress-skin", "dehydration", "spa-ritual"], skinTypes: ["dry", "normal", "mature", "sensitive"], hairTypes: ["fine", "medium", "coarse"], comedogenicRating: 1 },
  { slug: "tulsi", name: "Tulsi", scientific: "Ocimum tenuiflorum", family: "Lamiaceae", origins: ["India", "Southeast Asia"], traditionName: "Ayurvedic Beauty", traditionUse: "balancing scalp oils and clarifying stressed skin", profileCategory: "herb", part: "leaf", phValue: 5.1, alkalineRating: "mildly_acidic", compounds: ["eugenol", "ursolic acid", "rosmarinic acid"], benefits: ["clarifying", "balancing", "microbiome support"], concernTags: ["oil-control", "breakouts", "scalp-health"], skinTypes: ["oily", "combination", "normal", "acne-prone"], hairTypes: ["oily-scalp", "fine", "medium"], comedogenicRating: 1 },
  { slug: "gotu-kola", name: "Gotu Kola", scientific: "Centella asiatica", family: "Apiaceae", origins: ["India", "Sri Lanka", "Southeast Asia"], traditionName: "Ayurvedic Wound Care", traditionUse: "barrier repair, scar rituals, and cooling pastes", profileCategory: "herb", part: "leaf", phValue: 5.6, alkalineRating: "mildly_acidic", compounds: ["asiaticoside", "madecassoside", "asiatic acid"], benefits: ["barrier support", "scar care", "repair"], concernTags: ["barrier-repair", "scarring", "redness"], skinTypes: ["sensitive", "dry", "normal", "mature"], hairTypes: ["fine", "medium"], comedogenicRating: 1 },
  { slug: "brahmi", name: "Brahmi", scientific: "Bacopa monnieri", family: "Plantaginaceae", origins: ["India", "Sri Lanka"], traditionName: "Ayurvedic Scalp Rituals", traditionUse: "cooling scalp packs and restorative hair oils", profileCategory: "herb", part: "leaf", phValue: 5.4, alkalineRating: "mildly_acidic", compounds: ["bacosides", "saponins", "flavonoids"], benefits: ["scalp soothing", "strand resilience", "calming"], concernTags: ["scalp-health", "hair-breakage", "stress-scalp"], skinTypes: ["sensitive", "normal"], hairTypes: ["fine", "medium", "coarse", "natural-textured"], comedogenicRating: 1 },
  { slug: "marshmallow-root", name: "Marshmallow Root", scientific: "Althaea officinalis", family: "Malvaceae", origins: ["Europe", "West Asia"], traditionName: "Demulcent Herbalism", traditionUse: "slip-rich hair rinses and soothing skin masks", profileCategory: "root", part: "root", phValue: 5.8, alkalineRating: "neutral", compounds: ["mucilage", "pectins", "flavonoids"], benefits: ["slip", "softening", "soothing"], concernTags: ["detangling", "irritation", "dehydration"], skinTypes: ["sensitive", "dry", "normal"], hairTypes: ["high-porosity", "coarse", "natural-textured", "curly"], comedogenicRating: 1 },
  { slug: "horsetail", name: "Horsetail", scientific: "Equisetum arvense", family: "Equisetaceae", origins: ["Europe", "North America"], traditionName: "Western Mineral Care", traditionUse: "silica-rich strengthening treatments for skin and hair", profileCategory: "herb", part: "stem", phValue: 5.7, alkalineRating: "neutral", compounds: ["silica", "kaempferol", "minerals"], benefits: ["strengthening", "firming", "shine support"], concernTags: ["hair-breakage", "loss-of-elasticity", "nail support"], skinTypes: ["normal", "mature", "combination"], hairTypes: ["fine", "medium", "coarse"], comedogenicRating: 1 },
  { slug: "nettle", name: "Nettle", scientific: "Urtica dioica", family: "Urticaceae", origins: ["Europe", "North America"], traditionName: "Spring Mineral Beauty", traditionUse: "scalp tonics, hair rinses, and clarifying mineral masks", profileCategory: "herb", part: "leaf", phValue: 5.6, alkalineRating: "neutral", compounds: ["silica", "chlorophyll", "minerals"], benefits: ["clarifying", "mineral support", "scalp toning"], concernTags: ["scalp-health", "oil-control", "hair-density"], skinTypes: ["normal", "oily", "combination"], hairTypes: ["oily-scalp", "fine", "medium", "coarse"], comedogenicRating: 1 },
  { slug: "sea-fennel", name: "Sea Fennel", scientific: "Crithmum maritimum", family: "Apiaceae", origins: ["Mediterranean coast"], traditionName: "Mediterranean Coastal Beauty", traditionUse: "salt-air repair, smoothing, and mineral-rich glow care", profileCategory: "herb", part: "leaf", phValue: 5.2, alkalineRating: "mildly_acidic", compounds: ["chlorogenic acid", "vitamin C", "marine minerals"], benefits: ["smoothing", "brightening", "mineral glow"], concernTags: ["texture", "dullness", "urban-stress"], skinTypes: ["normal", "combination", "mature"], hairTypes: ["fine", "medium"], comedogenicRating: 1 },
  { slug: "tremella", name: "Tremella", scientific: "Tremella fuciformis", family: "Tremellaceae", origins: ["China", "East Asia"], traditionName: "Chinese Beauty Tonics", traditionUse: "plumping hydration and dew-rich complexion care", profileCategory: "fungus", part: "fruiting_body", phValue: 5.8, alkalineRating: "neutral", compounds: ["polysaccharides", "beta-glucans", "trace minerals"], benefits: ["plumping hydration", "film-forming", "bounce"], concernTags: ["dehydration", "fine-lines", "barrier-repair"], skinTypes: ["dry", "normal", "mature", "sensitive"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "reishi", name: "Reishi", scientific: "Ganoderma lucidum", family: "Ganodermataceae", origins: ["China", "Japan", "Korea"], traditionName: "Daoist Longevity Beauty", traditionUse: "redness support and resilient skin tonics", profileCategory: "fungus", part: "fruiting_body", phValue: 5.9, alkalineRating: "neutral", compounds: ["beta-glucans", "ganoderic acids", "triterpenes"], benefits: ["resilience", "redness support", "antioxidant shield"], concernTags: ["sensitivity", "inflammation", "mature-skin"], skinTypes: ["sensitive", "mature", "normal", "dry"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "schisandra", name: "Schisandra Berry", scientific: "Schisandra chinensis", family: "Schisandraceae", origins: ["China", "Korea", "Russia"], traditionName: "Five-Flavor Tonic Beauty", traditionUse: "tightening, glow, and urban-fatigue complexion rituals", profileCategory: "fruit", part: "fruit", phValue: 5.0, alkalineRating: "mildly_acidic", compounds: ["schisandrins", "anthocyanins", "lignans"], benefits: ["toning", "radiance", "antioxidant support"], concernTags: ["loss-of-firmness", "dullness", "environmental-stress"], skinTypes: ["normal", "combination", "mature"], hairTypes: ["fine", "medium"], comedogenicRating: 1 },
  { slug: "prickly-pear", name: "Prickly Pear", scientific: "Opuntia ficus-indica", family: "Cactaceae", origins: ["Mexico", "Mediterranean"], traditionName: "Desert Skin Rituals", traditionUse: "heat defense, hydration, and glow preservation", profileCategory: "fruit", part: "fruit", phValue: 5.3, alkalineRating: "mildly_acidic", compounds: ["betalains", "vitamin E", "phytosterols"], benefits: ["hydration", "antioxidant support", "softening"], concernTags: ["dehydration", "sun-exposed skin", "mature-skin"], skinTypes: ["dry", "normal", "mature", "sensitive"], hairTypes: ["fine", "medium", "coarse"], comedogenicRating: 1 },
  { slug: "guava-leaf", name: "Guava Leaf", scientific: "Psidium guajava", family: "Myrtaceae", origins: ["Central America", "Caribbean", "South Asia"], traditionName: "Tropical Clarifying Care", traditionUse: "balancing shine, breakouts, and scalp buildup", profileCategory: "herb", part: "leaf", phValue: 5.1, alkalineRating: "mildly_acidic", compounds: ["quercetin", "tannins", "vitamin C"], benefits: ["clarifying", "astringent support", "shine balance"], concernTags: ["oil-control", "breakouts", "scalp-buildup"], skinTypes: ["oily", "combination", "acne-prone"], hairTypes: ["oily-scalp", "fine", "medium"], comedogenicRating: 1 },
  { slug: "white-peony", name: "White Peony", scientific: "Paeonia lactiflora", family: "Paeoniaceae", origins: ["China", "East Asia"], traditionName: "Classical Chinese Beauty", traditionUse: "tone balancing, brightening, and skin-softening decoctions", profileCategory: "root", part: "root", phValue: 5.6, alkalineRating: "neutral", compounds: ["paeoniflorin", "polyphenols", "flavonoids"], benefits: ["softening", "tone balancing", "calm glow"], concernTags: ["tone-evening", "redness", "mature-skin"], skinTypes: ["sensitive", "normal", "mature"], hairTypes: ["fine", "medium"], comedogenicRating: 1 },
  { slug: "saffron", name: "Saffron", scientific: "Crocus sativus", family: "Iridaceae", origins: ["Iran", "India", "Spain"], traditionName: "Unani Beauty Elixirs", traditionUse: "brightening masks and luminous complexion oils", profileCategory: "herb", part: "stigma", phValue: 5.0, alkalineRating: "mildly_acidic", compounds: ["crocin", "safranal", "picrocrocin"], benefits: ["brightening", "radiance", "luxury ritual"], concernTags: ["hyperpigmentation", "dullness", "spa-ritual"], skinTypes: ["normal", "dry", "mature"], hairTypes: ["fine", "medium"], comedogenicRating: 1 },
  { slug: "tamarind", name: "Tamarind", scientific: "Tamarindus indica", family: "Fabaceae", origins: ["India", "Africa", "Southeast Asia"], traditionName: "South Asian Glow Care", traditionUse: "fruit-acid polishing masks and texture-smoothing body care", profileCategory: "fruit", part: "fruit", phValue: 4.4, alkalineRating: "acidic", compounds: ["tartaric acid", "AHAs", "polyphenols"], benefits: ["surface smoothing", "soft exfoliation", "glow"], concernTags: ["texture", "dullness", "body-care"], skinTypes: ["normal", "oily", "combination"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "bamboo", name: "Bamboo", scientific: "Bambusa vulgaris", family: "Poaceae", origins: ["East Asia", "Southeast Asia"], traditionName: "East Asian Silica Care", traditionUse: "firming masks and strengthening hair rinses", profileCategory: "herb", part: "stem", phValue: 5.8, alkalineRating: "neutral", compounds: ["silica", "flavonoids", "amino acids"], benefits: ["firming", "strengthening", "smooth finish"], concernTags: ["loss-of-elasticity", "hair-breakage", "texture"], skinTypes: ["normal", "mature", "combination"], hairTypes: ["fine", "medium", "coarse"], comedogenicRating: 1 },
];

export const expandedIngredients: ExpandedCosmetologyIngredient[] = profiles
  .flatMap((profile) => expandProfile(profile))
  .map((ingredient, index) => ({
    ...ingredient,
    id: toId(index),
  }));
