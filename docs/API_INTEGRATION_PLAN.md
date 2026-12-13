# API & Integration Plan — JobMate AI

## 1. Internal API Modules (Supabase + Edge Functions)
- **Direct PostgREST (via Supabase Client + RLS):** Candidate profile CRUD, saved/hidden jobs, application tracking CRUD, notification preferences.
- **Edge Functions (Server-Side Logic):**
  - `resume-parse`: Document text extraction, OCR trigger, AI structured parsing.
  - `ai-gateway`: Resume improvement, cover letters, emails, job matching explanation, interview prep.
  - `oauth-gmail` & `oauth-microsoft`: Token exchange, refresh, draft creation, approved email sending.
  - `jobs-ingest`: Scheduled ingestion from authorized APIs/feeds & deduplication.
  - `notifications-dispatch`: Scheduled reminders via Expo Push Service.
  - `admin-api`: RBAC-protected moderation, analytics, and audit logs.

---

## 2. External Integrations Feasibility

### A. Job Platforms
| Provider | Classification | Notes & Restrictions |
|---|---|---|
| **LinkedIn** | **Restricted / Partner Access Required** | No public job-search API; scraping violates ToS. |
| **Naukri** | **Partner / Paid Access Required** | No open public API; requires commercial B2B partnership. |
| **Indeed** | **Partner / Paid Access Required** | Publisher/Job Sync APIs require partner approval. |
| **Adzuna / SerpApi / JSearch** | **Official API Available (Paid/Freemium)** | Viable starting aggregators with documented rate limits & attribution rules. |
| **Employer-Submitted / Direct ATS** | **Official / Permitted** | Direct employer portal or permitted public ATS feeds (e.g., Greenhouse/Lever public job boards). |

### B. Email & Communication
- **Gmail API (Google OAuth):** Official API. Requires Google Cloud project, OAuth consent screen, and **Google App Verification** for `gmail.compose` / `gmail.send` scopes before public launch.
- **Microsoft Graph (Outlook OAuth):** Official API. Requires Azure AD App Registration and `Mail.ReadWrite` / `Mail.Send` delegated permissions.
- **WhatsApp:** No direct automated sending for personal accounts; use **WhatsApp URL handoff** (`https://wa.me/...?text=...`) so the candidate reviews and sends manually.

### C. Other Services
- **Push Notifications:** Expo Push Service (`expo-notifications`) — free, reliable.
- **OCR / Document Extraction:** Server-side PDF/DOCX text extraction (`pdf-parse`, `mammoth`) + OCR fallback (e.g., Google Cloud Vision / Tesseract / LLM vision) for scanned PDFs.
- **Crash Reporting:** Sentry (React Native SDK) — free tier available.
