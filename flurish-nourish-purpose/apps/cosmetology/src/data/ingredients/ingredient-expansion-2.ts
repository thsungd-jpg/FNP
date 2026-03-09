import type {
  AlkalineRating,
  CosmetologyIngredientData,
  Ingredient,
  IngredientCategory,
  OxidationRate,
} from "@fnp/types";

// ============================================================================
// Phase 2 — Expansion Batch 2: 67 additional botanical profiles × 4 forms
// = 268 new entries (cos-231 → cos-498), bringing the total dataset to ~498.
//
// Mirrors the infrastructure from ingredient-expansion.ts.
// ============================================================================

type ExpandedCosmetologyIngredient = Ingredient & {
  cosmetology?: Partial<CosmetologyIngredientData>;
};

type ProfileCategory = "herb" | "root" | "fungus" | "fruit" | "bark" | "seed" | "flower";
type ProfilePart = "flower" | "leaf" | "root" | "fruit" | "fruiting_body" | "stigma" | "stem" | "bark" | "seed" | "resin" | "rhizome" | "berry" | "peel" | "bud";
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
const ID_OFFSET = 231; // continues after cos-230 (batch 1 ends at cos-230)

const expansionForms: ExpansionForm[] = [
  "powder",
  "glycerite",
  "hydrosol",
  "infused_oil",
];

const powderSlugOverrides: Partial<Record<string, string>> = {
  amla: "amla-fruit-powder",
  bhringraj: "bhringraj-leaf-powder",
};

function toId(index: number): string {
  return `cos-${String(index + ID_OFFSET).padStart(3, "0")}`;
}

function titleCasePart(part: ProfilePart): string {
  return part.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

function buildSlug(slug: string, form: ExpansionForm): string {
  if (form === "powder") return powderSlugOverrides[slug] ?? `${slug}-powder`;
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
  if (form === "powder") return profileCategory === "flower" ? "herb" : profileCategory === "bark" || profileCategory === "seed" ? "herb" : profileCategory;
  if (form === "glycerite") return "extract";
  if (form === "hydrosol") return "hydrosol";
  return "oil";
}

function buildDescription(profile: BotanicalProfile, form: ExpansionForm): string {
  const traditionLine = `${profile.name} is used in ${profile.traditionName.toLowerCase()} for ${profile.traditionUse.toLowerCase()}.`;
  if (form === "powder") return `${traditionLine} This finely milled format is suited to masks, cleansing pastes, scalp packs, and water-based treatment bases.`;
  if (form === "glycerite") return `${traditionLine} This glycerin-based extract format is designed for water-phase serums, toners, essences, and leave-on treatments.`;
  if (form === "hydrosol") return `${traditionLine} This aromatic distillate offers a gentle water-phase base for mists, toners, masks, and compresses.`;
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
  if (form === "hydrosol") return "Keep tightly sealed, protected from light, and refrigerated after opening when possible.";
  if (form === "glycerite") return "Store cool and dark; avoid repeated contamination from wet droppers or fingers.";
  if (form === "infused_oil") return "Store away from heat and light and add an antioxidant for longer shelf stability when desired.";
  return "Keep dry, sealed, and away from humidity to prevent clumping and potency loss.";
}

function buildBenefits(profile: BotanicalProfile, form: ExpansionForm): string[] {
  if (form === "hydrosol") return [...profile.benefits, "Gentle water-phase support"];
  if (form === "glycerite") return [...profile.benefits, "Concentrated leave-on support"];
  if (form === "infused_oil") return [...profile.benefits, "Lipid-phase nourishment"];
  return [...profile.benefits, "Mask and paste versatility"];
}

function buildContraindications(form: ExpansionForm) {
  if (form === "hydrosol") return [{ description: "Preserve properly in finished formulas and discontinue use if odor, cloudiness, or visible contamination appears.", severity: "mild" as const }];
  if (form === "glycerite") return [{ description: "Use within the recommended percentage range to avoid tackiness or destabilizing water-light formulations.", severity: "mild" as const }];
  if (form === "infused_oil") return [{ description: "Patch test before facial or scalp use, especially in reactive skin or when blending with essential oils.", severity: "mild" as const }];
  return [{ description: "Powders should be fully dispersed to reduce grittiness and should not be inhaled during blending.", severity: "mild" as const }];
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
    traditions: [{ name: profile.traditionName, description: `${profile.name} is used for ${profile.traditionUse.toLowerCase()}.` }],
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
      preservation_compatible: form === "infused_oil" ? ["antioxidants"] : ["broad-spectrum preservatives", "ferment-based systems"],
      shelf_life_months: buildShelfLife(form),
      oxidation_rate: buildOxidationRate(form),
      storage_guidance: buildStorageGuidance(form),
      allergens: [],
      certifications: ["Vegan", "Cruelty-free"],
      concern_tags:
        form === "hydrosol" ? [...profile.concernTags, "mist-base"]
        : form === "glycerite" ? [...profile.concernTags, "serum-booster"]
        : form === "infused_oil" ? [...profile.concernTags, "oil-serum"]
        : [...profile.concernTags, "mask-base"],
      cultural_beauty_traditions: [{ tradition: profile.traditionName, description: `${profile.name} appears in ${profile.traditionName.toLowerCase()} for ${profile.traditionUse.toLowerCase()}.` }],
    },
  }));
}

// ── 67 additional botanical profiles ────────────────────────────────────────
const profiles2: BotanicalProfile[] = [
  // ── Flowers & Petals ─────────────────────────────────────────────────────
  { slug: "calendula", name: "Calendula", scientific: "Calendula officinalis", family: "Asteraceae", origins: ["Mediterranean", "Europe"], traditionName: "European Herbal Healing", traditionUse: "wound care, baby skin soothing, and protective salves", profileCategory: "flower", part: "flower", phValue: 5.3, alkalineRating: "mildly_acidic", compounds: ["triterpenoids", "carotenoids", "flavonoids"], benefits: ["wound support", "barrier repair", "gentle soothing"], concernTags: ["irritation", "barrier-repair", "baby-skin"], skinTypes: ["sensitive", "dry", "normal"], hairTypes: ["fine", "medium"], comedogenicRating: 1 },
  { slug: "chamomile", name: "Chamomile", scientific: "Matricaria chamomilla", family: "Asteraceae", origins: ["Europe", "Western Asia"], traditionName: "Germanic Apothecary", traditionUse: "calming compresses and skin-softening rinses", profileCategory: "flower", part: "flower", phValue: 5.5, alkalineRating: "mildly_acidic", compounds: ["bisabolol", "chamazulene", "apigenin"], benefits: ["calming", "de-reddening", "softening"], concernTags: ["redness", "sensitivity", "baby-skin"], skinTypes: ["sensitive", "dry", "normal"], hairTypes: ["fine", "medium", "light-toned"], comedogenicRating: 0 },
  { slug: "hibiscus", name: "Hibiscus", scientific: "Hibiscus rosa-sinensis", family: "Malvaceae", origins: ["West Africa", "South Asia", "Caribbean"], traditionName: "West African Hair Rituals", traditionUse: "slip rinses, scalp conditioning, and deep moisture masks", profileCategory: "flower", part: "flower", phValue: 4.8, alkalineRating: "acidic", compounds: ["anthocyanins", "AHAs", "mucilage"], benefits: ["slip", "gentle exfoliation", "shine boost"], concernTags: ["hair-porosity", "texture", "scalp-moisture"], skinTypes: ["normal", "dry", "combination"], hairTypes: ["natural-textured", "curly", "coarse", "high-porosity"], comedogenicRating: 0 },
  { slug: "jasmine", name: "Jasmine", scientific: "Jasminum grandiflorum", family: "Oleaceae", origins: ["India", "Egypt", "Southern France"], traditionName: "Indian Bridal Beauty", traditionUse: "luxury hair oils and perfumed body care", profileCategory: "flower", part: "flower", phValue: 5.4, alkalineRating: "mildly_acidic", compounds: ["benzyl acetate", "linalool", "jasmone"], benefits: ["aroma luxury", "softening", "mood uplift"], concernTags: ["spa-ritual", "mature-skin", "aroma-care"], skinTypes: ["dry", "normal", "mature"], hairTypes: ["fine", "medium", "coarse"], comedogenicRating: 1 },
  { slug: "ylang-ylang-flower", name: "Ylang Ylang Flower", scientific: "Cananga odorata", family: "Annonaceae", origins: ["Philippines", "Madagascar", "Comoros"], traditionName: "Southeast Asian Hair Gloss", traditionUse: "scalp-balancing oils and aromatic hair glosses", profileCategory: "flower", part: "flower", phValue: 5.2, alkalineRating: "mildly_acidic", compounds: ["linalool", "geraniol", "benzyl benzoate"], benefits: ["sebum regulation", "aroma ritual", "shine"], concernTags: ["oil-control", "scalp-health", "aroma-care"], skinTypes: ["oily", "combination", "normal"], hairTypes: ["oily-scalp", "fine", "medium"], comedogenicRating: 1 },
  { slug: "helichrysum", name: "Helichrysum", scientific: "Helichrysum italicum", family: "Asteraceae", origins: ["Mediterranean", "Corsica", "Balkans"], traditionName: "Mediterranean Regenerative Care", traditionUse: "scar fading, bruise care, and regenerative skin oils", profileCategory: "flower", part: "flower", phValue: 5.3, alkalineRating: "mildly_acidic", compounds: ["neryl acetate", "italidiones", "curcumene"], benefits: ["regeneration", "scar support", "anti-bruise"], concernTags: ["scarring", "mature-skin", "bruising"], skinTypes: ["sensitive", "mature", "normal"], hairTypes: ["fine", "medium"], comedogenicRating: 1 },
  { slug: "lavender-flower", name: "Lavender Flower", scientific: "Lavandula angustifolia", family: "Lamiaceae", origins: ["France", "Bulgaria", "Mediterranean"], traditionName: "French Aromatic Herbalism", traditionUse: "calming skin mists and post-sun compresses", profileCategory: "flower", part: "flower", phValue: 5.5, alkalineRating: "mildly_acidic", compounds: ["linalool", "linalyl acetate", "camphor"], benefits: ["calming", "balancing", "post-irritation care"], concernTags: ["irritation", "post-sun", "stress-skin"], skinTypes: ["sensitive", "normal", "combination"], hairTypes: ["fine", "medium", "oily-scalp"], comedogenicRating: 0 },
  { slug: "arnica", name: "Arnica", scientific: "Arnica montana", family: "Asteraceae", origins: ["Europe", "Siberia"], traditionName: "Alpine Herbal First Aid", traditionUse: "bruise care, muscle recovery, and post-procedure rinses", profileCategory: "flower", part: "flower", phValue: 5.6, alkalineRating: "mildly_acidic", compounds: ["helenalin", "sesquiterpene lactones", "flavonoids"], benefits: ["bruise support", "swelling relief", "post-treatment care"], concernTags: ["bruising", "post-procedure", "recovery"], skinTypes: ["normal", "mature"], hairTypes: ["fine", "medium"], comedogenicRating: 1 },

  // ── Leaves & Herbs ───────────────────────────────────────────────────────
  { slug: "moringa", name: "Moringa", scientific: "Moringa oleifera", family: "Moringaceae", origins: ["India", "East Africa", "Philippines"], traditionName: "Ayurvedic Nutrient Care", traditionUse: "scalp strengthening and nutrient-dense skin masks", profileCategory: "herb", part: "leaf", phValue: 5.6, alkalineRating: "neutral", compounds: ["zeatin", "quercetin", "vitamin A", "vitamin C"], benefits: ["nutrient boost", "scalp nourishment", "collagen support"], concernTags: ["hair-breakage", "nutrient-deficiency", "dullness"], skinTypes: ["normal", "dry", "mature"], hairTypes: ["fine", "medium", "coarse", "natural-textured"], comedogenicRating: 1 },
  { slug: "neem", name: "Neem", scientific: "Azadirachta indica", family: "Meliaceae", origins: ["India", "Southeast Asia"], traditionName: "Ayurvedic Purification", traditionUse: "scalp detox, acne pastes, and anti-microbial washes", profileCategory: "herb", part: "leaf", phValue: 5.0, alkalineRating: "mildly_acidic", compounds: ["azadirachtin", "nimbin", "quercetin"], benefits: ["antimicrobial support", "scalp clarity", "blemish care"], concernTags: ["breakouts", "scalp-buildup", "congestion"], skinTypes: ["oily", "acne-prone", "combination"], hairTypes: ["oily-scalp", "fine", "medium"], comedogenicRating: 2 },
  { slug: "rosemary-leaf", name: "Rosemary Leaf", scientific: "Rosmarinus officinalis", family: "Lamiaceae", origins: ["Mediterranean"], traditionName: "Mediterranean Hair Tonics", traditionUse: "scalp stimulation, hair density rituals, and clarifying waters", profileCategory: "herb", part: "leaf", phValue: 5.3, alkalineRating: "mildly_acidic", compounds: ["rosmarinic acid", "carnosic acid", "1,8-cineole"], benefits: ["scalp stimulation", "density support", "antioxidant shield"], concernTags: ["hair-thinning", "scalp-health", "dullness"], skinTypes: ["normal", "oily", "combination"], hairTypes: ["oily-scalp", "fine", "medium", "coarse"], comedogenicRating: 1 },
  { slug: "peppermint-leaf", name: "Peppermint Leaf", scientific: "Mentha piperita", family: "Lamiaceae", origins: ["Europe", "North America"], traditionName: "Western Cooling Herbalism", traditionUse: "scalp-cooling rinses and post-workout skin refreshers", profileCategory: "herb", part: "leaf", phValue: 5.4, alkalineRating: "mildly_acidic", compounds: ["menthol", "menthone", "rosmarinic acid"], benefits: ["cooling", "scalp refresh", "circulation support"], concernTags: ["scalp-health", "oil-control", "post-workout"], skinTypes: ["oily", "combination", "normal"], hairTypes: ["oily-scalp", "fine", "medium"], comedogenicRating: 0 },
  { slug: "plantain-leaf", name: "Plantain Leaf", scientific: "Plantago major", family: "Plantaginaceae", origins: ["Europe", "North America"], traditionName: "Hedgerow First Aid", traditionUse: "soothing poultices and irritation-calming rinses", profileCategory: "herb", part: "leaf", phValue: 5.7, alkalineRating: "neutral", compounds: ["aucubin", "allantoin", "mucilage"], benefits: ["soothing", "anti-itch", "barrier support"], concernTags: ["irritation", "eczema-prone", "sting-relief"], skinTypes: ["sensitive", "dry", "normal"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "green-tea", name: "Green Tea", scientific: "Camellia sinensis", family: "Theaceae", origins: ["China", "Japan", "India"], traditionName: "East Asian Antioxidant Beauty", traditionUse: "brightening washes, pore-minimizing compresses, and UV defense", profileCategory: "herb", part: "leaf", phValue: 5.1, alkalineRating: "mildly_acidic", compounds: ["EGCG", "catechins", "caffeine"], benefits: ["antioxidant defense", "pore refinement", "brightening"], concernTags: ["puffiness", "environmental-stress", "oil-control"], skinTypes: ["oily", "combination", "normal", "mature"], hairTypes: ["fine", "medium", "oily-scalp"], comedogenicRating: 0 },
  { slug: "witch-hazel-leaf", name: "Witch Hazel Leaf", scientific: "Hamamelis virginiana", family: "Hamamelidaceae", origins: ["North America"], traditionName: "Native American Astringent Care", traditionUse: "astringent toners and pore-tightening compresses", profileCategory: "herb", part: "leaf", phValue: 5.0, alkalineRating: "mildly_acidic", compounds: ["hamamelitannin", "gallic acid", "catechins"], benefits: ["astringent", "pore tightening", "oil balance"], concernTags: ["large-pores", "oil-control", "post-cleanse"], skinTypes: ["oily", "combination", "normal"], hairTypes: ["oily-scalp", "fine"], comedogenicRating: 0 },
  { slug: "mugwort", name: "Mugwort", scientific: "Artemisia vulgaris", family: "Asteraceae", origins: ["Europe", "Korea", "East Asia"], traditionName: "Korean Herbal Beauty (Ssuk)", traditionUse: "calming sensitive skin and barrier recovery rituals", profileCategory: "herb", part: "leaf", phValue: 5.4, alkalineRating: "mildly_acidic", compounds: ["cineole", "thujone", "flavonoids", "sesquiterpene lactones"], benefits: ["calming", "barrier recovery", "redness relief"], concernTags: ["sensitivity", "redness", "barrier-repair"], skinTypes: ["sensitive", "dry", "normal", "reactive"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "lemon-balm", name: "Lemon Balm", scientific: "Melissa officinalis", family: "Lamiaceae", origins: ["Mediterranean", "Europe"], traditionName: "European Apothecary", traditionUse: "calming skin compresses and stress-relief waters", profileCategory: "herb", part: "leaf", phValue: 5.5, alkalineRating: "mildly_acidic", compounds: ["rosmarinic acid", "citral", "flavonoids"], benefits: ["calming", "anti-viral support", "gentle brightening"], concernTags: ["stress-skin", "sensitivity", "cold-sore-prone"], skinTypes: ["sensitive", "normal", "combination"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "comfrey-leaf", name: "Comfrey Leaf", scientific: "Symphytum officinale", family: "Boraginaceae", origins: ["Europe", "Western Asia"], traditionName: "Western Wound Herbalism", traditionUse: "poultices for bruises, sprains, and rapid skin mending", profileCategory: "herb", part: "leaf", phValue: 5.7, alkalineRating: "neutral", compounds: ["allantoin", "rosmarinic acid", "mucilage"], benefits: ["cell renewal support", "bruise care", "softening"], concernTags: ["scarring", "bruising", "recovery"], skinTypes: ["normal", "mature", "dry"], hairTypes: ["fine", "medium"], comedogenicRating: 1 },
  { slug: "sage", name: "Sage", scientific: "Salvia officinalis", family: "Lamiaceae", origins: ["Mediterranean"], traditionName: "Mediterranean Purification", traditionUse: "clarifying rinses and astringent scalp washes", profileCategory: "herb", part: "leaf", phValue: 5.2, alkalineRating: "mildly_acidic", compounds: ["thujone", "camphor", "rosmarinic acid"], benefits: ["astringent", "oil control", "scalp purification"], concernTags: ["oil-control", "scalp-odor", "congestion"], skinTypes: ["oily", "combination"], hairTypes: ["oily-scalp", "fine", "medium"], comedogenicRating: 0 },
  { slug: "thyme", name: "Thyme", scientific: "Thymus vulgaris", family: "Lamiaceae", origins: ["Mediterranean", "Southern Europe"], traditionName: "Mediterranean Antimicrobial Care", traditionUse: "blemish washes and antimicrobial scalp rinses", profileCategory: "herb", part: "leaf", phValue: 5.1, alkalineRating: "mildly_acidic", compounds: ["thymol", "carvacrol", "rosmarinic acid"], benefits: ["antimicrobial", "clarifying", "blemish support"], concernTags: ["breakouts", "scalp-buildup", "congestion"], skinTypes: ["oily", "acne-prone", "combination"], hairTypes: ["oily-scalp", "fine", "medium"], comedogenicRating: 0 },

  // ── Roots & Rhizomes ─────────────────────────────────────────────────────
  { slug: "turmeric", name: "Turmeric", scientific: "Curcuma longa", family: "Zingiberaceae", origins: ["India", "Southeast Asia"], traditionName: "Ayurvedic Golden Beauty", traditionUse: "brightening ubtan pastes and anti-inflammatory skin masks", profileCategory: "root", part: "rhizome", phValue: 5.4, alkalineRating: "mildly_acidic", compounds: ["curcumin", "turmerone", "zingiberene"], benefits: ["brightening", "anti-inflammatory", "glow support"], concernTags: ["hyperpigmentation", "dullness", "inflammation"], skinTypes: ["normal", "oily", "combination", "mature"], hairTypes: ["fine", "medium", "coarse"], comedogenicRating: 1 },
  { slug: "licorice-root", name: "Licorice Root", scientific: "Glycyrrhiza glabra", family: "Fabaceae", origins: ["Mediterranean", "Central Asia"], traditionName: "Ayurvedic and Chinese Skin Brightening", traditionUse: "dark spot fading and complexion-evening decoctions", profileCategory: "root", part: "root", phValue: 5.8, alkalineRating: "neutral", compounds: ["glabridin", "liquiritin", "glycyrrhizin"], benefits: ["brightening", "dark spot fading", "soothing"], concernTags: ["hyperpigmentation", "post-inflammatory", "redness"], skinTypes: ["sensitive", "normal", "mature", "dry"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "burdock-root", name: "Burdock Root", scientific: "Arctium lappa", family: "Asteraceae", origins: ["Europe", "Japan", "China"], traditionName: "Japanese Purification Beauty", traditionUse: "scalp detox rinses and blood-purifying skin care", profileCategory: "root", part: "root", phValue: 5.5, alkalineRating: "mildly_acidic", compounds: ["arctigenin", "inulin", "tannins"], benefits: ["detoxifying", "scalp clarity", "purifying"], concernTags: ["scalp-buildup", "congestion", "hair-thinning"], skinTypes: ["oily", "combination", "normal"], hairTypes: ["oily-scalp", "fine", "medium", "coarse"], comedogenicRating: 0 },
  { slug: "ginger-root", name: "Ginger Root", scientific: "Zingiber officinale", family: "Zingiberaceae", origins: ["Southeast Asia", "India"], traditionName: "Ayurvedic Circulation Rituals", traditionUse: "warming scalp oils and circulation-boosting pastes", profileCategory: "root", part: "rhizome", phValue: 5.2, alkalineRating: "mildly_acidic", compounds: ["gingerols", "shogaols", "zingiberene"], benefits: ["circulation boost", "warming", "scalp stimulation"], concernTags: ["hair-thinning", "scalp-health", "cold-stagnation"], skinTypes: ["normal", "oily", "combination"], hairTypes: ["fine", "medium", "coarse", "oily-scalp"], comedogenicRating: 1 },
  { slug: "ashwagandha", name: "Ashwagandha Root", scientific: "Withania somnifera", family: "Solanaceae", origins: ["India", "North Africa"], traditionName: "Ayurvedic Rasayana", traditionUse: "stress-related skin aging and vitality restoration", profileCategory: "root", part: "root", phValue: 5.6, alkalineRating: "neutral", compounds: ["withanolides", "sitoindosides", "alkaloids"], benefits: ["adaptogenic skin support", "anti-stress", "vitality"], concernTags: ["stress-skin", "premature-aging", "fatigue-complexion"], skinTypes: ["normal", "mature", "dry", "sensitive"], hairTypes: ["fine", "medium", "coarse"], comedogenicRating: 0 },
  { slug: "astragalus-root", name: "Astragalus Root", scientific: "Astragalus membranaceus", family: "Fabaceae", origins: ["China", "Mongolia"], traditionName: "Chinese Qi Tonic Beauty", traditionUse: "skin resilience tonics and immunity-supporting washes", profileCategory: "root", part: "root", phValue: 5.7, alkalineRating: "neutral", compounds: ["astragalosides", "polysaccharides", "flavonoids"], benefits: ["resilience", "firming support", "antioxidant"], concernTags: ["loss-of-elasticity", "mature-skin", "environmental-stress"], skinTypes: ["mature", "normal", "dry"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "shatavari", name: "Shatavari Root", scientific: "Asparagus racemosus", family: "Asparagaceae", origins: ["India", "Sri Lanka"], traditionName: "Ayurvedic Feminine Rasayana", traditionUse: "nourishing body oils and moisture-restoring skin pastes", profileCategory: "root", part: "root", phValue: 5.8, alkalineRating: "neutral", compounds: ["saponins", "steroidal saponins", "flavonoids"], benefits: ["deep nourishment", "moisture retention", "softening"], concernTags: ["dehydration", "mature-skin", "postpartum-skin"], skinTypes: ["dry", "normal", "mature", "sensitive"], hairTypes: ["dry", "medium", "coarse"], comedogenicRating: 0 },
  { slug: "rehmannia", name: "Rehmannia Root", scientific: "Rehmannia glutinosa", family: "Orobanchaceae", origins: ["China"], traditionName: "Chinese Blood Tonic Beauty", traditionUse: "complexion nourishment and post-illness skin recovery", profileCategory: "root", part: "root", phValue: 5.6, alkalineRating: "neutral", compounds: ["catalpol", "rehmanniosides", "iridoids"], benefits: ["nourishing", "recovery support", "hydration"], concernTags: ["dehydration", "recovery", "anemia-complexion"], skinTypes: ["dry", "normal", "mature"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },

  // ── Barks ─────────────────────────────────────────────────────────────────
  { slug: "willow-bark", name: "Willow Bark", scientific: "Salix alba", family: "Salicaceae", origins: ["Europe", "Asia"], traditionName: "Western Herbal Exfoliation", traditionUse: "gentle peeling, pore refinement, and blemish care", profileCategory: "bark", part: "bark", phValue: 5.0, alkalineRating: "mildly_acidic", compounds: ["salicin", "flavonoids", "tannins"], benefits: ["gentle exfoliation", "pore refinement", "blemish support"], concernTags: ["breakouts", "texture", "pore-size"], skinTypes: ["oily", "combination", "acne-prone", "normal"], hairTypes: ["oily-scalp", "fine"], comedogenicRating: 0 },
  { slug: "cinnamon-bark", name: "Cinnamon Bark", scientific: "Cinnamomum verum", family: "Lauraceae", origins: ["Sri Lanka", "India", "Southeast Asia"], traditionName: "Ayurvedic Warming Care", traditionUse: "warming lip plumpers, scalp pastes, and circulation masks", profileCategory: "bark", part: "bark", phValue: 5.2, alkalineRating: "mildly_acidic", compounds: ["cinnamaldehyde", "eugenol", "coumarin"], benefits: ["warming", "circulation boost", "antimicrobial"], concernTags: ["lip-plumping", "scalp-health", "cold-stagnation"], skinTypes: ["normal", "oily"], hairTypes: ["oily-scalp", "fine", "medium"], comedogenicRating: 1 },
  { slug: "birch-bark", name: "Birch Bark", scientific: "Betula alba", family: "Betulaceae", origins: ["Northern Europe", "Russia", "Scandinavia"], traditionName: "Scandinavian Forest Care", traditionUse: "cellulite massage oils and toning body wraps", profileCategory: "bark", part: "bark", phValue: 5.3, alkalineRating: "mildly_acidic", compounds: ["betulin", "betulinic acid", "flavonoids"], benefits: ["toning", "detoxifying", "body firming"], concernTags: ["cellulite", "body-toning", "detox"], skinTypes: ["normal", "combination"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "slippery-elm-bark", name: "Slippery Elm Bark", scientific: "Ulmus rubra", family: "Ulmaceae", origins: ["North America"], traditionName: "Indigenous American Demulcent Care", traditionUse: "soothing pastes for irritation and protective barriers", profileCategory: "bark", part: "bark", phValue: 5.8, alkalineRating: "neutral", compounds: ["mucilage", "tannins", "phytosterols"], benefits: ["soothing", "protective barrier", "slip"], concernTags: ["irritation", "dehydration", "detangling"], skinTypes: ["sensitive", "dry"], hairTypes: ["high-porosity", "curly", "coarse", "natural-textured"], comedogenicRating: 0 },

  // ── Seeds & Nuts ──────────────────────────────────────────────────────────
  { slug: "fenugreek-seed", name: "Fenugreek Seed", scientific: "Trigonella foenum-graecum", family: "Fabaceae", origins: ["India", "Mediterranean", "North Africa"], traditionName: "Ayurvedic Hair Growth Rituals", traditionUse: "scalp pastes for density and slip-rich conditioning rinses", profileCategory: "seed", part: "seed", phValue: 5.4, alkalineRating: "mildly_acidic", compounds: ["diosgenin", "mucilage", "trigonelline"], benefits: ["hair density support", "slip", "scalp nourishment"], concernTags: ["hair-thinning", "detangling", "scalp-health"], skinTypes: ["normal", "oily", "combination"], hairTypes: ["natural-textured", "curly", "coarse", "high-porosity"], comedogenicRating: 1 },
  { slug: "black-seed", name: "Black Seed", scientific: "Nigella sativa", family: "Ranunculaceae", origins: ["Middle East", "South Asia", "North Africa"], traditionName: "Prophetic Medicine Beauty", traditionUse: "blemish oils, scalp conditioning, and immunity-supporting skin care", profileCategory: "seed", part: "seed", phValue: 5.2, alkalineRating: "mildly_acidic", compounds: ["thymoquinone", "thymohydroquinone", "nigellone"], benefits: ["anti-inflammatory", "blemish support", "scalp balance"], concernTags: ["breakouts", "scalp-health", "eczema-prone"], skinTypes: ["oily", "combination", "acne-prone", "normal"], hairTypes: ["oily-scalp", "fine", "medium", "coarse"], comedogenicRating: 2 },
  { slug: "flax-seed", name: "Flax Seed", scientific: "Linum usitatissimum", family: "Linaceae", origins: ["Middle East", "Europe"], traditionName: "European Emollient Herbalism", traditionUse: "mucilage-rich hair gels and soothing skin pastes", profileCategory: "seed", part: "seed", phValue: 5.5, alkalineRating: "mildly_acidic", compounds: ["ALA omega-3", "lignans", "mucilage"], benefits: ["gel-forming", "slip", "omega nourishment"], concernTags: ["curl-definition", "dehydration", "detangling"], skinTypes: ["dry", "normal", "sensitive"], hairTypes: ["curly", "natural-textured", "coarse", "high-porosity"], comedogenicRating: 1 },
  { slug: "pomegranate-seed", name: "Pomegranate Seed", scientific: "Punica granatum", family: "Lythraceae", origins: ["Iran", "India", "Mediterranean"], traditionName: "Persian Antioxidant Beauty", traditionUse: "collagen-support oils and brightening fruit masks", profileCategory: "seed", part: "seed", phValue: 5.0, alkalineRating: "mildly_acidic", compounds: ["punicic acid", "ellagic acid", "anthocyanins"], benefits: ["antioxidant protection", "collagen support", "radiance"], concernTags: ["mature-skin", "environmental-stress", "dullness"], skinTypes: ["mature", "normal", "dry"], hairTypes: ["fine", "medium", "coarse"], comedogenicRating: 1 },
  { slug: "rice-bran", name: "Rice Bran", scientific: "Oryza sativa", family: "Poaceae", origins: ["Japan", "East Asia", "Southeast Asia"], traditionName: "Japanese Nuka Beauty", traditionUse: "brightening washes, softening baths, and polishing pastes", profileCategory: "seed", part: "seed", phValue: 5.6, alkalineRating: "neutral", compounds: ["gamma-oryzanol", "ferulic acid", "phytic acid"], benefits: ["brightening", "softening", "gentle polish"], concernTags: ["dullness", "rough-texture", "tone-evening"], skinTypes: ["normal", "combination", "sensitive", "mature"], hairTypes: ["fine", "medium"], comedogenicRating: 1 },

  // ── Fruits & Berries ──────────────────────────────────────────────────────
  { slug: "amla", name: "Amla", scientific: "Phyllanthus emblica", family: "Phyllanthaceae", origins: ["India", "Southeast Asia"], traditionName: "Ayurvedic Hair Elixirs", traditionUse: "hair strengthening pastes, scalp masks, and antioxidant rinses", profileCategory: "fruit", part: "fruit", phValue: 4.5, alkalineRating: "acidic", compounds: ["vitamin C", "tannins", "gallic acid"], benefits: ["hair strengthening", "antioxidant boost", "scalp toning"], concernTags: ["hair-breakage", "premature-graying", "scalp-health"], skinTypes: ["oily", "combination", "normal"], hairTypes: ["fine", "medium", "coarse", "natural-textured"], comedogenicRating: 0 },
  { slug: "papaya", name: "Papaya", scientific: "Carica papaya", family: "Caricaceae", origins: ["Central America", "South Asia"], traditionName: "Tropical Enzyme Beauty", traditionUse: "enzymatic exfoliation masks and glow-boosting body care", profileCategory: "fruit", part: "fruit", phValue: 4.6, alkalineRating: "acidic", compounds: ["papain", "carotenoids", "vitamin A"], benefits: ["enzymatic exfoliation", "glow", "dead-skin removal"], concernTags: ["texture", "dullness", "hyperpigmentation"], skinTypes: ["normal", "oily", "combination"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "sea-buckthorn-berry", name: "Sea Buckthorn Berry", scientific: "Hippophae rhamnoides", family: "Elaeagnaceae", origins: ["Siberia", "Central Asia", "Europe"], traditionName: "Tibetan Resilience Beauty", traditionUse: "UV-recovery oils, redness care, and barrier repair", profileCategory: "fruit", part: "berry", phValue: 5.0, alkalineRating: "mildly_acidic", compounds: ["palmitoleic acid", "carotenoids", "vitamin E"], benefits: ["UV recovery", "barrier repair", "redness support"], concernTags: ["sun-exposed skin", "barrier-repair", "redness"], skinTypes: ["dry", "sensitive", "mature", "normal"], hairTypes: ["dry", "fine", "medium"], comedogenicRating: 1 },
  { slug: "acai-berry", name: "Açaí Berry", scientific: "Euterpe oleracea", family: "Arecaceae", origins: ["Brazil", "Amazon"], traditionName: "Amazonian Antioxidant Beauty", traditionUse: "potent antioxidant masks and protective body oils", profileCategory: "fruit", part: "berry", phValue: 4.8, alkalineRating: "acidic", compounds: ["anthocyanins", "oleic acid", "proanthocyanidins"], benefits: ["antioxidant shield", "nourishment", "anti-pollution"], concernTags: ["environmental-stress", "premature-aging", "dullness"], skinTypes: ["normal", "mature", "dry"], hairTypes: ["fine", "medium", "coarse"], comedogenicRating: 1 },
  { slug: "goji-berry", name: "Goji Berry", scientific: "Lycium barbarum", family: "Solanaceae", origins: ["China", "Tibet", "Mongolia"], traditionName: "Daoist Longevity Elixirs", traditionUse: "complexion-brightening tonics and anti-aging skin masks", profileCategory: "fruit", part: "berry", phValue: 5.0, alkalineRating: "mildly_acidic", compounds: ["zeaxanthin", "polysaccharides", "beta-carotene"], benefits: ["anti-aging", "brightening", "immune support"], concernTags: ["mature-skin", "dullness", "loss-of-firmness"], skinTypes: ["mature", "normal", "dry"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "rosehip-fruit", name: "Rosehip Fruit", scientific: "Rosa canina", family: "Rosaceae", origins: ["Chile", "Europe", "South America"], traditionName: "Chilean Skin Regeneration", traditionUse: "scar-fading oils and anti-aging facial treatments", profileCategory: "fruit", part: "fruit", phValue: 5.1, alkalineRating: "mildly_acidic", compounds: ["trans-retinoic acid", "vitamin C", "essential fatty acids"], benefits: ["regeneration", "scar fading", "anti-aging"], concernTags: ["scarring", "hyperpigmentation", "mature-skin"], skinTypes: ["normal", "dry", "mature", "sensitive"], hairTypes: ["fine", "medium"], comedogenicRating: 1 },
  { slug: "lemon-peel", name: "Lemon Peel", scientific: "Citrus limon", family: "Rutaceae", origins: ["Mediterranean", "California"], traditionName: "Mediterranean Citrus Rinse", traditionUse: "brightening hair rinses and astringent skin washes", profileCategory: "fruit", part: "peel", phValue: 4.5, alkalineRating: "acidic", compounds: ["limonene", "citric acid", "vitamin C"], benefits: ["brightening", "astringent", "hair-lightening"], concernTags: ["dullness", "oil-control", "buildup"], skinTypes: ["oily", "combination", "normal"], hairTypes: ["light-toned", "fine", "medium", "oily-scalp"], comedogenicRating: 0 },
  { slug: "blueberry", name: "Blueberry", scientific: "Vaccinium corymbosum", family: "Ericaceae", origins: ["North America", "Europe"], traditionName: "North American Antioxidant Traditions", traditionUse: "antioxidant masks and protective complexion treatments", profileCategory: "fruit", part: "berry", phValue: 4.7, alkalineRating: "acidic", compounds: ["anthocyanins", "pterostilbene", "vitamin C"], benefits: ["antioxidant boost", "firming", "brightening"], concernTags: ["environmental-stress", "loss-of-firmness", "dullness"], skinTypes: ["normal", "mature", "combination"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "mango-fruit", name: "Mango Fruit", scientific: "Mangifera indica", family: "Anacardiaceae", origins: ["India", "Southeast Asia"], traditionName: "South Asian Tropical Beauty", traditionUse: "nourishing hair masks and enzyme-rich skin peels", profileCategory: "fruit", part: "fruit", phValue: 4.9, alkalineRating: "mildly_acidic", compounds: ["mangiferin", "vitamin A", "vitamin C"], benefits: ["enzyme exfoliation", "nourishment", "radiance"], concernTags: ["texture", "dehydration", "dullness"], skinTypes: ["normal", "dry", "combination"], hairTypes: ["dry", "medium", "coarse", "natural-textured"], comedogenicRating: 1 },

  // ── Fungi ──────────────────────────────────────────────────────────────────
  { slug: "chaga", name: "Chaga", scientific: "Inonotus obliquus", family: "Hymenochaetaceae", origins: ["Siberia", "Scandinavia", "Northern Canada"], traditionName: "Siberian Forest Medicine", traditionUse: "immunity-rich tonics and antioxidant skin support", profileCategory: "fungus", part: "fruiting_body", phValue: 5.8, alkalineRating: "neutral", compounds: ["betulinic acid", "melanin", "polysaccharides"], benefits: ["antioxidant shield", "melanin support", "resilience"], concernTags: ["environmental-stress", "premature-aging", "dullness"], skinTypes: ["normal", "mature", "dry"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "shiitake", name: "Shiitake", scientific: "Lentinula edodes", family: "Omphalotaceae", origins: ["Japan", "China", "Korea"], traditionName: "Japanese Longevity Beauty", traditionUse: "brightening peels and collagen-supporting treatments", profileCategory: "fungus", part: "fruiting_body", phValue: 5.7, alkalineRating: "neutral", compounds: ["lentinan", "kojic acid", "beta-glucans"], benefits: ["brightening", "collagen support", "elasticity"], concernTags: ["hyperpigmentation", "mature-skin", "dullness"], skinTypes: ["normal", "mature", "combination"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "cordyceps", name: "Cordyceps", scientific: "Cordyceps militaris", family: "Cordycipitaceae", origins: ["Tibet", "China", "Nepal"], traditionName: "Himalayan Vitality Rituals", traditionUse: "energizing skin tonics and fatigue-recovery masks", profileCategory: "fungus", part: "fruiting_body", phValue: 5.6, alkalineRating: "neutral", compounds: ["cordycepin", "adenosine", "polysaccharides"], benefits: ["energizing", "oxygenation boost", "cell vitality"], concernTags: ["fatigue-complexion", "dullness", "loss-of-firmness"], skinTypes: ["normal", "mature", "dry"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "snow-mushroom", name: "Snow Mushroom", scientific: "Tremella aurantialba", family: "Tremellaceae", origins: ["China", "Southeast Asia"], traditionName: "Chinese Imperial Beauty", traditionUse: "dewy hydration gels and plumping mists", profileCategory: "fungus", part: "fruiting_body", phValue: 5.9, alkalineRating: "neutral", compounds: ["polysaccharides", "vitamin D", "dietary fiber"], benefits: ["hydration", "film-forming", "dewy glow"], concernTags: ["dehydration", "fine-lines", "barrier-repair"], skinTypes: ["dry", "normal", "mature", "sensitive"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "maitake", name: "Maitake", scientific: "Grifola frondosa", family: "Meripilaceae", origins: ["Japan", "China", "North America"], traditionName: "Japanese Adaptogenic Beauty", traditionUse: "immunity masks and adaptogenic skin mists", profileCategory: "fungus", part: "fruiting_body", phValue: 5.7, alkalineRating: "neutral", compounds: ["beta-glucans", "ergosterol", "polysaccharides"], benefits: ["immune support", "adaptogenic", "hydration"], concernTags: ["sensitivity", "environmental-stress", "mature-skin"], skinTypes: ["sensitive", "normal", "mature"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },

  // ── Additional Herbs & Global Botanicals ───────────────────────────────────
  { slug: "centella", name: "Centella", scientific: "Centella asiatica", family: "Apiaceae", origins: ["Madagascar", "Indonesia", "India"], traditionName: "Madagascan Cica Care", traditionUse: "barrier restoration and wound support in humid climates", profileCategory: "herb", part: "leaf", phValue: 5.5, alkalineRating: "mildly_acidic", compounds: ["madecassoside", "asiaticoside", "asiatic acid"], benefits: ["barrier repair", "wound healing", "collagen support"], concernTags: ["barrier-repair", "scarring", "sensitivity"], skinTypes: ["sensitive", "dry", "normal", "reactive"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "yarrow", name: "Yarrow", scientific: "Achillea millefolium", family: "Asteraceae", origins: ["Europe", "North America", "Asia"], traditionName: "Ancient Greek Wound Herb", traditionUse: "astringent washes and healing compresses", profileCategory: "herb", part: "flower", phValue: 5.3, alkalineRating: "mildly_acidic", compounds: ["chamazulene", "achillein", "flavonoids"], benefits: ["astringent", "wound support", "pore toning"], concernTags: ["congestion", "large-pores", "oily-skin"], skinTypes: ["oily", "combination", "normal"], hairTypes: ["oily-scalp", "fine", "medium"], comedogenicRating: 0 },
  { slug: "dong-quai", name: "Dong Quai", scientific: "Angelica sinensis", family: "Apiaceae", origins: ["China", "Japan", "Korea"], traditionName: "Chinese Blood Tonic", traditionUse: "complexion warming, blood-moving, and radiance tonics", profileCategory: "root", part: "root", phValue: 5.5, alkalineRating: "mildly_acidic", compounds: ["ferulic acid", "ligustilide", "polysaccharides"], benefits: ["blood-moving", "radiance", "complexion warming"], concernTags: ["dullness", "cold-stagnation", "anemia-complexion"], skinTypes: ["normal", "dry", "mature"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "rooibos", name: "Rooibos", scientific: "Aspalathus linearis", family: "Fabaceae", origins: ["South Africa"], traditionName: "South African Antioxidant Beauty", traditionUse: "soothing baths, baby-safe rinses, and anti-aging infusions", profileCategory: "herb", part: "leaf", phValue: 5.5, alkalineRating: "mildly_acidic", compounds: ["aspalathin", "nothofagin", "quercetin"], benefits: ["antioxidant", "soothing", "baby-safe"], concernTags: ["sensitivity", "baby-skin", "redness"], skinTypes: ["sensitive", "dry", "normal"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "baobab", name: "Baobab", scientific: "Adansonia digitata", family: "Malvaceae", origins: ["Sub-Saharan Africa", "Madagascar"], traditionName: "West African Tree of Life Beauty", traditionUse: "deeply nourishing body oils and hair strengthening", profileCategory: "fruit", part: "fruit", phValue: 5.4, alkalineRating: "mildly_acidic", compounds: ["vitamin C", "omega fatty acids", "polyphenols"], benefits: ["deep nourishment", "elasticity support", "hair strengthening"], concernTags: ["dehydration", "hair-breakage", "mature-skin"], skinTypes: ["dry", "normal", "mature"], hairTypes: ["coarse", "natural-textured", "high-porosity", "curly"], comedogenicRating: 1 },
  { slug: "marula-fruit", name: "Marula Fruit", scientific: "Sclerocarya birrea", family: "Anacardiaceae", origins: ["Southern Africa"], traditionName: "Southern African Nurture Oils", traditionUse: "body conditioning, stretch mark care, and hair sealing", profileCategory: "fruit", part: "fruit", phValue: 5.3, alkalineRating: "mildly_acidic", compounds: ["oleic acid", "procyanidins", "vitamin C"], benefits: ["fast-absorbing nourishment", "stretch-mark support", "anti-oxidant"], concernTags: ["dehydration", "stretch-marks", "hair-sealing"], skinTypes: ["dry", "normal", "mature"], hairTypes: ["coarse", "medium", "natural-textured"], comedogenicRating: 1 },
  { slug: "bakuchiol-plant", name: "Bakuchiol Plant", scientific: "Psoralea corylifolia", family: "Fabaceae", origins: ["India", "Sri Lanka"], traditionName: "Ayurvedic Retinol Alternative", traditionUse: "anti-wrinkle serums and retinol-alternative night care", profileCategory: "seed", part: "seed", phValue: 5.2, alkalineRating: "mildly_acidic", compounds: ["bakuchiol", "psoralen", "corylifolin"], benefits: ["retinol-alternative", "anti-wrinkle", "collagen support"], concernTags: ["fine-lines", "mature-skin", "retinol-alternative"], skinTypes: ["mature", "normal", "sensitive", "dry"], hairTypes: ["fine", "medium"], comedogenicRating: 1 },
  { slug: "butterfly-pea", name: "Butterfly Pea Flower", scientific: "Clitoria ternatea", family: "Fabaceae", origins: ["Southeast Asia", "India"], traditionName: "Thai Ayurvedic Hair Care", traditionUse: "hair-darkening rinses and anti-aging skin infusions", profileCategory: "flower", part: "flower", phValue: 5.4, alkalineRating: "mildly_acidic", compounds: ["delphinidin", "anthocyanins", "kaempferol"], benefits: ["hair pigment support", "anti-aging", "pH-indicating"], concernTags: ["premature-graying", "dullness", "mature-skin"], skinTypes: ["normal", "mature", "dry"], hairTypes: ["dark-toned", "medium", "fine", "coarse"], comedogenicRating: 0 },
  { slug: "blue-tansy", name: "Blue Tansy", scientific: "Tanacetum annuum", family: "Asteraceae", origins: ["Morocco"], traditionName: "Moroccan Aromatic Blue Care", traditionUse: "calming facial oils and redness-soothing balms", profileCategory: "flower", part: "flower", phValue: 5.3, alkalineRating: "mildly_acidic", compounds: ["chamazulene", "sabinene", "camphor"], benefits: ["calming", "anti-redness", "sensory ritual"], concernTags: ["redness", "sensitivity", "irritation"], skinTypes: ["sensitive", "dry", "normal", "reactive"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "white-tea-leaf", name: "White Tea Leaf", scientific: "Camellia sinensis var. sinensis", family: "Theaceae", origins: ["China", "Fujian Province"], traditionName: "Chinese White Tea Beauty", traditionUse: "anti-oxidant mists and youth-preserving skin tonics", profileCategory: "herb", part: "bud", phValue: 5.3, alkalineRating: "mildly_acidic", compounds: ["EGCG", "theanine", "catechins"], benefits: ["antioxidant defense", "anti-aging", "gentle brightening"], concernTags: ["premature-aging", "environmental-stress", "fine-lines"], skinTypes: ["normal", "mature", "sensitive", "dry"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "raspberry-leaf", name: "Red Raspberry Leaf", scientific: "Rubus idaeus", family: "Rosaceae", origins: ["Europe", "North America"], traditionName: "European Women's Tonic", traditionUse: "toning body washes and antioxidant face rinses", profileCategory: "herb", part: "leaf", phValue: 5.4, alkalineRating: "mildly_acidic", compounds: ["ellagic acid", "tannins", "vitamin C"], benefits: ["toning", "antioxidant", "astringent support"], concernTags: ["loss-of-firmness", "dullness", "body-toning"], skinTypes: ["normal", "combination", "mature"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "oat-straw", name: "Oat Straw", scientific: "Avena sativa", family: "Poaceae", origins: ["Europe", "North America"], traditionName: "Germanic Soothing Bath Traditions", traditionUse: "colloidal baths, itch-relief soaks, and baby skin care", profileCategory: "herb", part: "stem", phValue: 5.8, alkalineRating: "neutral", compounds: ["avenanthramides", "beta-glucan", "saponins"], benefits: ["itch relief", "barrier support", "baby-safe soothing"], concernTags: ["eczema-prone", "baby-skin", "irritation"], skinTypes: ["sensitive", "dry", "normal"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "aloe-ferox", name: "Aloe Ferox", scientific: "Aloe ferox", family: "Asphodelaceae", origins: ["South Africa"], traditionName: "Khoisan Healing Traditions", traditionUse: "wound healing gels and sun-recovery after-care", profileCategory: "herb", part: "leaf", phValue: 5.0, alkalineRating: "mildly_acidic", compounds: ["aloin", "aloe-emodin", "polysaccharides"], benefits: ["wound support", "sun recovery", "deep hydration"], concernTags: ["sun-exposed skin", "wound-care", "dehydration"], skinTypes: ["sensitive", "dry", "normal", "sun-damaged"], hairTypes: ["fine", "medium", "coarse"], comedogenicRating: 0 },
  { slug: "hemp-leaf", name: "Hemp Leaf", scientific: "Cannabis sativa", family: "Cannabaceae", origins: ["Central Asia", "Europe"], traditionName: "European Industrial Hemp Care", traditionUse: "calming balms and omega-rich body treatments", profileCategory: "herb", part: "leaf", phValue: 5.5, alkalineRating: "mildly_acidic", compounds: ["CBD", "terpenes", "flavonoids"], benefits: ["calming", "anti-inflammatory", "barrier support"], concernTags: ["irritation", "sensitivity", "eczema-prone"], skinTypes: ["sensitive", "dry", "normal"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "holy-basil-rama", name: "Holy Basil Rama", scientific: "Ocimum tenuiflorum var. rama", family: "Lamiaceae", origins: ["India"], traditionName: "Ayurvedic Temple Beauty", traditionUse: "purifying skin washes and clarity-restoring scalp care", profileCategory: "herb", part: "leaf", phValue: 5.1, alkalineRating: "mildly_acidic", compounds: ["eugenol", "ursolic acid", "linalool"], benefits: ["purifying", "stress relief", "scalp clarity"], concernTags: ["breakouts", "stress-skin", "scalp-health"], skinTypes: ["oily", "combination", "normal"], hairTypes: ["oily-scalp", "fine", "medium"], comedogenicRating: 0 },
  { slug: "black-elderberry", name: "Black Elderberry", scientific: "Sambucus nigra", family: "Adoxaceae", origins: ["Europe", "North America"], traditionName: "European Immune-Beauty", traditionUse: "antioxidant skin shields and complexion-protecting rinses", profileCategory: "fruit", part: "berry", phValue: 4.9, alkalineRating: "mildly_acidic", compounds: ["anthocyanins", "quercetin", "vitamin C"], benefits: ["antioxidant shield", "complexion protection", "immune support"], concernTags: ["environmental-stress", "dullness", "post-illness recovery"], skinTypes: ["normal", "mature", "dry"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "cranberry", name: "Cranberry", scientific: "Vaccinium macrocarpon", family: "Ericaceae", origins: ["North America"], traditionName: "New England Botanical Beauty", traditionUse: "astringent toners and color-protecting hair rinses", profileCategory: "fruit", part: "berry", phValue: 4.6, alkalineRating: "acidic", compounds: ["proanthocyanidins", "vitamin C", "arbutin"], benefits: ["astringent", "color protection", "brightening"], concernTags: ["oil-control", "dullness", "hair-color-fade"], skinTypes: ["oily", "combination", "normal"], hairTypes: ["color-treated", "fine", "medium"], comedogenicRating: 0 },
  { slug: "dandelion", name: "Dandelion", scientific: "Taraxacum officinale", family: "Asteraceae", origins: ["Europe", "North America", "Asia"], traditionName: "European Spring Cleanse", traditionUse: "detox masks, liver-support rinses, and mineral-rich infusions", profileCategory: "herb", part: "root", phValue: 5.6, alkalineRating: "neutral", compounds: ["taraxasterol", "inulin", "potassium"], benefits: ["detoxifying", "mineral support", "pore clarity"], concernTags: ["congestion", "detox", "dullness"], skinTypes: ["oily", "combination", "normal"], hairTypes: ["oily-scalp", "fine", "medium"], comedogenicRating: 0 },
  { slug: "passionflower", name: "Passionflower", scientific: "Passiflora incarnata", family: "Passifloraceae", origins: ["Americas", "Southeast US"], traditionName: "Native American Calming Tradition", traditionUse: "sleep-supporting rinses and anxiety-soothing skin rituals", profileCategory: "flower", part: "flower", phValue: 5.5, alkalineRating: "mildly_acidic", compounds: ["chrysin", "vitexin", "harmine"], benefits: ["calming", "stress-skin support", "sleep ritual"], concernTags: ["stress-skin", "sensitivity", "night-ritual"], skinTypes: ["sensitive", "normal", "dry"], hairTypes: ["fine", "medium"], comedogenicRating: 0 },
  { slug: "he-shou-wu", name: "He Shou Wu", scientific: "Reynoutria multiflora", family: "Polygonaceae", origins: ["China"], traditionName: "Daoist Hair Restoration", traditionUse: "hair-darkening tonics and longevity-restoring scalp oils", profileCategory: "root", part: "root", phValue: 5.4, alkalineRating: "mildly_acidic", compounds: ["emodin", "stilbene glycosides", "lecithin"], benefits: ["hair pigment support", "longevity", "scalp vitality"], concernTags: ["premature-graying", "hair-thinning", "mature-scalp"], skinTypes: ["normal", "mature", "dry"], hairTypes: ["fine", "medium", "coarse", "graying"], comedogenicRating: 0 },
  { slug: "bhringraj", name: "Bhringraj", scientific: "Eclipta prostrata", family: "Asteraceae", origins: ["India", "Southeast Asia"], traditionName: "Ayurvedic King of Hair", traditionUse: "legendary hair growth oils and scalp revival pastes", profileCategory: "herb", part: "leaf", phValue: 5.3, alkalineRating: "mildly_acidic", compounds: ["wedelolactone", "eclalbasaponins", "coumestans"], benefits: ["hair growth support", "scalp vitality", "anti-thinning"], concernTags: ["hair-thinning", "scalp-health", "hair-breakage"], skinTypes: ["normal", "oily", "combination"], hairTypes: ["fine", "medium", "coarse", "natural-textured", "oily-scalp"], comedogenicRating: 0 },
];

export const expandedIngredients2: ExpandedCosmetologyIngredient[] = profiles2
  .flatMap((profile) => expandProfile(profile))
  .map((ingredient, index) => ({
    ...ingredient,
    id: toId(index),
  }));
