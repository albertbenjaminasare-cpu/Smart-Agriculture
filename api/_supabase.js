const { createClient } = require('@supabase/supabase-js');
// Server-side admin client (uses service role key) and a public client for convenience
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;

if (!SUPABASE_URL) {
  console.warn('SUPABASE_URL not set — Supabase calls will fail until you set env vars');
}

const admin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY || '');
const anon = createClient(SUPABASE_URL, SUPABASE_ANON_KEY || '');

module.exports = { admin, anon };
