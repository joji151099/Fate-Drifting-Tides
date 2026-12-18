import crypto from "node:crypto";

const secret = () => process.env.SESSION_SECRET || process.env.ADMIN_PASSWORD || "";
const hmac = (v) => crypto.createHmac("sha256", secret()).update(v).digest("hex");

export function sign() {
  const exp = String(Date.now() + 12 * 3600 * 1000);
  return exp + "." + hmac(exp);
}

export function verify(req) {
  const t = (req.headers.authorization || "").replace(/^Bearer /, "");
  const [exp, sig] = t.split(".");
  if (!exp || !sig || !secret() || +exp < Date.now()) return false;
  const ok = hmac(exp);
  return sig.length === ok.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(ok));
}

export function passwordOk(p) {
  const a = Buffer.from(String(p || ""));
  const b = Buffer.from(process.env.ADMIN_PASSWORD || "");
  return b.length > 0 && a.length === b.length && crypto.timingSafeEqual(a, b);
}
