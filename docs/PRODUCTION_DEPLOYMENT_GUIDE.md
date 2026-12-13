# Production Deployment & Launch Guide — JobMate AI (Phase 15)

> **Stage A (Preparation) Complete.** Stage B (actual production deployment & store submission) requires explicit user approval and external account credentials.

## 1. Supabase Production Deployment
1. Create a production Supabase project (`ap-south-1` for India).
2. Link and push migrations:
   ```bash
   supabase link --project-ref <PROD_PROJECT_REF>
   supabase db push
   ```
3. Deploy Edge Functions:
   ```bash
   supabase functions deploy resume-parse ai-resume-assist jobs-ingest ai-application-assist oauth-email ai-career-interview admin-api
   ```
4. Set server-only secrets (`supabase secrets set`):
   - `AI_PROVIDER_API_KEY`, `AI_PROVIDER_NAME`
   - `JOB_PROVIDER_API_KEY`
   - `GOOGLE_OAUTH_CLIENT_ID`, `GOOGLE_OAUTH_CLIENT_SECRET`
   - `MICROSOFT_OAUTH_CLIENT_ID`, `MICROSOFT_OAUTH_CLIENT_SECRET`
5. Seed initial `super_admin` in `public.admin_users`.

## 2. Admin Dashboard Deployment (`admin/`)
- Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in your hosting provider (Vercel/Cloudflare Pages/Netlify).
- Build command: `npm run build` (outputs `admin/dist/`). Enable SPA fallback routing to `index.html`.

## 3. Mobile Release (`mobile/eas.json`)
- Configure `mobile/.env` with production `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`.
- **Android (AAB):** `cd mobile && eas build --platform android --profile production`
- **iOS (IPA):** `cd mobile && eas build --platform ios --profile production`
- **Store Accounts Required:** Google Play Console (\$25 one-time) and Apple Developer Program (\$99/year).

## 4. Rollback & Recovery
- **Mobile:** Revert to previous store release / EAS Update channel.
- **Admin:** Redeploy previous `dist/` build.
- **Database:** Never run destructive down-migrations on production; use forward-fix migrations.
