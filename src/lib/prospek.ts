// Impor prospek perumahan dari OpenStreetMap (Overpass API) dan cek zonasi BPN Jabar.
// Keduanya dipanggil dari Server Action admin, jadi tidak perlu API key.

export type Prospek = {
  osm_id: string;
  nama: string;
  jenis: string; // perumahan | apartemen | kos
  wilayah: string;
  lat: number;
  lon: number;
  luas_m2: number | null;
};

const KECAMATAN = [
  "Antapani", "Arcamanik", "Buahbatu", "Cibiru", "Gedebage", "Kiaracondong", "Lengkong",
  "Mandalajati", "Rancasari", "Regol", "Sukajadi", "Sukasari", "Coblong", "Cidadap",
  "Cicendo", "Ujungberung", "Baleendah", "Bojongsoang", "Cileunyi", "Dayeuhkolot", "Katapang",
  "Margaasih", "Margahayu", "Rancaekek", "Soreang", "Cimahi Utara", "Cimahi Tengah",
  "Cimahi Selatan", "Batujajar", "Lembang", "Ngamprah", "Padalarang", "Parongpong",
  "Cimanggung", "Jatinangor", "Tanjungsari",
];

const OVERPASS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.osm.ch/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
];

/** Query: area perumahan + apartemen + kos yang punya nama, dibatasi bbox Bandung Raya. */
function queryOverpass(batas: { s: number; w: number; n: number; e: number }) {
  // Spasi sekitar 0.02° dibiarkan agar CPU Overpass tidak "out of memory" pada bbox besar.
  // Kalau timeout, turunkan batas lewat parameter `batas` di imporOSM.
  const bbox = `${batas.s},${batas.w},${batas.n},${batas.e}`;
  return `[out:json][timeout:180][maxsize:67108864];
(
  way["landuse"="residential"]["name"](${bbox});
  relation["landuse"="residential"]["name"](${bbox});
  node["tourism"="apartment"]["name"](${bbox});
  node["building"="apartments"]["name"](${bbox});
);
out center tags 1500;`;
}

type OverpassNode = {
  id: number;
  type: string;
  center?: { lat: number; lon: number };
  lat?: number;
  lon?: number;
  tags?: Record<string, string>;
};

/** Bounding box kasar Bandung Raya (Kab. Bandung, Kota, Cimahi, KBB, Jatinangor). */
export const BBOX = { s: -7.15, w: 107.31, n: -6.7, e: 107.82 };

export async function tarikOverpass(batas = BBOX): Promise<Prospek[]> {
  let terakhir = "";
  for (const url of OVERPASS) {
    try {
      const r = await fetch(url, {
        method: "POST",
        headers: {
          "content-type": "application/x-www-form-urlencoded",
          "user-agent": "xlhome-bandung/0.1 (sales coverage assistant)",
          accept: "application/json",
        },
        body: new URLSearchParams({ data: queryOverpass(batas) }),
        cache: "no-store",
        signal: AbortSignal.timeout(90_000),
      });
      if (!r.ok) {
        terakhir = `HTTP ${r.status} dari ${new URL(url).host}`;
        continue;
      }
      const data = (await r.json()) as { elements?: OverpassNode[] };
      return normalisasi(data.elements ?? []);
    } catch (e) {
      terakhir = e instanceof Error ? e.message : String(e);
    }
  }
  throw new Error(`Overpass tidak merespons: ${terakhir}`);
}

function wilayahDari(lat: number, lon: number): string {
  // Tidak ada reverse geocoding gratis yang andal; pakai jarak ke pusat kecamatan.
  let terdekat = "Bandung";
  let jarak = Infinity;
  for (const kec of KECAMATAN) {
    const p = PUSAT_KECAMATAN[kec];
    if (!p) continue;
    const d = (p[0] - lat) ** 2 + (p[1] - lon) ** 2;
    if (d < jarak) {
      jarak = d;
      terdekat = kec;
    }
  }
  return terdekat;
}

/** Koordinat pusat kecamatan (perkiraan, cukup untuk menandai lead per wilayah). */
const PUSAT_KECAMATAN: Record<string, [number, number]> = {
  Antapani: [-6.913, 107.661], Arcamanik: [-6.913, 107.679], Buahbatu: [-6.95, 107.63],
  Cibiru: [-6.933, 107.717], Gedebage: [-6.948, 107.697], Kiaracondong: [-6.924, 107.645],
  Lengkong: [-6.933, 107.621], Mandalajati: [-6.908, 107.687], Rancasari: [-6.955, 107.675],
  Regol: [-6.94, 107.615], Sukajadi: [-6.895, 107.596], Sukasari: [-6.879, 107.594],
  Coblong: [-6.892, 107.616], Cidadap: [-6.872, 107.607], Cicendo: [-6.899, 107.585],
  Ujungberung: [-6.913, 107.703], Baleendah: [-7.004, 107.628], Bojongsoang: [-6.978, 107.638],
  Cileunyi: [-6.946, 107.743], Dayeuhkolot: [-6.977, 107.615], Katapang: [-7.006, 107.557],
  Margaasih: [-6.947, 107.563], Margahayu: [-6.956, 107.586], Rancaekek: [-6.962, 107.907],
  Soreang: [-7.025, 107.518], "Cimahi Utara": [-6.868, 107.545], "Cimahi Tengah": [-6.884, 107.537],
  "Cimahi Selatan": [-6.912, 107.549], Batujajar: [-6.914, 107.497], Lembang: [-6.812, 107.617],
  Ngamprah: [-6.834, 107.493], Padalarang: [-6.84, 107.478], Parongpong: [-6.803, 107.578],
  Cimanggung: [-6.948, 107.822], Jatinangor: [-6.938, 107.778], Tanjungsari: [-6.917, 107.798],
};

function normalisasi(elements: OverpassNode[]): Prospek[] {
  const hasil: Prospek[] = [];
  const sudah = new Set<string>();
  for (const el of elements) {
    const lat = el.center?.lat ?? el.lat;
    const lon = el.center?.lon ?? el.lon;
    const tags = el.tags ?? {};
    const nama = tags.name?.trim();
    if (!lat || !lon || !nama) continue;
    const kunci = `${nama.toLowerCase()}|${lat.toFixed(3)}`;
    if (sudah.has(kunci)) continue;
    sudah.add(kunci);

    const jenis =
      tags.tourism === "apartment" || tags.building === "apartments" || tags.residential === "apartments"
        ? "apartemen"
        : "perumahan";

    hasil.push({
      osm_id: `${el.type}/${el.id}`,
      nama,
      jenis,
      wilayah: wilayahDari(lat, lon),
      lat,
      lon,
      luas_m2: tags["area"] ? Math.round(Number(tags["area"])) || null : null,
    });
  }
  return hasil;
}

// --- Zonasi BPN Jabar ------------------------------------------------------
// Catatan: tataruang.jabarprov.go.id sudah tidak punya record A (mati) dan
// wargi.jabarprov.go.id dilindungi F5 (TSPD). Layanan BIG juga tidak menutup
// analisis titik zonasi per alamat. Default SERVICE mengarah ke ArcGIS Jabar
// yang masih hidup; kalau berpindah lagi, cukup ganti konstanta ini.

const BPN_SERVICE = process.env.ZONASI_SERVICE ?? "https://gistaru.atrbpn.go.id/arcgis/rest/services";

export type Zonasi = { zona: string; sumber: string } | { zona: null; sumber: string; error: string };

/** Query satu titik ke layanan identifikasi ArcGIS. Dipakai semua provider di bawah. */
async function identify(url: string, lat: number, lon: number): Promise<Zonasi> {
  try {
    const r = await fetch(url, {
      cache: "no-store",
      headers: { accept: "application/json", "user-agent": "xlhome-bandung/0.1" },
      signal: AbortSignal.timeout(20_000),
    });
    if (!r.ok) return { zona: null, sumber: "zonasi", error: `HTTP ${r.status}` };
    const teks = await r.text();
    if (!teks.trim().startsWith("{")) return { zona: null, sumber: "zonasi", error: "Balasan bukan JSON (layanan diblokir)" };
    const data = JSON.parse(teks) as { results?: { attributes?: Record<string, unknown> }[] };
    const atr = data.results?.[0]?.attributes ?? {};
    const zona = String(atr.KETERANGAN ?? atr.ZONA ?? atr.NAMOBJ ?? atr.POLA_RUANG ?? atr.NAMAZONA ?? "").trim();
    return zona ? { zona, sumber: "zonasi" } : { zona: null, sumber: "zonasi", error: "Tidak ada zona di titik ini" };
  } catch (e) {
    const pesan = e instanceof Error ? (e.cause as { code?: string })?.code ?? e.message : "gagal";
    return { zona: null, sumber: "zonasi", error: pesan === "ENOTFOUND" ? "Server zonasi tidak bisa dihubungi (DNS)" : String(pesan).slice(0, 80) };
  }
}

export async function cekZonasi(lat: number, lon: number): Promise<Zonasi> {
  // Arsitektur ArcGIS standard: MapServer/{layer}/query atau /identify.
  const url =
    `${BPN_SERVICE}/identify?geometry=${lon},${lat}&geometryType=esriGeometryPoint&sr=4326` +
    `&tolerance=2&layers=all&mapExtent=${lon - 0.01},${lat - 0.01},${lon + 0.01},${lat + 0.01}` +
    `&imageDisplay=400,400,96&returnGeometry=false&f=json`;
  return identify(url, lat, lon);
}
