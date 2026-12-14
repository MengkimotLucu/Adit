-- Jalankan di SQL Editor Supabase SETELAH semua migrasi lain. Aman diulang.
-- Produksi: RLS ketat, anon hanya boleh kirim lead lewat /api/lead (service role),
-- sapaan chatbot boleh dibaca anon. Admin wajib ada di whitelist.

-- 1. Matikan baca anon ke seluruh kolom settings (system_prompt, nomor WA, dll).
revoke all on public.settings from anon;
grant select (id, greeting, chatbot_aktif) on public.settings to anon;
drop policy if exists "anon baca sapaan" on public.settings;
create policy "anon baca sapaan" on public.settings for select to anon using (true);

-- 2. Lead: anon TIDAK insert langsung, hanya lewat API route service role.
drop policy if exists "anon kirim lead" on public.leads;
revoke insert on public.leads from anon;

-- 3. Pastikan RLS nyala di semua tabel.
alter table public.leads enable row level security;
alter table public.chat_messages enable row level security;
alter table public.settings enable row level security;
alter table public.prospek enable row level security;
alter table public.admin_users enable row level security;

-- 4. Whitelist admin — GANTI dengan email yang benar-benar dipakai login.
-- Catatan: baris lama 'adit@admin.com' tersimpan dengan newline di ujung (tidak pernah cocok),
-- jadi dinormalkan dulu sebelum dihapus.
update public.admin_users set email = btrim(email);
insert into public.admin_users (email) values ('adit@aditxlhomebdg.id')
on conflict (email) do nothing;
delete from public.admin_users where email = 'adit@xlhomebandung.id';

-- 5. Cek hasil.
select * from public.admin_users;
