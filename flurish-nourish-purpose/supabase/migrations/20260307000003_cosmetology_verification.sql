-- ============================================================================
-- S5-01: Cosmetology Schema Verification & Incremental Enhancements
-- Date: 2026-03-07
-- 
-- The core cosmetology_ingredient_data table was created in the unified
-- schema (20260307000000). This migration adds:
--   1. pronunciation column for INCI phonetic guide (S5-02 requirement)
--   2. Additional GIN indexes on allergens and certifications arrays
--   3. Full-text search index on INCI names
--   4. Composite index for common query patterns
-- ============================================================================

-- Add pronunciation column for INCI phonetic guide
ALTER TABLE cosmetology_ingredient_data
  ADD COLUMN IF NOT EXISTS pronunciation TEXT;

-- Additional GIN indexes for array-based faceted search
CREATE INDEX IF NOT EXISTS idx_cosmo_allergens ON cosmetology_ingredient_data USING GIN(allergens);
CREATE INDEX IF NOT EXISTS idx_cosmo_certifications ON cosmetology_ingredient_data USING GIN(certifications);
CREATE INDEX IF NOT EXISTS idx_cosmo_preservation ON cosmetology_ingredient_data USING GIN(preservation_compatible);
CREATE INDEX IF NOT EXISTS idx_cosmo_trade_names ON cosmetology_ingredient_data USING GIN(trade_names);

-- Enable trigram extension for fuzzy INCI search (must be created before the index)
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Full-text search on INCI name and trade names (for search autocomplete)
CREATE INDEX IF NOT EXISTS idx_cosmo_inci_trgm ON cosmetology_ingredient_data
  USING GIN(inci_name gin_trgm_ops);

-- Composite index for common filtering patterns:
-- comedogenic_rating + phase (common in formulation queries)
CREATE INDEX IF NOT EXISTS idx_cosmo_comedogenic_phase
  ON cosmetology_ingredient_data(comedogenic_rating, phase);

-- Verify cosmetology-specific RLS policies exist (idempotent)
DO $$
BEGIN
  -- Ensure read-public policy exists on cosmetology_ingredient_data
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE tablename = 'cosmetology_ingredient_data'
    AND policyname = 'cosmetology_ingredient_data_read_public'
  ) THEN
    EXECUTE 'CREATE POLICY cosmetology_ingredient_data_read_public ON cosmetology_ingredient_data FOR SELECT USING (true)';
  END IF;
END;
$$;
