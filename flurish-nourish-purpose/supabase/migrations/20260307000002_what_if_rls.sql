-- ============================================================================
-- Migration: Enable RLS on what_if_articles
-- Sprint 4 — S4-01
-- ============================================================================

ALTER TABLE what_if_articles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "What-If articles are publicly readable"
  ON what_if_articles
  FOR SELECT
  USING (TRUE);

CREATE POLICY "Only admins can manage what-if articles"
  ON what_if_articles
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.auth_id = auth.uid()
        AND users.role = 'admin'
    )
  );
