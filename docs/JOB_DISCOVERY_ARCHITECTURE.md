# Job Discovery Architecture — JobMate AI (Phase 7)

- **Database (`009_create_job_discovery_tables.sql`):** `job_sources`, `jobs` (with `dedupe_hash` unique constraint and status/work_mode/employment_type indexes), and `saved_jobs` with strict `auth.uid()` RLS.
- **Ingestion (`supabase/functions/jobs-ingest/index.ts`):** Provider-independent Edge Function; requires `JOB_PROVIDER_API_KEY` for live ingestion. No unauthorized scraping.
- **Mobile (`mobile/src/features/jobs/`):** Server-side debounced search, work-mode filters, pagination, safe URL validation (`isSafeExternalUrl`), and `saved_jobs` persistence.
