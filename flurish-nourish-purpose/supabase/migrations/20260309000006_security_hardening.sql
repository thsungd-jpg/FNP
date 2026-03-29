-- ============================================================================
-- Security hardening
-- 1. Enable RLS on previously uncovered public-schema tables
-- 2. Fix malformed owner/admin policies with explicit WITH CHECK clauses
-- ============================================================================

-- ---------------------------------------------------------------------------
-- Public content tables that were missing RLS entirely
-- ---------------------------------------------------------------------------
ALTER TABLE ingredient_synergies ENABLE ROW LEVEL SECURITY;
ALTER TABLE herbal_ingredient_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE cosmetology_ingredient_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE vitality_compounds ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS ingredient_synergies_read_public ON ingredient_synergies;
CREATE POLICY ingredient_synergies_read_public
  ON ingredient_synergies
  FOR SELECT
  USING (true);

DROP POLICY IF EXISTS herbal_ingredient_data_read_public ON herbal_ingredient_data;
CREATE POLICY herbal_ingredient_data_read_public
  ON herbal_ingredient_data
  FOR SELECT
  USING (true);

DROP POLICY IF EXISTS cosmetology_ingredient_data_read_public ON cosmetology_ingredient_data;
CREATE POLICY cosmetology_ingredient_data_read_public
  ON cosmetology_ingredient_data
  FOR SELECT
  USING (true);

DROP POLICY IF EXISTS vitality_compounds_read_public ON vitality_compounds;
CREATE POLICY vitality_compounds_read_public
  ON vitality_compounds
  FOR SELECT
  USING (true);

-- ---------------------------------------------------------------------------
-- Users table
-- ---------------------------------------------------------------------------
DROP POLICY IF EXISTS "Users can read own profile" ON users;
DROP POLICY IF EXISTS "Users can update own profile" ON users;
DROP POLICY IF EXISTS users_insert_own_profile ON users;

CREATE POLICY "Users can read own profile"
  ON users
  FOR SELECT
  USING (auth.uid() = auth_id);

CREATE POLICY users_insert_own_profile
  ON users
  FOR INSERT
  WITH CHECK (auth.uid() = auth_id);

CREATE POLICY "Users can update own profile"
  ON users
  FOR UPDATE
  USING (auth.uid() = auth_id)
  WITH CHECK (auth.uid() = auth_id);

-- ---------------------------------------------------------------------------
-- User collections
-- ---------------------------------------------------------------------------
DROP POLICY IF EXISTS "Users can manage own collections" ON user_collections;
DROP POLICY IF EXISTS "Public collections are readable" ON user_collections;
DROP POLICY IF EXISTS user_collections_owner_insert ON user_collections;
DROP POLICY IF EXISTS user_collections_owner_update ON user_collections;
DROP POLICY IF EXISTS user_collections_owner_delete ON user_collections;

CREATE POLICY "Public collections are readable"
  ON user_collections
  FOR SELECT
  USING (is_public = true);

CREATE POLICY user_collections_owner_select
  ON user_collections
  FOR SELECT
  USING (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

CREATE POLICY user_collections_owner_insert
  ON user_collections
  FOR INSERT
  WITH CHECK (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

CREATE POLICY user_collections_owner_update
  ON user_collections
  FOR UPDATE
  USING (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()))
  WITH CHECK (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

CREATE POLICY user_collections_owner_delete
  ON user_collections
  FOR DELETE
  USING (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

-- ---------------------------------------------------------------------------
-- Collection items
-- ---------------------------------------------------------------------------
DROP POLICY IF EXISTS "Users can manage own collection items" ON collection_items;
DROP POLICY IF EXISTS collection_items_owner_select ON collection_items;
DROP POLICY IF EXISTS collection_items_owner_insert ON collection_items;
DROP POLICY IF EXISTS collection_items_owner_update ON collection_items;
DROP POLICY IF EXISTS collection_items_owner_delete ON collection_items;

CREATE POLICY collection_items_owner_select
  ON collection_items
  FOR SELECT
  USING (
    collection_id IN (
      SELECT id FROM user_collections
      WHERE user_id = (SELECT id FROM users WHERE auth_id = auth.uid())
    )
  );

CREATE POLICY collection_items_owner_insert
  ON collection_items
  FOR INSERT
  WITH CHECK (
    collection_id IN (
      SELECT id FROM user_collections
      WHERE user_id = (SELECT id FROM users WHERE auth_id = auth.uid())
    )
  );

CREATE POLICY collection_items_owner_update
  ON collection_items
  FOR UPDATE
  USING (
    collection_id IN (
      SELECT id FROM user_collections
      WHERE user_id = (SELECT id FROM users WHERE auth_id = auth.uid())
    )
  )
  WITH CHECK (
    collection_id IN (
      SELECT id FROM user_collections
      WHERE user_id = (SELECT id FROM users WHERE auth_id = auth.uid())
    )
  );

CREATE POLICY collection_items_owner_delete
  ON collection_items
  FOR DELETE
  USING (
    collection_id IN (
      SELECT id FROM user_collections
      WHERE user_id = (SELECT id FROM users WHERE auth_id = auth.uid())
    )
  );

-- ---------------------------------------------------------------------------
-- Other user-owned tables
-- ---------------------------------------------------------------------------
DROP POLICY IF EXISTS "Users can manage own circadian profiles" ON user_circadian_profiles;
DROP POLICY IF EXISTS user_circadian_profiles_owner_insert ON user_circadian_profiles;
DROP POLICY IF EXISTS user_circadian_profiles_owner_update ON user_circadian_profiles;
DROP POLICY IF EXISTS user_circadian_profiles_owner_delete ON user_circadian_profiles;

CREATE POLICY user_circadian_profiles_owner_select
  ON user_circadian_profiles
  FOR SELECT
  USING (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

CREATE POLICY user_circadian_profiles_owner_insert
  ON user_circadian_profiles
  FOR INSERT
  WITH CHECK (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

CREATE POLICY user_circadian_profiles_owner_update
  ON user_circadian_profiles
  FOR UPDATE
  USING (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()))
  WITH CHECK (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

CREATE POLICY user_circadian_profiles_owner_delete
  ON user_circadian_profiles
  FOR DELETE
  USING (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

DROP POLICY IF EXISTS "Users can manage own fasting logs" ON user_fasting_logs;
DROP POLICY IF EXISTS user_fasting_logs_owner_insert ON user_fasting_logs;
DROP POLICY IF EXISTS user_fasting_logs_owner_update ON user_fasting_logs;
DROP POLICY IF EXISTS user_fasting_logs_owner_delete ON user_fasting_logs;

CREATE POLICY user_fasting_logs_owner_select
  ON user_fasting_logs
  FOR SELECT
  USING (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

CREATE POLICY user_fasting_logs_owner_insert
  ON user_fasting_logs
  FOR INSERT
  WITH CHECK (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

CREATE POLICY user_fasting_logs_owner_update
  ON user_fasting_logs
  FOR UPDATE
  USING (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()))
  WITH CHECK (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

CREATE POLICY user_fasting_logs_owner_delete
  ON user_fasting_logs
  FOR DELETE
  USING (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

DROP POLICY IF EXISTS "Users can manage own vitality syntheses" ON vitality_syntheses;
DROP POLICY IF EXISTS vitality_syntheses_owner_insert ON vitality_syntheses;
DROP POLICY IF EXISTS vitality_syntheses_owner_update ON vitality_syntheses;
DROP POLICY IF EXISTS vitality_syntheses_owner_delete ON vitality_syntheses;

CREATE POLICY vitality_syntheses_owner_select
  ON vitality_syntheses
  FOR SELECT
  USING (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

CREATE POLICY vitality_syntheses_owner_insert
  ON vitality_syntheses
  FOR INSERT
  WITH CHECK (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

CREATE POLICY vitality_syntheses_owner_update
  ON vitality_syntheses
  FOR UPDATE
  USING (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()))
  WITH CHECK (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

CREATE POLICY vitality_syntheses_owner_delete
  ON vitality_syntheses
  FOR DELETE
  USING (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

-- ---------------------------------------------------------------------------
-- API keys
-- ---------------------------------------------------------------------------
DROP POLICY IF EXISTS api_keys_owner ON api_keys;
DROP POLICY IF EXISTS api_keys_owner_select ON api_keys;
DROP POLICY IF EXISTS api_keys_owner_insert ON api_keys;
DROP POLICY IF EXISTS api_keys_owner_update ON api_keys;
DROP POLICY IF EXISTS api_keys_owner_delete ON api_keys;

CREATE POLICY api_keys_owner_select
  ON api_keys
  FOR SELECT
  USING (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

CREATE POLICY api_keys_owner_insert
  ON api_keys
  FOR INSERT
  WITH CHECK (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

CREATE POLICY api_keys_owner_update
  ON api_keys
  FOR UPDATE
  USING (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()))
  WITH CHECK (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

CREATE POLICY api_keys_owner_delete
  ON api_keys
  FOR DELETE
  USING (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

-- ---------------------------------------------------------------------------
-- Community submissions
-- ---------------------------------------------------------------------------
DROP POLICY IF EXISTS submissions_owner_read ON community_submissions;
DROP POLICY IF EXISTS submissions_owner_insert ON community_submissions;
DROP POLICY IF EXISTS submissions_owner_update ON community_submissions;
DROP POLICY IF EXISTS submissions_admin ON community_submissions;

CREATE POLICY submissions_owner_read
  ON community_submissions
  FOR SELECT
  USING (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

CREATE POLICY submissions_owner_insert
  ON community_submissions
  FOR INSERT
  WITH CHECK (user_id = (SELECT id FROM users WHERE auth_id = auth.uid()));

CREATE POLICY submissions_owner_update
  ON community_submissions
  FOR UPDATE
  USING (
    user_id = (SELECT id FROM users WHERE auth_id = auth.uid())
    AND status IN ('pending', 'revision_requested')
  )
  WITH CHECK (
    user_id = (SELECT id FROM users WHERE auth_id = auth.uid())
    AND status IN ('pending', 'revision_requested')
  );

CREATE POLICY submissions_admin
  ON community_submissions
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.auth_id = auth.uid()
        AND users.role IN ('admin', 'practitioner')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.auth_id = auth.uid()
        AND users.role IN ('admin', 'practitioner')
    )
  );