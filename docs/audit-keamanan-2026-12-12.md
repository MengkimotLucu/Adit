# Audit keamanan dashboard & chatbot — 12 Des 2026

Lingkup: `/admin`, `/api/chat`, `/api/lead`, `supabase/*`, auth, RLS.
Status: **patched di kode**. RLS **belum aktif di DB live** — wajib jalankan SQL (lihat §Terakhir).

## Celah yang diverifikasi langsung ke DB production (saat audit)

| # | Celah | Bukti | Dampak | Status |
|---|---|---|---|---|
| 1 | RLS `settings` bisa dibaca anon, termasuk `system_prompt` | `GET /rest/v1/settings?select=system_prompt` sebagai anon → **200 + isi prompt** | Bocor prompt + cara kerja bot, memudahkan prompt-injection | SQL baru |
| 2 | RLS `chat_messages` bisa dibaca anon | `GET /rest/v1/chat_messages` anon → **200** | Bocor nomor WA & isi chat pelanggan (data pribadi) | SQL baru |
| 3 | RLS `prospek` bisa dibaca anon | `GET /rest/v1/prospek` anon → **200** | Bocor database prospek | SQL baru |
| 4 | RLS `settings` bisa **diubah** anon | `PATCH /rest/v1/settings?id=eq.1 {"greeting":""}` anon → **204** | Siapa pun bisa kosongkan sapaan / ganti nomor WA → phish | SQL baru |
| 5 | `is_admin()` masih "authenticated = admin" | policy lama `to authenticated using (true)` | Siapa pun yang bikin akun Supabase (signup terbuka) dapat akses penuh dashboard | SQL baru (whitelist email) |

Catatan: insert anon ke `leads` **sudah terblokir** (42501), dan `normalHp` tidak dipakai di form (form pakai regex sendiri) — aman.

## Celah yang sudah ditutup di kode

| # | Celah | Perbaikan | File |
|---|---|---|---|
| 6 | Demo login `admin@demo/admin123` terbuka bila `SUPABASE_URL` kosong di production | Login demo diblokir di `NODE_ENV=production`; layout tampil peringatan miskonfigurasi | `lib/demo.ts`, `admin/layout.tsx`, `admin/actions.ts` |
| 7 | Cookie demo `"1"` bisa dipalsukan | Cookie bertanda tangan SHA-256 + `timingSafeEqual`, `secure` di prod | `lib/demo.ts` |
| 8 | `/api/chat` tanpa rate-limit | 20 pesan / menit / IP (429) | `lib/rate-limit.ts`, `api/chat/route.ts` |
| 9 | `/api/lead` tanpa rate-limit | 8 lead / menit / IP (429) | `api/lead/route.ts` |
| 10 | `conversationId` bebas (string raksasa / JSON injection) | Validasi `^[a-zA-Z0-9-]{8,64}$` sebelum simpan | `api/chat/route.ts` |
| 11 | `status` lead dari admin tanpa whitelist | Hanya 7 status pipeline valid | `admin/actions.ts` |
| 12 | `id` Server Action tanpa validasi | Regex UUID/slug sebelum query | `admin/actions.ts` |
| 13 | Nomor WA chatbot disimpan mentah | Normalisasi digit + regex `62…`; tolak kalau tidak valid | `admin/actions.ts` |
| 14 | Groq/Lead/Simpan tanpa timeout → route menggantung | `AbortSignal.timeout` (Groq 20s, Supabase 4–8s) | `api/chat`, `api/lead` |
| 15 | Tidak ada header keamanan | `proxy.ts` (pengganti middleware di Next 16): `X-Frame-Options DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy` | `src/proxy.ts` |
| 16 | Bug laten `normalHp` tolak nomor sah berakhiran `0` (`081234567890` → null) | Pola diuji tanpa digit terakhir | `lib/hp.ts` |

## Belum ditutup (butuh keputusan / infra)

- **Penyimpanan chat per baris.** `chat_messages` menumpuk satu baris per balasan (bukan upsert per percakapan). Bukan celah keamanan, tapi tabel bisa membengkak. Saran: `delete` baris lama `conversation_id` sebelum insert, atau unique + upsert.
- **Rate-limit in-memory** hilang saat cold start / multi-instance. Untuk Vercel, pindah ke Upstash Redis bila spam terbukti ada.
- **Prompt injection chatbot.** Sistem prompt kini rahasia (RLS), tapi bot tetap LLM. Lihat komentar di `api/chat/route.ts` — penjagaan utama: nomor/WA diganti, harga dari data tertutup.

## Terakhir: jalankan SQL RLS (wajib)

```sql
-- Supabase → SQL Editor → tempel isi supabase/migrasi-rls-2026-12-12.sql
```

Ganti email di baris `insert into public.admin_users ...` dengan email admin asli. Setelah SQL dijalankan: `/admin` hanya bisa dibaca/ditulis oleh email di `admin_users`.
