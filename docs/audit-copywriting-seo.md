# Audit copywriting + SEO: XL Home Bandung

Repo: `adit/Adit` (Next.js 16, Tailwind v4). Diperiksa: 2026-12-09.
Basis: skill `seo-audit` + `references/ai-writing-detection.md`.

## Skor ringkas

| Area | Skor | Masalah utama |
| --- | --- | --- |
| Crawlability | 9/10 | robots + sitemap sudah benar, `/admin` diblokir |
| On-page | 6/10 | canvas verifikasi: 1 H1 per halaman OK, tapi FAQ/coverage tipis |
| Schema | 5/10 | `LocalBusiness` tanpa `address`/`geo`/`sameAs`; `Product` tanpa `image`, `url`, `offers.url` |
| Mobile | 7/10 | target sentuh 56–88px OK, tapi hero 92svh memakan layar; tabel banding bisa overflow |
| Copy | 6/10 | em dash dipakai di banyak tempat (tanda AI), beberapa klaim tanpa bukti |

## Temuan prioritas

### 1. Em dash (—) di copy publik: 48 tempat
Skill menyebutnya tanda AI paling andal. `src/lib/site.ts` sendiri menyimpan 6,
`konten.tsx` 5, beranda 10.

**Fix:** ganti jadi titik, koma, atau titik dua. Kecuali label geografis seperti
"3+1 bulan — 50 Mbps" yang bisa jadi "3+1 bulan, 50 Mbps".

### 2. H1 beranda tidak memuat kata kunci utama
Sekarang: "Pasang WiFi rumah Bandung, besok sudah nyala".
Kunci yang dicari orang: **pasang WiFi Bandung**, **XL Home Bandung**.
H1 sudah memuat "Pasang WiFi" dan "Bandung", tapi "XL Home" tidak. Panjang 48 karakter,
aman. Usul: "Pasang WiFi XL Home Bandung, besok sudah nyala" (52).

### 3. Judul halaman terlalu panjang di hasil pencarian
`layout.tsx`: 58 karakter, terpotong di desktop 600px. Batas praktis ~60 termasuk brand.
`/banding`: "XL Home vs IndiHome vs MyRepublic vs Biznet — Bandung" = 57, tapi tidak ada
kata "harga" yang paling dicari di banding. Usul: "Bandingkan Harga WiFi Bandung: XL Home vs Lainnya".

### 4. Schema kurang sinyal lokal
`LocalBusiness` tanpa `address`, `geo`, `sameAs`, dan tanpa `LocalBusiness` turunan
(`HomeAndConstructionBusiness` tidak cocok; `InternetServiceProvider` cocok).
`Product` tanpa `image` dan `offers.url`, jadi Google menolak preview harga.

**Fix:** tambah `@type: "InternetServiceProvider"`, `address` (kota + provinsi, tanpa
jalan palsu), `areaServed` sebagai `City[]`, dan `offer.url` ke `/harga`.

### 5. Internal linking lemah di beranda
Beranda hanya menaut `/harga` dan `/coverage` sekali. `/banding` dan `/faq` hanya muncul di
footer. Google melihat footer sebagai tautan lemah.

**Fix:** tambahkan satu tautan kontekstual ke `/banding` di blok harga, dan ke `/faq` di
bagian "Cara pasang".

### 6. Klaim tanpa bukti
- "maximal 24 jam" muncul di meta, hero, TANDA, FAQ. Tidak ada satu pun tanggal atau
  nomor order. Untuk E-E-A-T, satu kalimat "terakhir kami pasang X rumah minggu ini"
  lebih dipercaya, tapi jangan karang angkanya.
- Ulasan `Ulasan()` masih contoh (Dian, Fajar, Nadia, Hendra) tapi disajikan seolah asli.
  **Risiko kepercayaan + risiko Google menandai review palsu.** Ganti dengan kutipan asli
  dari WhatsApp atau hapus seksinya.

### 7. Mobile: hero 92svh
Di iPhone SE (375x667), hero + nav + CTA harga memakan satu layar penuh. CTA utama
"Ambil paket ini" di bawah lipatan.

**Fix:** `min-h-[86svh]` di bawah `sm`, kartu harga disembunyikan di mobile kalau perlu
(angkanya sudah ada di section bukti).

### 8. Halaman tipis
`/coverage` hanya daftar kecamatan (~40 kata). Tidak ada jawaban "kenapa harus cek per
alamat". `H2`-nya tidak memuat kata kunci lokal.

## Yang sudah bagus
- `lang="id"`, canonical per halaman, OG lengkap, `robots` memblokir `/admin` & `/api`
- Satu H1 per halaman, hierarki H2/H3 wajar
- Kontras teks aman, `focus-visible` global, target sentuh ≥44px
- Harga satu sumber di `site.ts`, tidak ada duplikasi angka

## Rencana perbaikan (dikerjakan di commit berikutnya)
1. Buang em dash dari seluruh copy publik
2. H1 + title + description beranda memuat "XL Home"
3. Schema: `InternetServiceProvider`, `address`, `areaServed` kota, `offer.url`
4. Tautan kontekstual `/banding` dan `/faq` di beranda
5. Tandai ulasan sebagai contoh dan sembunyikan dari produksi
6. Hero lebih pendek di mobile, tabel banding bisa digeser horizontal
