const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestPost({ request, env }) {
  try {
    const body = await request.json();
    const rawCode = String(body.code || "").trim().toUpperCase();
    if (!/^PW-?[A-Z0-9]{4,6}$/.test(rawCode)) {
      return Response.json({ error: "Invalid code format" }, { status: 400, headers: CORS_HEADERS });
    }
    const payload = JSON.stringify(body.payload ?? {});
    if (payload.length > 100000) {
      return Response.json({ error: "Payload too large" }, { status: 413, headers: CORS_HEADERS });
    }
    if (!env.HEP_KV) {
      return Response.json({ error: "HEP_KV binding not configured" }, { status: 500, headers: CORS_HEADERS });
    }
    await env.HEP_KV.put(rawCode, payload, { expirationTtl: 15552000 }); // 180 days
    return Response.json({ ok: true, code: rawCode }, { status: 200, headers: CORS_HEADERS });
  } catch (err) {
    return Response.json({ error: "Bad request" }, { status: 400, headers: CORS_HEADERS });
  }
}
