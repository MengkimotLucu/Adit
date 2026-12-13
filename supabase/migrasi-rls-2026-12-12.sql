-- Jalankan di SQL Editor Supabase. Aman diulang.
-- Menutup celah RLS: sebelumnya anon bisa baca settings/system_prompt dan
-- siapa pun yang login bisa semua. Kini hanya sesi admin yang lolos.

-- 1. Whitelist email admin. Isi email yang boleh masuk dashboard.
create table if not exists public.admin_users (
  email text primary key,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.admin_users a
    where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- 2. Buang policy lama yang terlalu longgar.
drop policy if exists "admin baca prospek" on public.prospek;
drop policy if exists "admin ubah prospek" on public.prospek;
drop policy if exists "admin tambah prospek" on public.prospek;
drop policy if exists "admin baca lead" on public.leads;
drop policy if exists "anon kirim lead" on public.leads;
drop policy if exists "admin ubah lead" on public.leads;
drop policy if exists "admin hapus lead" on public.leads;
drop policy if exists "admin baca chat" on public.chat_messages;
drop policy if exists "admin hapus chat" on public.chat_messages;
drop policy if exists "admin baca settings" on public.settings;
drop policy if exists "admin ubah settings" on public.settings;
drop policy if exists "anon baca sapaan" on public.settings;

-- 3. Policy baru: admin lewat is_admin(), anon hanya yang memang publik.
create policy "admin prospek" on public.prospek for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin lead" on public.leads for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin chat" on public.chat_messages for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin settings" on public.settings for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin users diri" on public.admin_users for select to authenticated using (public.is_admin());

-- Sapaan saja yang boleh dibaca anon (untuk widget), bukan system_prompt/WA/nomor.
-- ponytail: kalau widget sudah ambil greeting lewat /api/chat, hapus policy ini.
grant select (id, greeting, chatbot_aktif) on public.settings to anon;
create policy "anon baca sapaan" on public.settings for select to anon using (true);

-- 4. Lead hanya lewat /api/lead (service role), anon tidak insert langsung.
drop policy if exists "anon kirim lead" on public.leads;

-- 5. Isi whitelist (ganti dengan email admin asli).
insert into public.admin_users (email) values ('adit@xlhomebandung.id')
on conflict (email) do nothing;

select * from public.admin_users;
