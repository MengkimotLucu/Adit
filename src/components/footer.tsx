import { site, wa } from "@/lib/site";

const HALAMAN = [
  { href: "/harga", label: "Harga paket" },
  { href: "/coverage", label: "Area layanan" },
  { href: "/banding", label: "Bandingkan operator" },
  { href: "/faq", label: "Pertanyaan umum" },
  { href: "/ganti-first-media", label: "Pindah dari First Media" },
  { href: "/tentang", label: "Tentang sales" },
  { href: "/kebijakan-privasi", label: "Kebijakan privasi" },
  { href: "/syarat-ketentuan", label: "Syarat & ketentuan" },
];

const IkonWA = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.4A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .1-1.7-.1a12 12 0 0 1-5.9-5.2c-.4-.7-.7-1.5-.5-2.2.1-.5.6-1.2 1-1.4.3-.1.7-.1.9.1l1 1.7c.1.3 0 .5-.2.7l-.5.6c-.1.2-.2.3 0 .6a8 8 0 0 0 3 2.8c.3.1.5.1.7-.1l.7-.8c.2-.2.4-.2.6-.1l1.7 1c.3.1.4.5.2 1.2Z" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-ink-950 text-white">
      {/* Setengah bagian atas footer berlatar foto Bandung. Setengah bawah navy polos. */}
      <div className="relative isolate overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/pexels-photo-247599.jpeg"
          alt=""
          aria-hidden
          className="absolute inset-0 -z-10 size-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-ink-950/45 via-ink-950/85 to-ink-950" aria-hidden />

        <div className="mx-auto max-w-6xl px-5 pt-16 pb-14 lg:pt-20 lg:pb-16">
          {/* Pita besar: satu ajakan, bukan tiga kolom kecil yang kuyu. */}
          <div className="flex flex-col gap-6 border-b border-white/15 pb-10 sm:gap-8 sm:pb-12 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-xl-lime uppercase">
                Sales resmi XL HOME · Bandung Raya
              </p>
              <p className="mt-4 max-w-[22ch] text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[1.08] font-semibold tracking-tight text-balance">
                Mau pasang minggu ini? Kirim alamat, jalur fibernya saya cek dulu.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5 sm:gap-3">
              <a
                href={wa(site.wa1, "Halo, mau cek coverage XL Home di Bandung.")}
                target="_blank"
                rel="noopener"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-xl-lime px-5 py-3.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-xl-lime-deep sm:flex-none"
              >
                <IkonWA /> WhatsApp 1
              </a>
              <a
                href={wa(site.wa2, "Halo, mau cek coverage XL Home di Bandung.")}
                target="_blank"
                rel="noopener"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/35 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/70 sm:flex-none"
              >
                <IkonWA /> WhatsApp 2
              </a>
            </div>
          </div>

          <div className="mt-10 grid gap-8 sm:mt-12 sm:grid-cols-[1.4fr_1fr] sm:gap-10">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/xl-home.svg" alt="XL Home" className="h-5 w-auto" width={248} height={72} />
              <p className="mt-5 max-w-[36ch] text-[13px] leading-relaxed text-white/55">
                Situs ini dikelola mitra sales XL Home, bukan situs resmi PT XLSMART Telecom Sejahtera
                Tbk. Harga dan ketersediaan mengikuti hasil cek jaringan di alamatmu.
              </p>
            </div>

            <nav aria-label="Footer">
              <h2 className="text-[11px] font-semibold tracking-[0.16em] text-white/45 uppercase">Halaman</h2>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-white/75 sm:grid-cols-1">
                {HALAMAN.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="inline-block py-1 transition-colors hover:text-white">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          {/* ruang navy polos: setengah bawah footer tanpa foto */}
          <div className="h-8 sm:h-10" aria-hidden />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-1.5 px-5 py-5 text-[11px] text-white/40 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
          <p>© {new Date().getFullYear()} XL Home Bandung · bukan situs resmi XL Axiata</p>
          <p>Setiap hari, 08.00–21.00 WIB</p>
        </div>
      </div>
    </footer>
  );
}
