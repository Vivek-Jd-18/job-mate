# Security & Privacy Architecture — JobMate AI

## 1. Authentication & Database Security
- **Supabase Auth:** Short-lived JWTs stored in `expo-secure-store`; email verification required.
- **Row Level Security (RLS):** Enabled on all user tables (`auth.uid() = user_id`). Admin operations use separate RBAC-checked Edge Functions.

## 2. File & OAuth Security
- **Private Storage:** Resumes stored in private Supabase Storage buckets; accessed only via short-lived signed URLs. Upload validation enforces MIME type (`pdf`, `docx`, `doc`) and size limits (e.g., 5–10 MB).
- **OAuth Tokens:** Gmail & Microsoft OAuth tokens are exchanged and stored **exclusively server-side** (encrypted in `connected_accounts`), never exposed to the mobile client. Least-privilege scopes only.

## 3. AI Privacy & User Rights
- **Data Minimization:** Strip unnecessary PII (e.g., full street address, phone) when sending prompts to AI providers where not needed.
- **No Sensitive IDs:** Never collect Aadhaar, PAN, or government IDs.
- **User Rights:** Self-service account deletion (cascading DB + Storage delete), resume deletion, OAuth disconnect, and data export.
- **Regulatory Note:** Designed with India's **DPDP Act (Digital Personal Data Protection Act)** and international **GDPR** principles in mind. *Formal legal review is required before public launch.*
