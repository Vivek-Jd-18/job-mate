# Database Migrations — JobMate AI

## Implemented Migrations (`supabase/migrations/`)
1. `001_create_profiles.sql` — `public.profiles` linked 1:1 to `auth.users(id)` with `ON DELETE CASCADE`.
2. `002_create_user_preferences.sql` — `public.user_preferences` (theme, language).
3. `003_create_user_consents.sql` — `public.user_consents` (consent type, policy version, timestamp).
4. `004_enable_rls_and_policies.sql` — Enables RLS and creates strict `auth.uid()` policies on all three tables.
5. `005_create_profile_triggers.sql` — Minimal `SECURITY DEFINER` trigger (`handle_new_user`) with `SET search_path = public` to auto-create profile & preferences on signup.

> **Status:** Created and SQL-reviewed locally. Not yet pushed to a remote Supabase project (pending user's Supabase project credentials).
