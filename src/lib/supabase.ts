import { createClient } from '@supabase/supabase-js';

// These will be fetched from the API config or env
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseKey);

export async function getAppConfig() {
const res = await fetch(`/api/config.json?t=${Date.now()}`);
  return res.json();
}
