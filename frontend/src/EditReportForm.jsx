
import { useState } from 'react';
import { X, Save, AlertCircle } from 'lucide-react';

const API_URL = 'http://localhost:3000/api';

function EditReportForm({ report, categories, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    id_kategori: String(report.id_kategori),
    jenis_laporan: report.jenis_laporan,
    nama_barang: report.nama_barang,
    deskripsi: report.deskripsi,
    lokasi_kejadian: report.lokasi_kejadian,
    lokasi_penyimpanan: report.lokasi_penyimpanan || '',
    no_wa_pelapor: report.no_wa_pelapor,
    status: report.status,
    nama_pengambil: report.nama_pengambil || '',
    nrp_pengambil: report.nrp_pengambil || '',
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

      const response = await fetch(
        `${API_URL}/laporan/${report.id_laporan}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...formData,
            id_kategori: Number(formData.id_kategori),
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Gagal memperbarui laporan.');
      }

      alert('Laporan berhasil diperbarui!');
      onSuccess();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="form-overlay" onClick={onClose}>
      <div
        className="form-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="form-header">
          <div>
            <span className="section-label">KELOLA LAPORAN</span>
            <h2>Edit Laporan Barang</h2>
            <p>Perbarui informasi laporan barang.</p>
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
              <label htmlFor="edit-jenis">Jenis Laporan *</label>
              <select
                id="edit-jenis"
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
              <label htmlFor="edit-nama">Nama Barang *</label>
              <input
                id="edit-nama"
                name="nama_barang"
                value={formData.nama_barang}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-kategori">Kategori *</label>
              <select
                id="edit-kategori"
                name="id_kategori"
                value={formData.id_kategori}
                onChange={handleChange}
                required
              >
                <option value="">Pilih kategori</option>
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
              <label htmlFor="edit-deskripsi">Deskripsi *</label>
              <textarea
                id="edit-deskripsi"
                name="deskripsi"
                rows="4"
                value={formData.deskripsi}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-lokasi">Lokasi Kejadian *</label>
              <input
                id="edit-lokasi"
                name="lokasi_kejadian"
                value={formData.lokasi_kejadian}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-penyimpanan">Lokasi Penyimpanan</label>
              <input
                id="edit-penyimpanan"
                name="lokasi_penyimpanan"
                value={formData.lokasi_penyimpanan}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-wa">Nomor WhatsApp Pelapor *</label>
              <input
                id="edit-wa"
                name="no_wa_pelapor"
                type="tel"
                value={formData.no_wa_pelapor}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-status">Status Laporan *</label>
              <select
                id="edit-status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                required
              >
                <option value="Aktif">Aktif</option>
                <option value="Diklaim">Diklaim</option>
              </select>
            </div>

            {formData.status === 'Diklaim' && (
              <>
                <div className="form-group">
                  <label htmlFor="edit-pengambil">Nama Pengambil *</label>
                  <input
                    id="edit-pengambil"
                    name="nama_pengambil"
                    value={formData.nama_pengambil}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="edit-nrp">NRP Pengambil *</label>
                  <input
                    id="edit-nrp"
                    name="nrp_pengambil"
                    value={formData.nrp_pengambil}
                    onChange={handleChange}
                    required
                  />
                </div>
              </>
            )}

            <p className="form-note">
              * Wajib diisi. Laporan yang sudah Diklaim tidak dapat diedit.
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
              <Save size={16} />
              {submitting ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditReportForm;
