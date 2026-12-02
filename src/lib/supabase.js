/**
 * Supabase Client Configuration & Universal Connector
 * Works seamlessly with both @supabase/supabase-js and pure REST/PostgREST
 */

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

function assertSupabaseConfigured() {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error(
      'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.'
    );
  }
}

let supabaseClient = null;

export function getSupabase() {
  if (supabaseClient) return supabaseClient;
  assertSupabaseConfigured();
  try {
    const { createClient } = require('@supabase/supabase-js');
    if (createClient) {
      supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    }
  } catch (e) {
    supabaseClient = null;
  }
  return supabaseClient;
}

// Proxy wrapper ensures lazy evaluation without forcing webpack to create vendor-chunks/@supabase.js
export const supabase = new Proxy({}, {
  get(target, prop) {
    const client = getSupabase();
    if (!client) return undefined;
    const val = client[prop];
    return typeof val === 'function' ? val.bind(client) : val;
  }
});

/**
 * Universal PostgREST REST client wrapper for Supabase
 */
export async function supabaseRest(endpoint, options = {}) {
  assertSupabaseConfigured();
  const method = options.method || 'GET';
  const headers = {
    'apikey': SUPABASE_ANON_KEY,
    'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
    'Prefer': options.prefer || 'return=representation',
    ...(options.headers || {}),
  };

  const url = endpoint.startsWith('http') ? endpoint : `${SUPABASE_URL}/rest/v1/${endpoint.replace(/^\//, '')}`;

  const config = {
    method,
    headers,
  };

  if (options.body && typeof options.body === 'object') {
    config.body = JSON.stringify(options.body);
  }

  try {
    const res = await fetch(url, config);
    const data = await res.json().catch(() => null);

    if (!res.ok) {
      throw new Error(data?.message || data?.hint || data?.details || `Supabase request failed with status ${res.status}`);
    }

    return data;
  } catch (err) {
    if (err.message?.includes('Failed to fetch') || err.message?.includes('NetworkError') || err.name === 'TypeError') {
      console.warn(`[Supabase Error]: Could not connect to "${SUPABASE_URL}". Please verify that your Supabase project is active and unpaused in your Supabase dashboard.`);
    }
    throw err;
  }
}

export { SUPABASE_URL, SUPABASE_ANON_KEY };
export default supabase;

