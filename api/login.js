import { sign, passwordOk } from "./_auth.js";

export default function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  if (!passwordOk(req.body && req.body.password)) {
    return res.status(401).json({ error: "Password salah" });
  }
  res.status(200).json({ token: sign() });
}
