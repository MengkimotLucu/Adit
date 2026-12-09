// Data contoh mode demo. Hanya dibaca saat SUPABASE_URL kosong.

export const demoLeads = [
  { id: "l1", nama: "Rizky Maulana", wa: "6281234567890", alamat: "Jl. Cihampelas No. 112, Coblong, Kota Bandung", paket: "Spark 250", sumber: "form", status: "baru", created_at: "2026-12-07T09:42:00Z" },
  { id: "l2", nama: "Dewi Kartika", wa: "6285678901234", alamat: "Cluster Grand Setiabudi Blok C4, Bandung", paket: "Spark Starter", sumber: "chatbot", status: "dihubungi", created_at: "2026-12-07T04:15:00Z" },
  { id: "l3", nama: "Bambang S.", wa: "6281723456789", alamat: "Griya Cimahi Asri, Cimahi Utara", paket: "Spark 600", sumber: "form", status: "closing", created_at: "2026-12-06T16:05:00Z" },
];

export const demoChat = [
  {
    id: "a1b2c3d4e5",
    waktu: "2026-12-07T09:40:00Z",
    pesanTerakhir: "Ngaruh ga sih kalau beda 250 sama 300 Mbps?",
    balasan: "Untuk 3-4 orang, 250 Mbps umumnya sudah cukup. 300 Mbps masuk kalau ada streaming 4K serentak dan WFH.",
    transcript: [
      { role: "assistant", content: "Halo, saya Rian dari sales XL Home Bandung. Mau pasang di alamat mana?" },
      { role: "user", content: "Ngaruh ga sih kalau beda 250 sama 300 Mbps?" },
      { role: "assistant", content: "Untuk 3-4 orang, 250 Mbps umumnya sudah cukup. 300 Mbps masuk kalau ada streaming 4K serentak dan WFH." },
    ],
  },
];

export const demoProspek = [
  { id: "p1", osm_id: "way/111", nama: "Setiabudi Regensi", jenis: "perumahan", wilayah: "Sukasari", status: "belum_dikunjungi", skor: 100, skor_catatan: "Tidak ada kendala geografis terdeteksi" },
  { id: "p2", osm_id: "way/222", nama: "Pondok Bahagia", jenis: "perumahan", wilayah: "Cibiru", status: "berminat", skor: 60, skor_catatan: "Dekat sungai — kemungkinan perlu penyeberangan" },
  { id: "p3", osm_id: "way/333", nama: "Grand Cibiru Cluster", jenis: "perumahan", wilayah: "Cibiru", status: "belum_dikunjungi", skor: null, skor_catatan: null },
];
