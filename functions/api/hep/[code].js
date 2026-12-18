const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestGet({ params, env }) {
  const code = String(params.code || "").trim().toUpperCase();
  if (!/^PW-?[A-Z0-9]{4,6}$/.test(code)) {
    return Response.json({ error: "Invalid code format" }, { status: 400, headers: CORS_HEADERS });
  }
  if (!env.HEP_KV) {
    return Response.json({ error: "HEP_KV binding not configured" }, { status: 500, headers: CORS_HEADERS });
  }
  const data = await env.HEP_KV.get(code, "json");
  if (!data) {
    return Response.json({ error: "Program not found" }, { status: 404, headers: CORS_HEADERS });
  }
  return Response.json(data, { status: 200, headers: CORS_HEADERS });
}
