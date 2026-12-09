// Mode demo: dipakai selama SUPABASE_URL kosong agar dashboard bisa direview
// tanpa database. Begitu Supabase asli terisi, semua helper di sini jadi no-op
// dan auth kembali 100% ke Supabase.

import { cookies } from "next/headers";

export const MODE_DEMO = !process.env.SUPABASE_URL;

export const DEMO_COOKIE = "demo_admin";

const demoEmail = process.env.DEMO_ADMIN_EMAIL ?? "admin@demo";
const demoPassword = process.env.DEMO_ADMIN_PASSWORD ?? "admin123";

export const demoKredensial = () => ({ email: demoEmail, password: demoPassword });

export async function demoMasuk(email: string, password: string) {
  if (!MODE_DEMO || email !== demoEmail || password !== demoPassword) return false;
  (await cookies()).set(DEMO_COOKIE, "1", {
    httpOnly: true,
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
  return c?.value === "1" ? demoEmail : null;
}
