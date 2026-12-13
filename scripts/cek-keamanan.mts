// Cek regresi: rate-limit + validator nomor. Jalankan: node --experimental-strip-types scripts/cek-keamanan.mts
import assert from "node:assert/strict";
import { boleh } from "../src/lib/rate-limit.ts";
import { normalHp } from "../src/lib/hp.ts";

// Rate limit: 8 panggilan per menit, ke-9 ditolak, IP lain tetap lolos.
const ip = `test-${Date.now()}`;
for (let i = 0; i < 8; i++) assert.equal(boleh(ip, 8, 60_000), true, `panggilan ${i + 1} harus lolos`);
assert.equal(boleh(ip, 8, 60_000), false, "panggilan ke-9 harus ditolak");
assert.equal(boleh(`${ip}-lain`, 8, 60_000), true, "IP lain tetap lolos");

// Nomor HP: sah diterima, gadungan ditolak.
const sah = ["081234567890", "081398765432", "085612345678", "081234567800"];
const palsu = ["081200000000", "08123456789012345678"];
sah.forEach((n) => console.log("sah  ", n, "->", normalHp(n)));
palsu.forEach((n) => console.log("palsu", n, "->", normalHp(n)));
sah.forEach((n) => assert.ok(normalHp(n), `${n} harus sah`));
palsu.forEach((n) => assert.equal(normalHp(n), null, `${n} harus ditolak`));

console.log("ok: assertion keamanan lolos");
