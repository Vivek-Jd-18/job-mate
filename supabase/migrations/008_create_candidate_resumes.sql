-- 008_create_candidate_resumes.sql
-- Phase 6: AI Resume Builder & ATS-Friendly Resume Templates

CREATE TABLE IF NOT EXISTS public.candidate_resumes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  resume_name TEXT NOT NULL,
  template_id TEXT NOT NULL DEFAULT 'minimal-ats',
  resume_type TEXT NOT NULL DEFAULT 'general',
  resume_data JSONB NOT NULL DEFAULT '{}'::jsonb,
  section_order TEXT[] NOT NULL DEFAULT ARRAY['summary', 'experience', 'education', 'skills', 'projects', 'certifications', 'languages'],
  visibility_settings JSONB NOT NULL DEFAULT '{}'::jsonb,
  version INTEGER NOT NULL DEFAULT 1,
  is_primary BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_candidate_resumes_user_id ON public.candidate_resumes(user_id);

ALTER TABLE public.candidate_resumes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users select own candidate_resumes"
  ON public.candidate_resumes FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users insert own candidate_resumes"
  ON public.candidate_resumes FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users update own candidate_resumes"
  ON public.candidate_resumes FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users delete own candidate_resumes"
  ON public.candidate_resumes FOR DELETE USING (auth.uid() = user_id);
