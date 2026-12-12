
import { db } from './database.mjs';

const demoReports = [
  {
    category: 'Elektronik',
    type: 'Hilang',
    name: 'Laptop ASUS',
    description: 'Laptop ASUS warna silver, terdapat stiker kecil di bagian belakang.',
    location: 'Ruang kelas B-203',
    storage: null,
    whatsapp: '081234567890'
  },
  {
    category: 'Aksesori',
    type: 'Ditemukan',
    name: 'Tumbler hitam',
    description: 'Tumbler warna hitam dengan tutup berwarna abu-abu.',
    location: 'Area kantin Departemen Manajemen Bisnis',
    storage: 'Disimpan di ruang THL',
    whatsapp: '081234567891'
  },
  {
    category: 'Barang Pribadi',
    type: 'Hilang',
    name: 'Kunci motor',
    description: 'Satu buah kunci motor dengan gantungan berwarna biru.',
    location: 'Area parkir mahasiswa',
    storage: null,
    whatsapp: '081234567892'
  },
  {
    category: 'Alat Tulis',
    type: 'Ditemukan',
    name: 'Buku catatan',
    description: 'Buku catatan bersampul cokelat dengan beberapa halaman berisi tulisan.',
    location: 'Perpustakaan Departemen',
    storage: 'Disimpan di ruang THL',
    whatsapp: '081234567893'
  },
  {
    category: 'Lainnya',
    type: 'Hilang',
    name: 'Payung lipat',
    description: 'Payung lipat warna biru tua.',
    location: 'Selasar gedung Departemen Manajemen Bisnis',
    storage: null,
    whatsapp: '081234567894'
  }
];

const findCategory = db.prepare(`
  SELECT id_kategori FROM kategori WHERE nama_kategori = ?
`);

const findExisting = db.prepare(`
  SELECT id_laporan FROM laporan
  WHERE nama_barang = ?
    AND jenis_laporan = ?
    AND lokasi_kejadian = ?
    AND no_wa_pelapor = ?
`);

const insertReport = db.prepare(`
  INSERT INTO laporan (
    id_kategori,
    jenis_laporan,
    nama_barang,
    deskripsi,
    lokasi_kejadian,
    lokasi_penyimpanan,
    no_wa_pelapor
  ) VALUES (?, ?, ?, ?, ?, ?, ?)
`);

let inserted = 0;
let skipped = 0;

for (const report of demoReports) {
  const category = findCategory.get(report.category);

  if (!category) {
    throw new Error(`Kategori ${report.category} tidak ditemukan.`);
  }

  const existing = findExisting.get(
    report.name,
    report.type,
    report.location,
    report.whatsapp
  );

  if (existing) {
    skipped++;
    continue;
  }

  insertReport.run(
    category.id_kategori,
    report.type,
    report.name,
    report.description,
    report.location,
    report.storage,
    report.whatsapp
  );

  inserted++;
}

console.log('Proses data demo selesai!');
console.log(`Data baru dimasukkan: ${inserted}`);
console.log(`Data yang dilewati: ${skipped}`);

db.close();
