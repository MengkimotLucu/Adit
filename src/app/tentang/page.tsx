import type { Metadata } from "next";
import { coverage, spark, rupiah, site, wa } from "@/lib/site";
import Kembali from "@/components/kembali";

export const metadata: Metadata = {
  title: "Tentang Adit, Sales Resmi XL Home Bandung Raya",
  description:
    "Adit, sales resmi XL Home area Bandung Raya. Cek coverage alamat, bantu registrasi lewat sistem resmi XL Home, dan dampingi sampai pemasangan. Wilayah: Kota Bandung, Kab. Bandung, Cimahi, Bandung Barat.",
  alternates: { canonical: `${site.url}/tentang` },
};

const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Adit",
  jobTitle: "Sales resmi XL Home",
  telephone: "+628976461233",
  url: `${site.url}/tentang`,
  image: `${site.url}/img/adit.jpg`,
  worksFor: { "@type": "Organization", name: "XL Home", url: "https://home.xl.co.id" },
  areaServed: coverage.map((c) => ({ "@type": "AdministrativeArea", name: c.wilayah })),
};

const PRINSIP = [
  {
    t: "Cek alamat dulu, baru bicara harga",
    j: "Tidak semua alamat di Bandung Raya tersentuh jalur fiber XL Home. Sebelum kamu daftar, alamatnya saya cek dulu. Kalau belum bisa, saya bilang belum bisa.",
  },
  {
    t: "Biaya yang tidak enak, saya sebut di depan",
    j: "Kontrak minimal 12 bulan, penalti Rp 1.000.000 kalau putus lebih awal, perangkat ONT dipinjamkan. Ini ketentuan XL Home, bukan tambahan dari saya, dan kamu berhak tahu sebelum tanda tangan.",
  },
  {
    t: "Registrasi tetap lewat sistem resmi",
    j: "Pendaftaran diproses di sistem XL Home, bukan di luar. Notifikasi dan tagihan datang dari XL, bukan dari nomor pribadi.",
  },
];

export default function Tentang() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }} />
      <main>
        <div className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <Kembali />
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div data-reveal>
              <div className="overflow-hidden rounded-3xl border border-ink-950/10 bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/img/adit.jpg"
                  alt="Adit, sales resmi XL Home Bandung Raya"
                  width={720}
                  height={720}
                  className="aspect-[4/3] w-full object-cover object-top"
                />
                <div className="p-8">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-500">
                    Sales resmi XL Home
                  </p>
                  <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink-950">Adit</h1>
                  <p className="mt-1 text-sm font-medium text-ink-700">Sales resmi XL Home Bandung</p>
                  <p className="mt-1 text-sm text-ink-600">Bandung Raya · aktif 08.00–21.00 WIB</p>

                  <dl className="mt-6 space-y-3 border-t border-ink-950/10 pt-5 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-500">WhatsApp 1</dt>
                      <dd className="font-medium text-ink-950">0897-6461-233</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-500">WhatsApp 2</dt>
                      <dd className="font-medium text-ink-950">0819-7765-5046</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-500">Email</dt>
                      <dd className="font-medium text-ink-950 break-all">
                        <a href={`mailto:${site.email}`} className="underline hover:text-ink-700">
                          {site.email}
                        </a>
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-500">Alamat</dt>
                      <dd className="text-right font-medium text-ink-950">{site.alamat}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-500">Melayani</dt>
                      <dd className="font-medium text-ink-950">Bandung Raya</dd>
                    </div>
                  </dl>

                  <a
                    href={wa(site.wa1, "Halo Adit, mau cek coverage XL Home di Bandung.")}
                    target="_blank"
                    rel="noopener"
                    className="mt-6 flex items-center justify-center rounded-xl bg-ink-950 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-800"
                  >
                    Chat WhatsApp
                  </a>
                </div>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-ink-500">
                Situs ini dikelola sales resmi XL Home, bukan situs resmi PT XLSMART Telecom Sejahtera
                Tbk. Harga dan ketersediaan layanan mengikuti hasil pengecekan jaringan XL Home di
                alamatmu.
              </p>
            </div>

            <div>
              <p data-reveal className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-500">
                Tentang
              </p>
              <h2 data-reveal className="mt-3 max-w-[24ch] text-display font-semibold text-balance text-ink-950">
                Yang memasang internetmu, dan yang bakal kamu hubungi kalau ada masalah
              </h2>
              <p data-reveal className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-ink-600">
                Saya Adit, sales resmi XL Home untuk area Bandung Raya. Kerja saya mulai dari cek
                apakah jalur fiber XL Home lewat di alamatmu, bantu proses registrasi, sampai
                memastikan jadwal pemasangan jalan. Sebagian besar urusan cukup lewat WhatsApp.
              </p>

              <h3 data-reveal className="mt-10 text-sm font-semibold uppercase tracking-[0.12em] text-ink-500">
                Cara kerja saya
              </h3>
              <ul className="mt-4 space-y-5">
                {PRINSIP.map((p, i) => (
                  <li key={p.t} className="border-l-2 border-xl-lime pl-4" data-reveal data-delay={i * 0.06}>
                    <p className="text-sm font-semibold text-ink-950">{p.t}</p>
                    <p className="mt-1.5 max-w-[54ch] text-[13px] leading-relaxed text-ink-600">{p.j}</p>
                  </li>
                ))}
              </ul>

              <h3 data-reveal className="mt-10 text-sm font-semibold uppercase tracking-[0.12em] text-ink-500">
                Wilayah kerja
              </h3>
              <p data-reveal className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-ink-600">
                Seluruh Bandung Raya. Yang paling sering saya tangani:
              </p>
              <dl className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {coverage.map((c) => (
                  <div key={c.wilayah} className="border-t border-ink-950/15 pt-3">
                    <dt className="text-sm font-semibold text-ink-950">{c.wilayah}</dt>
                    <dd className="mt-1 text-[13px] leading-relaxed text-ink-600">
                      {c.kecamatan.join(", ")}
                    </dd>
                  </div>
                ))}
              </dl>

              <h3 data-reveal className="mt-10 text-sm font-semibold uppercase tracking-[0.12em] text-ink-500">
                Harga yang saya pakai
              </h3>
              <p data-reveal className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-ink-600">
                Angka di situs ini sudah termasuk PPN. Paket XL Home ditulis sebelum PPN di sumber
                resmi, jadi saya tampilkan dua-duanya supaya kamu bisa menghitung sendiri.
              </p>
              <ul className="mt-4 divide-y divide-ink-950/10 border-y border-ink-950/10">
                {spark.map((p) => (
                  <li key={p.id} className="flex items-baseline justify-between gap-4 py-3">
                    <span className="text-sm text-ink-700">
                      {p.nama} {p.mbps} Mbps
                    </span>
                    <span className="tnum text-sm font-semibold text-ink-950">
                      {rupiah(p.harga)}
                      <span className="font-normal text-ink-500"> sudah PPN</span>
                      {p.hargaSebelumPpn && (
                        <span className="block text-[11px] font-normal text-ink-400">
                          {rupiah(p.hargaSebelumPpn)} sebelum PPN
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href="/harga"
                className="mt-5 inline-flex rounded-xl bg-ink-950 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink-800"
              >
                Lihat semua paket
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
