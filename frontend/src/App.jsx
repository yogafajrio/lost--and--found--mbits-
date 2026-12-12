
import EditReportForm from './EditReportForm.jsx';


import { useEffect, useState } from 'react';
import {
  Search,
  MapPin,
  Package,
  RefreshCw,
  AlertCircle,
  X,
  CalendarDays,
  Phone,
  UserRound,
  Eye,
  PlusCircle,
  Pencil,
  Trash2,
} from 'lucide-react';
import ReportForm from './ReportForm.jsx';
import './App.css';

const API_URL = 'http://localhost:3000/api';

function App() {
  const [reports, setReports] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  const [selectedReport, setSelectedReport] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState('');
  const [showReportForm, setShowReportForm] = useState(false);
  const [editingReport, setEditingReport] = useState(null);

  
async function fetchData() {
  try {
    const [reportResponse, categoryResponse] = await Promise.all([
      fetch(`${API_URL}/laporan`),
      fetch(`${API_URL}/kategori`),
    ]);

    const reportResult = await reportResponse.json();
    const categoryResult = await categoryResponse.json();

    if (!reportResponse.ok) {
      throw new Error(reportResult.message || 'Gagal mengambil data laporan.');
    }

    if (!categoryResponse.ok) {
      throw new Error(categoryResult.message || 'Gagal mengambil data kategori.');
    }

    setReports(reportResult.data || []);
    setCategories(categoryResult.data || []);
    setError('');
  } catch (err) {
    setError(
      `${err.message} Pastikan backend berjalan di http://localhost:3000.`
    );
  } finally {
    setLoading(false);
  }
}

useEffect(() => {
  async function loadInitialData() {
    await fetchData();
  }

  loadInitialData();
}, []);



  async function openReportDetail(id) {
    try {
      setDetailLoading(true);
      setDetailError('');
      setSelectedReport(null);

      const response = await fetch(`${API_URL}/laporan/${id}`);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Gagal mengambil detail laporan.');
      }

      setSelectedReport(result.data);
    } catch (err) {
      setDetailError(err.message);
    } finally {
      setDetailLoading(false);
    }
  }

  function closeReportDetail() {
    setSelectedReport(null);
    setDetailError('');
  }

  function handleReportSuccess() {
    setShowReportForm(false);
    fetchData();
  }

  function handleEditSuccess() {
  setEditingReport(null);
  fetchData();
}
async function handleDeleteReport(id, namaBarang) {
  const isConfirmed = window.confirm(
    `Apakah kamu yakin ingin menghapus laporan "${namaBarang}"? Data yang dihapus tidak dapat dikembalikan.`
  );

  if (!isConfirmed) return;

  try {
    const response = await fetch(`${API_URL}/laporan/${id}`, {
      method: 'DELETE',
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Gagal menghapus laporan.');
    }

    alert('Laporan berhasil dihapus!');
    fetchData();
  } catch (err) {
    alert(err.message);
  }
}

  const filteredReports = reports.filter((report) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      report.nama_barang?.toLowerCase().includes(keyword) ||
      report.deskripsi?.toLowerCase().includes(keyword) ||
      report.lokasi_kejadian?.toLowerCase().includes(keyword);

    const matchesCategory =
      selectedCategory === '' ||
      String(report.id_kategori) === selectedCategory;

    const matchesType =
      selectedType === '' || report.jenis_laporan === selectedType;

    const matchesStatus =
      selectedStatus === '' || report.status === selectedStatus;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesType &&
      matchesStatus
    );
  });

  const totalReports = reports.length;
  const lostReports = reports.filter(
    (report) => report.jenis_laporan === 'Hilang'
  ).length;
  const foundReports = reports.filter(
    (report) => report.jenis_laporan === 'Ditemukan'
  ).length;
  const activeReports = reports.filter(
    (report) => report.status === 'Aktif'
  ).length;

  function formatDate(dateString) {
    if (!dateString) return '-';

    const date = new Date(dateString.replace(' ', 'T'));

    if (Number.isNaN(date.getTime())) return dateString;

    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  }


function formatWhatsAppNumber(phoneNumber) {
  let number = String(phoneNumber).replace(/\D/g, '');

  if (number.startsWith('0')) {
    number = '62' + number.slice(1);
  } else if (number.startsWith('8')) {
    number = '62' + number;
  }

  return number;
}

  return (
    <div className="app">
      <header className="navbar">
        <div className="navbar-content">
          <a className="brand" href="#">
            <img
              src="/logo-lost-found.svg"
              alt="Logo Lost and Found MB ITS"
              className="brand-logo"
            />
            <div className="brand-text">
              <strong>Lost and Found</strong>
              <span>Manajemen Bisnis ITS</span>
            </div>
          </a>

          <a href="#laporan" className="navbar-link">
            Lihat Laporan
          </a>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="hero-label">
              PLATFORM INFORMASI BARANG MB ITS
            </span>

            <h1>
              Kehilangan atau Menemukan Barang?
              <span> Temukan Informasinya di Sini.</span>
            </h1>

            <p>
              Platform terpusat untuk membantu mahasiswa dan warga
              Departemen Manajemen Bisnis ITS menemukan informasi barang
              hilang maupun ditemukan.
            </p>

            <a href="#laporan" className="hero-button">
              <Search size={18} />
              Cari Barang
            </a>
          </div>

          <div className="hero-icon">
            <Package size={100} strokeWidth={1.3} />
            <span className="hero-icon-dot">✓</span>
          </div>
        </section>

        <section className="statistics">
          <div className="stat-card">
            <div className="stat-icon blue">
              <Package size={22} />
            </div>
            <div>
              <span>Total Laporan</span>
              <strong>{totalReports}</strong>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon red">
              <AlertCircle size={22} />
            </div>
            <div>
              <span>Barang Hilang</span>
              <strong>{lostReports}</strong>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <Search size={22} />
            </div>
            <div>
              <span>Barang Ditemukan</span>
              <strong>{foundReports}</strong>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon yellow">
              <RefreshCw size={22} />
            </div>
            <div>
              <span>Laporan Aktif</span>
              <strong>{activeReports}</strong>
            </div>
          </div>
        </section>

        <section className="report-section" id="laporan">
          <div className="section-heading">
            <div>
              <span className="section-label">DATA BARANG</span>
              <h2>Daftar Laporan Barang</h2>
              <p>
                Cari dan telusuri informasi barang hilang maupun ditemukan.
              </p>
            </div>

            <div className="report-actions">
              <button
                className="add-report-button"
                onClick={() => setShowReportForm(true)}
              >
                <PlusCircle size={17} />
                Tambah Laporan
              </button>

              <button className="refresh-button" onClick={fetchData}>
                <RefreshCw size={16} />
                Muat Ulang
              </button>
            </div>
          </div>

          <div className="filter-panel">
            <div className="search-box">
              <Search size={19} />
              <input
                type="text"
                placeholder="Cari nama barang, deskripsi, atau lokasi..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <div className="filter-selects">
              <select
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
              >
                <option value="">Semua Kategori</option>
                {categories.map((category) => (
                  <option
                    key={category.id_kategori}
                    value={category.id_kategori}
                  >
                    {category.nama_kategori}
                  </option>
                ))}
              </select>

              <select
                value={selectedType}
                onChange={(event) => setSelectedType(event.target.value)}
              >
                <option value="">Semua Jenis</option>
                <option value="Hilang">Hilang</option>
                <option value="Ditemukan">Ditemukan</option>
              </select>

              <select
                value={selectedStatus}
                onChange={(event) => setSelectedStatus(event.target.value)}
              >
                <option value="">Semua Status</option>
                <option value="Aktif">Aktif</option>
                <option value="Diklaim">Diklaim</option>
              </select>
            </div>
          </div>

          <div className="report-count">
            Menampilkan <strong>{filteredReports.length}</strong> dari{' '}
            <strong>{totalReports}</strong> laporan
          </div>

          {loading && (
            <div className="message-state">
              <RefreshCw className="loading-icon" size={28} />
              <p>Sedang mengambil data laporan...</p>
            </div>
          )}

          {!loading && error && (
            <div className="message-state error-state">
              <AlertCircle size={32} />
              <h3>Data belum dapat ditampilkan</h3>
              <p>{error}</p>
              <button onClick={fetchData} className="retry-button">
                Coba Lagi
              </button>
            </div>
          )}

          {!loading && !error && filteredReports.length === 0 && (
            <div className="message-state">
              <Package size={38} />
              <h3>Belum Ada Laporan yang Sesuai</h3>
              <p>
                Coba ubah kata kunci pencarian atau pilihan filter.
              </p>
            </div>
          )}

          {!loading && !error && filteredReports.length > 0 && (
            <div className="report-grid">
              {filteredReports.map((report) => (
                <article className="report-card" key={report.id_laporan}>
                  <div className="report-card-top">
                    <span
                      className={`type-badge ${
                        report.jenis_laporan === 'Hilang' ? 'lost' : 'found'
                      }`}
                    >
                      {report.jenis_laporan}
                    </span>

                    <span
                      className={`status-badge ${
                        report.status === 'Aktif' ? 'active' : 'claimed'
                      }`}
                    >
                      {report.status}
                    </span>
                  </div>

                  <div className="report-category">
                    <Package size={15} />
                    {report.nama_kategori || 'Kategori tidak tersedia'}
                  </div>

                  <h3>{report.nama_barang}</h3>

                  <p className="report-description">
                    {report.deskripsi}
                  </p>

                  <div className="report-location">
                    <MapPin size={16} />
                    <span>{report.lokasi_kejadian}</span>
                  </div>

  
<div className="report-card-footer">
  <span>ID #{report.id_laporan}</span>
  <span>{formatDate(report.tanggal_laporan)}</span>
</div>

<button
  className="detail-button"
  onClick={() => openReportDetail(report.id_laporan)}
>
  <Eye size={16} />
  Lihat Detail
</button>

{report.status === 'Aktif' && (
  <button
    className="detail-button"
    onClick={() => setEditingReport(report)}
  >
    <Pencil size={16} />
    Edit Laporan
  </button>
)}
{report.status === 'Aktif' && (
  <button
    className="delete-button"
    onClick={() =>
      handleDeleteReport(report.id_laporan, report.nama_barang)
    }
  >
    <Trash2 size={16} />
    Hapus Laporan
  </button>
)}

                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Lost and Found MB ITS — Kelompok 9</p>
        <span>Departemen Manajemen Bisnis ITS</span>
      </footer>

      
{showReportForm && (
  <ReportForm
    categories={categories}
    onClose={() => setShowReportForm(false)}
    onSuccess={handleReportSuccess}
  />
)}

{editingReport && (
  <EditReportForm
    report={editingReport}
    categories={categories}
    onClose={() => setEditingReport(null)}
    onSuccess={handleEditSuccess}
  />
)}

      {(detailLoading || detailError || selectedReport) && (
        <div
          style={modalStyles.overlay}
          onClick={closeReportDetail}
        >
          <div
            style={modalStyles.modal}
            onClick={(event) => event.stopPropagation()}
          >
            <div style={modalStyles.header}>
              <h2 style={modalStyles.title}>Detail Laporan Barang</h2>
              <button
                onClick={closeReportDetail}
                style={modalStyles.closeButton}
                aria-label="Tutup detail"
              >
                <X size={22} />
              </button>
            </div>

            {detailLoading && (
              <div style={modalStyles.message}>
                <RefreshCw className="loading-icon" size={28} />
                <p>Memuat detail laporan...</p>
              </div>
            )}

            {detailError && (
              <div style={modalStyles.message}>
                <AlertCircle size={30} color="#c33c3c" />
                <p>{detailError}</p>
                <button
                  className="retry-button"
                  onClick={closeReportDetail}
                >
                  Tutup
                </button>
              </div>
            )}

            {selectedReport && (
              <div style={modalStyles.body}>
                <div style={modalStyles.badges}>
                  <span
                    className={`type-badge ${
                      selectedReport.jenis_laporan === 'Hilang'
                        ? 'lost'
                        : 'found'
                    }`}
                  >
                    {selectedReport.jenis_laporan}
                  </span>

                  <span
                    className={`status-badge ${
                      selectedReport.status === 'Aktif' ? 'active' : 'claimed'
                    }`}
                  >
                    {selectedReport.status}
                  </span>
                </div>

                <h3 style={modalStyles.itemName}>
                  {selectedReport.nama_barang}
                </h3>

                <p style={modalStyles.category}>
                  {selectedReport.nama_kategori || 'Kategori tidak tersedia'}
                </p>

                <div style={modalStyles.divider} />

                <DetailRow
                  icon={<Package size={18} />}
                  label="Deskripsi Barang"
                  value={selectedReport.deskripsi}
                />

                <DetailRow
                  icon={<MapPin size={18} />}
                  label="Lokasi Kejadian"
                  value={selectedReport.lokasi_kejadian}
                />

                <DetailRow
                  icon={<MapPin size={18} />}
                  label="Lokasi Penyimpanan"
                  value={selectedReport.lokasi_penyimpanan || 'Belum tersedia'}
                />

                <DetailRow
                  icon={<Phone size={18} />}
                  label="Nomor WhatsApp Pelapor"
                  value={selectedReport.no_wa_pelapor}
                />


{selectedReport.no_wa_pelapor && (
  <a
    className="whatsapp-button"
    href={`https://wa.me/${formatWhatsAppNumber(
      selectedReport.no_wa_pelapor
    )}?text=${encodeURIComponent(
      `Halo, saya ingin menanyakan laporan barang ${selectedReport.nama_barang} di Lost and Found MB ITS. Apakah barang tersebut masih tersedia?`
    )}`}
    target="_blank"
    rel="noopener noreferrer"
  >
    <Phone size={18} />
    Hubungi Pelapor via WhatsApp
  </a>
)}


                <DetailRow
                  icon={<CalendarDays size={18} />}
                  label="Tanggal Laporan"
                  value={formatDate(selectedReport.tanggal_laporan)}
                />

                {selectedReport.nama_pengambil && (
                  <DetailRow
                    icon={<UserRound size={18} />}
                    label="Nama Pengambil"
                    value={selectedReport.nama_pengambil}
                  />
                )}

                {selectedReport.nrp_pengambil && (
                  <DetailRow
                    icon={<UserRound size={18} />}
                    label="NRP Pengambil"
                    value={selectedReport.nrp_pengambil}
                  />
                )}

                <div style={modalStyles.divider} />

                <p style={modalStyles.reportId}>
                  Nomor Laporan: #{selectedReport.id_laporan}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function DetailRow({ icon, label, value }) {
  return (
    <div style={modalStyles.detailRow}>
      <div style={modalStyles.detailIcon}>{icon}</div>
      <div style={modalStyles.detailContent}>
        <span style={modalStyles.detailLabel}>{label}</span>
        <span style={modalStyles.detailValue}>{value || '-'}</span>
      </div>
    </div>
  );
}

const modalStyles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    zIndex: 1000,
    background: 'rgba(15, 35, 65, 0.6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '18px',
  },
  modal: {
    width: '100%',
    maxWidth: '560px',
    maxHeight: '90vh',
    overflowY: 'auto',
    background: '#ffffff',
    borderRadius: '16px',
    boxShadow: '0 15px 50px rgba(0,0,0,0.2)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 24px',
    borderBottom: '1px solid #e8edf5',
  },
  title: {
    margin: 0,
    fontSize: '19px',
    color: '#18365e',
  },
  closeButton: {
    border: 'none',
    background: 'transparent',
    color: '#718096',
    cursor: 'pointer',
    padding: '4px',
  },
  body: {
    padding: '24px',
  },
  badges: {
    display: 'flex',
    gap: '8px',
  },
  itemName: {
    margin: '16px 0 5px',
    fontSize: '24px',
    color: '#18365e',
  },
  category: {
    margin: 0,
    color: '#718096',
    fontSize: '13px',
  },
  divider: {
    height: '1px',
    background: '#e8edf5',
    margin: '18px 0',
  },
  detailRow: {
    display: 'flex',
    gap: '13px',
    alignItems: 'flex-start',
    margin: '17px 0',
  },
  detailIcon: {
    color: '#2464b5',
    paddingTop: '2px',
  },
  detailContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
    minWidth: 0,
  },
  detailLabel: {
    fontSize: '12px',
    color: '#718096',
  },
  detailValue: {
    fontSize: '14px',
    lineHeight: 1.6,
    color: '#18365e',
    overflowWrap: 'anywhere',
  },
  reportId: {
    margin: 0,
    color: '#718096',
    fontSize: '12px',
  },
  message: {
    minHeight: '180px',
    padding: '30px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    textAlign: 'center',
    color: '#718096',
  },
};

export default App;
