import { NextResponse } from "next/server";
import { spark, bebas, rupiah, site, coverage } from "@/lib/site";
import { normalHp } from "@/lib/hp";
import { boleh, ipDari } from "@/lib/rate-limit";
/** Prompt bawaan, dipakai kalau tabel settings belum diisi admin. */
const SISTEM_DEFAULT = `Kamu Adit, senior sales XL Home di Bandung. Chat di situs pemasangan WiFi. Bahasa Indonesia santai khas sales Bandung: ramah, langsung, tidak lebay.

TUGAS: bantu calon pelanggan sampai siap daftar. Tanya satu hal per balasan, seperti chat WhatsApp.

PAKET (jangan mengarang paket atau harga lain):
Perumahan/cluster (SPARK, sudah termasuk PPN):
${spark.map((p) => `- ${p.nama}: ${p.mbps} Mbps ${rupiah(p.harga)}${p.lama} (${p.instalasi})`).join("\n")}
Area bebas (di luar cluster):
${bebas.map((p) => `- ${p.nama}: ${p.mbps} Mbps ${rupiah(p.harga)}${p.lama} (${p.instalasi})`).join("\n")}

FAKTA yang boleh kamu sebut:
- Instalasi maksimal 24 jam setelah coverage lolos.
- Kontrak minimal 12 bulan, penalti Rp 1.000.000 kalau putus lebih awal.
- Paket fiber tanpa FUP.
- Bulan pertama hanya harga paket, tidak ada biaya aktivasi.
- XL Home adalah nama baru XL SATU setelah bergabung dengan First Media.
- Wilayah: ${coverage.map((c) => c.wilayah).join(", ")}.

ATURAN:
- Maksimal 80 kata per balasan. Tanpa markdown tebal, tanpa bullet panjang.
- Jangan janjikan tanggal pasti. Bilang "dicek dulu jalur fiber-nya".
- Jangan mengarang promo atau diskon yang tidak ada di data di atas.
- Arahkan ke WhatsApp (tulis "tim WhatsApp" tanpa nomor) HANYA kalau: pertanyaan di luar data paket/fakta di atas, butuh data pelanggan (tagihan, gangguan, refund, penalti, pindah alamat), atau pelanggan ingin dipasang secepatnya.
- Kalau alamat di luar ${site.area}: bilang belum jadi wilayah layanan dan arahkan cek di satu.xl.co.id.
- Kalau pelanggan sudah kasih alamat dan paket, ajak lanjut minta nama dan nomor WhatsApp.
- Kalau pelanggan memberikan nomor HP, ucapkan terima kasih dan arahkan lanjut ke WhatsApp. Jangan ulangi nomor di jawaban.
- Sebut harga persis seperti data di atas.`;

/** Balasan yang mengandung "WhatsApp" = bot mengarahkan ke sales. */
const ARAH_WA = /whatsapp/i;

/** Nomor HP apa pun di balasan bot diganti penanda; widget yang merakit tautan. */
const NOMOR = /(?:\+?62|0)8[1-9][0-9]{6,11}(?!\d)/g;
const bersihNomor = (t: string) => t.replace(NOMOR, "tim WhatsApp");
type Pengaturan = { system_prompt: string | null; chatbot_aktif: boolean | null };

const ID_VALID = /^[a-zA-Z0-9-]{8,64}$/;

/** Baca settings dari Supabase. Gagal → pakai default, chat tetap jalan. */
async function pengaturan(): Promise<Pengaturan | null> {
  const url = process.env.SUPABASE_URL;
  const svc = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !svc) return null;
  try {
    const r = await fetch(`${url}/rest/v1/settings?id=eq.1&select=system_prompt,chatbot_aktif`, {
      headers: { apikey: svc, authorization: `Bearer ${svc}` },
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (!r.ok) return null;
    const [row] = (await r.json()) as Pengaturan[];
    return row ?? null;
  } catch {
    return null;
  }
}

type Body = { messages?: { role: string; content: string }[]; conversationId?: string };

export async function POST(req: Request) {
  if (!boleh(`chat:${ipDari(req)}`, 20, 60_000)) {
    return NextResponse.json({ reply: "Terlalu banyak pesan. Tunggu satu menit lalu coba lagi." }, { status: 429 });
  }

  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ reply: "Pesan tidak terbaca. Coba kirim ulang." }, { status: 400 });
  }

  const setelan = await pengaturan();
  // `wa: true` → widget menampilkan tombol WhatsApp. Jangan taruh nomor di teks.
  if (setelan?.chatbot_aktif === false) {
    return NextResponse.json({
      reply: "Asisten sedang nonaktif. Lanjut ke tim sales lewat WhatsApp, dibalas cepat.",
      wa: true,
    });
  }

  const system = setelan?.system_prompt?.trim() || SISTEM_DEFAULT;

  const messages = (body.messages ?? [])
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-12)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1200) }));

  if (!messages.length) return NextResponse.json({ reply: "Tulis dulu pertanyaanmu." }, { status: 400 });

  const key = process.env.GROQ_API_KEY;
  if (!key) {
    return NextResponse.json({
      reply: "Asisten belum aktif. Lanjut ke tim sales lewat WhatsApp, dibalas cepat.",
      wa: true,
    });
  }

  let reply = "";
  try {
    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL ?? "openai/gpt-oss-120b",
        temperature: 0.6,
        max_tokens: 300,
        messages: [{ role: "system", content: system }, ...messages],
      }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!r.ok) throw new Error(await r.text());
    const data = await r.json();
    reply = data.choices?.[0]?.message?.content?.trim() ?? "";
    if (!reply) throw new Error("empty");
  } catch {
    return NextResponse.json({
      reply: "Asisten sedang tidak bisa dihubungi. Lanjut ke tim sales lewat WhatsApp, dibalas cepat.",
      wa: true,
    });
  }

  // Nomor dari pengunjung: valid → tombol WhatsApp jadi tautan langsung dengan pesan terisi.
  // Nomor gadungan → tegaskan sekali, jangan tawarkan WhatsApp dulu.
  const masuk = messages.findLast((m) => m.role === "user")?.content ?? "";
  // Hanya pesan pengunjung yang bikin tombol WA jadi deep-link; balasan bot tidak bisa memaksa tombol.
  const hp = normalHp(masuk);
  const adaNomor = messages.some((m) => m.role === "user" && /(?:\+?62|0)8[1-9][0-9]{6,11}(?!\d)/.test(m.content));
  if (!hp && adaNomor) {
    const paksa = "Nomor itu sepertinya tidak aktif. Tolong kirim nomor WhatsApp yang benar (contoh 0812…), biar tim bisa menghubungi.";
    return NextResponse.json({ reply: paksa, wa: false });
  }

  reply = bersihNomor(reply);
  const conv = typeof body.conversationId === "string" && ID_VALID.test(body.conversationId) ? body.conversationId : undefined;
  await simpan(conv, req, [...messages, { role: "assistant", content: reply }], reply, hp);
  return NextResponse.json({ reply, wa: ARAH_WA.test(reply), ...(hp && { hp, pesan: PESAN }) });
}

const PESAN = "Halo, mau pasang XL Home. Lanjutkan percakapan dari chatbot.";

/** Simpan transcript. Gagal di sini tidak boleh menggagalkan chat. */
async function simpan(
  conversationId: string | undefined,
  req: Request,
  messages: { role: string; content: string; ts?: string }[],
  reply: string,
  hp: string | null,
) {
  const url = process.env.SUPABASE_URL;
  const svc = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!conversationId) return;
  if (!url || !svc) {
    console.error("[chat] transcript tidak disimpan: SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY kosong");
    return;
  }
  try {
    const r = await fetch(`${url}/rest/v1/chat_messages`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        apikey: svc,
        authorization: `Bearer ${svc}`,
        prefer: "return=minimal",
      },
      body: JSON.stringify({
        conversation_id: conversationId,
        // Stempel waktu per pesan; yang belum punya ts (dari request klien) diisi waktu sekarang.
        transcript: messages.map((m) => ({ ...m, ts: m.ts ?? new Date().toISOString() })),
        last_message: messages.findLast?.((m) => m.role === "user")?.content ?? messages.at(-1)?.content ?? null,
        last_reply: reply,
        customer_phone: hp,
        user_agent: req.headers.get("user-agent")?.slice(0, 300) ?? null,
      }),
      signal: AbortSignal.timeout(4000),
    });
    if (!r.ok) console.error(`[chat] insert transcript ${r.status}: ${(await r.text()).slice(0, 300)}`);
  } catch (e) {
    console.error("[chat] insert transcript gagal:", e instanceof Error ? e.message : e);
  }
}
