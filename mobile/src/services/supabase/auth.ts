import { supabase } from './client';

export interface SignUpParams {
  email: string;
  password: string;
  fullName: string;
}

export async function signUpWithEmail({ email, password, fullName }: SignUpParams) {
  return supabase.auth.signUp({
    email: email.trim(),
    password,
    options: {
      data: { full_name: fullName.trim() },
    },
  });
}

export async function signInWithEmail(email: string, password: string) {
  return supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });
}

export async function signOut() {
  return supabase.auth.signOut();
}

export async function resetPasswordForEmail(email: string) {
  return supabase.auth.resetPasswordForEmail(email.trim(), {
    redirectTo: 'jobmate://auth/reset-password',
  });
}

export async function updatePassword(newPassword: string) {
  return supabase.auth.updateUser({ password: newPassword });
}

export async function resendVerificationEmail(email: string) {
  return supabase.auth.resend({
    type: 'signup',
    email: email.trim(),
  });
}
