# Candidate Profile Architecture — JobMate AI (Phase 4)

- **Module:** `mobile/src/features/profile/` (`types.ts`, `validation.ts`, `completion.ts`, `services.ts`).
- **Database (`006_create_candidate_profile_tables.sql`):** `education`, `work_experience`, `candidate_skills`, `projects`, `certifications`, `languages`, `career_preferences`, plus `date_of_birth`, `summary`, `portfolio_url` on `profiles`.
- **RLS:** Strict `auth.uid() = user_id` for `SELECT`, `INSERT`, `UPDATE`, `DELETE` on all 7 tables.
- **Completion System:** Transparent weighted calculation (Personal 20%, Summary 10%, Education 20%, Experience 15%, Skills ≥ 3 15%, Projects 5%, Certifications 5%, Preferences 10%).
