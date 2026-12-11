import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { rupiah, site, spark, wa } from "@/lib/site";
import { WILAYAH } from "../page";
import Kembali from "@/components/kembali";

export function generateStaticParams() {
  return WILAYAH.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const w = WILAYAH.find((x) => x.slug === slug);
  if (!w) return {};
  const judul = `Pasang WiFi XL Home ${w.nama}`;
  return {
    title: judul,
    description: `Pasang WiFi XL Home di ${w.nama}, ${w.induk}. Cek ketersediaan jalur fiber per alamat, daftar paket SPARK sudah termasuk PPN, dan kontak sales langsung.`,
    alternates: { canonical: `${site.url}/wilayah/${w.slug}` },
  };
}

export default async function WilayahPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = WILAYAH.find((x) => x.slug === slug);
  if (!w) notFound();

  const lain = WILAYAH.filter((x) => x.slug !== slug);

  return (
    <main>
      <div className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
        <Kembali label="Daftar wilayah" />
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-500">
          <Link href="/wilayah" className="hover:text-ink-950">Wilayah</Link> · {w.induk}
        </p>
        <h1 className="mt-3 max-w-[26ch] text-display font-semibold text-balance text-ink-950">
          Pasang WiFi XL Home {w.nama}
        </h1>
        <p className="mt-5 max-w-[60ch] text-[15px] leading-relaxed text-ink-600">{w.latar}</p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="rounded-2xl border border-ink-950/12 p-6">
            <h2 className="text-base font-semibold text-ink-950">Paket yang tersedia</h2>
            <ul className="mt-4 divide-y divide-ink-950/10 border-t border-ink-950/10">
              {spark.map((p) => (
                <li key={p.id} className="flex items-baseline justify-between gap-4 py-3">
                  <span className="text-sm text-ink-700">
                    {p.nama} {p.mbps} Mbps
                  </span>
                  <span className="tnum text-sm font-semibold text-ink-950">
                    {rupiah(p.harga)}
                    <span className="block text-[11px] font-normal text-ink-500">sudah PPN 11%</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-ink-500">
              Harga bisa berbeda tanpa pemberitahuan. Angka final dikunci sebelum kamu daftar.
            </p>
          </section>

          <section className="rounded-2xl bg-ink-950 p-6 text-white">
            <h2 className="text-base font-semibold">Cek alamat di {w.nama}</h2>
            <p className="mt-2 text-[13px] leading-relaxed text-white/70">
              Kirim nomor rumah, RT/RW, dan patokan. Saya balas bisa atau belum bisa di hari yang
              sama, plus estimasi jadwal pasang.
            </p>
            <a
              href={wa(site.wa1, `Halo, mau pasang XL Home di ${w.nama}. Alamat saya:`)}
              target="_blank"
              rel="noopener"
              className="mt-5 flex items-center justify-center rounded-xl bg-xl-lime py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-xl-lime-deep"
            >
              WhatsApp Adit
            </a>
            <p className="mt-4 text-[11px] leading-relaxed text-white/50">
              Dikelola sales resmi XL HOME Bandung Raya, bukan situs resmi PT XLSMART Telecom
              Sejahtera Tbk.
            </p>
          </section>
        </div>

        <section className="mt-14">
          <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-500">
            Wilayah lain
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {lain.map((x) => (
              <li key={x.slug}>
                <Link
                  href={`/wilayah/${x.slug}`}
                  className="flex items-baseline justify-between gap-3 rounded-xl border border-ink-950/12 px-4 py-3 text-sm text-ink-800 transition-colors hover:border-ink-950/35 hover:text-ink-950"
                >
                  XL Home {x.nama}
                  <span aria-hidden className="text-ink-400">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
