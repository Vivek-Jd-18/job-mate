# Resume Upload & AI Parsing Architecture — JobMate AI (Phase 5)

- **Supported Formats:** `.pdf` and `.docx` (max 10 MB), validated on both client (`validateResumeFile`) and server (Storage bucket `allowed_mime_types` + `file_size_limit`).
- **Private Storage:** Supabase Storage bucket `resumes` (`public = false`) with RLS restricting `INSERT`, `SELECT`, `DELETE` to `<auth.uid()>/...`.
- **Database (`007_create_resume_tables_and_storage.sql`):** `resumes` and `resume_parsing_results` with strict `auth.uid()` RLS.
- **AI Parsing (`supabase/functions/resume-parse/index.ts`):** Authenticated Edge Function. Uses `AI_PROVIDER_API_KEY` when configured; otherwise returns a clearly labeled `development_mock` fixture.
- **Candidate Approval:** Extracted data is never auto-written to `profiles`; candidates review and toggle sections on `/resume/review` before saving.
