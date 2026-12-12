
-- =========================================
-- DATABASE LOST AND FOUND MB ITS
-- =========================================

-- Mengaktifkan foreign key
PRAGMA foreign_keys = ON;

-- =========================================
-- TABEL KATEGORI
-- =========================================

CREATE TABLE IF NOT EXISTS kategori (
    id_kategori INTEGER PRIMARY KEY AUTOINCREMENT,
    nama_kategori TEXT NOT NULL UNIQUE
);

-- =========================================
-- TABEL LAPORAN
-- =========================================

CREATE TABLE IF NOT EXISTS laporan (
    id_laporan INTEGER PRIMARY KEY AUTOINCREMENT,

    id_kategori INTEGER NOT NULL,

    jenis_laporan TEXT NOT NULL
        CHECK (jenis_laporan IN ('Hilang', 'Ditemukan')),

    nama_barang TEXT NOT NULL,

    deskripsi TEXT NOT NULL,

    lokasi_kejadian TEXT NOT NULL,

    lokasi_penyimpanan TEXT,

    no_wa_pelapor TEXT NOT NULL,

    status TEXT NOT NULL DEFAULT 'Aktif'
        CHECK (status IN ('Aktif', 'Diklaim')),

    nama_pengambil TEXT,

    nrp_pengambil TEXT,

    tanggal_laporan TEXT NOT NULL
        DEFAULT (datetime('now', 'localtime')),

    FOREIGN KEY (id_kategori)
        REFERENCES kategori(id_kategori)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,

    CHECK (
        status = 'Aktif'
        OR (
            nama_pengambil IS NOT NULL
            AND length(trim(nama_pengambil)) > 0
            AND nrp_pengambil IS NOT NULL
            AND length(trim(nrp_pengambil)) > 0
        )
    )
);

-- =========================================
-- INDEX UNTUK MEMBANTU PENCARIAN DATA
-- =========================================

CREATE INDEX IF NOT EXISTS idx_laporan_kategori
ON laporan(id_kategori);

CREATE INDEX IF NOT EXISTS idx_laporan_jenis
ON laporan(jenis_laporan);

CREATE INDEX IF NOT EXISTS idx_laporan_status
ON laporan(status);

CREATE INDEX IF NOT EXISTS idx_laporan_tanggal
ON laporan(tanggal_laporan);

-- =========================================
-- DATA AWAL KATEGORI
-- =========================================

INSERT OR IGNORE INTO kategori (nama_kategori)
VALUES
    ('Elektronik'),
    ('Aksesori'),
    ('Alat Tulis'),
    ('Barang Pribadi'),
    ('Lainnya');
