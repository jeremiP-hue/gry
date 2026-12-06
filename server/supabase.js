import { createClient } from '@supabase/supabase-js'

export function createSupabase() {
  const adresBazy = process.env.SUPABASE_URL
  const kluczPubliczny = process.env.SUPABASE_PUBLISHABLE_KEY
  if (!adresBazy || !kluczPubliczny) {
    throw new Error('Ustaw SUPABASE_URL i SUPABASE_PUBLISHABLE_KEY w środowisku backendu.')
  }

  return createClient(adresBazy, kluczPubliczny, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  })
}
