# Authentication Implementation — JobMate AI

- **Client:** `mobile/src/services/supabase/client.ts` using `@supabase/supabase-js` with `expo-secure-store` session persistence (and `localStorage` fallback on web).
- **Auth Service:** `mobile/src/services/supabase/auth.ts` (Sign Up, Sign In, Sign Out, Reset Password, Update Password, Resend Verification).
- **Session & Guard:** `mobile/src/providers/AuthProvider.tsx` + `mobile/app/_layout.tsx` (`RootNavigationGuard`) routes unauthenticated users to `/(auth)/welcome`, incomplete onboarding to `/(onboarding)`, and authenticated users to `/(tabs)`.
- **Screens:** `welcome.tsx`, `login.tsx`, `register.tsx`, `forgot-password.tsx`, `verify-email.tsx`.
