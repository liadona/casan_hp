import React, { useState } from 'react';
import api, { setAuthToken } from '../api';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

function Upload() {
  const [form, setForm] = useState({
    title: '',
    category: 'BPKB',
    opd: '',
    perihal: '',
    catatan: ''
  });

  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token');
    setAuthToken(token);

    const data = new FormData();
    data.append('title', form.title);
    data.append('category', form.category);
    data.append('opd', form.opd);
    data.append('perihal', form.perihal);
    data.append('catatan', form.catatan);
    data.append('file', file);

    await api.post('/documents', data);

    alert('Upload berhasil!');
    navigate('/');
  };

  return (
    <>
      <Navbar />
      <div className="container mt-4" style={{ maxWidth: 600 }}>
        <h4>Upload Dokumen Baru</h4>

        <form onSubmit={handleSubmit} className="mt-3">

          <div className="mb-3">
            <label className="form-label">Nomor Dokumen</label>
            <input
              type="text"
              className="form-control"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Kategori</label>
            <select
              className="form-select"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option>BPKB</option>
              <option>Sertifikat</option>
              <option>Surat Masuk</option>
              <option>Surat Keluar</option>
              <option>Peraturan</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">OPD</label>
            <input
              type="text"
              className="form-control"
              value={form.opd}
              onChange={(e) => setForm({ ...form, opd: e.target.value })}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Perihal</label>
            <input
              type="text"
              className="form-control"
              value={form.perihal}
              onChange={(e) => setForm({ ...form, perihal: e.target.value })}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Catatan</label>
            <textarea
              className="form-control"
              rows="3"
              value={form.catatan}
              onChange={(e) => setForm({ ...form, catatan: e.target.value })}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">File</label>
            <input
              type="file"
              className="form-control"
              onChange={(e) => setFile(e.target.files[0])}
              required
            />
          </div>

          <button className="btn btn-primary">Upload</button>
        </form>
      </div>
    </>
  );
}

export default Upload;
