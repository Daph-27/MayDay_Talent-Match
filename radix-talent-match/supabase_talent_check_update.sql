-- ============================================================================
-- RADIX TALENT MATCH — TALENT CHECK SCHEMA IMPROVEMENTS
-- ============================================================================

-- Alter table talent_checks to support extended readiness metrics
ALTER TABLE public.talent_checks 
  ADD COLUMN IF NOT EXISTS experience_score NUMERIC DEFAULT 0,
  ADD COLUMN IF NOT EXISTS project_score NUMERIC DEFAULT 0,
  ADD COLUMN IF NOT EXISTS certification_score NUMERIC DEFAULT 0,
  ADD COLUMN IF NOT EXISTS hackathon_score NUMERIC DEFAULT 0,
  ADD COLUMN IF NOT EXISTS soft_skill_score NUMERIC DEFAULT 0,
  ADD COLUMN IF NOT EXISTS profile_completion_score NUMERIC DEFAULT 0,
  ADD COLUMN IF NOT EXISTS career_readiness JSONB DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS learning_roadmap JSONB DEFAULT '{"high": [], "medium": [], "low": []}'::jsonb,
  ADD COLUMN IF NOT EXISTS strengths JSONB DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS weaknesses JSONB DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS missing_skills JSONB DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS analysis_version TEXT DEFAULT '1.0.0',
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();

-- Enable RLS for talent_checks table
ALTER TABLE public.talent_checks ENABLE ROW LEVEL SECURITY;

-- Policy (Ensure policy exists, drop existing if name conflicts)
DROP POLICY IF EXISTS "Public Talent Checks Access" ON public.talent_checks;
CREATE POLICY "Public Talent Checks Access" ON public.talent_checks FOR ALL USING (true) WITH CHECK (true);
