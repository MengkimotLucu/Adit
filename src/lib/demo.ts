// Mode demo: dipakai selama SUPABASE_URL kosong agar dashboard bisa direview
// tanpa database. Begitu Supabase asli terisi, semua helper di sini jadi no-op
// dan auth kembali 100% ke Supabase.

import { cookies } from "next/headers";
import { createHash, timingSafeEqual } from "node:crypto";

export const MODE_DEMO = !process.env.SUPABASE_URL;

export const DEMO_COOKIE = "demo_admin";

const demoEmail = process.env.DEMO_ADMIN_EMAIL ?? "admin@demo";
const demoPassword = process.env.DEMO_ADMIN_PASSWORD ?? "admin123";

export const demoKredensial = () => ({ email: demoEmail, password: demoPassword });

// Cookie bertanda tangan, bukan "1": tanpa secret tak bisa dipalsukan walau kode bocor.
const hash = (v: string) => createHash("sha256").update(`${v}|${demoPassword}`).digest("hex");
const COOKIE_VAL = hash(demoEmail);

const cocok = (a: string, b: string) => {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
};

export async function demoMasuk(email: string, password: string) {
  if (!MODE_DEMO || !cocok(email, demoEmail) || !cocok(password, demoPassword)) return false;
  (await cookies()).set(DEMO_COOKIE, COOKIE_VAL, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: 60 * 60 * 8,
  });
  return true;
}

export async function demoKeluar() {
  (await cookies()).delete({ name: DEMO_COOKIE, path: "/admin" });
}

export async function demoUser() {
  if (!MODE_DEMO) return null;
  const c = (await cookies()).get(DEMO_COOKIE);
  return c?.value && cocok(c.value, COOKIE_VAL) ? demoEmail : null;
}
