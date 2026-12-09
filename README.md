# XL Home Bandung

Situs penjualan + dashboard leads untuk layanan **XL Home / XL SATU** area Bandung Raya. Dibangun dengan Next.js 16 (App Router), React 19, Tailwind v4, GSAP + Lenis, dan Supabase.

Isi repo:

- Landing page publik (`/`, `/harga`, `/banding`, `/coverage`, `/faq`, `/admin`)
- Form cek coverage alamat yang menyimpan lead ke Supabase (atau mode demo)
- Chatbot sales (Groq) dengan jatuh-ke-WhatsApp
- Dashboard admin: leads, prospek, inbox chat, pengaturan chatbot

## Menjalankan

```bash
npm install
cp .env.example .env.local   # Windows: copy .env.example .env.local
npm run dev                  # http://localhost:3000
```

Kalau port 3000 dipakai:

```bash
npm run dev -- -p 3300
```

## Variabel lingkungan

Semua ada di `.env.example`. `.env.local` **tidak pernah** di-commit.

| Variabel | Wajib | Catatan |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | tidak | Default `https://xlhomebandung.id`, dipakai sitemap/robots |
| `SUPABASE_URL` | tidak | Kosong = dashboard jalan dalam **mode demo** |
| `SUPABASE_ANON_KEY` | tidak | Dipakai auth admin |
| `SUPABASE_SERVICE_ROLE_KEY` | tidak | Server-side saja, jangan pernah di client |
| `GROQ_API_KEY` | tidak | Chatbot; kosong = chatbot balas pesan fallback WA |
| `GROQ_MODEL` | tidak | Default `openai/gpt-oss-120b` |
| `DEMO_ADMIN_EMAIL` / `DEMO_ADMIN_PASSWORD` | tidak | Hanya berlaku saat `SUPABASE_URL` kosong |

### Mode demo admin

Selama `SUPABASE_URL` kosong, login `/admin` memakai akun demo (`admin@demo` / `admin123`) dan data leads diambil dari `src/lib/demo-data.ts`. Begitu Supabase asli diisi, login demo otomatis mati.

## Struktur

```
src/
  app/
    (situs)/          # route group: beranda + faq, memakai Nav/Footer/ChatWidget
    harga/ banding/ coverage/   # halaman publik di luar group
    admin/            # dashboard, layout sendiri (tanpa nav publik)
    api/chat/ lead/   # route handler
  components/         # nav, footer, chatbot, form, blok konten
  lib/                # site.ts (harga & kontak), supabase, zonasi, demo
supabase/             # skema & seed
scripts/              # util (sinkron prompt chatbot)
docs/                 # riset, analisa pesaing, arsip screenshot
```

**Aturan penting:** harga, nomor sales, dan area coverage hanya edit di `src/lib/site.ts`. Itu satu-satunya sumber kebenaran.

Nomor WhatsApp sengaja **tidak ditampilkan** di UI — semua tautan memakai label "WhatsApp 1" / "WhatsApp 2" dan mengarah ke `wa.me`.

## Perintah

```bash
npm run dev      # development
npm run build    # build produksi
npm run start    # jalankan hasil build
npm run lint     # eslint
npx tsc --noEmit # cek tipe
```

## Deployment

Vercel. Set variabel lingkungan yang sama dengan `.env.local` di dashboard Vercel, lalu deploy.

## Catatan

Situs ini dikelola mitra sales, bukan situs resmi PT XLSMART Telecom Sejahtera Tbk.
