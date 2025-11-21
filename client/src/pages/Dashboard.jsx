import React, { useEffect, useState } from 'react';
import api, { setAuthToken } from '../api';
import Navbar from '../components/Navbar';
import { useNavigate } from "react-router-dom";


function Dashboard() {
  const [docs, setDocs] = useState([]);
  const [borrower] = useState('');
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const [showBorrowedOnly, setShowBorrowedOnly] = useState(false);

  const loadDocs = async () => {
    const token = localStorage.getItem('token');
    setAuthToken(token);
    const res = await api.get('/documents');
    setDocs(res.data);
  };

  useEffect(() => {
    loadDocs();
  }, []);

  const handleBorrow = async (id) => {
    const nama = prompt('Masukkan nama peminjam / OPD:', borrower);
    if (!nama) return;
    await api.put(`/documents/${id}/borrow`, { borrowed_by: nama });
    alert('Dokumen dipinjam oleh: ' + nama);
    loadDocs();
  };

  const handleReturn = async (id) => {
    if (!window.confirm('Yakin dokumen ini sudah dikembalikan?')) return;
    await api.put(`/documents/${id}/return`);
    alert('Dokumen telah dikembalikan');
    loadDocs();
  };

  const filteredDocs = docs.filter((d) => {
  const keyword = search.toLowerCase();

  const matchKeyword =
    d.title.toLowerCase().includes(keyword) ||
    d.category.toLowerCase().includes(keyword) ||
    (d.borrowed_by && d.borrowed_by.toLowerCase().includes(keyword)) ||
    (d.opd && d.opd.toLowerCase().includes(keyword)) ||
    (d.perihal && d.perihal.toLowerCase().includes(keyword)) ||
    (d.catatan && d.catatan.toLowerCase().includes(keyword));

  // Jika filter "hanya dipinjam" aktif → hanya tampilkan dokumen dipinjam
  if (showBorrowedOnly) {
    return d.borrowed_by !== null && matchKeyword;
  }

  return matchKeyword;
});


const borrowedCount = docs.filter(d => d.borrowed_by !== null).length;
const alertClass =
  borrowedCount >= 5 ? "alert alert-danger" : "alert alert-warning";


  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h4>Catatan ASet dAN Harta Pemda</h4>
        {borrowedCount > 0 && (
  <div
    className={`${alertClass} mt-3`}
    role="alert"
    style={{ cursor: "pointer" }}
    onClick={() => setShowBorrowedOnly(true)}
  >
    ⚠️ Ada <strong>{borrowedCount}</strong> berkas yang masih dipinjam dan belum dikembalikan.
    <br />
    <small>Klik untuk melihat daftar berkas yang dipinjam</small>
  </div>
    )}
    {showBorrowedOnly && (
  <button
    className="btn btn-sm btn-outline-secondary mb-3"
    onClick={() => setShowBorrowedOnly(false)}
  >
    Tampilkan Semua Dokumen
  </button>
)}


        <div className="table-responsive mt-3">
        <div className="mt-3 mb-3">
        <input
         type="text"
          className="form-control"
          placeholder="Cari dokumen berdasarkan judul, kategori, atau peminjam..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        </div>
      
  <table className="table table-striped table-hover align-middle">
  <thead className="table-primary">
    <tr>
      <th>#</th>
      <th>Nomor</th>
      <th>Kategori</th>
      <th>OPD Pengampu</th>
      <th>Perihal</th>
      <th>Catatan</th>
      <th>Status</th>
      <th>Tgl Pinjam</th>
      <th>Tgl Kembali</th>
      <th>File</th>
      <th>Aksi</th>
      <th>##</th>
    </tr>
  </thead>

  <tbody>
  {filteredDocs.map((d, i) => (
    <tr key={d.id}>
      <td>{i + 1}</td>
      <td>{d.title}</td>
      <td>{d.category}</td>
      <td>{d.opd || '-'}</td>
      <td>{d.perihal || '-'}</td>
      <td>{d.catatan || '-'}</td>

      <td>
        {d.borrowed_by ? (
          <span className="badge bg-danger">
            Dipinjam oleh {d.borrowed_by}
          </span>
        ) : (
          <span className="badge bg-success">Tersedia</span>
        )}
      </td>

      <td>
        {d.borrowed_date
          ? new Date(d.borrowed_date).toLocaleDateString('id-ID')
          : '-'}
      </td>

      <td>
        {d.return_date
          ? new Date(d.return_date).toLocaleDateString('id-ID')
          : '-'}
      </td>

      <td>
        <a
          href={`http://localhost:4000/${d.file_path}`}
          target="_blank"
          rel="noreferrer"
          className="btn btn-sm btn-outline-primary"
        >
          Lihat
        </a>
      </td>

      {/* Kolom Aksi Lama */}
      <td>
        {d.borrowed_by ? (
          <button
            onClick={() => handleReturn(d.id)}
            className="btn btn-sm btn-success"
          >
            Kembalikan
          </button>
        ) : (
          <button
            onClick={() => handleBorrow(d.id)}
            className="btn btn-sm btn-warning"
          >
            Pinjam
          </button>
        )}
      </td>

      {/* Kolom ## Edit */}
      <td>
        <button
          className="btn btn-sm btn-secondary"
          onClick={() => navigate(`/edit/${d.id}`)}
        >
          Edit
        </button>
      </td>

    </tr>
  ))}
</tbody>

</table>


        </div>
      </div>
    </>
  );
}

export default Dashboard;
