const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const WEBHOOK_URL =
  "https://primary-production-ff1a0.up.railway.app/webhook-test/7fab5060-b860-4736-99b4-89d982cb1ea5";

function jsonResponse(body: unknown) {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: {
      ...corsHeaders,
      'Content-Type': 'application/json',
    },
  });
}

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

    if (!res.ok) {
      return jsonResponse({
        ok: false,
        status: res.status,
        error: 'Assistant backend is unavailable.',
        details: responseBody,
      });
    }

    if (contentType.includes('application/json')) {
      try {
        return jsonResponse({
          ok: true,
          data: JSON.parse(responseBody),
        });
      } catch {
        return jsonResponse({
          ok: true,
          data: responseBody,
        });
      }
    }

    return jsonResponse({
      ok: true,
      data: responseBody,
    });
  } catch (error) {
    return jsonResponse({
      ok: false,
      status: 502,
      error: 'Failed to reach assistant backend.',
    });
  }
});