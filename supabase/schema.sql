-- Supabase schema untuk XL Home Bandung
-- Jalankan sekali di SQL Editor Supabase.

create extension if not exists pgcrypto;

-- Lead dari form & WhatsApp
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  nama text not null check (char_length(nama) between 2 and 60),
  wa text not null check (wa ~ '^(62|0)8[0-9]{7,12}$'),
  alamat text not null check (char_length(alamat) between 12 and 220),
  paket text,
  sumber text default 'web',
  status text not null default 'baru' check (status in ('baru','dihubungi','closing','batal')),
  created_at timestamptz not null default now()
);
create index if not exists leads_created_idx on public.leads (created_at desc);

-- Transcript chatbot (satu baris per balasan terakhir, cukup untuk dashboard)
create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id text not null,
  transcript jsonb not null,
  last_message text,
  last_reply text,
  user_agent text,
  created_at timestamptz not null default now()
);
create index if not exists chat_conv_idx on public.chat_messages (conversation_id, created_at desc);

-- Pengaturan chatbot (satu baris, id = 1)
create table if not exists public.settings (
  id int primary key default 1 check (id = 1),
  greeting text not null default 'Halo, saya Rian dari sales XL Home Bandung. Mau pasang di alamat mana?',
  system_prompt text not null default '',
  wa_primary text not null default '628976461233',
  wa_secondary text not null default '6281977655046',
  chatbot_aktif boolean not null default true,
  updated_at timestamptz not null default now()
);
insert into public.settings (id) values (1) on conflict (id) do nothing;

-- Prospek perumahan dari OpenStreetMap (Overpass) + zonasi BPN Jabar
create table if not exists public.prospek (
  id uuid primary key default gen_random_uuid(),
  osm_id text not null unique,
  nama text not null,
  jenis text not null default 'perumahan' check (jenis in ('perumahan','apartemen','kos')),
  wilayah text not null,
  lat double precision not null,
  lon double precision not null,
  luas_m2 int,
  status text not null default 'belum_dikunjungi'
    check (status in ('belum_dikunjungi','sudah_dikunjungi','berminat','tidak_minat')),
  zona text,
  zona_sumber text,
  zona_error text,
  skor int,
  skor_catatan text,
  hutan_m int,
  sungai_m int,
  tol_m int,
  skor_dicek timestamptz,
  sumber text not null default 'osm',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists prospek_wilayah_idx on public.prospek (wilayah, status);

-- RLS: anon hanya boleh INSERT lead (form publik). Semua baca/tulis lain lewat service role
-- (API route) atau sesi admin yang login.
alter table public.leads enable row level security;
alter table public.chat_messages enable row level security;
alter table public.settings enable row level security;
alter table public.prospek enable row level security;

create policy "admin baca prospek" on public.prospek
  for select to authenticated using (true);
create policy "admin ubah prospek" on public.prospek
  for update to authenticated using (true);
create policy "admin tambah prospek" on public.prospek
  for insert to authenticated with check (true);

create policy "admin baca lead" on public.leads
  for select to authenticated using (true);
create policy "anon kirim lead" on public.leads
  for insert to anon with check (true);
create policy "admin ubah lead" on public.leads
  for update to authenticated using (true);
create policy "admin hapus lead" on public.leads
  for delete to authenticated using (true);

create policy "admin baca chat" on public.chat_messages
  for select to authenticated using (true);
create policy "admin hapus chat" on public.chat_messages
  for delete to authenticated using (true);

create policy "admin baca settings" on public.settings
  for select to authenticated using (true);
create policy "admin ubah settings" on public.settings
  for update to authenticated using (true);
create policy "anon baca sapaan" on public.settings
  for select to anon using (true);
