import type { Metadata } from "next";
import { site } from "@/lib/site";
import Legal from "@/components/legal";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description:
    "Cara situs Adit XL Home Bandung mengumpulkan, memakai, dan melindungi data pribadi calon pelanggan.",
  alternates: { canonical: `${site.url}/kebijakan-privasi` },
};

export default function KebijakanPrivasi() {
  return (
    <Legal
      judul="Kebijakan Privasi"
      intro="Kebijakan ini menjelaskan data apa yang dikumpulkan saat kamu memakai situs ini, untuk apa data itu dipakai, dan cara kamu bisa meminta datanya dihapus."
    >
      <section>
        <h2>Data yang dikumpulkan</h2>
        <ul>
          <li>Nama, nomor WhatsApp, dan alamat pemasangan yang kamu isi di formulir cek coverage.</li>
          <li>Pesan yang kamu kirim lewat formulir kontak atau chat WhatsApp.</li>
          <li>Data teknis dasar kunjungan (halaman yang dibuka, jenis perangkat) untuk perbaikan situs.</li>
        </ul>
      </section>

      <section>
        <h2>Tujuan penggunaan</h2>
        <ul>
          <li>Mengecek ketersediaan jaringan XL Home di alamatmu.</li>
          <li>Menghubungi kamu kembali soal hasil cek dan proses pendaftaran.</li>
          <li>Meneruskan data ke sistem registrasi resmi XL Home bila kamu setuju mendaftar.</li>
        </ul>
      </section>

      <section>
        <h2>Berbagi data</h2>
        <p className="mt-2">
          Data hanya dibagikan ke XL Home untuk keperluan registrasi layanan yang kamu minta. Data
          tidak dijual atau dipakai untuk iklan pihak ketiga.
        </p>
      </section>

      <section>
        <h2>Cookie dan analitik</h2>
        <p className="mt-2">
          Situs memakai cookie fungsional dan alat analitik untuk mengukur kinerja halaman. Kamu bisa
          menolak cookie lewat pengaturan browser.
        </p>
      </section>

      <section>
        <h2>Penyimpanan dan keamanan</h2>
        <p className="mt-2">
          Data disimpan hanya selama diperlukan untuk melayani pendaftaran dan kewajiban administrasi.
          Akses dibatasi pada pengelola situs.
        </p>
      </section>

      <section>
        <h2>Hak kamu</h2>
        <ul>
          <li>Meminta salinan data pribadi yang kami simpan.</li>
          <li>Meminta perbaikan data yang tidak akurat.</li>
          <li>Meminta penghapusan data dan berhenti dihubungi.</li>
        </ul>
        <p className="mt-2">
          Ajukan permintaan lewat email atau WhatsApp pada blok identitas di bawah halaman ini.
        </p>
      </section>

      <section>
        <h2>Perubahan kebijakan</h2>
        <p className="mt-2">
          Kebijakan ini bisa diperbarui. Versi terbaru selalu tampil di halaman ini beserta tanggal
          pembaruannya.
        </p>
      </section>
    </Legal>
  );
}
