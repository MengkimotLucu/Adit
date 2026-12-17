import type { Metadata } from "next";
import { adminUser, supabaseSiap } from "@/lib/supabase-server";
import { MODE_DEMO } from "@/lib/demo";
import { masuk, keluar } from "./actions";
import Sidebar from "./sidebar";
import IdleLogout from "./idle-logout";

export const metadata: Metadata = {
  title: "Admin — XL Home Bandung",
  robots: { index: false, follow: false, nocache: true },
};

export default async function AdminLayout({
  children,
  searchParams,
}: {
  children: React.ReactNode;
  searchParams?: Promise<{ error?: string }>;
}) {
  const [user, params] = await Promise.all([adminUser(), searchParams]);
  const errorParam = params?.error;
  // Production tanpa Supabase = demo aktif = pintu terbuka. Jangan pernah sampai staging live di sini.
  const demoDiblokir = MODE_DEMO && process.env.NEXT_PUBLIC_DEMO !== "1";

  // Belum ada sesi: halaman login berdiri sendiri, tanpa sidebar.
  if (!user || demoDiblokir) {
    return (
      <main className="grid min-h-dvh place-items-center bg-paper px-5 py-12">
        <div className="w-full max-w-sm">
          {demoDiblokir ? (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs leading-relaxed text-red-800">
              Dashboard belum dikonfigurasi: <code>SUPABASE_URL</code> / <code>SUPABASE_ANON_KEY</code> kosong.
              Login dimatikan di production. Isi env di Vercel lalu redeploy.
            </div>
          ) : (
            <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/xl-home.svg" alt="XL Home" className="h-6 w-auto" width={248} height={72} />
          <h1 className="mt-8 text-xl font-semibold text-ink-950">Masuk dashboard</h1>
          <p className="mt-1 text-sm text-ink-600">Kelola lead, prospek, dan chat chatbot.</p>

          <form action={masuk} className="mt-7 space-y-4">
            <label className="block">
              <span className="text-xs font-medium text-ink-700">Email</span>
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                className="mt-1.5 h-11 w-full rounded-lg border border-ink-950/12 bg-white px-3 text-sm outline-none focus:border-ink-800"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-ink-700">Password</span>
              <input
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className="mt-1.5 h-11 w-full rounded-lg border border-ink-950/12 bg-white px-3 text-sm outline-none focus:border-ink-800"
              />
            </label>
            <button
              type="submit"
              className="h-11 w-full rounded-lg bg-xl-lime text-sm font-semibold text-ink-950 transition-colors hover:bg-xl-lime-deep"
            >
              Masuk
            </button>
            {errorParam === "1" && (
              <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
                Email atau password tidak cocok.
              </p>
            )}
            {!supabaseSiap() && (
              <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-800">
                Mode demo: masuk dengan <code className="font-semibold">{process.env.DEMO_ADMIN_EMAIL ?? "admin@demo"}</code> /{" "}
                <code className="font-semibold">{process.env.DEMO_ADMIN_PASSWORD ?? "admin123"}</code>. Aktif sampai Supabase diisi.
              </p>
            )}
          </form>
            </>
          )}
        </div>
      </main>
    );
  }

  return (
    <div className="grid min-h-dvh grid-cols-1 bg-paper lg:grid-cols-[248px_1fr]">
      <IdleLogout keluar={keluar} />
      <Sidebar email={user.email ?? ""} keluar={keluar} />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
