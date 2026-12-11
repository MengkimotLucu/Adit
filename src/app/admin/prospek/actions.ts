"use server";

import { revalidatePath } from "next/cache";
import { adminUser, supabaseServer, supabaseSiap } from "@/lib/supabase-server";
import { tarikOverpass } from "@/lib/prospek";
import { skorLokasi } from "@/lib/zonasi";

async function klien() {
  const user = await adminUser();
  if (!user) throw new Error("Harus login admin");
  return supabaseServer();
}

export type HasilImpor = { ok: boolean; pesan: string };

export async function imporOSM(): Promise<HasilImpor> {
  let data: Awaited<ReturnType<typeof tarikOverpass>>;
  try {
    data = await tarikOverpass();
  } catch (e) {
    return { ok: false, pesan: e instanceof Error ? e.message : "Overpass gagal" };
  }
  if (!data.length) return { ok: false, pesan: "Tidak ada perumahan bernama di bbox ini." };
  if (!supabaseSiap()) return { ok: true, pesan: `${data.length} prospek terbaca dari OSM (mode demo, tidak disimpan).` };

  const supabase = await klien();
  for (let i = 0; i < data.length; i += 100) {
    const potong = data.slice(i, i + 100);
    const { error } = await supabase.from("prospek").upsert(
      potong.map((p) => ({ ...p, status: "belum_dikunjungi", sumber: "osm", updated_at: new Date().toISOString() })),
      { onConflict: "osm_id" },
    );
    if (error) return { ok: false, pesan: `${error.message} (berhenti di ${i}/${data.length})` };
  }

  revalidatePath("/admin/prospek");
  return { ok: true, pesan: `${data.length} prospek dari OSM disimpan.` };
}

async function hitungSatu(id: string): Promise<HasilImpor> {
  const supabase = await klien();
  const { data } = await supabase.from("prospek").select("lat,lon").eq("id", id).maybeSingle();
  if (!data) return { ok: false, pesan: "Prospek tidak ditemukan" };

  const s = await skorLokasi(data.lat as number, data.lon as number);
  await supabase
    .from("prospek")
    .update({
      skor: s.skor,
      skor_catatan: s.catatan,
      hutan_m: s.hutan_m,
      sungai_m: s.sungai_m,
      tol_m: s.tol_m,
      skor_dicek: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  return { ok: s.skor !== null, pesan: s.skor === null ? s.catatan : `Skor ${s.skor} · ${s.catatan}` };
}

export async function cekZonasiProspek(id: string): Promise<HasilImpor> {
  if (!supabaseSiap()) return { ok: false, pesan: "Cek butuh database Supabase." };
  const r = await hitungSatu(id);
  revalidatePath("/admin/prospek");
  return r;
}

/** Berurutan, maksimal 5 id per panggilan agar tidak membebani Overpass. */
export async function cekSemuaZonasi(ids: string[]): Promise<HasilImpor> {
  if (!supabaseSiap()) return { ok: false, pesan: "Cek butuh database Supabase." };
  const paket = ids.slice(0, 5);
  if (!paket.length) return { ok: false, pesan: "Tidak ada prospek tanpa skor di halaman ini." };

  let sukses = 0;
  let terakhir = "";
  for (const id of paket) {
    const r = await hitungSatu(id);
    if (r.ok) sukses += 1;
    else terakhir = r.pesan;
  }
  revalidatePath("/admin/prospek");
  return {
    ok: sukses > 0,
    pesan: `${sukses}/${paket.length} skor terisi.${sukses < paket.length && terakhir ? ` Error: ${terakhir}` : ""}`,
  };
}

export async function ubahStatusProspek(id: string, status: string): Promise<HasilImpor> {
  if (!supabaseSiap()) return { ok: true, pesan: "" };
  const supabase = await klien();
  await supabase.from("prospek").update({ status, updated_at: new Date().toISOString() }).eq("id", id);
  revalidatePath("/admin/prospek");
  return { ok: true, pesan: "" };
}

/** Status coverage diisi manual dari hasil cek sistem XL HOME, bukan dari skor OSM. */
export async function ubahCoverage(id: string, coverage: string): Promise<HasilImpor> {
  if (!supabaseSiap()) return { ok: true, pesan: "" };
  const supabase = await klien();
  await supabase
    .from("prospek")
    .update({
      coverage_status: coverage,
      coverage_checked_at: coverage === "belum" ? null : new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);
  revalidatePath("/admin/prospek");
  return { ok: true, pesan: "" };
}
