# Analisa Top Pencarian & Pesaing — "Pasang WiFi Bandung"

Disusun: 7 Des 2026. Pelengkap `riset-pemasaran-wifi-xl-bandung.md` (yang isinya keyword + Maps). Fokus: siapa yang menang SERP, desain/format halaman mereka, dan celahnya.

---

## 1. Siapa yang benar-benar menang di SERP "pasang wifi bandung"

| Posisi | Tipe | Domain | Yang mereka lakukan | Kelemahan (celah) |
|---|---|---|---|---|
| 1 | Domain resmi brand | `satu.xl.co.id` / `home.xl.co.id` | Halaman kota, harga resmi, klaim Opensignal | Tidak bisa menang "jasa pasang", tidak ada penalti/PPN transparan, tidak ada kontak sales cepat |
| 2 | Portal agen multi-provider | `wifi-internet-bandung.com` | Tabel harga 8 provider di satu tempat, satu WA `0821-1883-5909`, klaim "Sales Resmi" | Copy generik semua provider, tidak ada alamat spesifik, tidak ada harga final+Ppn, tidak ada bukti |
| 3 | Blog agen bombastis | `kangasep.com` | Judul clickbait "Fakta Mengejutkan", tabel 5 provider, testimoni warga | Data campur aduk (First Media padahal sudah XL Home), tidak ada penanganan PPN, "promo" tidak diverifikasi |
| 4 | Blog agen per-brand | `myrepublicbandungsales.com`, `firstmedia-bandung.com`, `myindihomeofficial.com` | Artikel panjang keyword-stuffed, WA + alamat email gmail | Copy 2024 tidak diperbarui, typo, tidak ada harga akhir (promo berbeda per kota), nol bukti |
| 5 | Marketplace paket | `101internet.id` | Format kartu paket seperti e-commerce | Tidak ada konteks lokal Bandung, CTA ke form nasional |
| 6 | Comparison site | `pasangin.id` | Tabel syarat: kontrak, FUP, PPN, penalti | Tidak ada layanan pemasangan lokal, hanya referensi |
| 7 | Media berita | `Selular.id`, `Bisnis.com` | Perbandingan lintas provider nasional | Tidak membidik "pasang", tidak ada CTA |
| 8 | Google Maps pack | "Jasa Pasang & Promo Wifi IndiHome & Indibiz Bandung Cimahi" (5.0/274) | Review velocity + nama listing keyword mentah | Foto/deskripsi tipis, tidak menjual XL Home |

**Kesimpulan:** halaman 1 dikuasai **portal agen multi-provider + Maps**, bukan brand. Kompetisi yang menang bukan karena desain — karena umur domain, keyword di nama, dan jumlah UGC (review). **Desain & bukti = celah kosong.**

---

## 2. Top keyword nyata dari copy pesaing (diekstrak dari H1/title/meta)

High-intent yang mereka kunci dan bisa kita rebut:

- `pasang wifi bandung`
- `pasang wifi murah bandung` / `wifi murah bandung`
- `jasa pasang wifi bandung`
- `pasang wifi rumah bandung`
- `harga wifi internet bandung`
- `pasang baru internet bandung`
- `internet rumah bandung`
- `cek coverage wifi bandung`
- `wifi unlimited bandung` / `wifi tanpa fup bandung`
- `pasang wifi perumahan bandung` (jarang dikunci — **peluang SPARK**)
- `wifi cluster bandung` (hampir nol pesaing)

Brand-locked yang volumenya tinggi tapi kompetisi rendah:
- `xl home bandung` / `xl satu bandung` / `first media bandung` (traffic legacy masih besar, migrasi merek belum selesai)

Long-tail lokal yang belum ada pesaingnya sama sekali:
- `pasang wifi [nama kecamatan] bandung` → Antapani, Arcamanik, Buahbatu, Gedebage, Cileunyi, Cimahi, Padalarang, Lembang, Soreang, Banjaran
- `wifi untuk kos bandung` / `pasang wifi ruko bandung` / `wifi cafe bandung`
- `denda berhenti xl home` / `penalti xl home 12 bulan`

---

## 3. Pola desain pesaing (kenapa kita bisa menang visual)

Semua halaman pesaing yang ranking punya ciri sama:

1. **Blok teks panjang tanpa hierarki** — 800–2000 kata, semua paragraf setara.
2. **Tabel harga HTML default** — border hitam, tanpa kolom "harga final termasuk PPN".
3. **Hero generik** — gelombang biru/tekstur abstract, tidak ada konteks Bandung.
4. **Satu nomor WA di mana-mana**, CTA teks biru "Hubungi Kami".
5. **Nol bukti visual** — tidak ada speed test Bandung, foto instalasi, atau orang.
6. **Stok foto stok korporat** (orang kantor, tangan pegang ponsel).

Artinya: apa pun yang punya **foto Bandung asli + angka final + bukti** otomatis terlihat 2 tingkat di atas. Ini yang harus jadi arah desain.

---

## 4. Rekomendasi Desain (arah sinematik, sesuai keputusan klien)

**Hero:** foto aerial permukiman Bandung senja (sudah di `public/img/bandung.jpg`), overlay navy gradien dari kiri, headline besar `clamp(2.5rem, 6vw, 5rem)` dengan tracking rapat, satu angka besar (`250 Mbps`) dan satu harga (`Rp 254.190`) langsung terbaca. Underline lime sekali saja.

**Bukti lokal:** strip foto kecil 3-up (instalasi, rumah cluster, speed test) dengan label kelurahan + tanggal — bukan stok korporat.

**Harga:** kartu besar, angka Mbps sebagai elemen tipografi utama (display 4–6rem), harga di bawah, satu kartu diberi aksen lime; **area bebas** dipisah jelas sebagai bagian berbeda (bukan tab).

**Banding:** tabel minimal (garis horizontal saja), kolom "yang benar-benar dibayar" dengan PPN, satu baris XL Home diberi highlight lembut.

**Tipografi:** Plus Jakarta Sans, tapi pakai *scale kontras* — headline 700/60px, body 400/15px. Jangan semua sama ukuran. Hindari dot-grid/gradient-purple AI slop.

**Animasi:** Lenis + GSAP reveal per-section saja (opacity + 12px damped). Jangan animasi setiap elemen.

---

## 5. Prioritas Eksekusi (SEO + Ads)

1. Landing utama `xlhomebandung.id` — sudah jadi, tinggal diratakan visualnya.
2. **Sitemap halaman per-kecamatan** (12–15 kota/kecamatan prioritas) — paling murah traffic organik di Bandung Raya.
3. Halaman migrasi `first-media-jadi-xl-home-bandung` — jawab pain 6-bulan.
4. Google Business Profile `Pasang WiFi XL Home Bandung — [Nama]` + target review lewat 274.
5. Google Ads: kampanye search lokal, geo-radius Bandung Raya, negatif dari §5 riset (gratis, cara pasang, lowongan, brand lain).

---

## Lampiran: sumber dicek
- https://wifi-internet-bandung.com/
- https://kangasep.com/pasang-wifi-murah-bandung/
- https://myrepublicbandungsales.com/pasang-wifi-bandung-myrepublic-bandung/
- https://www.firstmedia-bandung.com/pasang-wifi-bandung/
- https://myindihomeofficial.com/paket-wifi-indihome-bandung-untuk-rumah-apartemen-dan-kost-tahun-2026/
- https://www.megavision.net.id/
- https://pasangin.id/provider/xl-home
- https://101internet.id/collections/paket-xl-home-unlimited
