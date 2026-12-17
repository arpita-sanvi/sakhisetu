// Cloudflare Worker for Sakhisetu BharatGen Param semantic search.
// Configure PARAM_API_KEY as a Worker secret. Never put the key in index.html.
const EMBEDDINGS_URL = "https://api-3cf4b59f.bharatgen.com/v1/embeddings";
const ALLOWED_ORIGIN = "https://arpita-sanvi.github.io";

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin === ALLOWED_ORIGIN ? ALLOWED_ORIGIN : "null",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
    "Cache-Control": "no-store"
  };
}

function json(data, status, headers) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...headers, "Content-Type": "application/json; charset=utf-8" }
  });
}

function orderedVectors(data) {
  if (!data || !Array.isArray(data.data)) return [];
  return data.data.slice()
    .sort((a, b) => (a.index ?? 0) - (b.index ?? 0))
    .map(item => item.embedding || item.vector);
}

function dotProduct(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return -1;
  let score = 0;
  for (let i = 0; i < a.length; i++) score += a[i] * b[i];
  return score;
}

async function embed(input, apiKey, instruction) {
  const payload = { model: "param2-embedding", input };
  if (instruction) payload.instruction = instruction;
  const response = await fetch(EMBEDDINGS_URL, {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + apiKey,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error("Embedding provider returned " + response.status);
  const vectors = orderedVectors(data);
  if (vectors.length !== input.length || !vectors.every(Array.isArray)) {
    throw new Error("Unexpected embedding response format");
  }
  return vectors;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const headers = corsHeaders(origin);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }
    if (origin !== ALLOWED_ORIGIN) {
      return json({ error: "Origin not allowed" }, 403, headers);
    }
    if (request.method !== "POST") {
      return json({ error: "Method not allowed" }, 405, headers);
    }
    if (!env.PARAM_API_KEY) {
      return json({ error: "Search service is not configured" }, 503, headers);
    }

    try {
      const body = await request.json();
      const query = String(body.query || "").trim().slice(0, 300);
      const products = Array.isArray(body.products) ? body.products.slice(0, 80) : [];
      if (!query || !products.length) {
        return json({ error: "A query and product list are required" }, 400, headers);
      }

      const safeProducts = products.map(p => ({
        id: p.id,
        name: String(p.name || "").slice(0, 180),
        maker: String(p.maker || "").slice(0, 120),
        category: String(p.category || "").slice(0, 100),
        description: String(p.description || "").slice(0, 600)
      }));
      const documents = safeProducts.map(p =>
        [p.name, p.category, p.maker, p.description].join(". ")
      );

      const [queryVectors, documentVectors] = await Promise.all([
        embed([query], env.PARAM_API_KEY, "Retrieve text based on user query."),
        embed(documents, env.PARAM_API_KEY)
      ]);

      const ranked = safeProducts.map((product, index) => ({
        id: product.id,
        score: dotProduct(queryVectors[0], documentVectors[index])
      })).filter(item => item.score >= 0)
        .sort((a, b) => b.score - a.score);

      return json({
        provider: "BharatGen Param",
        results: ranked.map(({ id, score }) => ({ id, score }))
      }, 200, headers);
    } catch (error) {
      console.error("Sakhisetu semantic search failed:", error.message);
      return json({ error: "Unable to complete semantic search" }, 502, headers);
    }
  }
};
