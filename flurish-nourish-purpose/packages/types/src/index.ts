// ============================================================================
// FNP Shared Types
// Core type definitions used across all editions
// ============================================================================

// ---------------------------------------------------------------------------
// Database / Domain enums (mirrors SQL enums)
// ---------------------------------------------------------------------------
export type Edition = "herbal" | "cosmetology" | "vitality";

export type IngredientCategory =
  | "herb" | "fruit" | "vegetable" | "root" | "seed" | "fungus" | "mineral"
  | "superfood" | "oil" | "butter" | "extract" | "clay" | "wax"
  | "essential_oil" | "hydrosol" | "active_compound" | "emulsifier"
  | "surfactant" | "preservative";

export type AlkalineRating =
  | "alkaline" | "mildly_alkaline" | "neutral" | "mildly_acidic" | "acidic";

export type EvidenceTier =
  | "tier_a_established" | "tier_b_emerging" | "tier_c_theoretical";

export type SafetyTier =
  | "caution_advised" | "sensitization_potential" | "evidence_of_harm" | "avoid";

export type ExtractionMethod =
  | "cold_pressed" | "steam_distilled" | "solvent_extracted" | "co2_extracted"
  | "macerated" | "fermented" | "expeller_pressed" | "enfleurage" | "other";

export type FormulationPhase = "oil_phase" | "water_phase" | "cool_down" | "either";

export type OxidationRate = "low" | "medium" | "high";

export type Chronotype = "early_bird" | "intermediate" | "night_owl" | "extreme_night_owl";

export type AutophagyEffect =
  | "strong_inducer" | "mild_inducer" | "modulator" | "inhibitor"
  | "context_dependent" | "no_evidence";

export type CompoundClass =
  | "polyphenol" | "alkaloid" | "terpenoid" | "polyamine" | "peptide"
  | "mineral" | "vitamin" | "fatty_acid" | "amino_acid" | "other";

export type FastingProtocolType =
  | "tre_12_16" | "if_16_8" | "omad" | "five_two" | "alternate_day"
  | "water_fast_72h" | "fasting_mimicking" | "dry_fast" | "custom";

export type UserRole = "free" | "pro" | "practitioner" | "admin" | "contributor";

// ---------------------------------------------------------------------------
// Shared Domain Models
// ---------------------------------------------------------------------------

export interface Source {
  title: string;
  author?: string;
  year?: number;
  url?: string;
  doi?: string;
  journal?: string;
}

export interface Tradition {
  name: string;
  description: string;
  attribution?: string;
}

export interface Compound {
  name: string;
  description?: string;
  concentration?: string;
}

export interface Contraindication {
  description: string;
  severity: "mild" | "moderate" | "severe";
  interactions?: string[];
}

export type PhysicalMeasurementUnit = "mm" | "cm" | "g";

export interface PhysicalMeasurementRange {
  min: number;
  max: number;
  unit: PhysicalMeasurementUnit;
  typical?: number;
}

export interface PhysicalSizeMeasurement {
  label: string;
  range: PhysicalMeasurementRange;
}

export interface PhysicalCharacteristics {
  shape: string[];
  colors: string[];
  size?: PhysicalSizeMeasurement[];
  weight_g?: PhysicalMeasurementRange;
  notes?: string;
}

// ---------------------------------------------------------------------------
// Core Ingredient (Hub)
// ---------------------------------------------------------------------------
export interface Ingredient {
  id: string;
  slug: string;
  name_common: string;
  name_scientific?: string;
  category: IngredientCategory;
  description?: string;
  plant_family?: string;
  geographic_origin?: string[];
  ph_value?: number;
  alkaline_rating?: AlkalineRating;
  traditions?: Tradition[];
  compounds?: Compound[];
  benefits?: string[];
  contraindications?: Contraindication[];
  physical_characteristics?: PhysicalCharacteristics;
  artwork_url?: string;
  artwork_style?: string;
  sources?: Source[];
  editions: Edition[];
  status: "draft" | "review" | "published";
  created_at: string;
  updated_at: string;
}

// ---------------------------------------------------------------------------
// Herbal Extension
// ---------------------------------------------------------------------------
export interface HerbalIngredientData {
  id: string;
  ingredient_id: string;
  nutrients?: Record<string, number | Record<string, number>>;
  preparation_methods?: Array<{
    method: string;
    instructions: string;
    dosage_guidance?: string;
  }>;
  homeopathic_uses?: Array<{
    application: string;
    dilution?: string;
    guidance?: string;
  }>;
  sourcing_guidance?: string;
  quality_markers?: string[];
  peak_season?: string[];
}

export interface HerbalSynthesis {
  id: string;
  ingredient_ids: string[];
  combination_hash: string;
  tier: 1 | 2 | 3;
  output_type?: "remedy" | "recipe" | "synergy_analysis";
  title?: string;
  remedy_protocol?: Record<string, unknown>;
  recipe?: Record<string, unknown>;
  synergy_analysis?: string;
  contraindication_flags?: Array<Record<string, unknown>>;
  preparation_guide?: Record<string, unknown>;
  generated_by: "claude" | "tag_engine" | "manual";
  reviewed: boolean;
  sources?: Source[];
}

// ---------------------------------------------------------------------------
// Cosmetology Extension
// ---------------------------------------------------------------------------
export interface CosmetologyIngredientData {
  id: string;
  ingredient_id: string;
  inci_name?: string;
  pronunciation?: string;
  trade_names?: string[];
  extraction_method?: ExtractionMethod;
  refinement?: string;
  fatty_acid_profile?: Record<string, number>;
  comedogenic_rating?: number;
  skin_types?: string[];
  ph_relevance?: string;
  hair_types?: string[];
  formulation_max_pct?: number;
  formulation_typical_pct?: string;
  phase?: FormulationPhase;
  hlb_value?: number;
  preservation_compatible?: string[];
  shelf_life_months?: number;
  oxidation_rate?: OxidationRate;
  storage_guidance?: string;
  allergens?: string[];
  safety_tier?: SafetyTier;
  certifications?: string[];
  cultural_beauty_traditions?: Array<{ tradition: string; description: string; attribution?: string }>;
  concern_tags?: string[];
}

// ---------------------------------------------------------------------------
// Cosmetology Search Filters
// ---------------------------------------------------------------------------
export interface CosmetologySearchFilters extends SearchFilters {
  skin_types?: string[];
  hair_types?: string[];
  comedogenic_rating_max?: number;
  concern_tags?: string[];
  phase?: FormulationPhase[];
  extraction_method?: ExtractionMethod[];
  safety_tier?: SafetyTier[];
}

export interface CosmetologyFormulation {
  id: string;
  ingredient_ids: string[];
  combination_hash: string;
  tier: 1 | 2 | 3;
  target_concern?: string;
  product_type?: string;
  title?: string;
  recipe: Array<{
    ingredient_id: string;
    percentage: number;
    phase: FormulationPhase;
    notes?: string;
  }>;
  hlb_required?: number;
  hlb_calculated?: number;
  comedogenicity_composite?: number;
  synergy_analysis?: string;
  generated_by: "claude" | "tag_engine" | "manual";
  reviewed: boolean;
}

// ---------------------------------------------------------------------------
// Vitality Extension
// ---------------------------------------------------------------------------
export interface VitalityCompound {
  id: string;
  ingredient_id?: string;
  compound_name: string;
  iupac_name?: string;
  compound_class: CompoundClass;
  primary_mechanism?: string;
  autophagy_effect: AutophagyEffect;
  ph_effect?: string;
  circadian_interaction?: string;
  food_sources?: Array<{ food: string; typical_concentration?: string; serving_note?: string }>;
  evidence_quality: EvidenceTier;
  safety_notes?: string;
  fasting_compatible: boolean;
  research_citations?: Source[];
}

export interface PralFood {
  id: string;
  ingredient_id?: string;
  food_name: string;
  food_group: string;
  pral_value: number;
  serving_size_g: number;
  pral_per_serving?: number;
  potassium_mg?: number;
  magnesium_mg?: number;
  calcium_mg?: number;
  phosphorus_mg?: number;
  protein_g?: number;
  physical_characteristics?: PhysicalCharacteristics;
}

export interface FastingProtocol {
  id: string;
  slug: string;
  name: string;
  protocol_type: FastingProtocolType;
  fast_hours?: number;
  eating_window_hours?: number;
  structure_description: string;
  biological_effects: Array<{ effect: string; onset_hours?: number; description: string }>;
  autophagy_level?: string;
  experience_level: "beginner" | "intermediate" | "advanced" | "medical_supervision";
  evidence_tier?: EvidenceTier;
}

export interface CircadianProfile {
  id: string;
  user_id: string;
  chronotype?: Chronotype;
  sleep_onset_typical?: string;
  wake_time_typical?: string;
  mid_sleep_free_days?: string;
  social_jetlag_hours?: number;
  optimal_eating_window_start?: string;
  optimal_eating_window_end?: string;
}

// ---------------------------------------------------------------------------
// User
// ---------------------------------------------------------------------------
export interface User {
  id: string;
  auth_id: string;
  email: string;
  display_name?: string;
  avatar_url?: string;
  role: UserRole;
  preferred_editions: Edition[];
  language: string;
  created_at: string;
  updated_at: string;
}

export interface UserCollection {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  edition?: Edition;
  is_public: boolean;
  share_slug?: string;
  created_at: string;
  updated_at: string;
}

export type CollectionItemType =
  | "ingredient"
  | "herbal_synthesis"
  | "cosmo_formulation"
  | "vitality_synthesis"
  | "recipe"
  | "ritual"
  | "article"
  | "protocol";

export interface CollectionItem {
  id: string;
  collection_id: string;
  item_type: CollectionItemType;
  item_id: string;
  position: number;
  notes?: string;
  created_at: string;
}

export interface CollectionWithItems extends UserCollection {
  items: CollectionItem[];
  item_count: number;
}

// ---------------------------------------------------------------------------
// What-If Articles
// ---------------------------------------------------------------------------
export interface WhatIfArticle {
  id: string;
  slug: string;
  prompt: string;
  title: string;
  body: string;
  ingredient_ids: string[];
  tags: string[];
  sources: Source[];
  featured: boolean;
  created_at: string;
  updated_at: string;
}

// ---------------------------------------------------------------------------
// Herbal Recipes / Protocols
// ---------------------------------------------------------------------------
export interface RecipeIngredientDetail {
  ingredient_id: string;
  name?: string;
  amount: string;
  unit: string;
  preparation?: string;
}

export interface RecipeInstruction {
  step_number: number;
  instruction: string;
  tip?: string;
}

export type RecipeComplexity = "simple" | "moderate" | "advanced";

export interface HerbalRecipe {
  id: string;
  slug: string;
  title: string;
  description?: string;
  benefit_tags: string[];
  tradition?: string;
  prep_time_minutes?: number;
  complexity: RecipeComplexity;
  season?: string[];
  ingredient_ids: string[];
  ingredients_detail: RecipeIngredientDetail[];
  instructions: RecipeInstruction[];
  image_url?: string;
  featured: boolean;
  community_saves: number;
  created_at: string;
  updated_at: string;
}

export interface RecipeFilters {
  query?: string;
  benefit_tags?: string[];
  tradition?: string;
  complexity?: RecipeComplexity[];
  prep_time_max?: number;
  season?: string;
  sort_by?: "title" | "prep_time_minutes" | "community_saves" | "created_at";
  sort_order?: "asc" | "desc";
  page?: number;
  per_page?: number;
}

// ---------------------------------------------------------------------------
// API / UI Helpers
// ---------------------------------------------------------------------------
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  per_page: number;
  has_more: boolean;
}

export interface SearchFilters {
  query?: string;
  category?: IngredientCategory[];
  edition?: Edition[];
  benefits?: string[];
  ph_range?: { min: number; max: number };
  alkaline_rating?: AlkalineRating[];
  sort_by?: "name" | "relevance" | "ph_value" | "created_at";
  sort_order?: "asc" | "desc";
  page?: number;
  per_page?: number;
}

export type SynthesisTier = 1 | 2 | 3;

export interface SynthesisRequest {
  ingredient_ids: string[];
  edition: Edition;
  output_preference?: string;
}

export interface SynthesisResponse {
  tier: SynthesisTier;
  cached: boolean;
  result: HerbalSynthesis | CosmetologyFormulation | Record<string, unknown>;
}
