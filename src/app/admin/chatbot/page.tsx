import type { Metadata } from "next";
import { adminUser } from "@/lib/supabase-server";
import { simpanPengaturan } from "../actions";

export const metadata: Metadata = {
  title: "Chatbot — Admin XL Home",
  robots: { index: false, follow: false, nocache: true },
};

type Settings = {
  greeting: string;
  system_prompt: string;
  wa_primary: string;
  wa_secondary: string;
  chatbot_aktif: boolean;
};

export default async function Chatbot() {
  // Ponytail: pengaturan sengaja hidup di Server Action + env selama Supabase belum diisi.
  const user = await adminUser();
  let s: Settings | null = null;
  if (user && process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY) {
    const { supabaseServer } = await import("@/lib/supabase-server");
    const supabase = await supabaseServer();
    const { data } = await supabase.from("settings").select("*").eq("id", 1).maybeSingle();
    s = data as Settings | null;
  }

  return (
    <div className="mx-auto max-w-2xl px-5 py-8 lg:px-8">
      <h1 className="text-xl font-semibold text-ink-950">Pengaturan chatbot</h1>
      <p className="mt-1 text-sm text-ink-600">Persona bot, sapaan awal, dan nomor WhatsApp cadangan.</p>

      <form action={simpanPengaturan} className="mt-6 space-y-5 rounded-xl border border-ink-950/10 bg-white p-5">
        <label className="block">
          <span className="text-xs font-medium text-ink-700">Sapaan pertama</span>
          <textarea
            name="greeting"
            rows={3}
            defaultValue={s?.greeting ?? ""}
            className="mt-1.5 w-full resize-none rounded-lg border border-ink-950/12 bg-paper px-3 py-2.5 text-sm outline-none focus:border-ink-800"
          />
        </label>

        <label className="block">
          <span className="text-xs font-medium text-ink-700">System prompt</span>
          <textarea
            name="system_prompt"
            rows={14}
            defaultValue={s?.system_prompt ?? ""}
            className="mt-1.5 w-full resize-y rounded-lg border border-ink-950/12 bg-paper px-3 py-2.5 font-mono text-xs leading-relaxed outline-none focus:border-ink-800"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-medium text-ink-700">WA utama</span>
            <input
              name="wa_primary"
              defaultValue={s?.wa_primary ?? ""}
              placeholder="628976461233"
              className="mt-1.5 h-11 w-full rounded-lg border border-ink-950/12 bg-paper px-3 text-sm outline-none focus:border-ink-800"
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-ink-700">WA kedua</span>
            <input
              name="wa_secondary"
              defaultValue={s?.wa_secondary ?? ""}
              placeholder="6281977655046"
              className="mt-1.5 h-11 w-full rounded-lg border border-ink-950/12 bg-paper px-3 text-sm outline-none focus:border-ink-800"
            />
          </label>
        </div>

        <label className="flex items-center gap-2.5 text-sm text-ink-800">
          <input type="checkbox" name="chatbot_aktif" defaultChecked={s?.chatbot_aktif ?? true} className="size-4 accent-xl-lime" />
          Chatbot aktif di halaman publik
        </label>

        <button className="h-10 rounded-lg bg-xl-lime px-5 text-sm font-semibold text-ink-950 transition-colors hover:bg-xl-lime-deep">
          Simpan
        </button>
      </form>
    </div>
  );
}
