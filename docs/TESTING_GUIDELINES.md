# Testing Guidelines — JobMate AI

- **Unit Testing (Jest + React Native Testing Library):** Pure utilities, Zod schemas, deterministic job-matching rules, and UI components.
- **Integration Testing:** Supabase Edge Functions (Deno test), RLS policy verification (ensuring User A cannot read User B's data), and AI JSON schema validation.
- **End-to-End Testing (Maestro / Detox):** Critical flows—Auth, Resume Upload & Confirm, Job Search, Approve & Send Email.
- **Security & Performance:** Verify no secrets in client bundle, signed URL expiration, cold-start < 3s, and slow-network graceful states.
