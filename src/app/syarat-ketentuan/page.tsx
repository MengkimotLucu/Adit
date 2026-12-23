import type { Metadata } from "next";
import { site } from "@/lib/site";
import Legal from "@/components/legal";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan",
  description:
    "Ketentuan pemakaian situs dan syarat layanan pendaftaran XL Home oleh sales resmi area Bandung Raya.",
  alternates: { canonical: `${site.url}/syarat-ketentuan` },
};

export default function SyaratKetentuan() {
  return (
    <Legal
      judul="Syarat & Ketentuan"
      intro="Dengan memakai situs ini kamu setuju pada ketentuan berikut. Situs ini dikelola sales resmi XL Home dan bukan situs resmi PT XLSMART Telecom Sejahtera Tbk."
    >
      <section>
        <h2>Peran situs</h2>
        <p className="mt-2">
          Situs ini adalah media informasi dan pendaftaran yang dikelola sales resmi XL Home area
          Bandung Raya. Layanan internet tetap disediakan dan ditagih oleh XL Home sesuai kontrak
          resmi.
        </p>
      </section>

      <section>
        <h2>Harga dan ketersediaan</h2>
        <ul>
          <li>Harga yang ditampilkan sudah termasuk PPN kecuali dinyatakan lain.</li>
          <li>Harga dan promo bisa berubah mengikuti ketentuan resmi XL Home.</li>
          <li>Ketersediaan layanan bergantung pada hasil cek jaringan di alamat masing-masing.</li>
        </ul>
      </section>

      <section>
        <h2>Pendaftaran dan kontrak</h2>
        <ul>
          <li>Pendaftaran diproses lewat sistem resmi XL Home, bukan di luar sistem.</li>
          <li>Kontrak layanan minimal 12 bulan dan berlaku ketentuan XL Home, termasuk penalti bila berhenti lebih awal.</li>
          <li>Data yang kamu isi harus benar dan milikmu sendiri.</li>
        </ul>
      </section>

      <section>
        <h2>Batasan tanggung jawab</h2>
        <p className="mt-2">
          Informasi di situs ini disajikan sebaik mungkin. Gangguan jaringan, jadwal pemasangan, dan
          mutu layanan sepenuhnya mengikuti kebijakan XL Home sebagai penyedia layanan.
        </p>
      </section>

      <section>
        <h2>Hak kekayaan intelektual</h2>
        <p className="mt-2">
          Merek XL Home dan XL SATU milik pemegang haknya. Konten situs ini tidak boleh disalin untuk
          keperluan komersial tanpa izin.
        </p>
      </section>

      <section>
        <h2>Hukum yang berlaku</h2>
        <p className="mt-2">
          Ketentuan ini tunduk pada hukum Republik Indonesia. Sengketa diselesaikan secara musyawarah
          terlebih dahulu.
        </p>
      </section>
    </Legal>
  );
}
