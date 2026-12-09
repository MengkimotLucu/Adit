import { coverage, site, wa } from "@/lib/site";
import CekAlamat from "@/components/cek-alamat";
import { DaftarPaket, JsonLd, Ulasan } from "@/components/konten";

const TANDA = [
  ["24 jam", "Daftar pagi, sore teknisi sudah di depan pagar.", "Instalasi setelah coverage lolos — slot kamu yang pilih."],
  ["Tanpa FUP", "100 Mbps tanggal 1, 100 Mbps tanggal 30.", "Tidak ada kuota yang mengempis di tengah bulan."],
  ["PPN sudah masuk", "Rp 254.190. Itu tagihan final.", "Bukan 'mulai dari'. Tidak ada biaya aktivasi nyelip."],
  ["Fiber ke ONT", "Kabel optik, bukan modem yang bergantung sinyal.", "Hujan deras, kecepatan tetap sama."],
];

const CERITA = [
  {
    kutip:
      "Rumah di Cigadung, sudah langganan provider lain 3 tahun. Kabel putus tiap hujan. Tim XL survei Selasa, pasang Rabu pagi, sore sudah dipakai meeting.",
    nama: "Rizky",
    detail: "Spark 300 · Cigadung",
  },
  {
    kutip:
      "Kos anak saya di Jatinangor. Dua hari sebelumnya ditolak provider lain karena katanya jalur penuh. Di sini dicek dulu per nomor rumah, ternyata bisa.",
    nama: "Bu Yanti",
    detail: "Spark Starter 20 · Jatinangor",
  },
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

      {/* HERO — foto full-bleed, gelap di kiri, terang di kanan */}
      <section className="relative isolate flex min-h-[92svh] items-center overflow-hidden bg-ink-950 grain">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/bdg-dusk.jpg"
          alt="Panorama Kota Bandung saat senja — jaringan fiber XL Home menjangkau rumah di seluruh Bandung Raya"
          className="absolute inset-0 -z-10 size-full scale-105 object-cover object-[center_45%] motion-safe:animate-[drift_28s_ease-in-out_infinite_alternate]"
          fetchPriority="high"
        />
        <div className="absolute inset-0 -z-10 scrim-hero" aria-hidden />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950/85 via-ink-950/10 to-transparent lg:from-ink-950/60 lg:via-transparent" aria-hidden />

        <div className="mx-auto grid w-full max-w-6xl gap-14 px-5 py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:py-28">
          <div>
            <p style={{ animationDelay: "0s" }} className="stagger flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/8 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-white/85 backdrop-blur-sm">
              <span className="relative flex size-1.5" aria-hidden>
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-xl-lime opacity-75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-xl-lime" />
              </span>
              Sales resmi · Bandung Raya
            </p>

            <h1 style={{ animationDelay: "0.08s" }} className="stagger mt-7 max-w-[16ch] text-display font-semibold text-balance text-white">
              Pasang WiFi rumah Bandung, besok sudah nyala
            </h1>

            <p style={{ animationDelay: "0.16s" }} className="stagger mt-8 max-w-[46ch] text-[15px] leading-relaxed text-white/75 sm:text-base">
              Fiber XL Home buat rumah dan cluster di Bandung Raya. Daftar hari ini, teknisi datang
              besok. Pasang Rp 0, harga sudah termasuk PPN, dan kecepatannya tidak turun di akhir bulan.
            </p>

            <div style={{ animationDelay: "0.24s" }} className="stagger mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#cek"
                className="group rounded-xl bg-xl-lime px-6 py-3.5 text-sm font-semibold text-ink-950 transition-all hover:-translate-y-0.5 hover:bg-xl-lime-deep"
              >
                Cek coverage alamat
                <span className="ml-2 inline-block transition-transform group-hover:translate-x-1" aria-hidden>→</span>
              </a>
              <a
                href={wa(site.wa1, "Halo, alamat saya di Bandung. Mau cek coverage XL Home.")}
                target="_blank"
                rel="noopener"
                className="rounded-xl border border-white/25 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-white/60"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Kartu harga mengambang — pecah grid, bukan strip angka biasa */}
          <div style={{ animationDelay: "0.34s" }} className="stagger lg:pb-2">
            <div className="rounded-3xl border border-white/15 bg-white/8 p-6 backdrop-blur-md">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-xl-lime">Paling sering diambil</p>
              <p className="mt-4 flex items-baseline gap-2 text-white">
                <span className="text-tower tnum font-semibold">250</span>
                <span className="text-sm font-medium text-white/70">Mbps</span>
              </p>
              <p className="mt-1 text-sm text-white/60">Spark 250 · upload simetris · tanpa FUP</p>
              <p className="mt-5 border-t border-white/15 pt-4 text-2xl font-semibold tracking-tight text-white tnum">
                Rp 254.190
                <span className="ml-1.5 text-xs font-normal text-white/55">/bulan, sudah PPN</span>
              </p>
              <a
                href={wa(site.wa1, "Halo, saya tertarik Spark 250 Mbps di Bandung.")}
                target="_blank"
                rel="noopener"
                className="mt-5 block rounded-xl bg-white py-3 text-center text-sm font-semibold text-ink-950 transition-colors hover:bg-xl-lime"
              >
                Ambil paket ini
              </a>
            </div>
            <dl className="mt-6 flex gap-8 border-t border-white/15 pt-5">
              {[
                ["24 jam", "Instalasi"],
                ["Rp 0", "Pasang"],
                ["08–21", "Jam balas"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-base font-semibold tracking-tight text-white">{k}</dt>
                  <dd className="mt-0.5 text-[11px] text-white/55">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* BUKTI — strip cepat, bukan kartu melayang */}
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

      <CekAlamat />

      {/* HARGA */}
      <section className="bg-ink-950 text-white">
        <div className="mx-auto max-w-6xl px-5 pt-20 pb-10 lg:pt-28">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-[62ch]" data-reveal>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-xl-lime">Harga</p>
              <h2 className="mt-3 text-display font-semibold text-balance text-white">
                Harga yang kamu bayar, bukan harga promo
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-white/65">
                Pilih sesuai posisi rumahmu. Perumahan dan cluster pakai SPARK — harganya sudah
                termasuk PPN 11%. Di luar cluster pakai skema area bebas.
              </p>
            </div>
            <a href="/harga" className="group inline-flex shrink-0 text-sm font-medium text-xl-lime hover:text-white">
              Halaman harga lengkap
              <span className="ml-1.5 transition-transform group-hover:translate-x-1" aria-hidden>→</span>
            </a>
          </div>

          <div data-reveal className="mb-4">
            <DaftarPaket />
          </div>
        </div>
      </section>

      {/* CERITA PELANGGAN — kartu miring, satu besar */}
      <section className="border-b border-ink-950/10 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <div className="max-w-[46ch]" data-reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-500">Cerita pemasangan</p>
            <h2 className="mt-3 text-display font-semibold text-balance text-ink-950">
              Bukan karena murah, tapi karena akhirnya tidak putus
            </h2>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8">
            {CERITA.map((c, i) => (
              <figure
                key={c.nama}
                data-reveal
                data-delay={i * 0.08}
                className={`relative flex flex-col justify-between rounded-3xl p-8 transition-transform duration-500 hover:-translate-y-1 lg:p-10 ${
                  i === 0 ? "bg-ink-950 text-white lg:row-span-2" : "border border-ink-950/12 bg-paper text-ink-900"
                } ${i === 1 ? "rotate-[0.4deg]" : ""}`}
              >
                <span className={`text-5xl leading-none ${i === 0 ? "text-xl-lime" : "text-xl-lime"}`} aria-hidden>“</span>
                <blockquote className={`mt-3 text-[17px] leading-relaxed lg:text-[19px] ${i === 0 ? "text-white/85" : "text-ink-800"}`}>
                  {c.kutip}
                </blockquote>
                <figcaption className={`mt-8 text-[13px] ${i === 0 ? "text-white/45" : "text-ink-500"}`}>
                  <span className={`font-semibold ${i === 0 ? "text-white" : "text-ink-950"}`}>{c.nama}</span> · {c.detail}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* COVERAGE ringkas */}
      <section className="border-b border-ink-950/10 bg-paper">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16 lg:py-28">
          <div data-reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-500">Area</p>
            <h2 className="mt-3 text-display font-semibold text-ink-950">Bandung Raya</h2>
            <p className="mt-5 max-w-[40ch] text-[15px] leading-relaxed text-ink-600">
              Ini wilayah yang paling sering kami pasang. Masuk kecamatan belum tentu jalur fiber
              lewat depan rumahmu — tetap dicek per alamat dulu.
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

      {/* CARA PASANG — timeline horizontal dengan garis penghubung */}
      <section className="border-b border-ink-950/10">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <h2 className="max-w-[26ch] text-display font-semibold text-balance text-ink-950" data-reveal>
            Dari chat sampai internet nyala
          </h2>
          <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-ink-600" data-reveal data-delay={0.05}>
            Rata-rata selesai dalam satu hari kerja. Kalau lebih, biasanya karena izin gedung —
            bukan karena teknisinya.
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
        </div>
      </section>

      <Ulasan />

      <section className="relative isolate overflow-hidden bg-ink-950 grain">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/cand1.jpg"
          alt=""
          aria-hidden
          className="absolute inset-0 -z-10 size-full object-cover object-[70%_60%] opacity-40"
        />
        <div className="absolute inset-0 -z-10 bg-ink-950/80" aria-hidden />
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-20 lg:flex-row lg:items-end lg:justify-between lg:py-24" data-reveal>
          <div>
            <h2 className="max-w-[24ch] text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.06] tracking-tight text-balance text-white">
              Alamatmu masuk jangkauan? Tanya saja.
            </h2>
            <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-white/65">
              Dua nomor sales aktif tiap hari, 08.00–21.00 WIB. Dibalas orang.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={wa(site.wa1, "Halo, mau cek coverage XL Home di Bandung.")}
              target="_blank"
              rel="noopener"
              className="rounded-xl bg-xl-lime px-6 py-3.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-xl-lime-deep"
            >
              WhatsApp
            </a>
            <a
              href="/coverage"
              className="rounded-xl border border-white/25 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-white/60"
            >
              Lihat area layanan
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
