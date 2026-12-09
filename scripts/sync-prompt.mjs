// Sinkronkan system prompt chatbot ke tabel settings lewat REST (service key).
// Jalankan: node scripts/sync-prompt.mjs
import fs from "node:fs";
import path from "node:path";

const env = Object.fromEntries(
  fs
    .readFileSync(path.join(import.meta.dirname, "..", ".env.local"), "utf8")
    .split(/\r?\n/)
    .filter((l) => l.includes("=") && !l.trim().startsWith("#"))
    .map((l) => {
      const i = l.indexOf("=");
      return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
    }),
);

const prompt = fs.readFileSync(process.argv[2], "utf8");

const r = await fetch(`${env.SUPABASE_URL}/rest/v1/settings?id=eq.1`, {
  method: "PATCH",
  headers: {
    "content-type": "application/json",
    apikey: env.SUPABASE_SERVICE_ROLE_KEY,
    authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
    prefer: "return=representation",
  },
  body: JSON.stringify({ system_prompt: prompt, updated_at: new Date().toISOString() }),
});

if (!r.ok) {
  console.error("HTTP", r.status, await r.text());
  process.exit(1);
}
const [row] = await r.json();
console.log("prompt tersimpan:", row.system_prompt.length, "karakter");
