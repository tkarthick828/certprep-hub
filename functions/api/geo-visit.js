export async function onRequest(context) {
  const { request, env } = context;
  const corsHeaders = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, HEAD, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'no-store',
  };
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: corsHeaders });
  if (request.method === 'HEAD') return new Response(null, { status: 200, headers: corsHeaders });
  if (request.method !== 'GET' && request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method Not Allowed' }), {
      status: 405,
      headers: { ...corsHeaders, Allow: 'GET, POST, HEAD, OPTIONS' },
    });
  }

  const rawCountry = request.cf?.country || request.headers.get('CF-IPCountry') || 'IN';
  const countryCode = String(rawCountry).toUpperCase().slice(0, 2);
  const supabaseUrl = env.VITE_SUPABASE_URL || env.SUPABASE_URL;
  const supabaseKey = env.SUPABASE_SERVICE_ROLE_KEY || env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return new Response(JSON.stringify({ country: countryCode, countries: [] }), { status: 200, headers: corsHeaders });
  }

  const headers = { apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}`, 'Content-Type': 'application/json' };
  try {
    if (request.method === 'POST' && countryCode && countryCode !== 'XX' && countryCode !== 'T1') {
      await fetch(`${supabaseUrl}/rest/v1/rpc/increment_country_visit`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ p_country_code: countryCode }),
      });
    }
    const listRes = await fetch(
      `${supabaseUrl}/rest/v1/country_visits?select=country_code,visit_count&order=visit_count.desc&limit=25`,
      { headers }
    );
    const rows = listRes.ok ? await listRes.json() : [];
    return new Response(JSON.stringify({ country: countryCode, countries: Array.isArray(rows) ? rows : [] }), { status: 200, headers: corsHeaders });
  } catch (err) {
    return new Response(JSON.stringify({ country: countryCode, countries: [], error: err.message }), { status: 200, headers: corsHeaders });
  }
}
