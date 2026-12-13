-- Hapus percakapan chat dari dashboard admin.
-- Tanpa policy DELETE, Supabase mengembalikan sukses tapi 0 baris terhapus.
-- Idempoten: aman dijalankan berulang.

drop policy if exists "admin hapus chat" on public.chat_messages;
create policy "admin hapus chat" on public.chat_messages
  for delete to authenticated using (true);
