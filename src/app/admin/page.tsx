import Link from "next/link";
import { ArrowUpRight, MessagesSquare, MapPinned, TrendingUp, Inbox } from "lucide-react";
import { adminUser, supabaseServer, supabaseSiap } from "@/lib/supabase-server";
import { demoLeads, demoChat } from "@/lib/demo-data";
import { rupiah, spark, bebas } from "@/lib/site";

type Lead = { nama: string; paket: string | null; status: string; created_at: string; sumber: string | null };

const HARGA = new Map([...spark, ...bebas].map((p) => [p.nama, p.harga]));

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
  let leads: Lead[] = demoLeads;
  let jumlahChat = demoChat.length;

  if (supabaseSiap() && user) {
    const supabase = await supabaseServer();
    const [l, c] = await Promise.all([
      supabase.from("leads").select("nama,paket,status,created_at,sumber").order("created_at", { ascending: false }).limit(200),
      supabase.from("chat_messages").select("conversation_id").limit(1000),
    ]);
    leads = (l.data ?? []) as Lead[];
    jumlahChat = new Set(((c.data ?? []) as { conversation_id: string }[]).map((x) => x.conversation_id)).size;
  }

  const closing = leads.filter((l) => l.status === "closing").length;
  const potensi = leads
    .filter((l) => l.status !== "batal" && l.paket && HARGA.has(l.paket))
    .reduce((n, l) => n + (HARGA.get(l.paket!) ?? 0), 0);

  const perPaket = new Map<string, number>();
  leads.forEach((l) => {
    const k = l.paket ?? "Belum ditentukan";
    perPaket.set(k, (perPaket.get(k) ?? 0) + 1);
  });
  const paketUrut = [...perPaket.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
  const maks = Math.max(1, ...paketUrut.map((p) => p[1]));

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 lg:px-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-ink-950">Ringkasan</h1>
          <p className="mt-1 text-sm text-ink-600">Kondisi lead dan chat terbaru.</p>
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
        <Kartu label="Lead masuk" nilai={String(leads.length)} sub="200 terbaru" ikon={Inbox} />
        <Kartu label="Closing" nilai={String(closing)} sub={`${leads.length ? Math.round((closing / leads.length) * 100) : 0}% dari lead`} ikon={TrendingUp} />
        <Kartu label="Potensi / bulan" nilai={potensi ? rupiah(potensi) : "—"} sub="dari lead aktif" ikon={MapPinned} />
        <Kartu label="Chat chatbot" nilai={String(jumlahChat)} sub="percakapan unik" ikon={MessagesSquare} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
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
          <h2 className="text-sm font-semibold text-ink-950">Lead terbaru</h2>
          {leads.length === 0 ? (
            <p className="mt-4 text-sm text-ink-500">Belum ada lead masuk.</p>
          ) : (
            <ul className="mt-3 divide-y divide-ink-950/6">
              {leads.slice(0, 6).map((l, i) => (
                <li key={i} className="py-2.5">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-xs font-medium text-ink-950">{l.nama}</p>
                    <span className="rounded bg-ink-950/5 px-1.5 py-0.5 text-[10px] capitalize text-ink-500">{l.status}</span>
                  </div>
                  <p className="truncate text-[11px] text-ink-500">{l.paket ?? "minta rekomendasi"}</p>
                  <p className="text-[10px] text-ink-400">
                    {new Date(l.created_at).toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}
                    {" · "}
                    {l.sumber ?? "web"}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
