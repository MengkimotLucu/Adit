import { NextResponse } from "next/server";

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
  let lead: Lead;
  try {
    lead = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const nama = (lead.nama ?? "").trim().slice(0, 60);
  const wa = (lead.wa ?? "").replace(/[\s-()]/g, "").replace(/^\+/, "").replace(/^0/, "62");
  const alamat = (lead.alamat ?? "").trim().slice(0, 220);

  // Validasi di batas kepercayaan: jangan simpan data sampah
  if (nama.length < 2 || !/^628\d{7,12}$/.test(wa) || alamat.length < 12) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });
  }

  const url = process.env.SUPABASE_URL;
  const svc = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !svc) return NextResponse.json({ ok: true, stored: false });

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
      paket: (lead.paket ?? "").slice(0, 40) || null,
      sumber: (lead.sumber ?? "web").slice(0, 40),
      status: "baru",
      kecamatan: (lead.kecamatan ?? "").trim().slice(0, 40) || null,
      maps_url: http(lead.maps ?? null),
    }),
  });

  return NextResponse.json({ ok: r.ok });
}
