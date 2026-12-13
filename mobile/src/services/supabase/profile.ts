import { supabase } from './client';

export interface Profile {
  id: string;
  full_name: string;
  avatar_url: string | null;
  phone_number: string | null;
  location_city: string | null;
  location_state: string | null;
  location_country: string | null;
  professional_headline: string | null;
  onboarding_completed: boolean;
  created_at: string;
  updated_at: string;
}

export async function getMyProfile(): Promise<{ data: Profile | null; error: Error | null }> {
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) {
    return { data: null, error: userError ?? new Error('Not authenticated') };
  }

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userData.user.id)
    .single();

  return { data: data as Profile | null, error: error ? new Error(error.message) : null };
}

export async function updateMyProfile(
  updates: Partial<Omit<Profile, 'id' | 'created_at' | 'updated_at'>>
): Promise<{ data: Profile | null; error: Error | null }> {
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) {
    return { data: null, error: userError ?? new Error('Not authenticated') };
  }

  const { data, error } = await supabase
    .from('profiles')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', userData.user.id)
    .select()
    .single();

  return { data: data as Profile | null, error: error ? new Error(error.message) : null };
}
