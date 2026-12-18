import { put, list } from "@vercel/blob";
import { verify } from "./_auth.js";

const NAME = "site-data.json";

export default async function handler(req, res) {
  if (req.method === "GET") {
    const { blobs } = await list({ prefix: NAME, limit: 1 });
    if (!blobs.length) {
      res.setHeader("Cache-Control", "no-store");
      return res.status(200).json({});
    }
    const r = await fetch(blobs[0].url + "?t=" + Date.now());
    res.setHeader("Cache-Control", "s-maxage=5, stale-while-revalidate=30");
    return res.status(200).json(await r.json());
  }

  if (req.method === "PUT") {
    if (!verify(req)) return res.status(401).json({ error: "Tidak diizinkan" });
    const body = typeof req.body === "string" ? req.body : JSON.stringify(req.body);
    if (!body || body.length > 4_000_000) return res.status(413).json({ error: "Data terlalu besar" });
    await put(NAME, body, {
      access: "public",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: true,
      cacheControlMaxAge: 60,
    });
    return res.status(200).json({ ok: true });
  }

  res.status(405).end();
}
