export const supabaseConfig = {
  url: process.env.EXPO_PUBLIC_SUPABASE_URL ?? '',
  anonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '',
};

export function isSupabaseConfigured(): boolean {
  return (
    supabaseConfig.url.startsWith('https://') &&
    supabaseConfig.anonKey.length > 0 &&
    !supabaseConfig.url.includes('your-project-ref')
  );
}
