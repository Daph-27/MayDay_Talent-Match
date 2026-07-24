-- ============================================================================
-- RADIX TALENT MATCH — CANDIDATE PROFILE BUILDER & TALENT CHECK SCHEMA
-- ============================================================================

-- Enable UUID extension if not enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ----------------------------------------------------------------------------
-- 1. PROFILES TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT,
  email TEXT,
  phone TEXT,
  location TEXT,
  education TEXT,
  cgpa TEXT,
  graduation_year TEXT,
  links JSONB DEFAULT '{"github":"","linkedin":"","portfolio":""}'::jsonb,
  soft_skills JSONB DEFAULT '[]'::jsonb,
  languages_spoken JSONB DEFAULT '[]'::jsonb,
  achievements JSONB DEFAULT '[]'::jsonb,
  preferred_roles JSONB DEFAULT '[]'::jsonb,
  cv_file TEXT,
  profile_completeness NUMERIC DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 2. CANDIDATE SKILLS TABLE (Normalized)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.candidate_skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  skill_name TEXT NOT NULL,
  category_code TEXT NOT NULL,
  evidence TEXT,
  confidence TEXT,
  proficiency_level INT DEFAULT 1,
  years_experience NUMERIC DEFAULT 0,
  source TEXT DEFAULT 'Manual',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 3. CANDIDATE PROJECTS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.candidate_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  technologies_used JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 4. CANDIDATE HACKATHONS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.candidate_hackathons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  hackathon_name TEXT NOT NULL,
  result TEXT NOT NULL, -- Winner, Finalist, Participant
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 5. CANDIDATE INTERNSHIPS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.candidate_internships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  role TEXT NOT NULL,
  organization TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 6. CANDIDATE CERTIFICATIONS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.candidate_certifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  certification_name TEXT NOT NULL,
  issuer TEXT NOT NULL,
  year TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 7. TALENT CHECKS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.talent_checks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  company_name TEXT DEFAULT 'General Readiness',
  overall_score NUMERIC DEFAULT 0,
  technical_score NUMERIC DEFAULT 0,
  communication_score NUMERIC DEFAULT 0,
  aptitude_score NUMERIC DEFAULT 0,
  leadership_score NUMERIC DEFAULT 0,
  recommendations JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  CONSTRAINT talent_checks_user_id_key UNIQUE (user_id)
);

-- ----------------------------------------------------------------------------
-- 8. ACTIVITIES TABLE (Log events)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  activity_type TEXT,
  activity_message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 9. ROW LEVEL SECURITY (RLS) POLICIES
-- ----------------------------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.candidate_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.candidate_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.candidate_hackathons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.candidate_internships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.candidate_certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.talent_checks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activities ENABLE ROW LEVEL SECURITY;

-- Allow authenticated and anon users to manage profiles (for dev/production simplicity)
CREATE POLICY "Public Profiles Access" ON public.profiles FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public Skills Access" ON public.candidate_skills FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public Projects Access" ON public.candidate_projects FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public Hackathons Access" ON public.candidate_hackathons FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public Internships Access" ON public.candidate_internships FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public Certifications Access" ON public.candidate_certifications FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public Talent Checks Access" ON public.talent_checks FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public Activities Access" ON public.activities FOR ALL USING (true) WITH CHECK (true);
