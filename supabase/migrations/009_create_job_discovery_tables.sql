-- 009_create_job_discovery_tables.sql
-- Phase 7: Job Sources, Jobs (with FTS + Deduplication), and Saved Jobs

CREATE TABLE IF NOT EXISTS public.job_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_name TEXT NOT NULL UNIQUE,
  provider_type TEXT NOT NULL CHECK (provider_type IN ('api', 'feed', 'employer', 'partner', 'fixture')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id UUID REFERENCES public.job_sources(id) ON DELETE SET NULL,
  external_job_id TEXT,
  dedupe_hash TEXT UNIQUE,
  title TEXT NOT NULL,
  company_name TEXT NOT NULL,
  company_logo_url TEXT,
  description TEXT NOT NULL DEFAULT '',
  responsibilities TEXT,
  requirements TEXT,
  skills TEXT[] NOT NULL DEFAULT '{}',
  category TEXT,
  industry TEXT,
  location_city TEXT,
  location_state TEXT,
  location_country TEXT DEFAULT 'India',
  is_remote BOOLEAN NOT NULL DEFAULT FALSE,
  work_mode TEXT NOT NULL DEFAULT 'onsite' CHECK (work_mode IN ('remote', 'hybrid', 'onsite')),
  employment_type TEXT NOT NULL DEFAULT 'full_time' CHECK (employment_type IN ('full_time', 'part_time', 'internship', 'contract', 'freelance')),
  experience_level TEXT DEFAULT 'mid_level',
  salary_min NUMERIC,
  salary_max NUMERIC,
  salary_currency TEXT DEFAULT 'INR',
  salary_period TEXT DEFAULT 'yearly',
  application_url TEXT NOT NULL,
  original_source_url TEXT,
  published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ,
  last_verified_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'expired', 'unavailable')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.saved_jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  job_id UUID NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  notes TEXT,
  saved_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, job_id)
);

CREATE INDEX IF NOT EXISTS idx_jobs_status_published ON public.jobs(status, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_jobs_work_mode ON public.jobs(work_mode);
CREATE INDEX IF NOT EXISTS idx_jobs_employment_type ON public.jobs(employment_type);
CREATE INDEX IF NOT EXISTS idx_saved_jobs_user_id ON public.saved_jobs(user_id);

-- RLS
ALTER TABLE public.job_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_jobs ENABLE ROW LEVEL SECURITY;

-- Authenticated users can read active jobs; only service_role can insert/update/delete jobs
CREATE POLICY "Authenticated users read jobs"
  ON public.jobs FOR SELECT
  TO authenticated
  USING (status = 'active');

CREATE POLICY "Users select own saved_jobs"
  ON public.saved_jobs FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users insert own saved_jobs"
  ON public.saved_jobs FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users delete own saved_jobs"
  ON public.saved_jobs FOR DELETE USING (auth.uid() = user_id);
