# VeloStok — Toko Grosir

## Cara menjalankan
1. Ekstrak folder `velostok`.
2. Buka `index.html` di browser (Chrome/Edge) atau unggah ketiga file utama ke hosting statis.
3. Website responsif dan bisa dibuka dari HP maupun laptop.

## Menghubungkan WhatsApp
1. Buka `script.js`.
2. Cari baris `const WHATSAPP_NUMBER = "6281234567890";`
3. Ganti dengan nomor WhatsApp toko. Gunakan kode negara 62, tanpa tanda `+`, spasi, atau strip.
   Contoh format: `628xxxxxxxxxx`.
4. Simpan dan muat ulang halaman.

## Fitur
- Katalog awal 8 produk contoh.
- Pencarian nama/kode dan filter kategori.
- Tambah, edit, dan hapus barang.
- Status otomatis AMAN / HAMPIR HABIS / HABIS.
- Ringkasan stok yang perlu direstok.
- Tombol WhatsApp untuk konsultasi dan pesan restok tiap barang.
- Penyimpanan data pada browser perangkat melalui localStorage.

## Catatan penting
Data `localStorage` hanya tersimpan pada browser dan perangkat yang digunakan. Jika ingin data yang sama muncul di HP pegawai lain atau tersinkron online, perlu backend/database (misalnya Firebase atau Supabase). Google Fonts memerlukan koneksi internet; tampilan tetap berjalan dengan font cadangan jika offline.
