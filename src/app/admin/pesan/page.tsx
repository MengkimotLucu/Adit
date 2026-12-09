import type { Metadata } from "next";
import { adminUser, supabaseServer, supabaseSiap } from "@/lib/supabase-server";
import { demoLeads } from "@/lib/demo-data";
import { wa } from "@/lib/site";
import { ubahStatus, hapusLead } from "../actions";
import FilterStatus from "./filter";

export const metadata: Metadata = {
  title: "Lead — Admin XL Home",
  robots: { index: false, follow: false, nocache: true },
};

const STATUS = ["baru", "dihubungi", "closing", "batal"] as const;

type Lead = {
  id: string;
  nama: string;
  wa: string;
  alamat: string;
  paket: string | null;
  sumber: string | null;
  status: string;
  created_at: string;
};

export default async function Pesan({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const user = await adminUser();
  const { status } = await searchParams;
  let leads: Lead[] = [...demoLeads];
  let error: string | null = null;

  if (supabaseSiap() && user) {
    const supabase = await supabaseServer();
    let q = supabase
      .from("leads")
      .select("id,nama,wa,alamat,paket,sumber,status,created_at")
      .order("created_at", { ascending: false })
      .limit(300);
    if (status && (STATUS as readonly string[]).includes(status)) q = q.eq("status", status);
    const { data, error: e } = await q;
    leads = (data ?? []) as Lead[];
    error = e?.message ?? null;
  }

  if (status && (STATUS as readonly string[]).includes(status)) {
    leads = leads.filter((l) => l.status === status);
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 lg:px-8">
      <header>
        <h1 className="text-xl font-semibold text-ink-950">Lead</h1>
        <p className="mt-1 text-sm text-ink-600">Kiriman form dan chatbot, terbaru di atas.</p>
      </header>

      <div className="mt-5">
        <FilterStatus status={status} daftar={STATUS} />
      </div>

      {error && (
        <p className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
          Database belum siap: {error}. Jalankan <code>supabase/schema.sql</code> di SQL Editor Supabase.
        </p>
      )}

      {leads.length === 0 && !error && (
        <p className="mt-10 text-sm text-ink-500">Belum ada lead masuk.</p>
      )}

      <div className="mt-4 overflow-hidden rounded-xl border border-ink-950/10 bg-white">
        {leads.map((l) => (
          <div key={l.id} className="grid gap-3 border-b border-ink-950/6 p-4 last:border-0 sm:grid-cols-[1fr_auto] sm:items-start">
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ink-950">
                {l.nama}
                <span className="rounded-md bg-ink-950/5 px-1.5 py-0.5 text-[11px] font-medium capitalize text-ink-600">
                  {l.status}
                </span>
                <span className="text-[11px] font-normal text-ink-500">{l.paket ?? "minta rekomendasi"}</span>
              </p>
              <a
                href={wa(l.wa, `Halo ${l.nama}, soal pasang XL Home di ${l.alamat}.`)}
                target="_blank"
                rel="noopener"
                className="mt-1 inline-block text-sm text-ink-800 underline-offset-2 hover:underline"
              >
                {l.wa}
              </a>
              <p className="mt-1 max-w-[60ch] text-xs leading-relaxed text-ink-600">{l.alamat}</p>
              <p className="mt-1 text-[11px] text-ink-400">
                {new Date(l.created_at).toLocaleString("id-ID")} · {l.sumber ?? "web"}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {STATUS.filter((s) => s !== l.status).map((s) => (
                <form key={s} action={ubahStatus.bind(null, l.id, s)}>
                  <button className="h-8 rounded-md border border-ink-950/12 px-2.5 text-[11px] capitalize text-ink-700 transition-colors hover:border-ink-950/30">
                    {s}
                  </button>
                </form>
              ))}
              <form action={hapusLead.bind(null, l.id)}>
                <button className="h-8 rounded-md px-2.5 text-[11px] text-ink-400 transition-colors hover:text-red-700">
                  Hapus
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
