# Audit ulang: bisnis, kompetitor, website, strategi penjualan XL HOME Bandung Raya

Diperiksa 11 Des 2026. Basis: skill `seo-audit`, kode `adit/Adit`, halaman live
`home.xl.co.id`, `wifibandung.com`, `wifi-xl.com`, `indosatwifi.id`,
`myrepublic.co.id`, `biznethome.net`.

Dokumen ini mengoreksi laporan strategi sebelumnya. Bagian yang keliru ditandai
**SALAH** dengan bukti. Bagian yang tetap valid diringkas ulang supaya bisa dipakai.

---

## 0. Koreksi klaim yang salah

| Klaim lama | Status | Fakta |
|---|---|---|
| Harga Spark 250 = Rp 254.190 | benar | Resmi: Rp 229.000 + PPN 11% = Rp 254.190. Speed booster 250 Mbps 12 bulan. |
| Spark 300 = Rp 262.290 | **SALAH** | Harga resmi Rp 239.000 + PPN = **Rp 265.290**. |
| Spark 400 = Rp 333.000 | **SALAH** | Rp 299.000 + PPN = **Rp 331.890**. |
| Spark 600 = Rp 555.000 | **SALAH** | 555.000 adalah harga paket 600 Mbps **tanpa PPN** milik agen lain. Tidak ada paket 600 di daftar resmi. Paket resmi berikutnya 500 Mbps. |
| Spark 1000 = Rp 999.000 | **SALAH** | Rp 899.000 + PPN = **Rp 997.890**. |
| Spark Starter 20 Mbps Rp 205.000 + pasang Rp 100.000 | **tidak terverifikasi** | 20 Mbps hanya muncul sebagai 20 Mbps+8 GB di agen lain. Kasus wifibandung: Rp 209.790 atau Rp 232.900. Rp 205.000 tidak ada di sumber mana pun. |
| Area bebas 100 Mbps Rp 243.090 = harga setelah PPN | **SALAH** | Rp 243.090 itu 219.000 + PPN. Itu paket **FWA 100 Mbps**, bukan fiber area bebas. Fiber 100 Mbps normal Rp 219.000 + PPN = Rp 243.090 juga, tapi status fiber-vs-FWA yang ditampilkan menyesatkan. |
| "Tanpa FUP" untuk semua paket | **berisiko** | Fiber: paket XL memang tanpa FUP. FWA: agen sendiri menulis "Unlimited Tanpa FUP" tapi FWA 5G selalu punya batas wajar jaringan. Klaim absolut pada FWA = risiko keluhan. |
| "Instalasi 24 jam" | benar tapi bersyarat | Resmi: "instalasi maksimal 24 jam". S&K: "ketersediaan mengikuti pengecekan jaringan di lokasi". H1 "besok sudah nyala" = janji di luar kendali. |
| Tabel banding: XL 250 Mbps Rp 254.000 vs IndiHome 50 Mbps Rp 230.000 | **SALAH secara pembanding** | Membandingkan 250 Mbps dengan 50 Mbps. Itu bukan perbandingan, itu iklan. Google Ads bisa menolak; pembaca yang teliti akan menuduh cherry-pick. |
| MyRepublic 100 Mbps Rp 233.100 "sudah PPN" | **tidak terverifikasi** | Halaman MyRepublic tidak menampilkan harga statis (JS + cek lokasi). Angka tidak bisa diaudit dari HTML. |
| Biznet 50 Mbps Rp 250.000, pasang Rp 250.000 | **SALAH** | Rp 250.000 adalah harga **100 Mbps tanpa PPN** (= Rp 277.500). Instalasi mulai Rp 250.000. FUP Biznet ada (1.500 GB @50 Mbps), jadi "FUP besar" boleh. |
| IndiHome 50 Mbps Rp 230.000 + PPN, FUP ada | wajar | Telkom 50 Mbps ada di kisaran ini. Perlu dicatat tanggal cek. |
| Sitemap per kecamatan XL HOME resmi | benar | `home.xl.co.id/city/{kota}/...` memang ada. |
| "Sales resmi" boleh dipakai | **tidak boleh tanpa bukti** | Footer sendiri menulis "bukan situs resmi". Hero menulis "Sales resmi". Kontradiksi ini yang paling mahal kalau pelanggan komplain. |
| Budget Rp 100.000/minggu cukup untuk Google Ads Search | **SALAH** | Dengan CPC WiFi Bandung realistis Rp 1.500–5.000, 14rb/hari = 0–1 klik/hari. Google butuh ±30 hari data, minimal 15 konversi/kampanye untuk bidding pintar. 100rb/minggu hanya menghasilkan sampel noise. |
| "Jam terbaik 08.00–21.00" | bukan temuan | Itu jam operasional sales, bukan jam pencarian. Menyamakan keduanya = asumsi. |
| Rekomendasi Twenty CRM + Chatwoot + PostHog + n8n + PostGIS sekaligus | **over-engineering** | 5 sistem untuk 1–2 sales = 90% waktu habis di integrasi, bukan jualan. |
| OSM "skor kelayakan" untuk memprioritaskan prospek | **skor salah arti** | Skor di `zonasi.ts` = jarak ke hutan/sungai/tol. Itu proksi risiko izin, **bukan** sinyal coverage fiber. Memakai angka 100 sebagai "layak" menyesatkan sales. |

---

## 1. Kompetitor (diverifikasi ulang 11 Des 2026)

### 1a. Kompetitor langsung — agen XL HOME

| Situs | Kekuatan (bukti) | Celah yang bisa direbut |
|---|---|---|
| `wifibandung.com` | Domain mengandung kata kunci + "Bandung Area". Tabel 12 paket, harga sudah PPN, promo Bayar 3 Dapat 4 lengkap, blog aktif, WA tunggal. Menguasai kata "XL Satu Bandung". | Copy berulang: kartu 50 Mbps tetap tertulis "Speed 100 Mbps". Paket 600 Mbps berisi "Speed up to 200 Mbps". Nomor WA 0878 (bukan format bisnis). Nol foto instalasi, nol alamat fisik, nol nama sales. |
| `wifi-xl.com` | Struktur terbaik dari semua agen: pisah FWA vs Fiber, "harga setelah PPN" ditulis eksplisit, tabel perangkat, FAQ 10 pertanyaan, halaman cek coverage per kelurahan, area Jabodetabek. | Wilayah Jakarta, bukan Bandung. Domain tidak menyebut kota. Satu WA. Footer "Authorized Sales Partner" tanpa nomor mitra. |
| `daftarxlhome.com`, `xlsatuhome.com`, `firstmedia-tv.id` | Harga resmi paling akurat dan sering diperbarui. `xlsatuhome.com` menulis harga sebelum & sesudah PPN berdampingan — format terbaik. | Copy minim konteks lokal, tidak ada Bandung, tidak ada social proof. |
| `101internet.id` | Format kartu e-commerce, banyak halaman paket terindeks. | Nol konteks lokal, CTA ke form nasional. |

**Kesimpulan yang benar:** `wifibandung.com` menang karena **domain + umur + jumlah halaman**, bukan desain. Ia punya kesalahan data yang bisa kita jadikan pembeda: tidak pernah menulis harga sebelum/sesudah PPN berdampingan, tidak punya foto, tidak punya nama orang.

### 1b. Kompetitor tidak langsung

| Provider | Harga terverifikasi 11 Des 2026 | Catatan penting |
|---|---|---|
| Indosat HiFi | 100 Mbps Rp 220.890, 300 Mbps Rp 331.890, 500 Mbps Rp 442.890 — **sudah PPN**, gratis instalasi + router | Halaman Bandung-nya generik. Testimoni memakai `placehold.co` — jelas karangan. Ini celah kepercayaan. |
| MyRepublic | Harga tidak tampil di HTML (JS). Simetris 1:1, unlimited. Kantor cabang Bandung nyata (Jl. Sarijadi Raya No. 60). Review Maps 3,2 | Harga tidak transparan di luar portal cek lokasi = hambatan calon pelanggan. Bisa direbut dengan "dua-duanya kami tampilkan, tidak ada yang disembunyikan". |
| Biznet Home | 100 Mbps Rp 250.000 **+ PPN** = Rp 277.500. Instalasi mulai Rp 250.000. FUP 1.500 GB @50 Mbps | FUP paling ketat dari semua calon pembanding. Satu-satunya yang jujur disebut "ada FUP". |
| IndiHome | 50 Mbps ± Rp 230.000 + PPN | Perlu dicek ulang sebelum tabel dibuat; jangan pakai angka 2024. |

### 1c. Yang sebenarnya tidak ada di laporan lama

- **Kompetitor Maps.** Riset lama (`analisa-pesaing-serp-bandung.md`) sudah menemukan
  listing Maps dengan 274 review. Itu kompetitor SEO lokal nomor satu untuk
  "pasang wifi bandung", dan tidak bisa dikalahkan dengan website saja.
- **Agen multi-provider.** Mereka memenangkan kata "pasang wifi bandung" karena bisa
  menjual apa pun yang tersedia di alamat. Kita kalah di semua alamat yang XL tidak
  cover. Itu bukan kelemahan — tapi harus dijujurkan di halaman, bukan disembunyikan.

---

## 2. SEO: apa yang harus diubah

### 2a. Yang sudah benar (jangan disentuh)

- `robots.ts` + `sitemap.ts` valid, `/admin` dan `/api` diblokir.
- Satu H1 per halaman, `lang="id"`, canonical per halaman.
- `InternetServiceProvider` schema sudah ada, `areaServed` per wilayah.
- Harga satu sumber di `src/lib/site.ts` — pertahankan, tapi **angkanya salah** (lihat §0).

### 2b. Yang salah dan wajib diperbaiki

| # | Temuan | Bukti | Dampak |
|---|---|---|---|
| 1 | 7 dari 6 harga SPARK salah atau tidak terverifikasi | §0 | E-E-A-T runtuh begitu satu pelanggan cek di website resmi. Juga risiko iklan ditolak karena harga tidak akurat. |
| 2 | H1 "…besok sudah nyala" = janji di luar kendali | S&K resmi: pemasangan bergantung cek jaringan | Keluhan + potensi masalah iklan "misrepresentation". |
| 3 | "Sales resmi" vs footer "bukan situs resmi" | `page.tsx:51`, `footer.tsx:91` | Kontradiksi dalam satu halaman. Hilangkan "resmi" kecuali punya nomor mitra. |
| 4 | Tabel `/banding` membandingkan kecepatan berbeda | `site.ts:56-61` | Tidak bisa dipertahankan. Ganti jadi perbandingan per tingkat kecepatan setara. |
| 5 | Ulasan contoh (Dian, Fajar, Nadia, Hendra) belum ditayangkan — **bagus**, tapi `Ulasan()` masih ada di kode | `konten.tsx:187` | Risiko diaktifkan kembali tanpa diganti. Sudah ada komentar ponytail; cukup hapus fungsi sampai data asli ada. |
| 6 | Klaim "logo klien: Bos Pengering, Pahala Wisata, Gemoy Coin, Kuno Bakery" | `page.tsx:13-18` | Kalau brand ini belum memberi izin, ini risiko merek. Perlu konfirmasi tertulis. |
| 7 | Sitemap hanya 5 URL | `sitemap.ts` | 0 halaman lokal. Ini peluang organik terbesar dan belum disentuh. |
| 8 | Nol tracking | tidak ada GA4/GTM/Pixel di `src` | Iklan tidak bisa diukur. Wajib sebelum rupiah pertama dibelanjakan. |
| 9 | Halaman tipis: `/coverage` ± 40 kata + daftar | `coverage/page.tsx` | Tidak bisa ranking untuk "wifi xl home cimahi" dan sejenisnya. |

### 2c. Urutan perbaikan SEO (paling murah dulu)

1. **Koreksi harga di `site.ts`.** Satu file, 30 menit, dampak terbesar.
2. **Hapus kata "resmi"** dari badge hero, JSON-LD `name`, dan footer konsisten.
3. **Tulis ulang `/banding`** jadi tabel per kecepatan:

   | Kecepatan | XL Home | IndiHome | MyRepublic | Biznet | Indosat HiFi |
   |---|---|---|---|---|---|
   | 100 Mbps, sudah PPN | Rp 243.090 | cek, tulis tanggal | cek | Rp 277.500 | Rp 220.890 |
   | 300 Mbps, sudah PPN | Rp 265.290 | – | – | – | Rp 331.890 |

   Kolom "sudah PPN" wajib ada di setiap angka. Ini satu-satunya pembeda yang
   semua agen XL lain tidak tulis.

4. **12–15 halaman kota/kecamatan.** Pola URL: `/wifi/xl-home-cimahi`,
   `/wifi/xl-home-cileunyi`, dst. Isi minimum per halaman:
   - H1 `Pasang WiFi XL Home {Kecamatan}`.
   - 1 paragraf unik: nama jalan/kompleks yang sudah terpasang (jujur, hanya yang ada).
   - Tabel harga sama.
   - CTA cek coverage dengan pesan WA sudah terisi nama kecamatan.
   - Satu foto instalasi asli di kecamatan itu kalau ada.
   - Tautan silang ke kecamatan tetangga.

   Jangan buat 33 halaman sekaligus. Buat 3, ukur 30 hari, baru lanjut.

5. **Satu halaman transparansi**: `/syarat?` bukan — cukup `/faq` tambah 3 pertanyaan
   baru yang sekarang kosong: "Kenapa harga saya beda dengan website XL?", "Apa bedanya
   FWA dan fiber?", "Apakah saya bisa pindah dari First Media tanpa jeda?"

---

## 3. Copywriting: temuan konkret

### 3a. Klaim yang harus diubah

| Sekarang (kode) | Ganti jadi | Alasan |
|---|---|---|
| "Daftar hari ini, teknisi datang besok" (`page.tsx:59`) | "Cek alamat hari ini. Kalau jalur fiber lewat, pasang bisa dijadwalkan dalam 24 jam." | Janji bisa dipenuhi, tidak melebih-lebihkan. |
| "Daftar pagi, sore teknisi sudah di depan pagar" (`page.tsx:7`) | "Pemasangan dijadwalkan setelah coverage lolos, biasanya hari berikutnya." | Tidak ada janji jam yang tidak dikendalikan. |
| "TANDA['24 jam'] belakang: 'Pasang dijadwalkan setelah coverage lolos, bukan besok pagi baru dicek.'" | Pertahankan. Ini sudah jujur, dan justru bertentangan dengan headline di atasnya. Rapikan supaya satu suara. | |
| "Sales resmi · Bandung Raya" (`page.tsx:51`, `footer.tsx:35`) | "Sales partner XL Home · Bandung Raya" atau nama sales + nomor mitra kalau ada | Kontradiksi dengan footer. |
| "Fiber XL Home buat rumah dan cluster di Bandung Raya" + CTA FWA di `cek-alamat.tsx` | Pisahkan: "Fiber di area perumahan dan cluster. Di area bebas, kami cek dulu fiber atau FWA 5G yang tersedia di alamatmu." | Mencegah pelanggan mengira dapat fiber. |

### 3b. Copy yang belum ada dan berdampak besar

- **Satu angka biaya per hari.** "Rp 254.190 = sekitar Rp 8.473 per hari." Lebih mudah
  dibandingkan dengan kopi atau pulsa.
- **Satu kalimat pindah dari First Media tanpa jeda.** Ini pertanyaan yang membuat
  pelanggan menunda. Sekarang jawabannya baru ada di FAQ, dan tidak menyebut angka jeda.
- **Tanggal "harga diperbarui".** Semua agen lain menulis "per April" atau "per
  November". Kita tidak menulis tanggal sama sekali. Tanpa tanggal, pembaca mengira
  harga sudah basi.
- **Alamat atau area kerja sales.** Bukan alamat bisnis — cukup "basis di Antapani,
  melayani Bandung Raya". Lebih dipercaya daripada tanpa identitas.

### 3c. Em dash

Sudah ada di temuan sebelumnya: 48 tempat. Sekarang masih ada di `page.tsx`, `konten.tsx`,
`banding/page.tsx`. Ganti jadi titik atau koma. Ini bukan aturan Google, tapi tanda
paling andal teks yang belum diedit manusia — dan pembaca lokal tetap merasa.

---

## 4. Website: konversi

Bagian yang benar dari laporan lama, dipertahankan dengan alasannya:

| Temuan | Aksi | Catatan |
|---|---|---|
| Form belum minta kecamatan + titik lokasi | Tambah `<select>` kecamatan (sudah ada datanya di `coverage`) dan opsional link Google Maps | Tidak perlu peta interaktif. Satu dropdown menghemat satu putaran WhatsApp. |
| Trust "Rata-rata selesai satu hari kerja" (`page.tsx:224`) | Ganti jadi "jam kerja pemasangan 1–2 jam" atau hapus | Tanpa data, ini klaim. |
| Logo marquee klien | Konfirmasi izin atau hapus | Lihat §2b-6. |
| Hero 84–88svh | Pertahankan | Angka di laporan lama (92svh) sudah usang. |

Yang **tidak** perlu dibangun sekarang:

- Smart package recommendation (kuis paket). Form WA yang sudah ada + jawaban "Belum
  tahu, minta rekomendasi" sudah menangkap intent yang sama. Kuis menambah 1–2 menit
  sebelum WhatsApp dan menurunkan konversi kalau paketnya salah tebak.
- Peta interaktif perumahan di halaman publik. Itu fitur admin, bukan fitur calon pelanggan.

---

## 5. Dashboard dan OSM

### 5a. Yang sudah ada dan bagus

- `prospek.ts`: Overpass dengan 3 mirror, dedupe, normalisasi.
- `admin/page.tsx`: ringkasan lead, funnel, potensi nilai tanpa lib chart.
- `/api/lead` validasi nomor dan alamat sebelum simpan. Bagus.

### 5b. Yang menyesatkan dan harus diganti

1. **Skor kelayakan = jarak ke hutan/sungai/tol.** Namanya bukan itu. Ganti label
   jadi **"Risiko akses jaringan"** (rendah/sedang/tinggi), lalu tulis angka mentahnya
   (`hutan_m`, `sungai_m`, `tol_m`) di tooltip. Angka 100 tidak boleh berarti "layak".
2. **Status coverage tidak ada.** Field `status` saat ini hanya `belum dikunjungi` dkk.
   Tambah dua nilai: `coverage: bisa | tidak bisa | belum dicek | FWA`. Sumber: hasil
   cek jalur per alamat, bukan skor.
3. **Scoring memang perlu dua sumbu** — di sini laporan lama benar, tapi tidak perlu
   backfill ke PostGIS. Cukup tabel `prospek`: `jml_unit` (diisi manual), `lead_ok`,
   `closing`, `coverage`. Sales score = `jml_unit × closure_rate_aktual / jarak_km`.
   Kalau `jml_unit` kosong, sales score kosong. Jangan dikarang.

### 5c. Yang seharusnya efek terbesar

| Prioritas | Fitur | Kenapa |
|---|---|---|
| 1 | Field `coverage` + field `alasan_batal` di tabel `leads` | Tanpa dua ini, dashboard tidak bisa menjawab "kenapa kita kalah". Ini lebih berharga dari semua peta. |
| 2 | Penugasan sales + tanggal kunjungan terakhir per prospek | Mencegah dua sales ke cluster yang sama. |
| 3 | Kartu "prospek belum dikunjungi dalam 14 hari" di `/admin` | Otomatis mengubah prospek jadi kerja nyata. |

### 5d. Yang tidak perlu dibangun

- Peta vector tile, MapLibre, PostGIS. Dashboard sekarang cukup menampilkan
  `lat/lon` sebagai tautan Maps. Tambah peta hanya kalau >100 prospek aktif dan sales
  benar-benar memilih rute dari peta. Saat ini: 1 klik ke Maps = cukup.

---

## 6. Strategi iklan: angka realists

### 6a. Fakta budget

Rp 100.000/minggu = Rp 14.286/hari.

| CPC realistis Bandung | Klik/hari | Klik/minggu |
|---|---|---|
| Rp 1.500 | 9,5 | 66 |
| Rp 3.000 | 4,8 | 33 |
| Rp 5.000 | 2,9 | 20 |

Konversi WA → lead valid → pemasangan di kategori ISP lokal, dari pengalaman umum, 3–8%
dari klik. Jadi 20–66 klik/minggu = **0–4 lead/minggu**, dan paling sering 0–2.

**Kesimpulan:** Rp 100rb/minggu tidak cukup untuk kampanye Search yang dinilai Google.
Google Search bisa berjalan, tapi tidak akan pernah mencapai learning phase tanpa
setidaknya 15 konversi di 30 hari — itu setara 6–10 minggu **dengan asumsi konversi bagus**.

### 6b. Yang lebih jujur untuk budget ini

**Opsi A — Ads minimal, verifikasi data.** Tetap Rp 100rb/minggu, 1 kampanye Search,
3 keyword exact match saja, konversi = klik WA **dan** submit form. Tujuannya bukan
profit, tapi mengukur CPC nyata untuk Bandung. Hasilnya input untuk keputusan budget
bulan kedua.

**Opsi B — Ads = 0, fokus profil Maps.** Rp 0 iklan, alihkan:
- Satu foto instalasi asli per minggu ke Google Business Profile.
- Minta review pelanggan hari yang sama teknisi pulang (sudah ada bukti proses ini
  bekerja — kompetitor punya 274 review).
- Halaman kecamatan sebagai target organik.

Maps review menang atas iklan pada budget ini, karena review tetap ada setelah
uang habis, sedangkan Rp 100rb iklan hilang dalam 7 hari.

Rekomendasi: **B dulu 30 hari, A setelah ada ≥5 data pemasangan nyata per minggu.**

### 6c. Keyword (tetap valid, koreksi intensi)

Kelompok 1 — exact match saja di awal limit budget:
`pasang wifi bandung`, `pasang wifi xl home bandung`, `daftar xl home bandung`.

Kelompok 2 — baru kalau ada data CPC nyata:
`harga wifi xl home`, `paket xl home bandung`, `biaya pasang xl home`.

Negative wajib (dari laporan lama, ditambah):
`lowongan`, `loker`, `gaji`, `karir`, `cara pasang sendiri`, `setting`, `password`,
`gangguan`, `komplain`, `first media telepon`, `0821`, `nomor cs`, `apk`, `modem bekas`.

### 6d. Meta Ads

Bukan "setelah Google Ads memberi data" — Meta tidak memberi sinyal CPC yang bisa
dipakai untuk Search. Meta dipakai untuk **retargeting** setelah pixel terpasang
dan minimal ada 100 pengunjung. Kalau belum ada, Meta = buang uang.

### 6e. Jam tayang

Tidak ada bukti dataset publik soal jam pencarian WiFi Bandung. Yang bisa dilakukan:
pasang ads 24 jam 7 hari pertama, lalu pakai laporan **Day & Hour** Google Ads untuk
memotong. Angka 08.00–21.00 di laporan lama = jam sales, bukan data. Menyamakan
keduanya bisa memangkas tampilan gratis yang justru menghasilkan klik di luar jam.

---

## 7. Arsitektur: yang benar-benar perlu

Laporan lama mengusulkan 5 sistem sekaligus. Untuk 1–2 sales:

| Kebutuhan | Alat | Sudah ada? |
|---|---|---|
| Lead + pipeline | Tabel `leads` di Supabase + `/admin/pesan` | Ya |
| WA inbox | WhatsApp Business (satu browser) atau Chatwoot kalau >2 sales | Belum perlu |
| Prospek perumahan | Tabel `prospek` di Supabase | Ya |
| Analitik web | **GA4 + GTM saja.** PostHog hanya kalau butuh session replay untuk debug form abandonment | Belum ada |
| Automation follow-up | n8n = satu-satunya yang layak ditambah, karena mengirim WA dari trigger DB | Belum perlu sebelum >10 lead/hari |
| PostGIS / MapLibre | Tidak perlu sampai >100 prospek dan rute harian butuh peta | Tidak |

Jangan pasang Twenty CRM. Kalau `leads` di Supabase sudah punya status, alasan batal,
dan tanggal follow-up, itu **sudah** CRM untuk tim 1–2 orang. Twenty menambah 3 minggu
instalasi dan 0 pemasangan.

---

## 8. Roadmap 30/60 hari (realistis)

### Hari 1–7 — perbaikan yang menghindari risiko
1. Koreksi semua harga di `site.ts` sesuai §0.
2. Hapus "resmi", samakan dengan footer.
3. Hapus `Ulasan()` dari kode.
4. Ganti H1 "besok sudah nyala".
5. Tulis tanggal "harga per 11 Des 2026" di `/harga`.

### Hari 8–30 — fundasi pengukuran
6. Pasang GA4 + GTM. Tandai 2 konversi: klik WA, submit form. Tanpa ini, stop.
7. Tulis ulang `/banding` per tingkat kecepatan, dengan PPN eksplisit.
8. Tambah `coverage` dan `alasan_batal` ke tabel `leads`.
9. Form: tambah dropdown kecamatan.
10. Google Business Profile: klaim, isi kategori + jam + nomor WA.

### Hari 31–60 — eksperimen
11. Buat 3 halaman kecamatan (mis. Antapani, Cileunyi, Cimahi).
12. Ads Rp 100rb/minggu 1 kampanye, 3 keyword exact, 14 hari.
13. Setelah 14 hari: lihat Search Terms + CPC nyata. Baru putuskan budget bulan 3.
14. Kalau CPC > Rp 5.000 dengan 0 lead: hentikan Ads, alihkan budget ke Google Business
    Profile photo + review campaign.

---

## 9. Pertanyaan yang jawabannya mengubah rekomendasi

Tujuh pertanyaan lama hampir semua sudah terjawab dari kode dan riset. Yang tersisa
dan benar-benar mengubah keputusan:

1. **Status kemitraan.** Punya nomor mitra XL HOME? Kalau ya, tulis di footer.
   Kalau tidak, badge "Sales resmi" wajib hilang total.
2. **Akses sistem cek coverage.** Pakai tool internal XL, atau cek manual oleh teknisi?
   Ini menentukan apakah status `coverage` bisa otomatis atau manual.
3. **Data benar pemasangan.** Dari Januari 2026, berapa pemasangan yang sudah selesai?
   Kalau <20, semua keputusan iklan harus tunggu volume organik/Maps.
4. **Foto instalasi asli.** Ada berapa yang boleh dipublikasikan? Kalau 0, prioritas
   pertama bukan iklan, tapi satu pemasangan yang difoto dengan izin.
5. **Izin brand klien (Bos Pengering dkk).** Ada surat izin pakai logo?
6. **Budget berubah?** Kalau tetap Rp 100rb/minggu, saya rekomendasikan **tidak**
   menjalankan Ads sampai poin 3 dan 4 terpenuhi.
