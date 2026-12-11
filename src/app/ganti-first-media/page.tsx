import type { Metadata } from "next";
import { site, wa } from "@/lib/site";
import Kembali from "@/components/kembali";

export const metadata: Metadata = {
  title: "First Media jadi XL Home: Pindah Tanpa Nunggu Lama",
  description:
    "Pelanggan First Media yang mau pindah ke XL Home di Bandung Raya. Yang perlu dicek sebelum memutus langganan lama: apakah alamatmu masih dalam masa tunggu, apakah kabel bisa dipakai ulang, dan berapa biaya putusnya.",
  alternates: { canonical: `${site.url}/ganti-first-media` },
};

const CEK = [
  {
    t: "1. Jangan putus langganan lama dulu",
    j: "Ini urutan yang paling sering dibalik. Pelanggan berhenti First Media hari ini, lalu baru tanya bisa daftar XL Home atau tidak. Kalau alamatnya masih tercatat dalam masa tunggu, jawabannya bisa menunggu berminggu-minggu sampai berbulan-bulan. Selama itu internet di rumah mati padahal sudah tidak ada yang perlu diputus lagi.",
  },
  {
    t: "2. Kirim alamat lengkap beserta patokan",
    j: "Nomor rumah, RT/RW, kelurahan, kecamatan, dan patokan (contoh: seberang masjid Al-Ikhlas). Dengan itu saya cek dua hal sekaligus: apakah jalur fiber XL Home lewat di depan rumahmu, dan apakah alamat itu masih tercatat sebagai alamat aktif pelanggan lama.",
  },
  {
    t: "3. Cek biaya putus di sisi lama",
    j: "First Media punya ketentuan sendiri soal kontrak dan biaya penghentian, dan itu tidak saya urus. Baca dulu di tagihan atau kontrakmu. Angka itu perlu kamu masukkan hitungan sebelum pindah, bukan setelah.",
  },
  {
    t: "4. Baru putus, lalu registrasi",
    j: "Kalau hasil pengecekan bilang bisa, baru putus yang lama lalu daftar. Perangkat ONT XL Home dipinjamkan, kabel fiber ke rumah umumnya bisa dipakai ulang, jadi tidak harus bongkar ulang jalur kalau titik ODP-nya sama.",
  },
];

const JENIS = [
  { q: "XL Home dan XL SATU itu sama?", a: "Sama. XL SATU berganti nama jadi XL HOME setelah bergabung dengan First Media. Pelanggan lama tidak perlu daftar ulang dan tidak perlu ganti perangkat." },
  { q: "Perlu aktifasi ulang dari nol?", a: "Butuh registrasi ulang karena datamu diproses sebagai layanan XL HOME, meskipun nominal tagihannya mengikuti paket yang kamu ambil, bukan tagihan First Media lama." },
  { q: "Jaringan lama masih jalan setelah begini?", a: "Statusnya mengikuti hasil pengecekan sistem. Kalau jalur di alamatmu sudah di-upgrade, pindah paket bisa memberi upload simetris dan tanpa FUP. Kalau belum, paket yang tersedia menyesuaikan." },
  { q: "Berapa lama waktu tunggunya?", a: "Tidak bisa saya janjikan angka pastinya karena bergantung pada catatan sistem untuk alamatmu. Yang bisa saya lakukan: cek dulu, baru kasih perkiraan. Kalau masih lama, lebih jujur bilang belum bisa daripada menyuruh berhenti lalu menunggu tanpa kepastian." },
];

export default function GantiFirstMedia() {
  return (
    <>
      <main>
        <div className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <Kembali />
          <p data-reveal className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-500">
            Migrasi
          </p>
          <h1 data-reveal className="mt-3 max-w-[26ch] text-display font-semibold text-balance text-ink-950">
            Pindah dari First Media ke XL Home tanpa kehilangan internet berhari-hari
          </h1>
          <p data-reveal className="mt-5 max-w-[60ch] text-[15px] leading-relaxed text-ink-600">
            First Media sudah jadi XL HOME. Yang belum berubah untuk sebagian pelanggan adalah
            catatan di sistem: kalau kamu memutus langganan lalu mendaftar lagi di alamat yang
            sama, ada kemungkinan alamatmu harus menunggu dulu sebelum bisa diproses. Urutan
            pengecekan di bawah ini mengurangi risiko itu.
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-2" data-reveal>
            {CEK.map((c) => (
              <section key={c.t} className="border-t-2 border-xl-lime pt-5">
                <h2 className="text-base font-semibold text-ink-950">{c.t}</h2>
                <p className="mt-2 max-w-[52ch] text-[13px] leading-relaxed text-ink-600">{c.j}</p>
              </section>
            ))}
          </div>

          <div className="mt-16 rounded-2xl border border-ink-950/12 p-6 lg:p-8" data-reveal>
            <h2 className="text-lg font-semibold text-ink-950">
              Sebelum memutus langganan lama, kirim alamatmu
            </h2>
            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-ink-600">
              Isi nomor rumah, kelurahan, kecamatan, dan patokan. Saya cek ketersediaan jalur dan
              catatan alamatmu, lalu balas bisa atau belum bisa. Gratis, dan tidak ada kewajiban
              untuk langsung daftar.
            </p>
            <a
              href={wa(site.wa1, "Halo, saya pelanggan First Media dan mau pindah ke XL Home. Alamat saya:")}
              target="_blank"
              rel="noopener"
              className="mt-5 inline-flex rounded-xl bg-ink-950 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink-800"
            >
              Cek alamat saya
            </a>
          </div>

          <section className="mt-16">
            <h2 className="text-xl font-semibold tracking-tight text-ink-950">Pertanyaan yang sering muncul</h2>
            <div className="mt-6 divide-y divide-ink-950/10 border-t border-ink-950/15">
              {JENIS.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[15px] font-semibold text-ink-950 marker:content-none">
                    <span>{f.q}</span>
                    <svg
                      width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
                      className="mt-1 shrink-0 text-ink-400 transition-transform duration-200 group-open:rotate-45" aria-hidden
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <p className="mt-3 max-w-[64ch] text-sm leading-relaxed text-ink-600">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
