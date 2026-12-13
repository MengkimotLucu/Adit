import { NextResponse } from "next/server";
import { boleh, ipDari } from "@/lib/rate-limit";

type Lead = {
  nama?: string;
  wa?: string;
  alamat?: string;
  paket?: string;
  sumber?: string;
  kecamatan?: string;
  maps?: string;
};

const http = (u: string | null) => (u && /^https?:\/\//i.test(u) ? u.slice(0, 200) : null);

export async function POST(req: Request) {
  if (!boleh(`lead:${ipDari(req)}`, 8, 60_000)) {
    return NextResponse.json({ ok: false, error: "rate" }, { status: 429 });
  }

  let lead: Lead;
  try {
    lead = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const nama = String(lead.nama ?? "").trim().slice(0, 60);
  const wa = String(lead.wa ?? "").replace(/[\s-()]/g, "").replace(/^\+/, "").replace(/^0/, "62");
  const alamat = String(lead.alamat ?? "").trim().slice(0, 220);

  // Validasi di batas kepercayaan: jangan simpan data sampah
  if (nama.length < 2 || !/^628\d{7,12}$/.test(wa) || alamat.length < 12) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });
  }

  const url = process.env.SUPABASE_URL;
  const svc = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !svc) return NextResponse.json({ ok: true, stored: false });

  try {
    const r = await fetch(`${url}/rest/v1/leads`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        apikey: svc,
        authorization: `Bearer ${svc}`,
        prefer: "return=minimal",
      },
      body: JSON.stringify({
        nama,
        wa,
        alamat,
        paket: String(lead.paket ?? "").slice(0, 40) || null,
        sumber: String(lead.sumber ?? "web").slice(0, 40),
        status: "baru",
        kecamatan: String(lead.kecamatan ?? "").trim().slice(0, 40) || null,
        maps_url: http(lead.maps ? String(lead.maps) : null),
      }),
      signal: AbortSignal.timeout(8000),
    });
    return NextResponse.json({ ok: r.ok });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
