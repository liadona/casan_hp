import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api, { setAuthToken } from '../api';
import Navbar from '../components/Navbar';

function EditDocument() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: '',
    category: '',
    opd: '',
    perihal: '',
    catatan: '',
  });

  const [loading, setLoading] = useState(true);

  // Ambil data dokumen berdasarkan ID
  useEffect(() => {
    const fetchDoc = async () => {
      const token = localStorage.getItem('token');
      setAuthToken(token);

      const r = await api.get(`/documents/${id}`);
      const d = r.data;

      setForm({
        title: d.title,
        category: d.category,
        opd: d.opd,
        perihal: d.perihal,
        catatan: d.catatan
      });

      setLoading(false);
    };

    fetchDoc();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token');
    setAuthToken(token);

    await api.put(`/documents/${id}`, form);

    alert('Data berhasil diperbarui!');
    navigate('/');
  };

  if (loading) return <p className="text-center mt-4">Memuat data...</p>;

  return (
    <>
      <Navbar />

      <div className="container mt-4" style={{ maxWidth: 650 }}>
        <h4>Edit Dokumen</h4>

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
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Perihal</label>
            <input
              type="text"
              className="form-control"
              value={form.perihal}
              onChange={(e) => setForm({ ...form, perihal: e.target.value })}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Catatan</label>
            <textarea
              className="form-control"
              rows="3"
              value={form.catatan}
              onChange={(e) => setForm({ ...form, catatan: e.target.value })}
            ></textarea>
          </div>

          <button className="btn btn-primary">Simpan Perubahan</button>
          <button
            type="button"
            className="btn btn-secondary ms-2"
            onClick={() => navigate('/')}
          >
            Batal
          </button>

        </form>
      </div>
    </>
  );
}

export default EditDocument;
