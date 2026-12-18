import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    String(supabaseUrl).trim().startsWith('http') &&
    String(supabaseAnonKey).trim().length > 0
);

if (!isSupabaseConfigured) {
  console.warn(
    '[MaruLakshya] Supabase environment variables (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY) are missing. Running in preview fallback mode until configured.'
  );
}

export const supabase = isSupabaseConfigured
  ? createClient(String(supabaseUrl).trim(), String(supabaseAnonKey).trim(), {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;
