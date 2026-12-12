# Lost and Found MB ITS

## Deskripsi Proyek

Lost and Found MB ITS merupakan aplikasi berbasis web yang dikembangkan untuk membantu proses pelaporan dan pencarian barang hilang maupun barang temuan di lingkungan Departemen Manajemen Bisnis, Institut Teknologi Sepuluh Nopember (ITS).

Aplikasi ini bertujuan memusatkan informasi laporan barang agar lebih mudah dicari, dikelola, dan ditindaklanjuti oleh mahasiswa maupun warga kampus.

## Fitur Utama

- Menambahkan laporan barang hilang dan ditemukan.
- Melihat detail laporan barang.
- Mengedit dan menghapus laporan yang masih aktif.
- Mencari laporan berdasarkan kata kunci.
- Memfilter laporan berdasarkan kategori, jenis, dan status.
- Mengubah status laporan menjadi Diklaim.
- Mencatat nama dan NRP pengambil barang.
- Menghubungi pelapor melalui WhatsApp.
- Menyimpan data menggunakan SQLite.

## Teknologi yang Digunakan

- Frontend: React dan Vite
- Backend: Node.js dan Express.js
- Database: SQLite
- Bahasa pemrograman: JavaScript
- Styling: CSS

## Struktur Proyek

```text
lost-and-found-mb-its/
├── backend/
│   ├── database.mjs
│   ├── schema.sql
│   ├── seed-demo.mjs
│   ├── server.mjs
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
└── README.md
```

## Persyaratan

Pastikan perangkat sudah memiliki:

- Node.js versi LTS
- npm
- Visual Studio Code

## Cara Menjalankan Aplikasi

### 1. Menjalankan Backend

Buka terminal VS Code, kemudian jalankan:

```bash
cd backend
npm install
npm run db:init
npm run db:seed
npm run dev
```

Backend berjalan pada:

`http://localhost:3000`

### 2. Menjalankan Frontend

Buka terminal baru di VS Code, kemudian jalankan:

```bash
cd frontend
npm install
npm run dev
```

Frontend dapat diakses melalui:

`http://localhost:5173`

## Database

Aplikasi menggunakan SQLite untuk menyimpan data kategori dan laporan barang.

Data laporan mencakup jenis laporan, nama barang, deskripsi, lokasi kejadian, lokasi penyimpanan, nomor WhatsApp pelapor, status laporan, serta informasi pengambil barang apabila laporan telah diklaim.

## Pengembang

Proyek ini dikembangkan sebagai proyek pembelajaran mahasiswa Departemen Manajemen Bisnis ITS.