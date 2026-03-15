# Dendeng Batokok Dago — Website

## Setup

1. Copy `.env.example` ke `.env` dan isi dengan kredensial Supabase:
```
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_ANON_KEY=eyJ...
PORT=3000
```

2. Jalankan SQL di `supabase-schema.sql` melalui Supabase SQL Editor.

3. Install dependencies dan jalankan server:
```bash
npm install
node server.js
```

4. Buka http://localhost:3000

## API Endpoints

| Method | Route              | Fungsi                        |
|--------|--------------------|-------------------------------|
| GET    | /api/menu          | Semua menu                    |
| GET    | /api/menu/:cat     | Menu per kategori             |
| GET    | /api/info          | Info restoran                 |
| POST   | /api/reservasi     | Buat reservasi baru           |
| GET    | /api/reservasi     | Lihat semua reservasi (admin) |
| POST   | /api/kontak        | Kirim pesan kontak            |
| GET    | /api/kontak        | Lihat semua pesan (admin)     |

## Supabase Tables

- `reservasi` — menyimpan data reservasi meja
- `kontak` — menyimpan pesan dari form kontak
