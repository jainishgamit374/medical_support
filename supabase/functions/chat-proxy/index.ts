const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

const WEBHOOK_URL = Deno.env.get('WEBHOOK_URL') ||
  "https://primary-production-ff1a0.up.railway.app/webhook/medicare";

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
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

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    const res = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    clearTimeout(timeout);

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
    const message = error instanceof Error ? error.message : String(error);
    const isTimeout = message.includes('abort') || message.includes('timed out');

    return jsonResponse({
      ok: false,
      status: isTimeout ? 504 : 502,
      error: isTimeout ? 'Assistant backend timed out.' : 'Failed to reach assistant backend.',
      details: message,
    });
  }
});