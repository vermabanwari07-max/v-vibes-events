import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let cachedSupabase: SupabaseClient | null | undefined;

/**
 * Optional Supabase server client when NEXT_PUBLIC_SUPABASE_URL and
 * SUPABASE_SERVICE_ROLE_KEY are provided in environment variables.
 */
export function getSupabaseServerClient(): SupabaseClient | null {
  if (cachedSupabase !== undefined) return cachedSupabase;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceKey) {
    cachedSupabase = null;
    return null;
  }
  cachedSupabase = createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return cachedSupabase;
}
