// Rate limit in-memory, cukup untuk cegah spam chat/lead dari satu IP.
// ponytail: per-instance (hilang saat serverless cold start / multi-region).
// Ganti ke Upstash/Redis kalau spam masih tembus di production.
const jendela = new Map<string, { n: number; exp: number }>();

/** true = boleh lanjut. */
export function boleh(ip: string, maks: number, ms: number): boolean {
  const now = Date.now();
  const k = ip;
  const s = jendela.get(k);
  if (!s || s.exp < now) {
    jendela.set(k, { n: 1, exp: now + ms });
    if (jendela.size > 5000) {
      for (const [key, v] of jendela) if (v.exp < now) jendela.delete(key);
    }
    return true;
  }
  if (s.n >= maks) return false;
  s.n += 1;
  return true;
}

export const ipDari = (req: Request) =>
  (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() ||
  req.headers.get("x-real-ip") ||
  "lokal";
