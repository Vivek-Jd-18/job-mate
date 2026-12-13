# Resume Builder Architecture — JobMate AI (Phase 6)

- **Database (`008_create_candidate_resumes.sql`):** `candidate_resumes` table with `resume_data` (JSONB), `template_id`, `section_order`, `visibility_settings`, `version`, `is_primary`, and strict `auth.uid()` RLS.
- **Templates (`templates.ts`):** 3 HTML/CSS templates (`minimal-ats`, `professional-classic`, `modern-clean`) with selectable text and single-column ATS-friendly structure.
- **PDF Export:** `expo-print` (`printToFileAsync`) + `expo-sharing` (`shareAsync`) for multi-page, selectable-text PDFs on Android & iOS.
- **AI Writing Assistant (`ai-resume-assist`):** Server-side Edge Function with explicit Accept/Dismiss review in `editor.tsx`.
- **Quality Checker (`qualityChecker.ts`):** Transparent rule-based checks (contact, summary, education, skills ≥ 3, experience descriptions).
