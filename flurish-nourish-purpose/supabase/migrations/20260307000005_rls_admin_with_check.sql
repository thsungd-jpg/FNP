-- ============================================================================
-- Migration: Fix RLS admin policy with WITH CHECK clause
-- Audit fix — ensures admin mutations also require auth
-- ============================================================================

-- Drop the existing overly-permissive admin policy
DROP POLICY IF EXISTS "Only admins can manage what-if articles" ON what_if_articles;

-- Recreate with explicit WITH CHECK to guard both reads and writes
CREATE POLICY "Only admins can manage what-if articles"
  ON what_if_articles
  FOR ALL
  USING (
    auth.uid() IS NOT NULL
    AND EXISTS (
      SELECT 1 FROM users
      WHERE users.auth_id = auth.uid()
        AND users.role = 'admin'
    )
  )
  WITH CHECK (
    auth.uid() IS NOT NULL
    AND EXISTS (
      SELECT 1 FROM users
      WHERE users.auth_id = auth.uid()
        AND users.role = 'admin'
    )
  );
