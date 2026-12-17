import type { Metadata } from "next";
import { adminUser, supabaseServer, supabaseSiap } from "@/lib/supabase-server";
import { demoChat } from "@/lib/demo-data";
import Inbox from "./inbox";

export const metadata: Metadata = {
  title: "Percakapan — Admin XL Home",
  robots: { index: false, follow: false, nocache: true },
};

export type Percakapan = {
  id: string;
  waktu: string;
  pesanTerakhir: string | null;
  balasan: string | null;
  telepon: string | null;
  transcript: { role: string; content: string; ts?: string }[];
};

export default async function Chat({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const user = await adminUser();
  const { c } = await searchParams;
  let daftar: Percakapan[] = [];

  if (supabaseSiap() && user) {
    const supabase = await supabaseServer();
    const { data } = await supabase
      .from("chat_messages")
      .select("conversation_id,last_message,last_reply,transcript,created_at,customer_phone")
      .order("created_at", { ascending: false })
      .limit(200);

    // Satu baris per conversation_id: pertahankan yang paling baru.
    const seen = new Set<string>();
    daftar = ((data ?? []) as Record<string, unknown>[]).flatMap((r) => {
      const id = String(r.conversation_id);
      if (seen.has(id)) return [];
      seen.add(id);
      const tr = Array.isArray(r.transcript) ? (r.transcript as { role: string; content: string; ts?: string }[]) : [];
      return [
        {
          id,
          waktu: String(r.created_at),
          pesanTerakhir: (r.last_message as string | null) ?? null,
          balasan: (r.last_reply as string | null) ?? null,
          telepon: (r.customer_phone as string | null) ?? null,
          transcript: tr,
        },
      ];
    });
  } else {
    daftar = demoChat.map((c) => ({ ...c, telepon: null }));
  }

  // Default: yang dipilih dari URL, kalau tidak ada jangan auto-pilih supaya di mobile
  // tetap tampil daftar dulu (bukan langsung lompat ke satu percakapan).
  return <Inbox daftar={daftar} terpilih={c ?? null} />;
}
