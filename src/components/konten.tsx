import { faq, spark, bebas, banding, rupiah, site, wa, coverage, type Paket } from "@/lib/site";

export const NAV = [
  { href: "/harga", label: "Harga" },
  { href: "/banding", label: "Bandingkan" },
  { href: "/coverage", label: "Area" },
  { href: "/faq", label: "FAQ" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "InternetServiceProvider",
      "@id": `${site.url}/#bisnis`,
      name: "XL Home Bandung, Sales Resmi",
      description:
        "Pemasangan WiFi rumah fiber XL Home untuk Bandung Raya. Instalasi maksimal 24 jam, biaya pasang Rp 0 di area perumahan, tanpa FUP.",
      url: site.url,
      image: `${site.url}/img/bdg-dusk.jpg`,
      logo: `${site.url}/brand/xl-home.svg`,
      telephone: "+628976461233",
      priceRange: "Rp205.000 - Rp999.000",
      currenciesAccepted: "IDR",
      paymentAccepted: "Transfer bank, e-wallet, tagihan bulanan",
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "08:00",
        closes: "21:00",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bandung",
        addressRegion: "Jawa Barat",
        addressCountry: "ID",
      },
      geo: { "@type": "GeoCoordinates", latitude: -6.9175, longitude: 107.6191 },
      areaServed: coverage.map((c) => ({
        "@type": "AdministrativeArea",
        name: `${c.wilayah}, Jawa Barat`,
      })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Paket WiFi XL Home Bandung",
        itemListElement: spark.map((p) => ({
          "@type": "Offer",
          name: `XL Home ${p.nama}`,
          price: p.harga,
          priceCurrency: "IDR",
          url: `${site.url}/harga`,
        })),
      },
    },
    ...spark.map((p) => ({
      "@type": "Product",
      name: `XL Home ${p.nama} ${p.mbps} Mbps`,
      description: p.untuk,
      image: `${site.url}/img/bdg-dusk.jpg`,
      sku: p.id,
      brand: { "@type": "Brand", name: "XL Home" },
      offers: {
        "@type": "Offer",
        price: p.harga,
        priceCurrency: "IDR",
        availability: "https://schema.org/InStock",
        url: `${site.url}/harga`,
        areaServed: "Bandung Raya",
        seller: { "@id": `${site.url}/#bisnis` },
      },
    })),
    {
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.t,
        acceptedAnswer: { "@type": "Answer", text: f.j },
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#situs`,
      url: site.url,
      name: "XL Home Bandung",
      inLanguage: "id-ID",
      publisher: { "@id": `${site.url}/#bisnis` },
    },
  ],
};

/** Kartu paket: gradient navy, angka Mbps raksasa jadi elemen tipografi utama. */
export function PaketCard({ p, highlight }: { p: Paket; highlight?: boolean }) {
  return (
    <article
      data-reveal
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 p-6 text-white transition-transform duration-300 hover:-translate-y-1 sm:p-7 ${
        highlight ? "card-navy-hot" : "card-navy"
      }`}
    >
      {highlight && (
        <span className="absolute right-5 top-5 rounded-full bg-xl-lime px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-ink-950">
          Paling diambil
        </span>
      )}

      <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-white/55">{p.nama}</h3>

      <p className="mt-5 flex items-baseline gap-2">
        <span className="text-tower tnum font-semibold text-white">{p.mbps}</span>
        <span className={`text-sm font-medium ${highlight ? "text-xl-lime" : "text-white/70"}`}>Mbps</span>
      </p>

      <p className="mt-4 border-t border-white/15 pt-4 text-2xl font-semibold tracking-tight tnum">
        {rupiah(p.harga)}
        <span className="ml-1.5 text-xs font-normal text-white/55">{p.lama}, sudah PPN</span>
      </p>
      {p.hargaSebelumPpn && (
        <p className="mt-1 text-xs text-white/45 tnum">
          {rupiah(p.hargaSebelumPpn)} + PPN 11%
        </p>
      )}
      <p className="mt-1 text-xs text-white/55">{p.instalasi}</p>

      <p className="mt-5 grow text-[13px] leading-relaxed text-white/70">{p.untuk}</p>

      <a
        href={wa(site.wa1, `Halo, saya mau pasang ${p.nama} ${p.mbps} Mbps di Bandung.`)}
        target="_blank"
        rel="noopener"
        className={`mt-6 rounded-xl py-3 text-center text-sm font-semibold transition-colors ${
          highlight
            ? "bg-xl-lime text-ink-950 hover:bg-xl-lime-deep"
            : "bg-white text-ink-950 hover:bg-xl-lime"
        }`}
      >
        Ambil paket ini
      </a>
    </article>
  );
}

/** Grid semua paket, dipakai halaman utama dan /harga. */
export function DaftarPaket() {
  return (
    <>
      <div className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/20 pb-4" data-reveal>
          <h3 className="text-xl font-semibold tracking-tight text-white">Perumahan & cluster · SPARK</h3>
          <p className="text-xs text-white/55">Termasuk PPN · pasang gratis · speed boost 12 bulan</p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {spark.map((p) => (
            <PaketCard key={p.id} p={p} highlight={p.mbps === 250} />
          ))}
        </div>
      </div>

      <div className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/20 pb-4" data-reveal>
          <h3 className="text-xl font-semibold tracking-tight text-white">Area bebas · di luar cluster</h3>
          
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {bebas.map((p) => (
            <PaketCard key={p.id} p={p} highlight={p.mbps === 100 && p.lama === "/bulan"} />
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-6 rounded-2xl border border-white/12 p-6 sm:grid-cols-3">
        {[
          ["Bulan pertama", "Hanya harga paket. Tidak ada biaya aktivasi maupun sewa modem terpisah."],
          ["Kontrak", "Minimal 12 bulan. Putus lebih awal penalti Rp 1.000.000, kami sebut di depan."],
          ["Belum yakin", "Kirim jumlah perangkat dan pola pemakaianmu, kami sarankan paketnya."],
        ].map(([t, d]) => (
          <div key={t}>
            <p className="text-sm font-semibold text-white">{t}</p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-white/60">{d}</p>
          </div>
        ))}
      </div>

      <p className="mt-6 max-w-[72ch] text-xs leading-relaxed text-white/45">
        Harga mengikuti promo XL Home dan bisa berubah. Kalau jarak rumah ke titik ODP jauh,
        ada biaya kabel tambahan, dan kami sampaikan angkanya sebelum kamu setuju.
      </p>
    </>
  );
}


export function JsonLd() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}
