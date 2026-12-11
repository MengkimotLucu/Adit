import type { Metadata } from "next";
import { adminUser, supabaseServer, supabaseSiap } from "@/lib/supabase-server";
import { demoProspek } from "@/lib/demo-data";
import Kontrol from "./kontrol";

export const metadata: Metadata = {
  title: "Prospek OSM — Admin XL Home",
  robots: { index: false, follow: false, nocache: true },
};

export type ProspekBaris = {
  id: string;
  osm_id: string;
  nama: string;
  jenis: string;
  wilayah: string;
  status: string;
  skor: number | null;
  skor_catatan: string | null;
  coverage_status?: string | null;
};

const PER_HALAMAN = 25;

export default async function ProspekPage({
  searchParams,
}: {
  searchParams: Promise<{ hal?: string; q?: string; status?: string }>;
}) {
  const user = await adminUser();
  const { hal, q, status } = await searchParams;

  const halaman = Math.max(1, Number(hal) || 1);
  const cari = (q ?? "").trim();
  const filterStatus = (status ?? "").trim();

  let baris: ProspekBaris[] = demoProspek;
  let total = demoProspek.length;
  let error: string | null = null;

  if (supabaseSiap() && user) {
    const supabase = await supabaseServer();
    const dari = (halaman - 1) * PER_HALAMAN;

    let query = supabase
      .from("prospek")
      .select("id,osm_id,nama,jenis,wilayah,status,skor,skor_catatan,coverage_status", { count: "exact" })
      .order("created_at", { ascending: false })
      .order("id")
      .range(dari, dari + PER_HALAMAN - 1);

    if (cari) query = query.ilike("nama", `%${cari.replace(/[%,()]/g, " ")}%`);
    if (filterStatus) query = query.eq("status", filterStatus);

    const { data, count, error: e } = await query;
    baris = (data ?? []) as ProspekBaris[];
    total = count ?? baris.length;
    error = e?.message ?? null;
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 lg:px-8">
      <header>
        <h1 className="text-xl font-semibold text-ink-950">Prospek perumahan</h1>
        <p className="mt-1 max-w-[72ch] text-sm leading-relaxed text-ink-600">
          Ditarik dari OpenStreetMap (perumahan/cluster/apartemen ber-nama di Bandung Raya). Risiko
          akses dihitung dari jarak ke kawasan lindung, sungai, dan jalan tol. Itu bukan coverage
          XL HOME dan bukan izin resmi. Status coverage diisi manual setelah dicek ke sistem XL.
          Data © kontributor OpenStreetMap, ODbL.
        </p>
      </header>

      {error && (
        <p className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
          Tabel belum siap: {error}. Jalankan <code>supabase/schema.sql</code>.
        </p>
      )}

      <div className="mt-6">
        <Kontrol
          prospek={baris}
          total={total}
          halaman={halaman}
          perHalaman={PER_HALAMAN}
          cari={cari}
          status={filterStatus}
        />
      </div>
    </div>
  );
}
