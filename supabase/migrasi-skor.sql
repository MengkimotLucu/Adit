alter table public.prospek
  add column if not exists skor int,
  add column if not exists skor_catatan text,
  add column if not exists hutan_m int,
  add column if not exists sungai_m int,
  add column if not exists tol_m int,
  add column if not exists skor_dicek timestamptz;

select column_name from information_schema.columns
 where table_schema='public' and table_name='prospek' order by ordinal_position;
