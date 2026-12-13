# Supabase Setup Guide — JobMate AI

1. **Create Project:** Open [supabase.com](https://supabase.com), create a new project named `JobMate AI` in the **Mumbai (`ap-south-1`)** region (for India), and set a strong database password.
2. **Get Credentials:** In Project Settings → API, copy the **Project URL** and **`anon` public key**.
3. **Configure Mobile App:** Copy `mobile/.env.example` to `mobile/.env` and fill in `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`. Never put the `service_role` key in `mobile/`.
4. **Apply Migrations:** Install Supabase CLI (`brew install supabase/tap/supabase`), run `supabase link --project-ref <your-ref>`, then `supabase db push` to apply `supabase/migrations/001`–`005`.
