import type { Metadata } from "next";
import { adminUser } from "@/lib/supabase-server";
import { simpanAkun } from "../actions";

export const metadata: Metadata = {
  title: "Akun admin — Admin XL Home",
  robots: { index: false, follow: false, nocache: true },
};

export default async function Akun({
  searchParams,
}: {
  searchParams?: Promise<{ ok?: string; error?: string }>;
}) {
  const user = await adminUser();
  const p = await searchParams;

  return (
    <div className="mx-auto max-w-2xl px-5 py-8 lg:px-8">
      <h1 className="text-xl font-semibold text-ink-950">Akun admin</h1>
      <p className="mt-1 text-sm text-ink-600">
        Ganti email atau password login. Disimpan di Supabase Auth, bukan di tabel.
      </p>

      {user?.demo ? (
        <p className="mt-6 rounded-lg bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-800">
          Mode demo aktif (SUPABASE_URL kosong). Ganti kredensial lewat env{" "}
          <code className="font-semibold">DEMO_ADMIN_EMAIL</code> /{" "}
          <code className="font-semibold">DEMO_ADMIN_PASSWORD</code>.
        </p>
      ) : (
        <form action={simpanAkun} className="mt-6 space-y-5 rounded-xl border border-ink-950/10 bg-white p-5">
          <label className="block">
            <span className="text-xs font-medium text-ink-700">Email</span>
            <input
              name="email"
              type="email"
              defaultValue={user?.email ?? ""}
              autoComplete="email"
              className="mt-1.5 h-11 w-full rounded-lg border border-ink-950/12 bg-paper px-3 text-sm outline-none focus:border-ink-800"
            />
            <span className="mt-1.5 block text-[11px] text-ink-500">
              Kalau email diganti, Supabase kirim tautan konfirmasi ke alamat baru.
            </span>
          </label>

          <label className="block">
            <span className="text-xs font-medium text-ink-700">Password baru</span>
            <input
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder="Kosongkan kalau tidak diganti"
              className="mt-1.5 h-11 w-full rounded-lg border border-ink-950/12 bg-paper px-3 text-sm outline-none focus:border-ink-800"
            />
            <span className="mt-1.5 block text-[11px] text-ink-500">Minimal 8 karakter.</span>
          </label>

          <button className="h-10 rounded-lg bg-xl-lime px-5 text-sm font-semibold text-ink-950 transition-colors hover:bg-xl-lime-deep">
            Simpan
          </button>

          {p?.ok && (
            <p role="status" className="rounded-lg bg-green-50 px-3 py-2 text-xs text-green-800">
              Tersimpan. Kalau email diganti, cek kotak masuk untuk konfirmasi.
            </p>
          )}
          {p?.error === "pendek" && (
            <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
              Password minimal 8 karakter.
            </p>
          )}
          {p?.error === "gagal" && (
            <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
              Gagal menyimpan. Coba lagi atau pakai password lain.
            </p>
          )}
        </form>
      )}
    </div>
  );
}
