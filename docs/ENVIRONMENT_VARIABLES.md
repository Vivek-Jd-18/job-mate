# Environment Variables — JobMate AI

## Mobile (`mobile/.env`)
- `EXPO_PUBLIC_SUPABASE_URL` — Public Supabase project URL.
- `EXPO_PUBLIC_SUPABASE_ANON_KEY` — Public Supabase anon key (safe for client when RLS is enabled).

**Security Rules:**
- `.env` and `.env*.local` are ignored in `.gitignore`.
- Never place `SUPABASE_SERVICE_ROLE_KEY` or private AI API keys in `mobile/`.
