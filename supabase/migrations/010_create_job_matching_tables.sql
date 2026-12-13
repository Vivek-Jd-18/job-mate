-- 010_create_job_matching_tables.sql
-- Phase 8: Job Match Results & Dismissed Recommendations

CREATE TABLE IF NOT EXISTS public.job_match_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  job_id UUID NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  compatibility_score NUMERIC(5,2) NOT NULL CHECK (compatibility_score >= 0 AND compatibility_score <= 100),
  score_breakdown JSONB NOT NULL DEFAULT '{}'::jsonb,
  explanation JSONB NOT NULL DEFAULT '{}'::jsonb,
  matching_skills TEXT[] NOT NULL DEFAULT '{}',
  missing_required_skills TEXT[] NOT NULL DEFAULT '{}',
  algorithm_version TEXT NOT NULL DEFAULT '1.0.0',
  calculated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, job_id)
);

CREATE TABLE IF NOT EXISTS public.dismissed_job_recommendations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  job_id UUID NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  dismissed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, job_id)
);

CREATE INDEX IF NOT EXISTS idx_job_match_results_user_score ON public.job_match_results(user_id, compatibility_score DESC);
CREATE INDEX IF NOT EXISTS idx_dismissed_recs_user ON public.dismissed_job_recommendations(user_id);

ALTER TABLE public.job_match_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dismissed_job_recommendations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users select own job_match_results" ON public.job_match_results FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users insert own job_match_results" ON public.job_match_results FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own job_match_results" ON public.job_match_results FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users delete own job_match_results" ON public.job_match_results FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users select own dismissed_recs" ON public.dismissed_job_recommendations FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users insert own dismissed_recs" ON public.dismissed_job_recommendations FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users delete own dismissed_recs" ON public.dismissed_job_recommendations FOR DELETE USING (auth.uid() = user_id);
