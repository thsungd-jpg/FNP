-- Sprint 12: Subscription & billing columns on users table
-- Also adds API keys table and community submissions table

-- Subscription columns
ALTER TABLE users
  ADD COLUMN IF NOT EXISTS stripe_customer_id   text UNIQUE,
  ADD COLUMN IF NOT EXISTS stripe_subscription_id text UNIQUE,
  ADD COLUMN IF NOT EXISTS subscription_status  text DEFAULT 'inactive',
  ADD COLUMN IF NOT EXISTS subscription_price_id text,
  ADD COLUMN IF NOT EXISTS subscription_current_period_end timestamptz;

CREATE INDEX IF NOT EXISTS idx_users_stripe_customer
  ON users (stripe_customer_id) WHERE stripe_customer_id IS NOT NULL;

-- API keys table (S12-03)
CREATE TABLE IF NOT EXISTS api_keys (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  key_hash     text NOT NULL UNIQUE,
  key_prefix   text NOT NULL,            -- first 8 chars for display
  name         text NOT NULL DEFAULT 'Default',
  tier         text NOT NULL DEFAULT 'developer' CHECK (tier IN ('developer', 'researcher')),
  rate_limit   int  NOT NULL DEFAULT 100, -- requests per hour
  is_active    boolean NOT NULL DEFAULT true,
  last_used_at timestamptz,
  created_at   timestamptz NOT NULL DEFAULT now(),
  expires_at   timestamptz
);

CREATE INDEX IF NOT EXISTS idx_api_keys_user   ON api_keys (user_id);
CREATE INDEX IF NOT EXISTS idx_api_keys_hash   ON api_keys (key_hash) WHERE is_active = true;

ALTER TABLE api_keys ENABLE ROW LEVEL SECURITY;
CREATE POLICY api_keys_owner ON api_keys
  FOR ALL USING (user_id = auth.uid());

-- Community submissions table (S12-04)
CREATE TABLE IF NOT EXISTS community_submissions (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  submission_type text NOT NULL CHECK (submission_type IN (
    'ingredient', 'recipe', 'ritual', 'protocol', 'article', 'correction'
  )),
  edition         text NOT NULL CHECK (edition IN ('herbal', 'cosmetology', 'vitality')),
  title           text NOT NULL,
  content         jsonb NOT NULL DEFAULT '{}',
  status          text NOT NULL DEFAULT 'pending' CHECK (status IN (
    'pending', 'in_review', 'revision_requested', 'approved', 'rejected', 'published'
  )),
  reviewer_id     uuid REFERENCES users(id),
  reviewer_notes  text,
  sources         jsonb DEFAULT '[]',
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_submissions_user   ON community_submissions (user_id);
CREATE INDEX IF NOT EXISTS idx_submissions_status ON community_submissions (status);
CREATE INDEX IF NOT EXISTS idx_submissions_type   ON community_submissions (submission_type, edition);

ALTER TABLE community_submissions ENABLE ROW LEVEL SECURITY;

-- Users can read their own submissions
CREATE POLICY submissions_owner_read ON community_submissions
  FOR SELECT USING (user_id = auth.uid());

-- Users can insert their own submissions
CREATE POLICY submissions_owner_insert ON community_submissions
  FOR INSERT WITH CHECK (user_id = auth.uid());

-- Users can update their own pending/revision_requested submissions
CREATE POLICY submissions_owner_update ON community_submissions
  FOR UPDATE USING (
    user_id = auth.uid()
    AND status IN ('pending', 'revision_requested')
  );

-- Admins/reviewers can read and update all submissions
CREATE POLICY submissions_admin ON community_submissions
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role IN ('admin', 'practitioner')
    )
  );

-- Contributor attribution table
CREATE TABLE IF NOT EXISTS contributor_attributions (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id   uuid NOT NULL REFERENCES community_submissions(id) ON DELETE CASCADE,
  user_id         uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_type       text NOT NULL,
  item_id         uuid NOT NULL,
  attribution_note text,
  created_at      timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_attributions_user ON contributor_attributions (user_id);
ALTER TABLE contributor_attributions ENABLE ROW LEVEL SECURITY;
CREATE POLICY attributions_read ON contributor_attributions
  FOR SELECT USING (true); -- public read for contributor credit
