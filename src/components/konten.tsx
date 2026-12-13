import { faq, spark, bebas, rupiah, site, coverage, type Paket } from "@/lib/site";
import { PaketCard } from "@/components/ui/paket-card";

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

/** Grid semua paket, dipakai halaman utama dan /harga. */
export function DaftarPaket() {
  return (
    <>
      <div className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink-950/15 pb-4" data-reveal>
          <h3 className="text-xl font-semibold tracking-tight text-ink-950">Perumahan & cluster · SPARK</h3>
          <p className="text-xs text-ink-400">Termasuk PPN · pasang gratis · speed boost 12 bulan</p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {spark.map((p) => (
            <PaketCard key={p.id} p={p} highlight={p.mbps === 250} />
          ))}
        </div>
      </div>

      <div className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink-950/15 pb-4" data-reveal>
          <h3 className="text-xl font-semibold tracking-tight text-ink-950">Area bebas · di luar cluster</h3>
          
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {bebas.map((p) => (
            <PaketCard key={p.id} p={p} highlight={p.mbps === 100 && p.lama === "/bulan"} />
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-6 rounded-2xl border border-ink-950/10 p-6 sm:grid-cols-3">
        {[
          ["Bulan pertama", "Hanya harga paket. Tidak ada biaya aktivasi maupun sewa modem terpisah."],
          ["Kontrak", "Minimal 12 bulan. Putus lebih awal penalti Rp 1.000.000, kami sebut di depan."],
          ["Belum yakin", "Kirim jumlah perangkat dan pola pemakaianmu, kami sarankan paketnya."],
        ].map(([t, d]) => (
          <div key={t}>
            <p className="text-sm font-semibold text-ink-950">{t}</p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-ink-600">{d}</p>
          </div>
        ))}
      </div>

      <p className="mt-6 max-w-[72ch] text-xs leading-relaxed text-ink-500">
        Harga mengikuti promo XL Home dan bisa berubah. Kalau jarak rumah ke titik ODP jauh,
        ada biaya kabel tambahan, dan kami sampaikan angkanya sebelum kamu setuju.
      </p>
    </>
  );
}


export function JsonLd() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}
