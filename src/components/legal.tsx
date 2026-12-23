import { site } from "@/lib/site";
import Kembali from "@/components/kembali";

/** Kerangka halaman legal. Satu tempat supaya kebijakan privasi & syarat tampil identik. */
export default function Legal({
  judul,
  intro,
  children,
}: {
  judul: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <main className="bg-white">
      <div className="mx-auto max-w-3xl px-5 py-20 lg:py-24">
        <Kembali />
        <h1 className="text-display font-semibold tracking-tight text-ink-950">{judul}</h1>
        <p className="mt-1 text-xs text-ink-500">Terakhir diperbarui: 23 Desember 2026</p>
        <p className="mt-5 text-[15px] leading-relaxed text-ink-600">{intro}</p>

        <div className="mt-10 space-y-8 text-[14px] leading-relaxed text-ink-600 [&_h2]:text-sm [&_h2]:font-semibold [&_h2]:uppercase [&_h2]:tracking-[0.1em] [&_h2]:text-ink-950 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
          {children}
        </div>

        <div className="mt-12 rounded-2xl border border-ink-950/10 bg-ink-50 p-6 text-[13px] leading-relaxed text-ink-600">
          <p className="font-semibold text-ink-950">Identitas pengelola situs</p>
          <ul className="mt-2 space-y-1">
            <li>Nama: {site.pemilik}</li>
            <li>Alamat: {site.alamat}</li>
            <li>
              Email:{" "}
              <a href={`mailto:${site.email}`} className="underline hover:text-ink-950">
                {site.email}
              </a>
            </li>
            <li>
              Telepon/WhatsApp:{" "}
              <a href={`tel:${site.teleponHref}`} className="underline hover:text-ink-950">
                {site.telepon}
              </a>
            </li>
            <li>Jam operasional: 08.00–21.00 WIB</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
