-- ============================================================================
-- wi-if Unified Database Schema
-- Supabase (PostgreSQL)
-- Version: 1.0 | Date: 2026-03-07
-- 
-- Architecture: Hub-and-Spoke
--   Hub   = shared core tables (ingredients, users, collections, syntheses)
--   Spoke = edition-specific extension tables linked by FK
--
-- All three editions share this single Supabase project.
-- ============================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- ENUMS
-- ============================================================================

CREATE TYPE ingredient_category AS ENUM (
  'herb', 'fruit', 'vegetable', 'root', 'seed', 'fungus', 'mineral',
  'superfood', 'oil', 'butter', 'extract', 'clay', 'wax', 'essential_oil',
  'hydrosol', 'active_compound', 'emulsifier', 'surfactant', 'preservative'
);

CREATE TYPE alkaline_rating AS ENUM (
  'alkaline', 'mildly_alkaline', 'neutral', 'mildly_acidic', 'acidic'
);

CREATE TYPE edition_type AS ENUM (
  'herbal', 'cosmetology', 'vitality'
);

CREATE TYPE evidence_tier AS ENUM (
  'tier_a_established', 'tier_b_emerging', 'tier_c_theoretical'
);

CREATE TYPE safety_tier AS ENUM (
  'caution_advised', 'sensitization_potential', 'evidence_of_harm', 'avoid'
);

CREATE TYPE extraction_method AS ENUM (
  'cold_pressed', 'steam_distilled', 'solvent_extracted', 'co2_extracted',
  'macerated', 'fermented', 'expeller_pressed', 'enfleurage', 'other'
);

CREATE TYPE formulation_phase AS ENUM (
  'oil_phase', 'water_phase', 'cool_down', 'either'
);

CREATE TYPE refinement_level AS ENUM (
  'refined', 'unrefined', 'virgin', 'extra_virgin', 'organic_certified'
);

CREATE TYPE oxidation_rate AS ENUM (
  'low', 'medium', 'high'
);

CREATE TYPE chronotype AS ENUM (
  'early_bird', 'intermediate', 'night_owl', 'extreme_night_owl'
);

CREATE TYPE autophagy_effect AS ENUM (
  'strong_inducer', 'mild_inducer', 'modulator', 'inhibitor',
  'context_dependent', 'no_evidence'
);

CREATE TYPE compound_class AS ENUM (
  'polyphenol', 'alkaloid', 'terpenoid', 'polyamine', 'peptide',
  'mineral', 'vitamin', 'fatty_acid', 'amino_acid', 'other'
);

CREATE TYPE fasting_protocol_type AS ENUM (
  'tre_12_16', 'if_16_8', 'omad', 'five_two', 'alternate_day',
  'water_fast_72h', 'fasting_mimicking', 'dry_fast', 'custom'
);

CREATE TYPE user_role AS ENUM (
  'free', 'pro', 'practitioner', 'admin', 'contributor'
);

-- ============================================================================
-- CORE SHARED TABLES
-- ============================================================================

-- ---------------------------------------------------------------------------
-- Users
-- ---------------------------------------------------------------------------
CREATE TABLE users (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  auth_id         UUID UNIQUE NOT NULL,  -- References Supabase Auth user
  email           TEXT UNIQUE NOT NULL,
  display_name    TEXT,
  avatar_url      TEXT,
  role            user_role DEFAULT 'free',
  preferred_editions edition_type[] DEFAULT '{}',
  language        TEXT DEFAULT 'en',
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ---------------------------------------------------------------------------
-- Ingredients — The Hub (shared across all editions)
-- ---------------------------------------------------------------------------
CREATE TABLE ingredients (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug              TEXT UNIQUE NOT NULL,         -- URL-safe identifier
  name_common       TEXT NOT NULL,                -- Common name(s), comma-separated
  name_scientific   TEXT,                         -- Latin binomial
  category          ingredient_category NOT NULL,
  description       TEXT,                         -- One-sentence defining description
  
  -- Shared botanical data
  plant_family      TEXT,
  geographic_origin TEXT[],                       -- Array of origin regions
  
  -- pH and alkaline data (shared between herbal + vitality)
  ph_value          DECIMAL(4,2),                 -- 0–14 scale
  alkaline_rating   alkaline_rating,
  
  -- Cultural attribution (shared across all editions)
  traditions        JSONB DEFAULT '[]',           -- [{name, description, attribution}]
  cultural_significance TEXT,
  
  -- Active compounds (shared across all editions)
  compounds         JSONB DEFAULT '[]',           -- [{name, description, concentration}]
  
  -- Benefits and safety (shared)
  benefits          TEXT[] DEFAULT '{}',           -- Tagged benefit categories
  contraindications JSONB DEFAULT '[]',           -- [{description, severity, interactions}]
  
  -- Artwork
  artwork_url       TEXT,                         -- Supabase Storage URL
  artwork_style     TEXT,                         -- e.g., 'watercolor_botanical'
  
  -- Sources and citations
  sources           JSONB DEFAULT '[]',           -- [{title, author, year, url, doi}]
  
  -- Edition presence flags (for cross-edition queries)
  editions          edition_type[] DEFAULT '{}',  -- Which editions this ingredient appears in
  
  -- Content management
  status            TEXT DEFAULT 'draft',          -- draft | review | published
  reviewed_by       TEXT,
  review_date       TIMESTAMPTZ,
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_ingredients_slug ON ingredients(slug);
CREATE INDEX idx_ingredients_category ON ingredients(category);
CREATE INDEX idx_ingredients_editions ON ingredients USING GIN(editions);
CREATE INDEX idx_ingredients_benefits ON ingredients USING GIN(benefits);
CREATE INDEX idx_ingredients_name ON ingredients USING GIN(to_tsvector('english', name_common || ' ' || COALESCE(name_scientific, '')));

-- ---------------------------------------------------------------------------
-- Ingredient Synergies — cross-ingredient pairings (shared)
-- ---------------------------------------------------------------------------
CREATE TABLE ingredient_synergies (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ingredient_a_id   UUID NOT NULL REFERENCES ingredients(id) ON DELETE CASCADE,
  ingredient_b_id   UUID NOT NULL REFERENCES ingredients(id) ON DELETE CASCADE,
  synergy_type      TEXT NOT NULL,           -- 'enhancing' | 'complementary' | 'inhibiting'
  description       TEXT,
  edition_context   edition_type[],          -- Which edition(s) this synergy applies to
  evidence_tier     evidence_tier,
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(ingredient_a_id, ingredient_b_id)
);

-- ============================================================================
-- HERBAL EDITION EXTENSION TABLES
-- ============================================================================

-- ---------------------------------------------------------------------------
-- Herbal-specific ingredient data
-- ---------------------------------------------------------------------------
CREATE TABLE herbal_ingredient_data (
  id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ingredient_id       UUID UNIQUE NOT NULL REFERENCES ingredients(id) ON DELETE CASCADE,
  
  -- Nutritional data
  nutrients           JSONB DEFAULT '{}',    -- {calories, protein, fat, carbs, fiber, vitamins: {}, minerals: {}}
  
  -- Preparation methods
  preparation_methods JSONB DEFAULT '[]',    -- [{method, instructions, dosage_guidance}]
  
  -- Homeopathic applications
  homeopathic_uses    JSONB DEFAULT '[]',    -- [{application, dilution, guidance}]
  
  -- Sourcing
  sourcing_guidance   TEXT,
  quality_markers     TEXT[],
  
  -- Seasonal availability
  peak_season         TEXT[],                -- e.g., ['spring', 'summer']
  
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);

-- ---------------------------------------------------------------------------
-- Herbal Synthesis Cache
-- ---------------------------------------------------------------------------
CREATE TABLE herbal_syntheses (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ingredient_ids    UUID[] NOT NULL,          -- Sorted array of 2-7 ingredient IDs
  combination_hash  TEXT UNIQUE NOT NULL,      -- SHA256 of sorted ingredient IDs for fast lookup
  tier              INT NOT NULL DEFAULT 1,    -- 1=cached, 2=tag-based, 3=ai-generated
  
  -- Synthesis output
  output_type       TEXT,                      -- 'remedy' | 'recipe' | 'synergy_analysis'
  title             TEXT,
  remedy_protocol   JSONB,                     -- {steps, dosage, frequency, duration}
  recipe            JSONB,                     -- {ingredients_with_amounts, instructions, prep_time}
  synergy_analysis  TEXT,                      -- Narrative synergy explanation
  contraindication_flags JSONB DEFAULT '[]',  -- Any warnings for this combination
  preparation_guide JSONB,                     -- Step-by-step instructions
  
  -- Metadata
  generated_by      TEXT DEFAULT 'claude',     -- 'claude' | 'tag_engine' | 'manual'
  reviewed          BOOLEAN DEFAULT FALSE,
  sources           JSONB DEFAULT '[]',
  
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_herbal_syntheses_hash ON herbal_syntheses(combination_hash);

-- ---------------------------------------------------------------------------
-- Recipes & Protocols (Herbal)
-- ---------------------------------------------------------------------------
CREATE TABLE herbal_recipes (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug              TEXT UNIQUE NOT NULL,
  title             TEXT NOT NULL,
  description       TEXT,
  benefit_tags      TEXT[] DEFAULT '{}',       -- energy, immunity, digestion, etc.
  tradition         TEXT,                      -- Dr. Sebi, Ayurvedic, Caribbean, etc.
  prep_time_minutes INT,
  complexity        TEXT DEFAULT 'simple',     -- simple | moderate | advanced
  season            TEXT[],
  
  -- Content
  ingredient_ids    UUID[],                    -- References to ingredients table
  ingredients_detail JSONB NOT NULL,           -- [{ingredient_id, amount, unit, preparation}]
  instructions      JSONB NOT NULL,            -- [{step_number, instruction, tip}]
  
  -- Media
  image_url         TEXT,
  
  -- Community
  featured          BOOLEAN DEFAULT FALSE,
  community_saves   INT DEFAULT 0,
  
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

-- ---------------------------------------------------------------------------
-- What If Explorer articles (Herbal)
-- ---------------------------------------------------------------------------
CREATE TABLE what_if_articles (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug              TEXT UNIQUE NOT NULL,
  prompt            TEXT NOT NULL,              -- "What if sea moss is the most complete food?"
  title             TEXT NOT NULL,
  body              TEXT NOT NULL,              -- Rich markdown content
  ingredient_ids    UUID[],                    -- Related ingredients
  tags              TEXT[] DEFAULT '{}',
  sources           JSONB DEFAULT '[]',
  featured          BOOLEAN DEFAULT FALSE,
  
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- COSMETOLOGY EDITION EXTENSION TABLES
-- ============================================================================

-- ---------------------------------------------------------------------------
-- Cosmetology-specific ingredient data
-- ---------------------------------------------------------------------------
CREATE TABLE cosmetology_ingredient_data (
  id                      UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ingredient_id           UUID UNIQUE NOT NULL REFERENCES ingredients(id) ON DELETE CASCADE,
  
  -- INCI and regulatory
  inci_name               TEXT,                              -- Official INCI nomenclature
  trade_names             TEXT[],
  
  -- Extraction and processing
  extraction_method       extraction_method,
  refinement              refinement_level,
  
  -- Lipid profile (for oils and butters)
  fatty_acid_profile      JSONB DEFAULT '{}',                -- {oleic: 72, linoleic: 15, ...}
  
  -- Skin compatibility
  comedogenic_rating      INT CHECK (comedogenic_rating BETWEEN 0 AND 5),
  skin_types              TEXT[] DEFAULT '{}',               -- oily, dry, combination, sensitive, acne-prone, mature, normal
  ph_relevance            TEXT,                              -- Interaction with skin acid mantle
  
  -- Hair compatibility
  hair_types              TEXT[] DEFAULT '{}',               -- fine, medium, coarse, low-porosity, high-porosity, color-treated, natural-textured
  
  -- Formulation data
  formulation_max_pct     DECIMAL(5,2),                      -- Max recommended % in finished formula
  formulation_typical_pct TEXT,                               -- Typical range, e.g., "2-5%"
  phase                   formulation_phase,
  hlb_value               DECIMAL(4,1),                      -- HLB for emulsifiers; required HLB for oils
  preservation_compatible TEXT[],                             -- Compatible preservation systems
  
  -- Shelf life and stability
  shelf_life_months       INT,
  oxidation_rate          oxidation_rate,
  storage_guidance        TEXT,
  
  -- Safety
  allergens               TEXT[] DEFAULT '{}',               -- EU 26 fragrance allergens + known sensitizers
  safety_tier             safety_tier,
  
  -- Certifications
  certifications          TEXT[] DEFAULT '{}',               -- COSMOS, ECOCERT, NATRUE, USDA Organic, Vegan, Cruelty-free
  
  -- Cultural beauty traditions
  cultural_beauty_traditions JSONB DEFAULT '[]',             -- [{tradition, description, attribution}]
  
  -- Concern tags
  concern_tags            TEXT[] DEFAULT '{}',               -- hyperpigmentation, aging, acne, dryness, scalp-health, hair-growth
  
  created_at              TIMESTAMPTZ DEFAULT NOW(),
  updated_at              TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_cosmo_skin_types ON cosmetology_ingredient_data USING GIN(skin_types);
CREATE INDEX idx_cosmo_hair_types ON cosmetology_ingredient_data USING GIN(hair_types);
CREATE INDEX idx_cosmo_concern_tags ON cosmetology_ingredient_data USING GIN(concern_tags);
CREATE INDEX idx_cosmo_comedogenic ON cosmetology_ingredient_data(comedogenic_rating);

-- ---------------------------------------------------------------------------
-- Formulation Cache (Cosmetology)
-- ---------------------------------------------------------------------------
CREATE TABLE cosmetology_formulations (
  id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ingredient_ids      UUID[] NOT NULL,
  combination_hash    TEXT UNIQUE NOT NULL,
  tier                INT NOT NULL DEFAULT 1,
  
  -- Formulation target
  target_concern      TEXT,                    -- skin concern, hair goal, or product type
  product_type        TEXT,                    -- serum, cream, oil blend, mask, cleanser, etc.
  
  -- Formulation output
  title               TEXT,
  recipe              JSONB NOT NULL,          -- [{ingredient_id, percentage, phase, notes}]
  phase_instructions  JSONB,                   -- {oil_phase: [...], water_phase: [...], cool_down: [...]}
  
  -- Calculations
  hlb_required        DECIMAL(4,1),
  hlb_calculated      DECIMAL(4,1),
  emulsifier_recommendation JSONB,
  preservation_system JSONB,                   -- {preservative, concentration, notes}
  expected_ph_range   TEXT,                    -- e.g., "4.5-5.5"
  comedogenicity_composite DECIMAL(3,1),
  
  -- Analysis
  synergy_analysis    TEXT,
  inhibition_warnings JSONB DEFAULT '[]',
  substitution_suggestions JSONB DEFAULT '[]',
  regulatory_flags    JSONB DEFAULT '[]',
  
  -- Safety
  patch_test_guidance TEXT,
  packaging_recommendation TEXT,
  
  generated_by        TEXT DEFAULT 'claude',
  reviewed            BOOLEAN DEFAULT FALSE,
  
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_cosmo_formulations_hash ON cosmetology_formulations(combination_hash);

-- ---------------------------------------------------------------------------
-- Rituals Library (Cosmetology)
-- ---------------------------------------------------------------------------
CREATE TABLE cosmetology_rituals (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug              TEXT UNIQUE NOT NULL,
  title             TEXT NOT NULL,
  cultural_origin   TEXT NOT NULL,
  historical_context TEXT,
  attribution       JSONB,                     -- {community, region, time_period, sources}
  
  -- Content
  ingredient_ids    UUID[],
  ingredients_detail JSONB NOT NULL,
  instructions      JSONB NOT NULL,            -- [{step, instruction, tip}]
  science_behind    TEXT,                      -- Why it works
  modern_adaptations JSONB DEFAULT '[]',
  substitutions     JSONB DEFAULT '[]',
  
  -- Media
  image_url         TEXT,
  
  featured          BOOLEAN DEFAULT FALSE,
  
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

-- ---------------------------------------------------------------------------
-- Ingredient Concern Database (Cosmetology)
-- ---------------------------------------------------------------------------
CREATE TABLE ingredient_concerns (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name              TEXT NOT NULL,
  inci_name         TEXT,
  cas_number        TEXT,
  
  -- Safety classification
  safety_tier       safety_tier NOT NULL,
  risk_description  TEXT NOT NULL,
  concentration_context TEXT,                  -- "Harmful above 0.5%, safe at trace levels"
  
  -- Regulatory status
  eu_status         TEXT,
  fda_status        TEXT,
  other_jurisdictions JSONB DEFAULT '{}',
  
  -- Health concerns
  endocrine_disruption BOOLEAN DEFAULT FALSE,
  carcinogenic_evidence TEXT,
  allergen_status   TEXT,
  
  -- Natural alternatives
  natural_alternatives UUID[],                 -- References to ingredients table
  alternative_notes TEXT,
  
  -- Sources
  sources           JSONB DEFAULT '[]',
  last_review_date  TIMESTAMPTZ,
  reviewed_by       TEXT,                      -- Cosmetic chemist name
  
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- VITALITY EDITION EXTENSION TABLES
-- ============================================================================

-- ---------------------------------------------------------------------------
-- Vitality Encyclopedia Entries
-- ---------------------------------------------------------------------------
CREATE TABLE vitality_entries (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug              TEXT UNIQUE NOT NULL,
  title             TEXT NOT NULL,
  entry_type        TEXT NOT NULL,              -- mechanism, compound, water_type, practice, protocol
  pillar            TEXT NOT NULL,              -- water, ph, autophagy, fasting, circadian
  
  -- Content layers (progressive depth)
  summary           TEXT NOT NULL,              -- Plain-language summary
  mechanism         TEXT,                       -- Cellular/systems level explanation
  research_evidence TEXT,                       -- Detailed research summary
  practical_applications TEXT,                  -- How to apply this knowledge
  
  -- Evidence classification
  evidence_tier     evidence_tier NOT NULL,
  
  -- Cross-pillar connections
  interaction_map   JSONB DEFAULT '[]',         -- [{pillar, entry_id, relationship_description}]
  
  -- Safety
  contraindications TEXT,
  safety_notes      TEXT,
  
  -- Related ingredients (links to shared ingredients table)
  related_ingredient_ids UUID[],
  
  -- Sources
  sources           JSONB DEFAULT '[]',         -- [{title, author, journal, year, doi}]
  key_researchers   TEXT[],                     -- e.g., ['Yoshinori Ohsumi', 'Satchin Panda']
  
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_vitality_entries_pillar ON vitality_entries(pillar);
CREATE INDEX idx_vitality_entries_type ON vitality_entries(entry_type);
CREATE INDEX idx_vitality_entries_evidence ON vitality_entries(evidence_tier);

-- ---------------------------------------------------------------------------
-- Compounds — Vitality-specific (autophagy, fasting, pH effects)
-- ---------------------------------------------------------------------------
CREATE TABLE vitality_compounds (
  id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ingredient_id       UUID REFERENCES ingredients(id) ON DELETE SET NULL, -- Link to shared ingredient if applicable
  
  compound_name       TEXT NOT NULL,
  iupac_name          TEXT,
  compound_class      compound_class NOT NULL,
  
  -- Mechanisms
  primary_mechanism   TEXT,                    -- mTOR inhibition, AMPK activation, etc.
  autophagy_effect    autophagy_effect NOT NULL,
  ph_effect           TEXT,                    -- Alkalizing, Acidifying, Neutral
  pral_contribution   TEXT,
  circadian_interaction TEXT,                  -- Effects on clock gene expression
  
  -- Sources and dosage
  food_sources        JSONB DEFAULT '[]',      -- [{food, typical_concentration, serving_note}]
  supplement_dosage   TEXT,
  
  -- Evidence
  evidence_quality    evidence_tier NOT NULL,
  
  -- Safety
  safety_notes        TEXT,
  max_safe_dose       TEXT,
  fasting_compatible  BOOLEAN DEFAULT FALSE,
  
  -- Research
  research_citations  JSONB DEFAULT '[]',      -- [{title, authors, journal, year, doi}]
  
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_vitality_compounds_autophagy ON vitality_compounds(autophagy_effect);
CREATE INDEX idx_vitality_compounds_class ON vitality_compounds(compound_class);

-- ---------------------------------------------------------------------------
-- PRAL Food Database
-- ---------------------------------------------------------------------------
CREATE TABLE pral_foods (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ingredient_id     UUID REFERENCES ingredients(id) ON DELETE SET NULL,
  
  food_name         TEXT NOT NULL,
  food_group        TEXT NOT NULL,             -- fruits, vegetables, grains, dairy, meat, legumes, etc.
  
  -- PRAL values (per 100g unless serving specified)
  pral_value        DECIMAL(6,2) NOT NULL,     -- Positive = acid-generating, Negative = alkaline-generating
  serving_size_g    DECIMAL(6,1) DEFAULT 100,
  pral_per_serving  DECIMAL(6,2),              -- PRAL adjusted for typical serving
  
  -- Mineral content relevant to pH buffering
  potassium_mg      DECIMAL(8,2),
  magnesium_mg      DECIMAL(8,2),
  calcium_mg        DECIMAL(8,2),
  phosphorus_mg     DECIMAL(8,2),
  protein_g         DECIMAL(6,2),
  
  -- Source
  source_reference  TEXT DEFAULT 'Remer & Manz 1995',
  
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_pral_foods_group ON pral_foods(food_group);
CREATE INDEX idx_pral_foods_value ON pral_foods(pral_value);
CREATE INDEX idx_pral_foods_name ON pral_foods USING GIN(to_tsvector('english', food_name));

-- ---------------------------------------------------------------------------
-- Fasting Protocols
-- ---------------------------------------------------------------------------
CREATE TABLE fasting_protocols (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug              TEXT UNIQUE NOT NULL,
  name              TEXT NOT NULL,
  protocol_type     fasting_protocol_type NOT NULL,
  
  -- Structure
  fast_hours        INT,                       -- Duration of fast in hours
  eating_window_hours INT,                     -- Duration of eating window
  structure_description TEXT NOT NULL,
  
  -- Biological effects
  biological_effects JSONB NOT NULL,           -- [{effect, onset_hours, description}]
  autophagy_level   TEXT,                      -- estimated activation: none, mild, moderate, significant, deep
  ketosis_onset     TEXT,                      -- estimated hours
  
  -- Suitability
  experience_level  TEXT NOT NULL,             -- beginner, intermediate, advanced, medical_supervision
  appropriate_for   TEXT[],
  contraindicated_for TEXT[],                  -- Prominent: diabetes, eating disorders, pregnancy, etc.
  
  -- Circadian alignment
  optimal_eating_window_start TEXT,            -- e.g., "within 2h of wake"
  circadian_notes   TEXT,
  
  -- Breaking the fast
  breaking_protocol JSONB,                     -- [{step, food, reason, timing}]
  refeeding_protocol JSONB,                    -- For extended fasts
  
  -- Adaptation
  adaptation_plan   JSONB,                     -- [{week, protocol_modification, notes}]
  
  -- Cultural context
  cultural_traditions JSONB DEFAULT '[]',      -- [{tradition, practice, attribution}]
  
  -- Evidence
  evidence_tier     evidence_tier,
  sources           JSONB DEFAULT '[]',
  
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

-- ---------------------------------------------------------------------------
-- User Circadian Profiles
-- ---------------------------------------------------------------------------
CREATE TABLE user_circadian_profiles (
  id                          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id                     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- Chronotype data
  chronotype                  chronotype,
  sleep_onset_typical         TIME,             -- Usual sleep onset on free days
  wake_time_typical           TIME,             -- Usual wake time on free days
  mid_sleep_free_days         TIME,             -- Calculated: MSFsc
  social_jetlag_hours         DECIMAL(3,1),     -- Calculated: difference between work/free mid-sleep
  
  -- Calculated circadian windows (generated by Circadian Engine)
  circadian_phase_map         JSONB,            -- Full 24-hour map of physiological windows
  optimal_eating_window_start TIME,
  optimal_eating_window_end   TIME,
  optimal_autophagy_window    JSONB,            -- {start, end, peak}
  cortisol_awakening_peak     TIME,
  melatonin_onset_dim_light   TIME,
  
  -- User preferences
  current_fasting_protocol    UUID REFERENCES fasting_protocols(id),
  latitude                    DECIMAL(8,5),     -- For seasonal photoperiod adjustment
  
  is_active                   BOOLEAN DEFAULT TRUE,
  created_at                  TIMESTAMPTZ DEFAULT NOW(),
  updated_at                  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_circadian_profiles_user ON user_circadian_profiles(user_id);

-- ---------------------------------------------------------------------------
-- Vitality Protocol Syntheses (Integration Synthesizer output)
-- ---------------------------------------------------------------------------
CREATE TABLE vitality_syntheses (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id           UUID REFERENCES users(id) ON DELETE SET NULL,
  
  -- Input parameters
  input_chronotype  chronotype,
  input_goals       TEXT[],
  input_fasting_experience TEXT,
  input_dietary_preferences TEXT[],
  input_health_conditions TEXT[],
  
  -- Output: integrated 24-hour protocol
  hydration_schedule    JSONB,                 -- [{time, amount_ml, water_type, circadian_note}]
  fasting_window        JSONB,                 -- {start, end, protocol_type, circadian_justification}
  eating_window_guide   JSONB,                 -- {start, end, pral_targets, food_suggestions}
  autophagy_strategy    JSONB,                 -- {fasting_timing, compounds, exercise_timing}
  circadian_entrainment JSONB,                 -- {light_exposure, meal_timing, evening_wind_down}
  sleep_optimization    JSONB,                 -- {target_onset, pre_sleep_routine, environment}
  adaptation_plan       JSONB,                 -- [{week, modifications, milestones}]
  
  -- Safety
  safety_notes          TEXT,
  contraindication_flags JSONB DEFAULT '[]',
  
  -- Generation metadata
  tier                  INT DEFAULT 1,
  combination_hash      TEXT,
  generated_by          TEXT DEFAULT 'claude',
  
  created_at            TIMESTAMPTZ DEFAULT NOW(),
  updated_at            TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- SHARED USER TABLES (across all editions)
-- ============================================================================

-- ---------------------------------------------------------------------------
-- User Collections (save ingredients, syntheses, recipes across editions)
-- ---------------------------------------------------------------------------
CREATE TABLE user_collections (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id           UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name              TEXT NOT NULL,
  description       TEXT,
  edition           edition_type,              -- NULL = cross-edition collection
  is_public         BOOLEAN DEFAULT FALSE,
  share_slug        TEXT UNIQUE,
  
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_user_collections_user ON user_collections(user_id);

-- ---------------------------------------------------------------------------
-- Collection Items (polymorphic: ingredients, syntheses, recipes, etc.)
-- ---------------------------------------------------------------------------
CREATE TABLE collection_items (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  collection_id     UUID NOT NULL REFERENCES user_collections(id) ON DELETE CASCADE,
  
  -- Polymorphic reference
  item_type         TEXT NOT NULL,             -- 'ingredient' | 'herbal_synthesis' | 'cosmo_formulation' | 'vitality_synthesis' | 'recipe' | 'ritual' | 'article' | 'protocol'
  item_id           UUID NOT NULL,
  
  -- Organization
  position          INT DEFAULT 0,
  notes             TEXT,
  
  created_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_collection_items_collection ON collection_items(collection_id);

-- ---------------------------------------------------------------------------
-- User Fasting Logs (Vitality)
-- ---------------------------------------------------------------------------
CREATE TABLE user_fasting_logs (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id           UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  protocol_id       UUID REFERENCES fasting_protocols(id),
  fast_start        TIMESTAMPTZ NOT NULL,
  fast_end          TIMESTAMPTZ,               -- NULL if ongoing
  target_hours      INT,
  actual_hours      DECIMAL(5,1),              -- Calculated on completion
  
  -- Notes
  notes             TEXT,
  energy_level      INT CHECK (energy_level BETWEEN 1 AND 10),
  mental_clarity    INT CHECK (mental_clarity BETWEEN 1 AND 10),
  
  -- Break fast info
  break_fast_foods  JSONB,                     -- What they ate to break the fast
  
  created_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_fasting_logs_user ON user_fasting_logs(user_id);

-- ============================================================================
-- ROW LEVEL SECURITY POLICIES
-- ============================================================================

-- Enable RLS on all user-owned tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE collection_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_circadian_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_fasting_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE vitality_syntheses ENABLE ROW LEVEL SECURITY;

-- Users can only read/update their own profile
CREATE POLICY "Users can read own profile"
  ON users FOR SELECT
  USING (auth.uid() = auth_id);

CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  USING (auth.uid() = auth_id);

-- Collections: owner full access, public collections readable by all
CREATE POLICY "Users can manage own collections"
  ON user_collections FOR ALL
  USING (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

CREATE POLICY "Public collections are readable"
  ON user_collections FOR SELECT
  USING (is_public = TRUE);

-- Collection items: accessible through collection ownership
CREATE POLICY "Users can manage own collection items"
  ON collection_items FOR ALL
  USING (collection_id IN (
    SELECT id FROM user_collections 
    WHERE user_id = (SELECT id FROM users WHERE auth_id = auth.uid())
  ));

-- Circadian profiles: private to user
CREATE POLICY "Users can manage own circadian profiles"
  ON user_circadian_profiles FOR ALL
  USING (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

-- Fasting logs: private to user
CREATE POLICY "Users can manage own fasting logs"
  ON user_fasting_logs FOR ALL
  USING (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

-- Vitality syntheses: private to user
CREATE POLICY "Users can manage own vitality syntheses"
  ON vitality_syntheses FOR ALL
  USING (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

-- Public content tables: readable by all, writable by admin/contributor
ALTER TABLE ingredients ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Ingredients are publicly readable"
  ON ingredients FOR SELECT USING (TRUE);

ALTER TABLE herbal_syntheses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Herbal syntheses are publicly readable"
  ON herbal_syntheses FOR SELECT USING (TRUE);

ALTER TABLE cosmetology_formulations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Cosmetology formulations are publicly readable"
  ON cosmetology_formulations FOR SELECT USING (TRUE);

ALTER TABLE herbal_recipes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Recipes are publicly readable"
  ON herbal_recipes FOR SELECT USING (TRUE);

ALTER TABLE vitality_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Vitality entries are publicly readable"
  ON vitality_entries FOR SELECT USING (TRUE);

ALTER TABLE pral_foods ENABLE ROW LEVEL SECURITY;
CREATE POLICY "PRAL foods are publicly readable"
  ON pral_foods FOR SELECT USING (TRUE);

ALTER TABLE fasting_protocols ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Fasting protocols are publicly readable"
  ON fasting_protocols FOR SELECT USING (TRUE);

ALTER TABLE cosmetology_rituals ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Rituals are publicly readable"
  ON cosmetology_rituals FOR SELECT USING (TRUE);

ALTER TABLE ingredient_concerns ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Ingredient concerns are publicly readable"
  ON ingredient_concerns FOR SELECT USING (TRUE);

-- ============================================================================
-- HELPER FUNCTIONS
-- ============================================================================

-- Function to compute synthesis combination hash (sorted ingredient IDs → SHA256)
CREATE OR REPLACE FUNCTION compute_combination_hash(ingredient_ids UUID[])
RETURNS TEXT AS $$
BEGIN
  RETURN encode(
    digest(
      array_to_string(
        (SELECT array_agg(id ORDER BY id) FROM unnest(ingredient_ids) AS id),
        ','
      ),
      'sha256'
    ),
    'hex'
  );
END;
$$ LANGUAGE plpgsql IMMUTABLE;

-- Function to auto-update updated_at timestamps
CREATE OR REPLACE FUNCTION update_modified_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply auto-update triggers to all content tables
CREATE TRIGGER set_updated_at BEFORE UPDATE ON ingredients
  FOR EACH ROW EXECUTE FUNCTION update_modified_column();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON herbal_ingredient_data
  FOR EACH ROW EXECUTE FUNCTION update_modified_column();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON cosmetology_ingredient_data
  FOR EACH ROW EXECUTE FUNCTION update_modified_column();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON herbal_syntheses
  FOR EACH ROW EXECUTE FUNCTION update_modified_column();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON cosmetology_formulations
  FOR EACH ROW EXECUTE FUNCTION update_modified_column();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_modified_column();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON user_collections
  FOR EACH ROW EXECUTE FUNCTION update_modified_column();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON vitality_entries
  FOR EACH ROW EXECUTE FUNCTION update_modified_column();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON vitality_compounds
  FOR EACH ROW EXECUTE FUNCTION update_modified_column();

-- ============================================================================
-- CROSS-EDITION VIEW: Unified ingredient with all dimensions
-- ============================================================================

CREATE VIEW unified_ingredients AS
SELECT
  i.id,
  i.slug,
  i.name_common,
  i.name_scientific,
  i.category,
  i.description,
  i.ph_value,
  i.alkaline_rating,
  i.traditions,
  i.compounds,
  i.benefits,
  i.contraindications,
  i.artwork_url,
  i.editions,
  
  -- Herbal dimension
  h.nutrients AS herbal_nutrients,
  h.preparation_methods AS herbal_preparation_methods,
  
  -- Cosmetology dimension
  c.inci_name,
  c.comedogenic_rating,
  c.fatty_acid_profile,
  c.skin_types,
  c.hair_types,
  c.phase AS cosmo_phase,
  c.hlb_value,
  c.formulation_max_pct,
  c.concern_tags AS cosmo_concern_tags,
  c.allergens,
  c.certifications,
  
  -- Vitality dimension (via compound link)
  (SELECT jsonb_agg(jsonb_build_object(
    'compound_name', vc.compound_name,
    'autophagy_effect', vc.autophagy_effect,
    'fasting_compatible', vc.fasting_compatible,
    'evidence_quality', vc.evidence_quality
  )) FROM vitality_compounds vc WHERE vc.ingredient_id = i.id) AS vitality_compounds

FROM ingredients i
LEFT JOIN herbal_ingredient_data h ON h.ingredient_id = i.id
LEFT JOIN cosmetology_ingredient_data c ON c.ingredient_id = i.id;

-- ============================================================================
-- END OF SCHEMA
-- ============================================================================