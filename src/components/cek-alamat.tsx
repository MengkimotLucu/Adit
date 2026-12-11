import { coverage, site, spark, bebas, rupiah } from "@/lib/site";
import CekForm from "@/components/cek-form";

export default function CekAlamat() {
  const opsiPaket = [...spark, ...bebas].map((p) => ({
    id: p.id,
    label: `${p.nama} · ${p.mbps} Mbps · ${rupiah(p.harga)}${p.lama}`,
  }));
  const wilayah = coverage.flatMap((c) => c.kecamatan.map((k) => ({ kecamatan: k, wilayah: c.wilayah })));

  return (
    <section id="cek" className="scroll-mt-20 bg-paper-2/50">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20 lg:py-28">
        <div data-reveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-500">Cek coverage</p>
          <h2 className="mt-3 text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.05] tracking-tight text-ink-950 text-balance">
            Kirim alamat, kami bilang bisa atau tidak
          </h2>
          <p className="mt-5 max-w-[44ch] text-[15px] leading-relaxed text-ink-600">
            Tidak ada survei berbayar dan tidak ada paksaan. Kirim alamat, kami cek apakah jalur
            fiber XL Home lewat di depan rumahmu. Kalau belum, kami kabari di titik mana hambatannya
            dan apakah ada opsi FWA 5G di alamat itu. FWA bukan pengganti otomatis fiber: perangkat,
            kecepatan, dan harganya berbeda, jadi baru kami tawarkan setelah ketersediaannya dicek.
          </p>
          <ul className="mt-7 space-y-3 text-sm text-ink-700">
            {["Cek coverage tanpa biaya", "Jadwal pasang kamu yang pilih", "Harga dikunci sebelum daftar"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="size-1.5 shrink-0 rounded-full bg-xl-teal" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-9 text-xs leading-relaxed text-ink-500">
            {coverage.map((c) => c.wilayah).join(" · ")}
            <br />
            Dua sales aktif tiap hari, 08.00–21.00 WIB.
          </p>
        </div>

        <div data-reveal>
          <CekForm opsiPaket={opsiPaket} wilayah={wilayah} />
        </div>
      </div>
    </section>
  );
}
