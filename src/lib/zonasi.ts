// Skor kelayakan fiber per titik prospek.
// Catatan jujur: layanan zonasi publik (tataruang Jabar, GISTARU, BIG) semuanya
// butuh token atau diblokir Cloudflare per Des 2026, jadi zona resmi tidak bisa
// diambil otomatis. Yang dipakai di sini: fakta geografis dari OSM yang relevan
// untuk ketersediaan jalur fiber — jarak ke kawasan hutan/lindung, sungai, dan
// tol. Datanya masih dari Overpass, satu sumber dengan impor.

export type Skor = {
  hutan_m: number | null;
  sungai_m: number | null;
  tol_m: number | null;
  skor: number | null;
  catatan: string;
};

const OVERPASS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.osm.ch/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
];

/** Jarak terdekat (meter) ke objek dengan tag tertentu di radius tertentu. */
async function jarakTerdekat(lat: number, lon: number, filter: string, radius = 800): Promise<number | null> {
  const q = `[out:json][timeout:35];
(
  way${filter}(around:${radius},${lat},${lon});
  node${filter}(around:${radius},${lat},${lon});
);
out center tags 1;`;

  for (const url of OVERPASS) {
    try {
      const r = await fetch(url, {
        method: "POST",
        headers: {
          "content-type": "application/x-www-form-urlencoded",
          "user-agent": "xlhome-bandung/0.1 (sales coverage assistant)",
          accept: "application/json",
        },
        body: new URLSearchParams({ data: q }),
        cache: "no-store",
        signal: AbortSignal.timeout(45_000),
      });
      if (!r.ok) continue;
      const teks = await r.text();
      if (!teks.trim().startsWith("{")) continue;
      const data = JSON.parse(teks) as {
        elements?: { lat?: number; lon?: number; center?: { lat: number; lon: number } }[];
      };
      const el = data.elements?.[0];
      if (!el) return null;
      const c = el.center ?? { lat: el.lat ?? lat, lon: el.lon ?? lon };
      return Math.round(haversine(lat, lon, c.lat, c.lon));
    } catch {
      // coba mirror berikutnya
    }
  }
  return null;
}

function haversine(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6_371_000;
  const p = Math.PI / 180;
  const dLat = (lat2 - lat1) * p;
  const dLon = (lon2 - lon1) * p;
  const a =
    Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * p) * Math.cos(lat2 * p) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

/** Skor 0–100: makin tinggi makin mudah terpasang (jauh dari kendala teknis). */
export async function skorLokasi(lat: number, lon: number): Promise<Skor> {
  const [hutan, sungai, tol] = await Promise.all([
    jarakTerdekat(lat, lon, '["landuse"~"forest|conservation"]'),
    jarakTerdekat(lat, lon, '["waterway"="river"]'),
    jarakTerdekat(lat, lon, '["highway"~"motorway|trunk"]', 1500),
  ]);

  const bagian: number[] = [];
  let catatan = "";

  if (hutan !== null && hutan < 120) {
    bagian.push(35);
    catatan = "Dekat kawasan lindung — cek izin jalur";
  }
  if (sungai !== null && sungai < 60) {
    bagian.push(60);
    catatan = catatan || "Dekat sungai — kemungkinan perlu penyeberangan";
  }
  if (tol !== null && tol < 150) {
    bagian.push(70);
    catatan = catatan || "Dekat jalan tol — jalur melintang terbatas";
  }

  const skor = bagian.length ? Math.min(...bagian) : hutan === null && sungai === null && tol === null ? null : 100;
  return {
    hutan_m: hutan,
    sungai_m: sungai,
    tol_m: tol,
    skor,
    catatan: skor === null ? "Data OSM di sekitar titik tidak lengkap" : catatan || "Tidak ada kendala geografis terdeteksi",
  };
}
