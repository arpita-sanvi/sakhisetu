// Vercel serverless endpoint for BharatGen Param semantic product search.
const EMBEDDINGS_URL = "https://api-3cf4b59f.bharatgen.com/v1/embeddings";

function cosineSimilarity(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return -1;
  let dot = 0, aa = 0, bb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    aa += a[i] * a[i];
    bb += b[i] * b[i];
  }
  return aa && bb ? dot / (Math.sqrt(aa) * Math.sqrt(bb)) : -1;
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
    if (!query || !products.length) return res.status(400).json({ error: "A query and product list are required" });

    const texts = [
      query,
      ...products.map((p) => [
        p.name || "",
        p.category || "",
        p.maker || "",
        p.description || ""
      ].join(". ").slice(0, 1200))
    ];

    const upstream = await fetch(EMBEDDINGS_URL, {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ model: "param2-embedding", input: texts })
    });

    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      console.error("BharatGen embeddings request failed:", upstream.status);
      return res.status(502).json({ error: "Embedding provider request failed" });
    }

    const vectors = Array.isArray(data.data)
      ? data.data.map((item) => item.embedding || item.vector)
      : [];
    if (vectors.length !== texts.length || !vectors.every(Array.isArray)) {
      console.error("Unexpected BharatGen embeddings response shape");
      return res.status(502).json({ error: "Unexpected embedding response format" });
    }

    const queryVector = vectors[0];
    const ranked = products.map((product, index) => ({
      id: product.id,
      score: cosineSimilarity(queryVector, vectors[index + 1])
    })).filter((item) => item.score >= 0)
      .sort((a, b) => b.score - a.score);

    return res.status(200).json({
      provider: "BharatGen Param",
      results: ranked.map(({ id, score }) => ({ id, score }))
    });
  } catch (error) {
    console.error("Semantic search error:", error);
    return res.status(500).json({ error: "Unable to complete semantic search" });
  }
};
