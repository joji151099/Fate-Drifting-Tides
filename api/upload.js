import { put } from "@vercel/blob";
import { verify } from "./_auth.js";

export const config = { api: { bodyParser: false } };

const TYPES = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif" };

async function readBody(req) {
  if (Buffer.isBuffer(req.body)) return req.body;
  const chunks = [];
  for await (const c of req) chunks.push(c);
  return Buffer.concat(chunks);
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  if (!verify(req)) return res.status(401).json({ error: "Tidak diizinkan" });
  const type = (req.headers["content-type"] || "").split(";")[0];
  const ext = TYPES[type];
  if (!ext) return res.status(415).json({ error: "Hanya gambar" });
  const buf = await readBody(req);
  if (!buf.length || buf.length > 4_000_000) return res.status(413).json({ error: "Ukuran gambar tidak valid" });
  const blob = await put("uploads/foto." + ext, buf, {
    access: "public",
    contentType: type,
    addRandomSuffix: true,
  });
  res.status(200).json({ url: blob.url });
}
