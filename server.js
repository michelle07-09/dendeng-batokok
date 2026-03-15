require('dotenv').config();

const express    = require('express');
const cors       = require('cors');
const bodyParser = require('body-parser');
const path       = require('path');
const { createClient } = require('@supabase/supabase-js');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── SUPABASE ──────────────────────────────────────────────────────────────────
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('ERROR: SUPABASE_URL dan SUPABASE_ANON_KEY wajib diisi di file .env');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// ── MIDDLEWARE ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── MENU DATA ─────────────────────────────────────────────────────────────────
const menuData = {
  andalan: [
    { id: 1, nama: 'Dendeng Batokok Original',    harga: 35000, badge: 'Signature'  },
    { id: 2, nama: 'Dendeng Batokok Lado Mudo',   harga: 38000, badge: 'Best Seller' },
    { id: 3, nama: 'Dendeng Batokok Lado Merah',  harga: 38000, badge: 'Favorit'    }
  ],
  lauk: [
    { id: 4,  nama: 'Rendang Daging',       harga: 35000 },
    { id: 5,  nama: 'Gulai Ikan Patin',     harga: 30000 },
    { id: 6,  nama: 'Ayam Pop',             harga: 28000 }
  ],
  sayur: [
    { id: 10, nama: 'Gulai Daun Singkong',  harga: 12000 },
    { id: 11, nama: 'Tumis Kangkung Lado',  harga: 12000 }
  ],
  minuman: [
    { id: 13, nama: 'Es Teh Manis',         harga: 8000  },
    { id: 14, nama: 'Es Jeruk Peras',       harga: 10000 }
  ]
};

// ── ROUTES ────────────────────────────────────────────────────────────────────

app.get('/api/menu', (req, res) => {
  res.json({ success: true, data: menuData });
});

app.get('/api/menu/:kategori', (req, res) => {
  const { kategori } = req.params;
  if (!menuData[kategori]) {
    return res.status(404).json({ success: false, message: 'Kategori tidak ditemukan' });
  }
  res.json({ success: true, data: menuData[kategori] });
});

app.get('/api/info', (req, res) => {
  res.json({
    success: true,
    data: {
      nama: 'Dendeng Batokok Dago',
      alamat: 'Jl. Ir. H. Juanda No.354, Bandung',
      telepon: '0851-8309-2354'
    }
  });
});

app.post('/api/reservasi', async (req, res) => {
  const { nama, telepon, tanggal, jam, jumlahOrang, catatan } = req.body;
  const { data, error } = await supabase
    .from('reservasi')
    .insert([{ nama, telepon, tanggal, jam, jumlah_orang: jumlahOrang, catatan: catatan || '', status: 'confirmed' }])
    .select().single();

  if (error) return res.status(500).json({ success: false, message: error.message });
  res.json({ success: true, message: 'Berhasil!', data });
});

app.get('/api/reservasi', async (req, res) => {
  const { data, error } = await supabase.from('reservasi').select('*').order('created_at', { ascending: false });
  if (error) return res.status(500).json({ success: false, message: error.message });
  res.json({ success: true, data });
});

// ── CATCH-ALL ROUTE (MENGGUNAKAN REGEXP MURNI) ───────────────────────────────
// Ini akan menangkap rute apapun selain yang sudah didefinisikan di atas
// Tanpa menggunakan string, sehingga aman dari PathError
app.get(/^(?!\/api).+/, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n🚀 Server Dendeng Batokok Dago siap!`);
  console.log(`📍 Lokal: http://localhost:${PORT}`);
});