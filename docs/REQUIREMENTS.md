# Product Requirements — JobMate AI

## 1. User Roles
- **Candidate (Mobile App):** End-user searching for jobs, managing resumes/profiles, generating AI materials, approving communications, and tracking applications.
- **Admin / Moderator (Web Dashboard):** Internal operator managing job sources, moderating listings, reviewing support/privacy requests, and monitoring AI usage/errors.

---

## 2. Functional Modules

### 2.1 Authentication & Onboarding (Phase 3)
- **Purpose:** Secure account creation, login, session management, and initial candidate onboarding.
- **Main Features:** Email/password registration & login, Google OAuth, Apple Sign-In (iOS), email verification, password recovery, secure logout, account deletion, onboarding flow.
- **Dependencies:** Supabase Auth.
- **Required Data:** `users` (auth), `candidate_profiles` (initial stub).
- **Backend & External:** Supabase Auth, Google OAuth, Apple Developer Sign-In.
- **Security:** Short-lived JWTs, secure token storage (`expo-secure-store`), email verification, rate-limited auth endpoints.
- **Acceptance Criteria:** Users can register, verify email, log in via email/Google/Apple, reset password, and delete their account.

### 2.2 Candidate Profile (Phase 4)
- **Purpose:** Maintain structured, verified professional data for matching and resume generation.
- **Main Features:** Personal/contact details, education, work experience, skills, projects, certifications, languages, portfolio/LinkedIn/GitHub links, job preferences (roles, locations, salary, work mode, notice period, fresher/experienced).
- **Dependencies:** Authentication (2.1).
- **Required Data:** `candidate_profiles`, `candidate_preferences`, `candidate_skills`, `education`, `work_experience`, `certifications`, `projects`, `candidate_languages`, `candidate_links`.
- **Security:** Strict RLS ownership (`auth.uid() = user_id`).
- **Acceptance Criteria:** Candidate can CRUD all profile sections and preferences; changes persist and reflect in profile completion score.

### 2.3 Resume Management (Phase 5)
- **Purpose:** Upload, extract, verify, and version candidate resumes.
- **Main Features:** PDF/DOCX/DOC upload, OCR for scanned PDFs, AI resume parsing, candidate review/verification UI, multiple resume versions, private storage.
- **Dependencies:** Authentication (2.1), Candidate Profile (2.2).
- **Required Data:** `resumes`, `resume_versions`, `resume_sections`, `resume_parsing_jobs`, `resume_extraction_results`.
- **Backend & External:** Supabase Storage (private bucket), Edge Functions, Document Extraction/OCR, AI Parsing Service.
- **Security:** Private bucket with signed URLs, file type/size validation, no auto-overwrite of verified profile without confirmation.
- **Acceptance Criteria:** Candidate uploads PDF/DOCX, sees parsing status, reviews extracted fields, and confirms updates to profile.

### 2.4 AI Resume Builder (Phase 6)
- **Purpose:** Create and export ATS-friendly, job-tailored resumes.
- **Main Features:** ATS templates, section editor, AI summary/grammar/achievement improvement, job-specific tailoring, version comparison, PDF/DOCX export.
- **Dependencies:** Candidate Profile (2.2), Resume Management (2.3).
- **Required Data:** `resume_versions`, `resume_sections`, `ai_generations`.
- **Security:** AI must never fabricate experience/qualifications; server-side AI calls only.
- **Acceptance Criteria:** Candidate can select a template, enhance bullets with AI, tailor to a JD, and export a clean PDF.

### 2.5 Job Discovery (Phase 7)
- **Purpose:** Aggregate and present verified, deduplicated job opportunities.
- **Main Features:** Authorized APIs, licensed feeds, employer-submitted jobs, search, filters, saved/hidden jobs, source attribution, expiration & duplicate management.
- **Dependencies:** Backend ingestion pipeline.
- **Required Data:** `job_sources`, `companies`, `jobs`, `job_skills`, `job_categories`, `saved_jobs`, `hidden_jobs`.
- **Security:** No unauthorized scraping; source attribution preserved.
- **Acceptance Criteria:** Candidate can search/filter active jobs, view details with source attribution, and save/hide jobs.

### 2.6 AI Job Matching (Phase 8)
- **Purpose:** Provide transparent, explainable job compatibility scores.
- **Main Features:** Skills, experience, education, role, location, salary, and work-mode compatibility; explainable score breakdown; missing-skill explanations; candidate feedback.
- **Dependencies:** Candidate Profile (2.2), Job Discovery (2.5).
- **Required Data:** `job_matches`, `job_match_factors`, `matching_feedback`.
- **Security:** Deterministic rules separated from AI; score framed as compatibility, not hiring probability.
- **Acceptance Criteria:** Each job displays an overall match score, factor breakdown, and missing skills.

### 2.7 AI Application Assistant (Phase 9)
- **Purpose:** Draft personalized application materials for candidate review.
- **Main Features:** Personalized emails, cover letters, tailored resumes, WhatsApp/LinkedIn message drafts, screening question, salary, and notice-period responses.
- **Dependencies:** Candidate Profile (2.2), Job Discovery (2.5), AI Resume Builder (2.4).
- **Required Data:** `ai_generations`, `ai_generation_versions`, `application_messages`.
- **Security:** Explicit candidate review required; no fabricated claims.
- **Acceptance Criteria:** Candidate can generate, edit, and save tailored emails, cover letters, and recruiter messages for any job.

### 2.8 Application Communication (Phase 10)
- **Purpose:** Enable candidate-approved external communication.
- **Main Features:** Gmail OAuth, Microsoft OAuth, draft creation, explicit-approval email sending, resume attachment, WhatsApp handoff, supported website form assistance.
- **Dependencies:** AI Application Assistant (2.7).
- **Required Data:** `connected_accounts` (server-side tokens), `application_messages`, `user_consents`.
- **Security:** Least-privilege OAuth scopes; tokens never exposed to mobile client; no CAPTCHA/OTP bypassing.
- **Acceptance Criteria:** Candidate connects Gmail/Outlook via OAuth, previews draft + attachment, approves, and sends email.

### 2.9 Application Tracking (Phase 11)
- **Purpose:** Track the full lifecycle of every job application.
- **Main Features:** Application records, statuses, timeline, notes, interviews, follow-up reminders, communication history, statistics.
- **Dependencies:** Job Discovery (2.5), Application Communication (2.8).
- **Required Data:** `applications`, `application_documents`, `application_events`, `application_notes`, `interviews`, `recruiters`.
- **Acceptance Criteria:** Candidate can track statuses, log notes/interviews, and view application statistics.

### 2.10 AI Career & Interview Assistant (Phase 12)
- **Purpose:** Prepare candidates for interviews and career progression.
- **Main Features:** JD explanation, career guidance, skill-gap analysis, technical/HR mock interviews, interview feedback, salary prep, thank-you email drafts.
- **Dependencies:** Candidate Profile (2.2), Job Discovery (2.5).
- **Required Data:** `ai_generations`, `interviews`.
- **Acceptance Criteria:** Candidate can run a mock interview, receive structured feedback, and generate thank-you drafts.

### 2.11 Notifications (Phase 13)
- **Purpose:** Deliver timely, user-controlled reminders and updates.
- **Main Features:** Job recommendations, application/interview/follow-up reminders, job updates, granular preferences.
- **Dependencies:** Expo Notifications, Backend scheduler.
- **Required Data:** `notification_preferences`, `notification_history`.
- **Acceptance Criteria:** Scheduled reminders fire reliably from backend even when app is closed; preferences respected.

### 2.12 Saved Workspace (Phase 11)
- **Purpose:** Centralize saved jobs, companies, resumes, cover letters, drafts, and notes.
- **Dependencies:** Modules 2.3, 2.5, 2.7, 2.9.
- **Acceptance Criteria:** Unified access to all saved/drafted items.

### 2.13 Admin Dashboard (Phase 14)
- **Purpose:** Operational, moderation, and compliance control plane.
- **Main Features:** Admin auth, RBAC, user management, job source/listing moderation, employer management, AI usage/cost monitoring, analytics, error monitoring, support & privacy requests, audit logs.
- **Dependencies:** Backend Admin APIs.
- **Required Data:** `admin_users`, `admin_roles`, `admin_permissions`, `audit_logs`, `support_requests`.
- **Security:** Separate web app, strict RBAC, no service-role keys in frontend.
- **Acceptance Criteria:** Admins can moderate jobs, view AI usage/costs, handle privacy/support requests, and inspect audit logs.

---

## 3. Non-Functional Requirements
- **Performance:** Mobile app cold start < 3s; API p95 < 500ms (non-AI); AI streaming/async feedback for > 2s operations.
- **Availability:** 99.5% target for core APIs; graceful degradation if AI provider is down.
- **Security & Privacy:** TLS 1.2+, RLS on all user tables, private storage buckets, server-side OAuth/AI secrets.
- **Accessibility:** WCAG AA contrast, screen reader labels, reduced-motion support, dynamic font scaling.

---

## 4. Feature Dependency Matrix

| Module | Depends On |
|---|---|
| 2.1 Auth & Onboarding | Supabase Auth |
| 2.2 Candidate Profile | 2.1 Auth |
| 2.3 Resume Management | 2.1 Auth, 2.2 Profile |
| 2.4 AI Resume Builder | 2.2 Profile, 2.3 Resume Mgmt |
| 2.5 Job Discovery | Backend Ingestion |
| 2.6 AI Job Matching | 2.2 Profile, 2.5 Job Discovery |
| 2.7 AI Application Assistant | 2.2 Profile, 2.4 Builder, 2.5 Jobs |
| 2.8 Application Communication | 2.7 Assistant, OAuth |
| 2.9 Application Tracking | 2.5 Jobs, 2.8 Communication |
| 2.10 AI Career & Interview | 2.2 Profile, 2.5 Jobs |
| 2.11 Notifications | 2.6, 2.9, Backend Scheduler |
| 2.12 Saved Workspace | 2.3, 2.5, 2.7, 2.9 |
| 2.13 Admin Dashboard | All Backend Modules |
