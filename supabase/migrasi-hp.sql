-- Nomor WhatsApp pengunjung yang lolos validasi, per percakapan.
alter table public.chat_messages add column if not exists customer_phone text;
