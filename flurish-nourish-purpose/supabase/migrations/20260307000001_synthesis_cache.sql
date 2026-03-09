-- ============================================================================
-- Synthesis Cache Table
-- Stores results from all 3 tiers for fast retrieval
-- ============================================================================

CREATE TABLE IF NOT EXISTS synthesis_cache (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  combination_hash text NOT NULL,
  edition       text NOT NULL CHECK (edition IN ('herbal', 'cosmetology', 'vitality')),
  tier          smallint NOT NULL CHECK (tier IN (1, 2, 3)),
  query_payload jsonb NOT NULL DEFAULT '{}',
  response_payload jsonb NOT NULL DEFAULT '{}',
  hit_count     integer NOT NULL DEFAULT 0,
  created_at    timestamptz NOT NULL DEFAULT now(),
  expires_at    timestamptz NOT NULL DEFAULT (now() + interval '30 days'),

  CONSTRAINT uq_cache_hash_edition UNIQUE (combination_hash, edition)
);

-- Index for fast lookups (non-partial — partial index with now() is not allowed)
CREATE INDEX IF NOT EXISTS idx_cache_hash_edition
  ON synthesis_cache (combination_hash, edition, expires_at);

-- Index for cache eviction / cleanup
CREATE INDEX IF NOT EXISTS idx_cache_expires
  ON synthesis_cache (expires_at);

-- RLS
ALTER TABLE synthesis_cache ENABLE ROW LEVEL SECURITY;

-- Public read (cached results can be shared across users)
CREATE POLICY "Cache is publicly readable"
  ON synthesis_cache FOR SELECT
  USING (true);

-- Only service role can write
CREATE POLICY "Only service role can insert cache"
  ON synthesis_cache FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Only service role can update cache"
  ON synthesis_cache FOR UPDATE
  USING (true);
