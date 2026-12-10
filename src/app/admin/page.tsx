import Link from "next/link";
import { ArrowUpRight, MessagesSquare, MapPinned, TrendingUp, Inbox, Lightbulb } from "lucide-react";
import { adminUser, supabaseServer, supabaseSiap } from "@/lib/supabase-server";
import { rupiah, spark, bebas } from "@/lib/site";

type Lead = { nama: string; paket: string | null; status: string; created_at: string; sumber: string | null };

// ponytail: grafik digambar sebagai SVG/div CSS, tanpa pustaka chart. Ganti ke
// chart lib kalau butuh tooltip interaktif atau >30 seri.
const HARI = 14;
const MAKS_REKOMENDASI = 5;
const HARGA = new Map([...spark, ...bebas].map((p) => [p.nama, p.harga]));
const hariPendek = (n: number) => ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"][n];

function Kartu({ label, nilai, sub, ikon: Ikon }: { label: string; nilai: string; sub: string; ikon: typeof Inbox }) {
  return (
    <div className="rounded-xl border border-ink-950/10 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-xs text-ink-500">{label}</p>
        <Ikon size={15} strokeWidth={1.7} className="text-ink-300" />
      </div>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-ink-950 tnum">{nilai}</p>
      <p className="mt-0.5 text-[11px] text-ink-400">{sub}</p>
    </div>
  );
}

export default async function Ringkasan() {
  const user = await adminUser();
  let leads: Lead[] = [];

  if (supabaseSiap() && user) {
    const supabase = await supabaseServer();
    const { data } = await supabase
      .from("leads")
      .select("nama,paket,status,created_at,sumber")
      .order("created_at", { ascending: false })
      .limit(200);
    leads = (data ?? []) as Lead[];
  }

  const closing = leads.filter((l) => l.status === "closing").length;
  const batal = leads.filter((l) => l.status === "batal").length;
  const potensi = leads
    .filter((l) => l.status !== "batal" && l.paket && HARGA.has(l.paket))
    .reduce((n, l) => n + (HARGA.get(l.paket!) ?? 0), 0);

  // Grafik garis: lead masuk per hari, 14 hari terakhir.
  const mulai = new Date();
  mulai.setHours(0, 0, 0, 0);
  mulai.setDate(mulai.getDate() - (HARI - 1));
  const harian = Array.from({ length: HARI }, (_, i) => {
    const d = new Date(mulai);
    d.setDate(d.getDate() + i);
    const k = d.toDateString();
    return { label: hariPendek(d.getDay()), n: leads.filter((l) => new Date(l.created_at).toDateString() === k).length };
  });
  const maksHarian = Math.max(1, ...harian.map((h) => h.n));
  const total14 = harian.reduce((n, h) => n + h.n, 0);

  // Donut: status lead.
  const STATUS = [
    { k: "baru", warna: "#18448a" },
    { k: "dihubungi", warna: "#3e80c1" },
    { k: "closing", warna: "#b3d335" },
    { k: "batal", warna: "#c3d4ea" },
  ];
  const statusUrut = STATUS.map((s) => ({ ...s, n: leads.filter((l) => l.status === s.k).length }));
  const totalStatus = Math.max(1, leads.length);
  const R = 42;
  const C = 2 * Math.PI * R;
  let geser = 0;

  const perPaket = new Map<string, number>();
  leads.forEach((l) => {
    const k = l.paket ?? "Belum ditentukan";
    perPaket.set(k, (perPaket.get(k) ?? 0) + 1);
  });
  const paketUrut = [...perPaket.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
  const maks = Math.max(1, ...paketUrut.map((p) => p[1]));
  const teratas = paketUrut[0];

  const rekomendasi: { teks: string; href?: string }[] = [];
  const baru = statusUrut.find((s) => s.k === "baru")?.n ?? 0;
  if (baru > 0) rekomendasi.push({ teks: `${baru} lead belum dihubungi.`, href: "/admin/pesan?status=baru" });
  if (teratas && teratas[0] !== "Belum ditentukan")
    rekomendasi.push({ teks: `${teratas[0]} paling diminati (${teratas[1]} lead).`, href: "/admin/pesan" });
  const belumPaket = perPaket.get("Belum ditentukan") ?? 0;
  if (belumPaket > 0) rekomendasi.push({ teks: `${belumPaket} lead belum pilih paket.`, href: "/admin/pesan" });
  if (leads.length) {
    const cr = Math.round((closing / leads.length) * 100);
    rekomendasi.push(
      cr >= 30
        ? { teks: `Konversi ${cr}% — pertahankan alur sekarang.` }
        : { teks: `Konversi ${cr}% — tinjau lead berstatus dihubungi.`, href: "/admin/pesan?status=dihubungi" },
    );
  }
  if (total14 === 0) rekomendasi.push({ teks: `Belum ada lead ${HARI} hari terakhir.` });

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 lg:px-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-ink-950">Ringkasan</h1>
          <p className="mt-1 text-sm text-ink-600">Kondisi lead terbaru.</p>
        </div>
        <Link
          href="/admin/chat"
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ink-950 px-3.5 text-xs font-semibold text-white hover:bg-ink-800"
        >
          Buka percakapan
          <ArrowUpRight size={14} />
        </Link>
      </header>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Kartu label="Lead masuk" nilai={String(leads.length)} sub={`${total14} dalam ${HARI} hari`} ikon={Inbox} />
        <Kartu label="Closing" nilai={String(closing)} sub={`${leads.length ? Math.round((closing / leads.length) * 100) : 0}% dari lead`} ikon={TrendingUp} />
        <Kartu label="Potensi / bulan" nilai={potensi ? rupiah(potensi) : "—"} sub="dari lead aktif" ikon={MapPinned} />
        <Kartu label="Batal" nilai={String(batal)} sub="lead gugur" ikon={MessagesSquare} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <section className="rounded-xl border border-ink-950/10 bg-white p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-sm font-semibold text-ink-950">Lead masuk per hari</h2>
            <span className="text-[11px] text-ink-400">{HARI} hari terakhir</span>
          </div>
          <div className="mt-4 flex h-40 items-end gap-1">
            {harian.map((h, i) => (
              <div key={i} className="group flex flex-1 flex-col items-center justify-end gap-1 self-stretch">
                <span className="text-[10px] tabular-nums text-ink-400">{h.n || ""}</span>
                <div
                  className="w-full rounded-t bg-ink-700/15 transition-colors group-hover:bg-xl-lime"
                  style={{ height: `${(h.n / maksHarian) * 100}%`, minHeight: h.n ? 3 : 1 }}
                  title={`${h.n} lead`}
                />
                <span className="text-[10px] text-ink-400">{h.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-ink-950/10 bg-white p-5">
          <h2 className="text-sm font-semibold text-ink-950">Status lead</h2>
          {leads.length === 0 ? (
            <p className="mt-4 text-sm text-ink-500">Belum ada data lead.</p>
          ) : (
            <div className="mt-3 flex items-center gap-5">
              <svg viewBox="0 0 100 100" className="size-32 shrink-0 -rotate-90">
                <circle cx="50" cy="50" r={R} fill="none" stroke="#eef2f8" strokeWidth="12" />
                {statusUrut.map((s) => {
                  const len = (s.n / totalStatus) * C;
                  const el = (
                    <circle
                      key={s.k}
                      cx="50"
                      cy="50"
                      r={R}
                      fill="none"
                      stroke={s.warna}
                      strokeWidth="12"
                      strokeDasharray={`${len} ${C - len}`}
                      strokeDashoffset={-geser}
                    />
                  );
                  geser += len;
                  return el;
                })}
              </svg>
              <ul className="min-w-0 space-y-1.5">
                {statusUrut.map((s) => (
                  <li key={s.k} className="flex items-center gap-2 text-xs">
                    <span className="size-2 shrink-0 rounded-full" style={{ background: s.warna }} />
                    <span className="flex-1 capitalize text-ink-700">{s.k}</span>
                    <span className="tabular-nums text-ink-400">{s.n}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className="rounded-xl border border-ink-950/10 bg-white p-5">
          <h2 className="text-sm font-semibold text-ink-950">Minat per paket</h2>
          {paketUrut.length === 0 ? (
            <p className="mt-4 text-sm text-ink-500">Belum ada data lead.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {paketUrut.map(([nama, n]) => (
                <li key={nama}>
                  <div className="mb-1 flex items-baseline justify-between gap-3">
                    <span className="truncate text-xs text-ink-700">{nama}</span>
                    <span className="text-xs tabular-nums text-ink-400">{n}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-ink-950/6">
                    <div className="h-1.5 rounded-full bg-xl-lime" style={{ width: `${(n / maks) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-xl border border-ink-950/10 bg-white p-5">
          <div className="flex items-center gap-2">
            <Lightbulb size={15} strokeWidth={1.7} className="text-xl-lime-deep" />
            <h2 className="text-sm font-semibold text-ink-950">Rekomendasi</h2>
          </div>
          {rekomendasi.length === 0 ? (
            <p className="mt-3 text-sm text-ink-500">Belum ada yang perlu ditindak.</p>
          ) : (
            <ul className="mt-3 divide-y divide-ink-950/6">
              {rekomendasi.slice(0, MAKS_REKOMENDASI).map((r) => (
                <li key={r.teks} className="py-2.5 text-xs text-ink-700">
                  {r.href ? (
                    <Link href={r.href} className="inline-flex items-center gap-1 hover:text-ink-950 hover:underline">
                      {r.teks}
                      <ArrowUpRight size={12} className="text-ink-400" />
                    </Link>
                  ) : r.teks}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
