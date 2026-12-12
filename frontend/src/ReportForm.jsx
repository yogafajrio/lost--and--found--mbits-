
import { useState } from 'react';
import { X, Send, AlertCircle } from 'lucide-react';

const API_URL = 'http://localhost:3000/api';

function ReportForm({ categories, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    id_kategori: '',
    jenis_laporan: 'Hilang',
    nama_barang: '',
    deskripsi: '',
    lokasi_kejadian: '',
    lokasi_penyimpanan: '',
    no_wa_pelapor: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setSubmitting(true);
      setError('');

      const response = await fetch(`${API_URL}/laporan`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          id_kategori: Number(formData.id_kategori),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Gagal menyimpan laporan.');
      }

      alert('Laporan berhasil ditambahkan!');
      onSuccess();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="form-overlay" onClick={onClose}>
      <div className="form-modal" onClick={(event) => event.stopPropagation()}>
        <div className="form-header">
          <div>
            <span className="section-label">LAPORAN BARANG</span>
            <h2>Tambah Laporan Baru</h2>
            <p>Lengkapi informasi barang yang ingin dilaporkan.</p>
          </div>

          <button
            type="button"
            className="form-close"
            onClick={onClose}
            aria-label="Tutup formulir"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-body">
            {error && (
              <div className="form-error">
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="jenis_laporan">Jenis Laporan *</label>
              <select
                id="jenis_laporan"
                name="jenis_laporan"
                value={formData.jenis_laporan}
                onChange={handleChange}
                required
              >
                <option value="Hilang">Barang Hilang</option>
                <option value="Ditemukan">Barang Ditemukan</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="nama_barang">Nama Barang *</label>
              <input
                id="nama_barang"
                name="nama_barang"
                type="text"
                placeholder="Contoh: Dompet hitam"
                value={formData.nama_barang}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="id_kategori">Kategori Barang *</label>
              <select
                id="id_kategori"
                name="id_kategori"
                value={formData.id_kategori}
                onChange={handleChange}
                required
              >
                <option value="">Pilih kategori barang</option>
                {categories.map((category) => (
                  <option
                    key={category.id_kategori}
                    value={category.id_kategori}
                  >
                    {category.nama_kategori}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="deskripsi">Deskripsi Barang *</label>
              <textarea
                id="deskripsi"
                name="deskripsi"
                placeholder="Jelaskan ciri-ciri atau kondisi barang..."
                value={formData.deskripsi}
                onChange={handleChange}
                rows="4"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="lokasi_kejadian">Lokasi Kejadian *</label>
              <input
                id="lokasi_kejadian"
                name="lokasi_kejadian"
                type="text"
                placeholder="Contoh: Ruang kelas MB 201"
                value={formData.lokasi_kejadian}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="lokasi_penyimpanan">
                Lokasi Penyimpanan
              </label>
              <input
                id="lokasi_penyimpanan"
                name="lokasi_penyimpanan"
                type="text"
                placeholder="Isi jika barang ditemukan dan disimpan"
                value={formData.lokasi_penyimpanan}
                onChange={handleChange}
              />
              <small>
                Boleh dikosongkan jika belum ada informasi penyimpanan.
              </small>
            </div>

            <div className="form-group">
              <label htmlFor="no_wa_pelapor">Nomor WhatsApp Pelapor *</label>
              <input
                id="no_wa_pelapor"
                name="no_wa_pelapor"
                type="tel"
                placeholder="Contoh: 081234567890"
                value={formData.no_wa_pelapor}
                onChange={handleChange}
                required
              />
              <small>
                Masukkan nomor WhatsApp yang dapat dihubungi.
              </small>
            </div>

            <p className="form-note">
              * Wajib diisi. Status laporan baru akan otomatis menjadi Aktif.
            </p>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="form-cancel"
              onClick={onClose}
              disabled={submitting}
            >
              Batal
            </button>

            <button
              type="submit"
              className="form-submit"
              disabled={submitting}
            >
              <Send size={16} />
              {submitting ? 'Menyimpan...' : 'Kirim Laporan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ReportForm;
