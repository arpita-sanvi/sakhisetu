// Vercel serverless endpoint for BharatGen Param semantic product search.
const EMBEDDINGS_URL = "https://api-3cf4b59f.bharatgen.com/v1/embeddings";

function orderedVectors(data) {
  if (!data || !Array.isArray(data.data)) return [];
  return data.data
    .slice()
    .sort((a, b) => (a.index ?? 0) - (b.index ?? 0))
    .map((item) => item.embedding || item.vector);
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
  if (!response.ok) {
    console.error("BharatGen embeddings request failed:", response.status);
    throw new Error("Embedding provider request failed");
  }
  const vectors = orderedVectors(data);
  if (vectors.length !== input.length || !vectors.every(Array.isArray)) {
    throw new Error("Unexpected embedding response format");
  }
  return vectors;
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.PARAM_API_KEY;
  if (!apiKey) return res.status(503).json({ error: "Search service is not configured" });

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const query = String(body.query || "").trim().slice(0, 300);
    const products = Array.isArray(body.products) ? body.products.slice(0, 80) : [];
    if (!query || !products.length) {
      return res.status(400).json({ error: "A query and product list are required" });
    }

    const documents = products.map((p) => [
      p.name || "",
      p.category || "",
      p.maker || "",
      p.description || ""
    ].join(". ").slice(0, 1200));

    // Param2 uses a retrieval instruction for queries, but not for document passages.
    const [queryVectors, documentVectors] = await Promise.all([
      embed([query], apiKey, "Retrieve text based on user query."),
      embed(documents, apiKey)
    ]);

    const queryVector = queryVectors[0];
    const ranked = products.map((product, index) => ({
      id: product.id,
      score: dotProduct(queryVector, documentVectors[index])
    })).filter((item) => item.score >= 0)
      .sort((a, b) => b.score - a.score);

    return res.status(200).json({
      provider: "BharatGen Param",
      results: ranked.map(({ id, score }) => ({ id, score }))
    });
  } catch (error) {
    console.error("Semantic search error:", error.message);
    return res.status(502).json({ error: "Unable to complete semantic search" });
  }
};
