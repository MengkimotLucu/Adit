-- 11 Des 2026: data lead yang memang ditanyakan sales, plus status coverage perumahan.
-- Aman dijalankan berulang.

alter table public.leads
  add column if not exists kecamatan text,
  add column if not exists maps_url text,
  add column if not exists alasan_batal text,
  add column if not exists coverage_status text
    check (coverage_status in ('belum','fiber','fwa','tidak')),
  add column if not exists terpasang_at timestamptz;

-- Perluas status dari 4 lama ke pipeline nyata. Nilai lama tetap valid.
alter table public.leads drop constraint if exists leads_status_check;
alter table public.leads
  add constraint leads_status_check
  check (status in ('baru','dihubungi','coverage_ok','registrasi','terpasang','closing','batal'));

create index if not exists leads_kecamatan_idx on public.leads (kecamatan);
create index if not exists leads_coverage_idx on public.leads (coverage_status);

-- Coverage perumahan diisi manual setelah dicek ke sistem XL HOME.
alter table public.prospek
  add column if not exists coverage_status text
    check (coverage_status in ('belum','fiber','fwa','tidak')),
  add column if not exists coverage_checked_at timestamptz;

select column_name, data_type from information_schema.columns
 where table_schema = 'public' and table_name in ('leads','prospek')
 order by table_name, ordinal_position;
