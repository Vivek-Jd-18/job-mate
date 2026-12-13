# Post-Launch Operations & Maintenance — JobMate AI (Phase 16)

> **Current Status:** Application is built and verified locally (Phases 0–15 Stage A). Live production metrics will be populated once Stage B (Supabase, Admin, and Store releases) is executed by the user.

## 1. Production Health Monitoring
- **Mobile (`mobile/`):** Track startup errors, auth failures, resume upload errors, and API timeouts (via Sentry when configured). Never log passwords, OAuth tokens, or raw resume text.
- **Backend (`supabase/`):** Monitor Edge Function error rates, PostgreSQL slow queries, Storage bucket usage, and `admin_audit_logs`.
- **AI & External Integrations:** Track AI latency, invalid JSON responses, Gmail/Outlook OAuth refresh failures, and `jobs-ingest` sync status.

## 2. Privacy-Conscious Product Analytics
- **Tracked Events (Aggregate / Anonymized):** `registration_completed`, `profile_completed`, `resume_uploaded`, `resume_parsed`, `job_searched`, `job_saved`, `match_viewed`, `tailored_resume_generated`, `cover_letter_generated`, `application_status_updated`, `mock_interview_completed`.
- **Privacy Rule:** No PII, resume contents, or email bodies in analytics payloads.

## 3. AI Quality & Job Data Freshness
- **AI Evaluation:** Maintain a synthetic test suite verifying zero fabricated experience/skills in Resume Parsing, Customization, Cover Letters, and Mock Interview feedback.
- **Job Freshness:** Monitor `jobs.last_verified_at` and `jobs.expires_at`; mark expired listings accurately without deleting candidate `saved_jobs` or `job_applications`.

## 4. Security & Bug Triage
- **Recurring Checks:** Monthly RLS audit, secret scan (`grep` for `service_role` / API keys in client bundles), and OAuth scope review.
- **Bug Severity:** `Critical` (security/data loss/outage) → `High` (major feature down) → `Medium` (feature bug) → `Low` (minor UI). Fix with smallest safe patch + regression test.
