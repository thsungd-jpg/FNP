-- ============================================================================
-- Durable API key rate limiting
-- Stores request usage in the database so limits survive restarts and scale-out
-- ============================================================================

CREATE TABLE IF NOT EXISTS api_key_usage (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  api_key_id  uuid NOT NULL REFERENCES api_keys(id) ON DELETE CASCADE,
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_api_key_usage_key_created
  ON api_key_usage (api_key_id, created_at DESC);

ALTER TABLE api_key_usage ENABLE ROW LEVEL SECURITY;
