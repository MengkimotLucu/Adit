import type { Metadata } from "next";
import { faq, site, wa } from "@/lib/site";
import Kembali from "@/components/kembali";

export const metadata: Metadata = {
  title: "Pertanyaan Umum Pasang WiFi XL Home Bandung",
  description:
    "Jawaban soal biaya pasang, PPN, FUP, kontrak, rebrand XL SATU ke XL Home, daftar ulang pelanggan First Media, dan instalasi 24 jam di Bandung Raya.",
  alternates: { canonical: `${site.url}/faq` },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.t,
    acceptedAnswer: { "@type": "Answer", text: f.j },
  })),
};

export default function Faq() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main>
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16 lg:py-28">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-500">FAQ</p>
          <Kembali />
            <h1 className="mt-3 text-display font-semibold text-ink-950">Yang paling sering ditanya</h1>
            <p className="mt-5 max-w-[36ch] text-sm leading-relaxed text-ink-600">
              Belum terjawab? Chat sales, dibalas orang.
            </p>
            <a
              href={wa(site.wa1, "Halo, mau tanya soal XL Home Bandung.")}
              target="_blank"
              rel="noopener"
              className="mt-7 inline-flex rounded-xl bg-ink-950 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink-800"
            >
              WhatsApp
            </a>
          </div>

          <div className="divide-y divide-ink-950/10 border-t border-ink-950/15">
            {faq.map((f) => (
              <details key={f.t} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[15px] font-medium text-ink-950 marker:content-none">
                  <span className="font-semibold">{f.t}</span>
                  <svg
                    width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
                    className="mt-1 shrink-0 text-ink-400 transition-transform duration-200 group-open:rotate-45" aria-hidden
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <p className="mt-3 max-w-[64ch] text-sm leading-relaxed text-ink-600">{f.j}</p>
              </details>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
