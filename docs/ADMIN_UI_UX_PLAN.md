# Admin Dashboard UI/UX Plan — JobMate AI

## 1. Layout & Navigation
- **Tech Stack:** React + TypeScript + Vite (desktop-first responsive web app).
- **Shell:** Fixed left sidebar (`240px`), top header bar (admin profile, environment badge, quick search), main content area (`#F8FAFC` background, `#FFFFFF` cards).
- **Brand Consistency:** Uses the same Deep Indigo (`#4F46E5`) and Teal (`#0D9488`) tokens as the mobile app.

## 2. Planned Admin Screens (13)
1. **Admin Login:** Email/password + MFA/RBAC verification.
2. **Dashboard Overview:** Active users, jobs ingested, AI token spend, error rate KPIs.
3. **User Management:** Searchable table, account status, support flags.
4. **Job Management & Moderation:** Approve/expire/flag job listings.
5. **Job Source Management:** Enable/disable APIs/feeds, view sync logs.
6. **Employer Management:** Verified employer accounts.
7. **AI Usage Analytics:** Cost & token breakdown by service and model.
8. **Integration Monitoring:** Gmail/Outlook OAuth & Push health.
9. **Support Requests:** Ticket queue and resolution notes.
10. **Privacy Requests:** Data export and account deletion audit queue.
11. **Audit Logs:** Immutable log of all admin actions.
12. **Admin Settings:** RBAC roles & permissions.
