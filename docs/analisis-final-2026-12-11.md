# Analisis akhir: XL HOME Bandung Raya
### Kondisi nyata project + apa yang layak dikerjakan sampai domain dibeli

Diperbarui 11 Des 2026. Dokumen ini **menggantikan** `audit-strategi-2026-12-11.md`
bagian strategi. Bagian koreksi harga di dokumen itu tetap berlaku.

**Status project: masa audit.** Belum ada domain. Website hanya di Vercel preview.
Semua yang dikerjakan 30 hari ke depan harus lulus satu uji:

> Kalau domain dibeli besok, apakah pekerjaan ini tetap berguna?

Kalau tidak, jangan dikerjakan.

---

## 1. Koreksi asumsi yang salah

| Asumsi di laporan lama | Kenyataan |
|---|---|
| `xlhomebandung.com` domain sendiri | **Salah.** Domain itu milik kompetitor, sudah aktif (HTTP 200), dan saat ini menargetkan pasar yang sama. |
| `xlhomebandung.id` siap dipakai | **Salah.** Saya cek DNS: tidak ada (ENOTFOUND). Itu domain placeholder di `site.ts` dan `sitemap.ts`. Kalau di-deploy apa adanya, sitemap menunjuk situs mati dan Search Console menolak verifikasi. |
| Budget iklan diputuskan sekarang | Ditunda. Tidak ada keputusan iklan sebelum domain, tracking, dan 20 pemasangan terdokumentasi. |
| Perlu 10 tabel + pipeline 8 tahap | Berlebihan untuk 1 sales. Lihat §5. |
| Perlu alat open-source untuk coverage | Tidak ada. Lihat §4. |

**Temuan tambahan:** kompetitor memakai `xlhomebandung.com`. Artinya keyword dominan
sudah dipegang domain yang mengandung frasa "xl home bandung" persis. Ini alasan
tambahan untuk tidak membeli domain yang terlalu mirip (risiko kebingungan + potensi
sengketa). Pilihan netral yang lebih aman: nama sales + kata kerja, contoh
`aditxlhome.com`, `pasangxlhomebandung.com`, atau domain `.id` dengan kata "pasang".

---

## 2. Sumber fakta yang sudah ada di repo

Tiga dokumen riset sudah cukup. Jangan riset ulang.

| Dokumen | Isi | Status |
|---|---|---|
| `riset-pemasaran-wifi-xl-bandung.md` | Harga resmi XL, 9 operator pembanding, 10 listing Maps + review count, 40+ keyword, negative keyword, pain migrasi First Media 6 bulan | Akurat, sudah diverifikasi Des 2026 |
| `analisa-pesaing-serp-bandung.md` | 8 posisi SERP "pasang wifi bandung", pola desain pesaing, celah | Akurat secara kualitatif |
| `docs/audit-copywriting-seo.md` | 8 temuan on-page, skor per area | Akurat |
| `docs/audit-strategi-2026-12-11.md` | Koreksi harga, verifikasi operator 11 Des 2026 | Akurat (kecuali model bisnis iklan — ditunda) |
| **dokumen ini** | Prioritas eksekusi sampai domain ada | Final |

---

## 3. Yang paling menonjol dan belum ditangani siapa pun

Ini yang membedakan project ini dari semua agen XL lain, dan semuanya **tidak butuh iklan**:

### 3.1 Sales punya nama dan nomor. Situs tidak.

Kompetitor: satu nomor WA di setiap halaman, tanpa nama, tanpa foto.
Adit: nomor WA asli, foto instalasi, akses sistem resmi.

Situs saat ini tidak menyebut nama sales sama sekali. Ini keunggulan terbesar yang
dibuang. Orang membeli dari orang, bukan dari domain.

### 3.2 Pain migrasi First Media → XL HOME belum dijawab siapa pun

Dari `riset-pemasangan…` §3: pelanggan First Media yang berhenti lalu daftar ulang
di alamat yang sama bisa terkunci **6 bulan** karena masalah database.

Semua agen XL lain menjual "gratis instalasi". Tidak ada yang menjawab
"apakah saya bisa pindah tanpa nunggu 6 bulan".

Ini keyword dengan intent paling tinggi dan kompetisi hampir nol. Butuh **satu halaman**
dan **satu paragraf jawaban jujur**, bukan 20 halaman.

### 3.3 Harga XL ditulis sebelum PPN di semua tempat, kecuali pembaca yang teliti

XL resmi menampilkan Rp 229.000. PPN 11% → Rp 254.190. Agen lain ikut menulis
Rp 254.190 di kartu tetapi Rp 229.000 di banner. Pembaca yang membandingkan
dengan `home.xl.co.id` mengira ditipu.

Solusi: tampilkan **dua-duanya berdampingan** di setiap kartu:
`Rp 229.000 + PPN = Rp 254.190`. Satu-satunya agen yang melakukan ini: `xlsatuhome.com`,
dan situs itu juara akurasi harga. Tiru formatnya, bukan copy-nya.

### 3.4 Tidak ada foto instalasi. Kompetitor juga tidak.

Ini bukan kekurangan project, ini peluang. Satu foto instalasi asli berlabel
kelurahan + tanggal lebih dipercaya daripada 274 review karena review bisa dibeli.

---

## 4. OSM: apa yang bisa dan tidak bisa

### 4.1 Yang sudah ada dan benar

- `src/lib/prospek.ts`: Overpass 3 mirror, dedupe, normalisasi perumahan/apartemen.
- `src/lib/zonasi.ts`: jarak ke hutan, sungai, tol dari OSM.
- Tabel `prospek` + upsert batch 100.

Ini sudah cukup untuk menjawab: "perumahan apa saja yang ada di Kota Bandung dan
belum saya kunjungi".

### 4.2 Yang salah label

Kolom **"Skor layak"** (nilai 0–100) dihitung dari jarak ke hutan/sungai/tol.
Itu **bukan** layak-pasang. Itu proksi risiko perizinan. Menampilkannya di samping
kolom "Status" membuat sales menyimpulkan hal yang salah.

Perbaikan minimal (bukan fitur baru, hanya label):

```
"Dikelilingi": hutan 245 m · sungai 1.1 km · tol 3.4 km
```

atau ganti nama kolom jadi **"Risiko akses"** dengan nilai Rendah/Sedang/Tinggi.
Angka 100 hilang dari layar. Satu baris perubahan, dampak besar pada keputusan sales.

### 4.3 Coverage: tidak ada open-source

Saya sudah cek ulang. Tidak ada dataset publik berisi titik ODP atau coverage fiber
operator mana pun. Open-source yang tersedia hanya:

| Tool | Fungsi | Butuh? |
|---|---|---|
| OpenStreetMap + Overpass | Data perumahan, jalan, bangunan | **Sudah dipakai** |
| PostGIS | Perhitungan jarak/polygon | Belum, hanya perlu kalau >500 prospek |
| OSRM / Valhalla | Rute kunjungan | Belum, tautan Maps cukup |
| MapLibre GL | Peta interaktif vektor | Belum |

Coverage tetap **manual**: buka sistem XL → isi status → simpan. Yang open-source
hanyalah penyimpanan dan tampilannya.

Skema minimum (1 kolom, bukan 4 tabel):

```sql
alter table prospek
  add column coverage_status text
    check (coverage_status in ('belum','fiber','fwa','tidak')) default 'belum',
  add column coverage_checked_at timestamptz;
```

Kalau ini satu-satunya perubahan database di 30 hari pertama, cukup.

---

## 5. Arsitektur: dari 10 tabel jadi 3

Laporan sebelumnya mengusulkan `lead_activities`, `coverage_checks`, `installations`,
`follow_up_tasks`, `campaign_attributions`, `sales_performance`, `lost_reasons`.
Untuk 1 sales dan 20 pemasangan, itu 7 tabel kosong yang menunggu diisi.

Yang benar:

```sql
-- 1. Lead, status, alasan batal masuk sini
leads (id, nama, wa, alamat, kecamatan, paket, sumber,
       utm_source, utm_campaign, status, alasan_batal,
       coverage_status, terpasang_at, created_at, updated_at)

-- 2. Timeline. Satu tabel menampung riwayat interaksi, status, catatan kunjungan
aktivitas (id, lead_id nullable, prospek_id nullable, jenis, catatan, created_at)

-- 3. Prospek perumahan dari OSM (sudah ada) + 2 kolom coverage di atas
prospek (...)
```

`installations` = `leads.status = 'terpasang'` + `terpasang_at`. Tabel baru hanya
dibutuhkan kalau ada komisi multi-sales.

Pipeline bukan Kanban 8 kolom. Lima status berurutan:
`baru → dihubungi → coverage ok → registrasi → terpasang`, plus `batal` + `alasan_batal`.

Alasan batal yang perlu ada dari hari pertama (dropdown, bukan teks bebas):
`tidak terjangkau jaringan`, `harga`, `sudah pakai provider lain`,
`tidak bisa dihubungi`, `menunda`, `lainnya`.

Tanpa `alasan_batal`, dashboard hanya bisa bilang "leads turun". Dengan itu,
bisa bilang "80% batal karena coverage" — dan strategi langsung berubah.

---

## 6. Domain: keputusan yang harus diambil sebelum deploy

Tiga opsi, masing-masing punya konsekuensi:

| Opsi | Contoh | Kelebihan | Risiko |
|---|---|---|---|
| Sama persis dengan kompetitor | tidak disarankan | — | Kebingungan merek, potensi keluhan, tidak bisa diandalkan |
| Nama sales | `aditxlhome.id` | Unik, personal, konsisten dengan blok identitas | Kurang keyword, harus diasosiasikan dulu |
| Kata kerja + lokasi | `pasangxlhomebandung.id` | Memuat keyword utama | Panjang, mirip puluhan domain agen |

**Rekomendasi:** `aditxlhome.id`. Alasannya bukan SEO — keyword diambil dari halaman,
bukan domain. Alasannya: satu sales, nama adalah aset, dan tidak ada kompetitor yang
bisa memakai nama itu.

Yang harus diputuskan sekarang, sebelum beli:

1. Nama domain final.
2. `NEXT_PUBLIC_SITE_URL` diset ke domain itu di Vercel (sekarang menunjuk domain tanpa DNS).

Sampai nomor 2 dikerjakan, **jangan** kirim sitemap ke Search Console. Google akan
mencatat 404 massal.

---

## 7. Prioritas sampai domain ada

Urutan ini bisa dikerjakan **tanpa domain** dan tetap berguna setelah domain dibeli.

### P0 — risiko, bukan fitur

| # | Kerja | File | Alasan |
|---|---|---|---|
| 1 | Samakan klaim identitas: badge hero tulis nama sales, bukan "XL Home" generik | `src/app/(situs)/page.tsx:46-52` | Kepercayaan, dan hilangkan kesan situs resmi |
| 2 | H1 ganti "besok sudah nyala" | `page.tsx:54-56` | Janji di luar kendali; tidak boleh ada di situs yang bisa di-ads-kan |
| 3 | Pisahkan fiber dan FWA di copy cek alamat | `src/components/cek-alamat.tsx` | Sekarang FWA ditawarkan otomatis ke semua alamat fiber-miss |
| 4 | Hapus `Ulasan()` dari kode | `src/components/konten.tsx:186-224` | Masih contoh palsu, hanya belum dipanggil |
| 5 | Domain + `NEXT_PUBLIC_SITE_URL` | `.env`, `src/lib/site.ts:7` | Sitemap menunjuk domain tanpa DNS |

### P1 — SEO lokal, dikerjakan sekarang

| # | Kerja | Kenapa |
|---|---|---|
| 6 | `/tentang` — foto, nama, area kerja, nomor, penjelasan registrasi lewat sistem resmi | Satu-satunya halaman yang membuat situs berbeda dari 5 agen lain. Juga target schema `Person` + `Organization` |
| 7 | `/ganti-first-media` — halaman migrasi, jawab risiko jeda 6 bulan | Keyword intent tertinggi, kompetisi nol |
| 8 | FAQ: 3 pertanyaan yang belum dijawab (biaya pasang beda Starter vs lain, fiber vs FWA, pindah dari First Media) | Sudah jadi celah di halaman FAQ sekarang |
| 9 | GA4 + GTM + 2 event (`wa_click`, `form_submit`) | Tanpa ini, semua traffic organik tidak terukur. Tidak butuh iklan untuk dipasang |
| 10 | Ganti label "Skor layak" → "Risiko akses" di admin | Mencegah sales salah baca |

### P2 — setelah domain & tracking aktif

| # | Kerja | Syarat |
|---|---|---|
| 11 | 3 halaman kota (`/wifi/xl-home-cimahi`, dst.) | Domain aktif, `/tentang` selesai |
| 12 | Foto instalasi (3–5, izin tertulis) | Foto sudah ada, izin OK |
| 13 | Google Business Profile | Domain aktif |
| 14 | Domain + HTTPS + Search Console | Domain dibeli |
| 15 | Alasan batal + coverage status di `leads` | Setelah 20 pemasangan terdokumentasi |

### Yang tidak dikerjakan sampai ada alasan

Kampanye Google Ads, Meta Ads, pixel, Chatwoot, n8n, PostGIS, peta MapLibre,
Enhanced Conversions for Leads, AI sales assistant.

Setiap satu dari itu membutuhkan volume yang saat ini belum ada: 20 pemasangan/tahun
adalah 1–2 per bulan. Tidak ada sistem iklan yang bisa dioptimasi dengan angka itu.

---

## 8. Pertanyaan yang tersisa

Sudah terjawab dari jawabanmu: nama sales (Adit), nomor WA (628976461233),
foto ada, izin logo klien aman, harga pakai yang sekarang sudah jadi,
iklan ditunda.

Yang masih mengubah keputusan:

1. **Domain final** — sudah ada calon nama, atau perlu saya ajukan 3 pilihan berdasarkan nama "Adit" + "XL Home" + Bandung?
2. **`/tentang`** — mau pakai foto yang mana (foto instalasi yang ada, atau foto formal)? Dan area kerja: seluruh Bandung Raya atau kecamatan tertentu saja?
3. **Halaman First Media** — kamu pernah menangani pelanggan First Media yang mau pindah? Kalau ada 1 pengalaman nyata (walau gagal karena jeda 6 bulan), halaman itu bisa ditulis jujur dan menang. Kalau belum ada, jangan dikarang — cukup tulis "yang perlu ditanyakan ke sistem dulu".

Jawab 1–3, saya bisa langsung kerjakan P0 + P1 di kode.
