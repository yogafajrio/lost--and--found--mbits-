
import express from 'express';
import cors from 'cors';
import { db } from './database.mjs';

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Fungsi validasi laporan
function validateReport(data) {
  const {
    id_kategori,
    jenis_laporan,
    nama_barang,
    deskripsi,
    lokasi_kejadian,
    no_wa_pelapor
  } = data;

  if (
    id_kategori === undefined ||
    jenis_laporan === undefined ||
    !nama_barang?.trim() ||
    !deskripsi?.trim() ||
    !lokasi_kejadian?.trim() ||
    !no_wa_pelapor?.trim()
  ) {
    return 'Semua kolom wajib harus diisi.';
  }

  if (!Number.isInteger(Number(id_kategori)) || Number(id_kategori) <= 0) {
    return 'Kategori tidak valid.';
  }

  if (!['Hilang', 'Ditemukan'].includes(jenis_laporan)) {
    return 'Jenis laporan harus Hilang atau Ditemukan.';
  }

  const whatsapp = no_wa_pelapor.replace(/[\s-]/g, '');

  if (!/^\+?62\d{8,13}$|^0\d{9,13}$/.test(whatsapp)) {
    return 'Format nomor WhatsApp tidak valid.';
  }

  const category = db.prepare(`
    SELECT id_kategori
    FROM kategori
    WHERE id_kategori = ?
  `).get(Number(id_kategori));

  if (!category) {
    return 'Kategori tidak ditemukan.';
  }

  return null;
}

// Endpoint utama
app.get('/', (req, res) => {
  res.json({
    message: 'Backend Lost and Found MB ITS berhasil dijalankan!'
  });
});

// GET kategori
app.get('/api/kategori', (req, res) => {
  try {
    const categories = db.prepare(`
      SELECT id_kategori, nama_kategori
      FROM kategori
      ORDER BY id_kategori ASC
    `).all();

    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Gagal mengambil data kategori.',
      error: error.message
    });
  }
});

// GET semua laporan dan filter
app.get('/api/laporan', (req, res) => {
  try {
    const { kategori, jenis, status } = req.query;

    let query = `
      SELECT
        laporan.id_laporan,
        laporan.id_kategori,
        kategori.nama_kategori,
        laporan.jenis_laporan,
        laporan.nama_barang,
        laporan.deskripsi,
        laporan.lokasi_kejadian,
        laporan.lokasi_penyimpanan,
        laporan.no_wa_pelapor,
        laporan.status,
        laporan.nama_pengambil,
        laporan.nrp_pengambil,
        laporan.tanggal_laporan
      FROM laporan
      JOIN kategori
        ON laporan.id_kategori = kategori.id_kategori
      WHERE 1 = 1
    `;

    const params = [];

    if (kategori) {
      query += ' AND laporan.id_kategori = ?';
      params.push(kategori);
    }

    if (jenis) {
      query += ' AND laporan.jenis_laporan = ?';
      params.push(jenis);
    }

    if (status) {
      query += ' AND laporan.status = ?';
      params.push(status);
    }

    query += ' ORDER BY laporan.tanggal_laporan DESC';

    const reports = db.prepare(query).all(...params);

    res.json({
      success: true,
      total: reports.length,
      data: reports
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Gagal mengambil data laporan.',
      error: error.message
    });
  }
});

// GET detail laporan
app.get('/api/laporan/:id', (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: 'ID laporan harus berupa angka positif.'
      });
    }

    const report = db.prepare(`
      SELECT
        laporan.id_laporan,
        laporan.id_kategori,
        kategori.nama_kategori,
        laporan.jenis_laporan,
        laporan.nama_barang,
        laporan.deskripsi,
        laporan.lokasi_kejadian,
        laporan.lokasi_penyimpanan,
        laporan.no_wa_pelapor,
        laporan.status,
        laporan.nama_pengambil,
        laporan.nrp_pengambil,
        laporan.tanggal_laporan
      FROM laporan
      JOIN kategori
        ON laporan.id_kategori = kategori.id_kategori
      WHERE laporan.id_laporan = ?
    `).get(id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Laporan tidak ditemukan.'
      });
    }

    res.json({
      success: true,
      data: report
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Gagal mengambil detail laporan.',
      error: error.message
    });
  }
});

// POST tambah laporan
app.post('/api/laporan', (req, res) => {
  try {
    const validationError = validateReport(req.body);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError
      });
    }

    const {
      id_kategori,
      jenis_laporan,
      nama_barang,
      deskripsi,
      lokasi_kejadian,
      lokasi_penyimpanan,
      no_wa_pelapor
    } = req.body;

    const result = db.prepare(`
      INSERT INTO laporan (
        id_kategori,
        jenis_laporan,
        nama_barang,
        deskripsi,
        lokasi_kejadian,
        lokasi_penyimpanan,
        no_wa_pelapor,
        status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 'Aktif')
    `).run(
      Number(id_kategori),
      jenis_laporan,
      nama_barang.trim(),
      deskripsi.trim(),
      lokasi_kejadian.trim(),
      lokasi_penyimpanan?.trim() || null,
      no_wa_pelapor.trim()
    );

    res.status(201).json({
      success: true,
      message: 'Laporan berhasil ditambahkan.',
      id_laporan: Number(result.lastInsertRowid)
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Gagal menambahkan laporan.',
      error: error.message
    });
  }
});

// PUT edit laporan
app.put('/api/laporan/:id', (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: 'ID laporan harus berupa angka positif.'
      });
    }

    const existing = db.prepare(`
      SELECT *
      FROM laporan
      WHERE id_laporan = ?
    `).get(id);

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Laporan tidak ditemukan.'
      });
    }

    if (existing.status === 'Diklaim') {
      return res.status(400).json({
        success: false,
        message: 'Laporan yang sudah diklaim tidak dapat diedit.'
      });
    }

    const validationError = validateReport(req.body);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError
      });
    }

    const {
      id_kategori,
      jenis_laporan,
      nama_barang,
      deskripsi,
      lokasi_kejadian,
      lokasi_penyimpanan,
      no_wa_pelapor,
      status,
      nama_pengambil,
      nrp_pengambil
    } = req.body;

    const newStatus = status || 'Aktif';

    if (!['Aktif', 'Diklaim'].includes(newStatus)) {
      return res.status(400).json({
        success: false,
        message: 'Status harus Aktif atau Diklaim.'
      });
    }

    if (newStatus === 'Diklaim') {
      if (!nama_pengambil?.trim() || !nrp_pengambil?.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Nama dan NRP pengambil wajib diisi untuk mengklaim barang.'
        });
      }
    }

    db.prepare(`
      UPDATE laporan
      SET
        id_kategori = ?,
        jenis_laporan = ?,
        nama_barang = ?,
        deskripsi = ?,
        lokasi_kejadian = ?,
        lokasi_penyimpanan = ?,
        no_wa_pelapor = ?,
        status = ?,
        nama_pengambil = ?,
        nrp_pengambil = ?
      WHERE id_laporan = ?
    `).run(
      Number(id_kategori),
      jenis_laporan,
      nama_barang.trim(),
      deskripsi.trim(),
      lokasi_kejadian.trim(),
      lokasi_penyimpanan?.trim() || null,
      no_wa_pelapor.trim(),
      newStatus,
      newStatus === 'Diklaim' ? nama_pengambil.trim() : null,
      newStatus === 'Diklaim' ? nrp_pengambil.trim() : null,
      id
    );

    res.json({
      success: true,
      message: 'Laporan berhasil diperbarui.'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Gagal memperbarui laporan.',
      error: error.message
    });
  }
});

// DELETE hapus laporan
app.delete('/api/laporan/:id', (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: 'ID laporan harus berupa angka positif.'
      });
    }

    const existing = db.prepare(`
      SELECT status
      FROM laporan
      WHERE id_laporan = ?
    `).get(id);

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Laporan tidak ditemukan.'
      });
    }

    if (existing.status === 'Diklaim') {
      return res.status(400).json({
        success: false,
        message: 'Laporan yang sudah diklaim tidak dapat dihapus.'
      });
    }

    db.prepare(`
      DELETE FROM laporan
      WHERE id_laporan = ?
    `).run(id);

    res.json({
      success: true,
      message: 'Laporan berhasil dihapus.'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Gagal menghapus laporan.',
      error: error.message
    });
  }
});

// Menjalankan server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
