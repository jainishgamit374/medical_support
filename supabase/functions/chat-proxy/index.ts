const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const WEBHOOK_URL =
  "https://primary-production-59de0.up.railway.app/webhook/55fdd1eb-7e30-4bd7-8e89-fdd07b6fcd08";

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const body = await req.json();

    const res = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const contentType = res.headers.get('content-type') || '';
    const responseBody = await res.text();

    return new Response(responseBody, {
      status: res.status,
      headers: {
        ...corsHeaders,
        'Content-Type': contentType || 'text/plain',
      },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to reach webhook' }),
      {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});