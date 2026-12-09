import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Smooth from "@/components/smooth";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://xlhomebandung.id";

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: "Pasang WiFi XL Home Bandung — Pasang Besok, Tanpa FUP",
  description:
    "WiFi rumah fiber XL Home di Bandung Raya. Pasang maksimal 24 jam, biaya instalasi Rp 0 di area perumahan, harga sudah termasuk PPN. Cek coverage alamatmu.",
  keywords: [
    "pasang wifi bandung",
    "pasang wifi xl home bandung",
    "pasang wifi xl satu bandung",
    "xl home bandung",
    "xl satu bandung",
    "wifi rumah bandung tanpa fup",
    "harga wifi xl bandung",
    "cek coverage xl home",
    "pasang wifi cimahi",
    "pasang wifi padalarang",
    "pasang wifi cileunyi",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "XL Home Bandung",
    title: "Pasang WiFi XL Home Bandung — Pasang Besok, Tanpa FUP",
    description:
      "Fiber XL Home untuk Bandung Raya. Cek coverage alamat, harga final termasuk PPN, teknisi maksimal 24 jam.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body className="antialiased">
        <Smooth />
        {children}
      </body>
    </html>
  );
}
