import { coverage, site, wa } from "@/lib/site";
import CekAlamat from "@/components/cek-alamat";
import { DaftarPaket, JsonLd } from "@/components/konten";
import { MarqueeLogoScroller } from "@/components/ui/marquee-logo-scroller";
import PromoCarousel, { type Slide } from "@/components/ui/promo-carousel";

const SLIDE: Slide[] = [
  {
    src: "/brand/hero-opensignal.jpg",
    alt: "XL HOME raih penghargaan OpenSignal The Most Reliable Broadband Network 2026",
  },
  {
    src: "/brand/hero-sambung-untung.jpg",
    alt: "Promo Sambung Untung XL HOME: ajak gabung, hadiah Samsung Galaxy A57 5G sampai 1 juta GoPay",
  },
  {
    src: "/brand/hero-apartemen.jpg",
    alt: "Internet XL HOME di apartemen cuma Rp200 ribuan per bulan, gratis instalasi",
  },
];

const TANDA = [
  ["Jadwal jelas", "Slot pasang dipilih setelah coverage lolos.", "Tanggal dan jam dari teknisi, bukan 'besok pagi pastinya'."],
  ["Tanpa FUP", "100 Mbps tanggal 1, 100 Mbps tanggal 30.", "Kuota fiber tidak menyusut di tengah bulan. FWA mengikuti paket wireless yang tersedia."],
  ["PPN sudah masuk", "Rp 254.190. Itu tagihan final.", "Bukan 'mulai dari'. Tidak ada biaya aktivasi nyelip."],
  ["Fiber ke ONT", "Kabel optik, bukan modem yang bergantung sinyal.", "Hujan deras, kecepatan tetap sama."],
];

const LOGO = [
  { nama: "Bos Pengering", src: "/brand/bos-pengering.png", gradient: { from: "#fbbf24", via: "#f97316", to: "#9a3412" } },
  { nama: "Pahala Wisata Tour & Travel", src: "/brand/pahala-wisata.png", gradient: { from: "#d9c76a", via: "#1d4d3e", to: "#0f3327" } },
  { nama: "Gemoy Coin", src: "/brand/gemoy-coin.png", gradient: { from: "#fda4af", via: "#f43f5e", to: "#9f1239" } },
  { nama: "Kuno Bakery", src: "/brand/kuno-bakery.jpg", gradient: { from: "#fcd34d", via: "#b45309", to: "#451a03" } },
];

const LANGKAH = [
  ["Kirim alamat", "Sertakan nomor rumah dan patokan. Cukup satu pesan WhatsApp."],
  ["Kami cek jalur", "Jawabannya jujur: bisa, belum bisa, atau tunggu sampai kapan."],
  ["Pilih jadwal", "Siapkan KTP. Pagi atau sore, kamu yang menentukan."],
  ["Teknisi datang", "Pasang 1–2 jam. Kecepatan dites di depanmu sebelum pergi."],
];

export default function Home() {
  return (
    <main id="atas">
      <JsonLd />

      {/* HERO: background putih, tipografi gelap */}
      <section className="relative isolate flex min-h-[84svh] items-center overflow-hidden bg-white sm:min-h-[88svh]">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(100%_80%_at_85%_0%,#e8f6ff_0%,#ffffff_60%)]" />
          <div className="absolute -right-40 -top-40 size-[44rem] rounded-full bg-xl-teal/8 blur-3xl" />
          <div className="absolute -bottom-56 -left-24 size-[38rem] rounded-full bg-xl-lime/12 blur-3xl" />
        </div>

        <div className="mx-auto grid w-full max-w-6xl gap-14 px-5 py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:py-28">
          <div>
            <p style={{ animationDelay: "0s" }} className="stagger flex w-fit items-center gap-2 rounded-full border border-ink-950/12 bg-white px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-ink-700">
              <span className="relative flex size-1.5" aria-hidden>
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-xl-teal opacity-75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-xl-teal" />
              </span>
              Adit · Sales resmi XL HOME Bandung Raya
            </p>

            <h1 style={{ animationDelay: "0.08s" }} className="stagger mt-7 max-w-[16ch] text-display font-semibold text-balance text-ink-950">
              Pasang WiFi XL Home Bandung, cek alamat dulu
            </h1>

            <p style={{ animationDelay: "0.16s" }} className="stagger mt-6 max-w-[46ch] text-[15px] leading-relaxed text-ink-600 sm:text-base">
              Fiber XL Home buat rumah dan cluster di Bandung Raya. Kirim alamat dulu, kami cek jalur
              fibernya. Kalau tersedia, pasang dijadwalkan setelah registrasi selesai. Pasang Rp 0 di
              area perumahan, harga sudah termasuk PPN, dan kecepatannya tidak turun di akhir bulan.
            </p>

            <div style={{ animationDelay: "0.24s" }} className="stagger mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#cek"
                className="group rounded-xl bg-ink-950 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-ink-800"
              >
                Cek coverage alamat
                <span className="ml-2 inline-block transition-transform group-hover:translate-x-1" aria-hidden>→</span>
              </a>
            </div>
          </div>

          {/* Kartu harga mengambang: pecah grid, bukan strip angka biasa. Disembunyikan di HP
              karena harga dan paket sudah tampil penuh di section HARGA. */}
          <div style={{ animationDelay: "0.34s" }} className="stagger hidden lg:block lg:pb-2">
            <div className="rounded-3xl border border-ink-950/10 bg-white p-6 shadow-[0_24px_60px_-32px_rgba(15,42,85,0.35)]">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-500">Paling sering diambil</p>
              <p className="mt-4 flex items-baseline gap-2 text-ink-950">
                <span className="text-tower tnum font-semibold">250</span>
                <span className="text-sm font-medium text-ink-500">Mbps</span>
              </p>
              <p className="mt-1 text-sm text-ink-500">Spark 250 · upload simetris · tanpa FUP</p>
              <p className="mt-5 border-t border-ink-950/10 pt-4 text-2xl font-semibold tracking-tight text-ink-950 tnum">
                Rp 254.190
                <span className="ml-1.5 text-xs font-normal text-ink-500">/bulan, sudah PPN</span>
              </p>
              <a
                href={wa(site.wa1, "Halo, saya tertarik Spark 250 Mbps di Bandung.")}
                target="_blank"
                rel="noopener"
                className="mt-5 block rounded-xl bg-ink-950 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-ink-800"
              >
                Ambil paket ini
              </a>
            </div>
            <dl className="mt-6 flex gap-8 border-t border-ink-950/10 pt-5">
              {[
                ["1–2 jam", "Pasang"],
                ["Rp 0", "Pasang"],
                ["08–21", "Jam balas"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-base font-semibold tracking-tight text-ink-950">{k}</dt>
                  <dd className="mt-0.5 text-[11px] text-ink-500">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* BUKTI: strip cepat, bukan kartu melayang */}
      <section className="border-b border-ink-950/10 bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:py-20">
          {TANDA.map(([angka, depan, belakang], i) => (
            <div key={angka} data-reveal data-delay={i * 0.07} className="group">
              <p className="text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-none tracking-tight text-ink-950 tnum">
                {angka}
              </p>
              <p className="mt-4 text-[14px] font-medium leading-snug text-ink-800">{depan}</p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-500">{belakang}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROMO: poster resmi XL HOME sebagai kartu, bukan background */}
      <section className="border-b border-ink-950/10 bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
          <div className="max-w-[52ch]" data-reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-500">Kabar XL HOME</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink-950">
              Promo dan penghargaan resmi XL HOME
            </h2>
          </div>
          <div className="mt-8" data-reveal>
            <PromoCarousel slides={SLIDE} />
          </div>
        </div>
      </section>

      <CekAlamat />

      {/* HARGA */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-16 lg:pt-20 lg:pb-20">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-[62ch]" data-reveal>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-500">Harga</p>
              <h2 className="mt-3 text-display font-semibold text-balance text-ink-950">
                Harga yang kamu bayar, bukan harga promo
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-ink-600">
                Pilih sesuai posisi rumahmu. Perumahan dan cluster pakai SPARK, harganya sudah
                termasuk PPN 11%. Di luar cluster pakai skema area bebas.{" "}
                <a href="/banding" className="font-medium text-ink-950 underline decoration-xl-lime decoration-2 underline-offset-4">
                  Bandingkan dengan IndiHome, MyRepublic, dan Biznet
                </a>
                .
              </p>
            </div>
            <a href="/harga" className="group inline-flex shrink-0 text-sm font-medium text-ink-950 underline decoration-xl-lime decoration-2 underline-offset-4 hover:decoration-ink-950">
              Halaman harga lengkap
              <span className="ml-1.5 transition-transform group-hover:translate-x-1" aria-hidden>→</span>
            </a>
          </div>

          <div data-reveal className="mb-4">
            <DaftarPaket />
          </div>
        </div>
      </section>

      {/* TESTIMONI: logo klien, marquee menyambung ke section Area */}
      <section className="bg-paper pt-16 lg:pt-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-[46ch]" data-reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-500">Dipercaya bisnis lokal</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink-950">
              Brand yang internetnya jalan terus pakai XL Home
            </h2>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-6xl px-5" data-reveal>
          <MarqueeLogoScroller logos={LOGO.map((l) => ({ src: l.src, alt: l.nama, gradient: l.gradient }))} />
        </div>
      </section>

      {/* COVERAGE ringkas */}
      <section className="border-b border-ink-950/10 bg-paper">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 pt-16 pb-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16 lg:pt-20 lg:pb-24">
          <div data-reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-500">Area</p>
            <h2 className="mt-3 text-display font-semibold text-ink-950">Bandung Raya</h2>
            <p className="mt-5 max-w-[40ch] text-[15px] leading-relaxed text-ink-600">
              Ini wilayah yang paling sering kami pasang. Masuk kecamatan belum tentu jalur fiber
              lewat depan rumahmu. Tetap dicek per alamat dulu.
            </p>
            <a
              href="/coverage"
              className="mt-7 inline-flex rounded-xl bg-ink-950 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink-800"
            >
              Lihat area lengkap
            </a>
          </div>

          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {coverage.map((c) => (
              <div
                key={c.wilayah}
                className="group border-t border-ink-950/15 pt-4 transition-colors hover:border-xl-lime"
                data-reveal
              >
                <dt className="text-sm font-semibold text-ink-950">{c.wilayah}</dt>
                <dd className="mt-2 text-[13px] leading-relaxed text-ink-600">{c.kecamatan.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* CARA PASANG: timeline horizontal dengan garis penghubung */}
      <section className="border-b border-ink-950/10">
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-16 lg:pt-20 lg:pb-24">
          <h2 className="max-w-[26ch] text-display font-semibold text-balance text-ink-950" data-reveal>
            Dari chat sampai internet nyala
          </h2>
          <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-ink-600" data-reveal data-delay={0.05}>
            Jadwal pasang menyesuaikan coverage dan ketersediaan teknisi. Kalau lebih lama dari
            perkiraan, biasanya karena izin gedung atau penambahan kapasitas ODP.
          </p>
          <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {LANGKAH.map(([t, d], i) => (
              <li key={t} className="border-t-2 border-xl-lime pt-5" data-reveal data-delay={i * 0.06}>
                <span className="tnum text-xs font-medium text-ink-400">0{i + 1}</span>
                <h3 className="mt-3 text-base font-semibold text-ink-950">{t}</h3>
                <p className="mt-2 max-w-[30ch] text-[13px] leading-relaxed text-ink-600">{d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-sm text-ink-600" data-reveal>
            Masih ragu soal kontrak, FUP, atau biaya tambahan?{" "}
            <a href="/faq" className="font-semibold text-ink-950 underline decoration-xl-lime decoration-2 underline-offset-4 hover:decoration-ink-950">
              Baca pertanyaan yang paling sering ditanya
            </a>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
