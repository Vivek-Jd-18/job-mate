# Database Schema — JobMate AI (Planning Only)

> **Note:** No SQL migrations are executed in Phase 0. This document defines the planned PostgreSQL schema for Supabase.

## 1. Design Principles
- **UUID Primary Keys** (`gen_random_uuid()`) across all tables.
- **Separation of Identity & Profile:** `auth.users` (managed by Supabase Auth) is separated from `candidate_profiles`.
- **Verified vs. Extracted Data:** AI-extracted resume data is stored in `resume_extraction_results` and only promoted to `candidate_profiles` after candidate confirmation.
- **Row Level Security (RLS):** Enabled on all user-owned tables (`auth.uid() = user_id`).

---

## 2. Entity-Relationship Diagram

```mermaid
erDiagram
    AUTH_USERS ||--o| CANDIDATE_PROFILES : has
    CANDIDATE_PROFILES ||--o| CANDIDATE_PREFERENCES : has
    CANDIDATE_PROFILES ||--o{ CANDIDATE_SKILLS : has
    CANDIDATE_PROFILES ||--o{ EDUCATION : has
    CANDIDATE_PROFILES ||--o{ WORK_EXPERIENCE : has
    CANDIDATE_PROFILES ||--o{ RESUMES : owns
    RESUMES ||--o{ RESUME_VERSIONS : has
    RESUMES ||--o{ RESUME_PARSING_JOBS : triggers
    JOB_SOURCES ||--o{ JOBS : provides
    COMPANIES ||--o{ JOBS : posts
    JOBS ||--o{ JOB_MATCHES : evaluated_for
    CANDIDATE_PROFILES ||--o{ JOB_MATCHES : receives
    CANDIDATE_PROFILES ||--o{ APPLICATIONS : submits
    JOBS ||--o{ APPLICATIONS : targets
    APPLICATIONS ||--o{ APPLICATION_EVENTS : logs
    APPLICATIONS ||--o{ INTERVIEWS : schedules
    CANDIDATE_PROFILES ||--o{ CONNECTED_ACCOUNTS : links
```

---

## 3. Complete Table Catalogue (36 Tables)

### A. User & Candidate Profile (9 Tables)
1. `candidate_profiles`: `id` (UUID, PK), `user_id` (UUID, FK -> `auth.users`, unique), `full_name`, `phone`, `location`, `headline`, `summary`, `experience_level` (`fresher` | `experienced`), `notice_period_days`, `completion_score`, `created_at`, `updated_at`.
2. `candidate_preferences`: `id`, `user_id` (FK), `preferred_roles` (text[]), `preferred_locations` (text[]), `work_modes` (text[]), `min_salary`, `max_salary`, `currency` (default `'INR'`), `employment_types` (text[]).
3. `candidate_skills`: `id`, `user_id` (FK), `skill_name`, `proficiency`, `years_experience`, `is_verified`.
4. `education`: `id`, `user_id` (FK), `institution`, `degree`, `field_of_study`, `start_date`, `end_date`, `grade`.
5. `work_experience`: `id`, `user_id` (FK), `company_name`, `job_title`, `location`, `start_date`, `end_date`, `is_current`, `description`.
6. `certifications`: `id`, `user_id` (FK), `name`, `issuer`, `issue_date`, `expiry_date`, `credential_url`.
7. `projects`: `id`, `user_id` (FK), `title`, `description`, `tech_stack` (text[]), `project_url`.
8. `candidate_languages`: `id`, `user_id` (FK), `language`, `proficiency`.
9. `candidate_links`: `id`, `user_id` (FK), `platform` (`linkedin` | `github` | `portfolio` | `other`), `url`.

### B. Resume Management (5 Tables)
10. `resumes`: `id`, `user_id` (FK), `title`, `original_file_path`, `file_type` (`pdf` | `docx` | `doc`), `file_size_bytes`, `is_primary`, `created_at`.
11. `resume_versions`: `id`, `resume_id` (FK), `user_id` (FK), `version_number`, `template_id`, `structured_content` (jsonb), `exported_pdf_path`, `created_at`.
12. `resume_sections`: `id`, `resume_version_id` (FK), `section_type`, `content` (jsonb), `sort_order`.
13. `resume_parsing_jobs`: `id`, `resume_id` (FK), `user_id` (FK), `status` (`pending` | `processing` | `completed` | `failed`), `ocr_used` (boolean), `error_message`, `created_at`.
14. `resume_extraction_results`: `id`, `parsing_job_id` (FK), `user_id` (FK), `extracted_json` (jsonb), `confidence_scores` (jsonb), `is_confirmed_by_user` (boolean).

### C. Jobs & Discovery (7 Tables)
15. `job_sources`: `id`, `name`, `source_type` (`api` | `feed` | `employer` | `partner`), `is_active`, `last_synced_at`.
16. `companies`: `id`, `name`, `website`, `logo_url`, `industry`, `location`.
17. `jobs`: `id`, `source_id` (FK), `external_source_id`, `company_id` (FK), `title`, `description`, `location`, `work_mode`, `min_salary`, `max_salary`, `currency`, `min_experience_years`, `max_experience_years`, `apply_url`, `dedupe_hash` (unique), `posted_at`, `expires_at`, `last_verified_at`, `status` (`active` | `expired` | `moderated`).
18. `job_skills`: `id`, `job_id` (FK), `skill_name`, `is_mandatory`.
19. `job_categories`: `id`, `name`, `slug`.
20. `saved_jobs`: `id`, `user_id` (FK), `job_id` (FK), `created_at` (unique `(user_id, job_id)`).
21. `hidden_jobs`: `id`, `user_id` (FK), `job_id` (FK), `reason`, `created_at`.

### D. AI Job Matching (3 Tables)
22. `job_matches`: `id`, `user_id` (FK), `job_id` (FK), `overall_score` (numeric 0–100), `missing_skills` (text[]), `explanation_summary`, `calculated_at`.
23. `job_match_factors`: `id`, `match_id` (FK), `factor_name` (`skills` | `experience` | `education` | `role` | `location` | `salary`), `score`, `weight`, `explanation`.
24. `matching_feedback`: `id`, `user_id` (FK), `job_id` (FK), `is_relevant` (boolean), `feedback_note`, `created_at`.

### E. Applications & Tracking (7 Tables)
25. `applications`: `id`, `user_id` (FK), `job_id` (FK), `status` (`draft` | `approved` | `submitted` | `interviewing` | `offered` | `rejected` | `withdrawn`), `status_source` (`candidate_reported` | `externally_confirmed`), `applied_at`, `updated_at`.
26. `application_documents`: `id`, `application_id` (FK), `resume_version_id` (FK), `cover_letter_text`.
27. `application_messages`: `id`, `application_id` (FK), `channel` (`email` | `whatsapp` | `linkedin`), `subject`, `body`, `candidate_approved` (boolean), `approved_at`, `sent_at`, `external_message_id`.
28. `application_events`: `id`, `application_id` (FK), `event_type`, `description`, `created_at`.
29. `application_notes`: `id`, `application_id` (FK), `note_text`, `created_at`.
30. `interviews`: `id`, `application_id` (FK), `round_name`, `scheduled_at`, `mode`, `meeting_link`, `notes`, `status`.
31. `recruiters`: `id`, `user_id` (FK), `company_id` (FK), `name`, `email`, `phone`, `linkedin_url`.

### F. AI & Integrations (4 Tables)
32. `ai_generations`: `id`, `user_id` (FK), `generation_type`, `provider`, `model`, `prompt_version`, `input_tokens`, `output_tokens`, `estimated_cost_usd`, `status`, `created_at`.
33. `connected_accounts`: `id`, `user_id` (FK), `provider` (`google` | `microsoft`), `email_address`, `encrypted_access_token`, `encrypted_refresh_token`, `expires_at`, `scopes` (text[]). *(RLS: No client SELECT on token columns; Edge Functions only).*
34. `notification_preferences`: `id`, `user_id` (FK), `job_alerts`, `interview_reminders`, `followup_reminders`, `push_token`.
35. `notification_history`: `id`, `user_id` (FK), `title`, `body`, `type`, `is_read`, `sent_at`.

### G. Administration & Compliance (5 Tables — Summary)
36. `admin_users`, `admin_roles`, `admin_permissions`, `audit_logs`, `support_requests`, `user_consents`.

---

## 4. Indexing, RLS & Retention Strategy
- **Indexes:** B-tree on all `user_id` foreign keys, `jobs(status, expires_at)`, `jobs(dedupe_hash)`, GIN index on `jobs` full-text search & `candidate_preferences.preferred_roles`.
- **RLS:** Every candidate table enforces `USING (auth.uid() = user_id)`. `jobs` and `companies` are readable by authenticated users when `status = 'active'`.
- **Retention & Deletion:** Account deletion cascades (`ON DELETE CASCADE`) to all candidate profile, resume, application, and AI history tables, and triggers Storage object deletion.
