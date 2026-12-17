import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Smooth from "@/components/smooth";
import { Analytics } from "@/components/analytics";
import TrackKlik from "@/components/track-klik";
import { PaketPopup } from "@/components/ui/paket-popup";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aditxlhomebdg.id";

const JUDUL = "Pasang WiFi XL Home Bandung, Cek Coverage Dulu";
const DESKRIPSI =
  "WiFi rumah fiber XL Home di Bandung Raya. Kirim alamat, cek ketersediaan jalur fibernya, lalu pasang dijadwalkan setelah registrasi selesai. Harga sudah termasuk PPN.";

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: { default: JUDUL, template: "%s | XL Home Bandung" },
  description: DESKRIPSI,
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
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "XL Home Bandung",
    title: JUDUL,
    description: DESKRIPSI,
    url: base,
    images: [{ url: "/img/bdg-dusk.jpg", width: 1200, height: 630, alt: "Kota Bandung menjelang malam" }],
  },
  twitter: {
    card: "summary_large_image",
    title: JUDUL,
    description: DESKRIPSI,
    images: ["/img/bdg-dusk.jpg"],
  },
  formatDetection: { telephone: false },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/brand/icon.svg", sizes: "64x64", type: "image/svg+xml" }],
  },
  verification: { google: "uQZ8CbvvdhRagnXCWlkCK5Opi7WFjjK7YXRP6SHfkI8" },
  appleWebApp: { title: "XL Home Bandung" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={jakarta.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="antialiased">
        <Smooth />
        <TrackKlik />
        <PaketPopup>{children}</PaketPopup>
        <Analytics />
      </body>
    </html>
  );
}
