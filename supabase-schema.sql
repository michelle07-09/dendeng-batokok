-- ============================================================
-- Dendeng Batokok Dago — Supabase Schema
-- Jalankan di Supabase SQL Editor
-- ============================================================

create table if not exists reservasi (
  id          bigserial primary key,
  nama        text        not null,
  telepon     text        not null,
  tanggal     date        not null,
  jam         text        not null,
  jumlah_orang text       not null,
  catatan     text        default '',
  status      text        default 'confirmed',
  created_at  timestamptz default now()
);

create table if not exists kontak (
  id          bigserial primary key,
  nama        text        not null,
  email       text        not null,
  pesan       text        not null,
  created_at  timestamptz default now()
);

-- Optional: enable Row Level Security
alter table reservasi enable row level security;
alter table kontak     enable row level security;

-- Allow public insert (untuk form)
create policy "allow insert reservasi" on reservasi
  for insert with check (true);

create policy "allow insert kontak" on kontak
  for insert with check (true);

-- Allow backend (service role) to read all
create policy "allow read reservasi" on reservasi
  for select using (true);

create policy "allow read kontak" on kontak
  for select using (true);
