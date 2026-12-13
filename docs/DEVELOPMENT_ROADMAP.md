# Development Roadmap — JobMate AI

| Phase | Objective | Key Dependencies | Primary Deliverables |
|---|---|---|---|
| **Phase 0** | Product planning & technical architecture | None | `docs/` (18+ planning docs) |
| **Phase 1** | UI/UX design system & screen planning | Phase 0 | Design tokens, screen mockups (Stitch/Figma) |
| **Phase 2** | Project setup & app foundation | Phase 0, 1 | Monorepo, Expo app, Git, shared types |
| **Phase 3** | Backend, database & authentication | Phase 2 | Supabase schema, RLS, Auth screens |
| **Phase 4** | Candidate profile management | Phase 3 | Profile CRUD, preferences, completion score |
| **Phase 5** | Resume upload & AI parsing | Phase 4 | Private Storage, OCR/parse Edge Function, review UI |
| **Phase 6** | AI resume builder | Phase 5 | ATS templates, AI bullet/summary, PDF export |
| **Phase 7** | Job database & job discovery | Phase 3 | Job ingestion, search, filters, save/hide |
| **Phase 8** | AI job matching & recommendations | Phase 4, 7 | Hybrid matcher, explainable score UI |
| **Phase 9** | AI application assistant | Phase 6, 7 | Tailored email, cover letter, WhatsApp/LinkedIn drafts |
| **Phase 10** | Application communication & integrations | Phase 9 | Gmail/Outlook OAuth, approved send, WhatsApp handoff |
| **Phase 11** | Application tracking & saved workspace | Phase 10 | Pipeline, timeline, notes, interviews |
| **Phase 12** | AI career & interview assistant | Phase 4, 7 | Mock interviews, feedback, skill-gap analysis |
| **Phase 13** | Notifications & reminders | Phase 8, 11 | Expo Push, backend cron, preferences |
| **Phase 14** | Admin dashboard | Phase 3–13 | React + Vite web app, moderation, audit logs |
| **Phase 15** | Testing, security, optimization & deploy | All | E2E tests, security audit, EAS store builds |
