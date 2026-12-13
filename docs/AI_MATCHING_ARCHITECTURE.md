# AI Job Matching Architecture — JobMate AI (Phase 8)

- **Algorithm Version:** `1.0.0` (`engine.ts`).
- **Scoring Weights:** Skills (35%), Experience (25%), Role Relevance (15%), Education (10%), Career Preferences (10%), Location/Work Mode (5%).
- **Skill Normalization:** Lowercase trimming + alias mapping (`js` → `javascript`, `ts` → `typescript`, `react.js` → `react`, `node.js` → `nodejs`, `postgres` → `postgresql`).
- **Database (`010_create_job_matching_tables.sql`):** `job_match_results` & `dismissed_job_recommendations` with strict `auth.uid()` RLS.
- **Privacy & Fairness:** Zero protected characteristics used in ranking; compatibility score explicitly labeled as an estimate, not a hiring prediction.
