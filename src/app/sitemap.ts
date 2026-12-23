import type { MetadataRoute } from "next";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aditxlhomebdg.id";

export default function sitemap(): MetadataRoute.Sitemap {
  const t = new Date();
  return [
    { url: base, lastModified: t, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/harga`, lastModified: t, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/coverage`, lastModified: t, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/faq`, lastModified: t, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/banding`, lastModified: t, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/ganti-first-media`, lastModified: t, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/tentang`, lastModified: t, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/kebijakan-privasi`, lastModified: t, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/syarat-ketentuan`, lastModified: t, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/wilayah`, lastModified: t, changeFrequency: "monthly", priority: 0.8 },
    ...["cimahi", "cileunyi", "antapani", "kabupaten-bandung", "bandung-barat", "bandung-timur", "bandung-selatan", "bandung-utara"].map((slug) => ({
      url: `${base}/wilayah/${slug}`,
      lastModified: t,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
