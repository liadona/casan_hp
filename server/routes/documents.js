const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const db = require('../db');
const auth = require('../middleware/auth');

// setup penyimpanan file
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// === CREATE (Upload Dokumen) ===
router.post('/', auth, upload.single('file'), async (req, res) => {
  try {
    const { title, category, opd, perihal, catatan } = req.body;
    const filePath = req.file ? req.file.path.replace(/\\/g, "/") : null;

    const q = `
      INSERT INTO documents 
      (title, category, file_path, uploaded_by, opd, perihal, catatan)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *;
    `;

    const r = await db.query(q, [
      title,
      category,
      filePath,
      req.user.id,
      opd,
      perihal,
      catatan
    ]);

    res.json(r.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Upload failed' });
  }
});


// === READ (List Semua Dokumen) ===
router.get('/', auth, async (req, res) => {
  try {
    const r = await db.query('SELECT * FROM documents ORDER BY created_at DESC');
    res.json(r.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Cannot fetch documents' });
  }
});

// === UPDATE (Edit Data Dokumen) ===
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, category, notes, opd, perihal, catatan } = req.body;

    const q = `
      UPDATE documents
      SET title=$1, 
          category=$2, 
          notes=$3,
          opd=$4,
          perihal=$5,
          catatan=$6,
          updated_at=now()
      WHERE id=$7
      RETURNING *;
    `;

    const r = await db.query(q, [
      title,
      category,
      notes,
      opd,
      perihal,
      catatan,
      req.params.id
    ]);

    res.json(r.rows[0]);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Update failed' });
  }
});

// === READ (Ambil Dokumen berdasarkan ID) ===
router.get('/:id', auth, async (req, res) => {
  try {
    const r = await db.query('SELECT * FROM documents WHERE id = $1', [
      req.params.id,
    ]);

    if (r.rows.length === 0) {
      return res.status(404).json({ error: 'Document not found' });
    }

    res.json(r.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Cannot fetch document' });
  }
});


// === DELETE (Hapus Dokumen) ===
router.delete('/:id', auth, async (req, res) => {
  try {
    await db.query('DELETE FROM documents WHERE id=$1', [req.params.id]);
    res.json({ message: 'Document deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Delete failed' });
  }
});

// === PINJAM DOKUMEN ===
router.put('/:id/borrow', auth, async (req, res) => {
  const { borrowed_by } = req.body;
  try {
    const q = `
      UPDATE documents
      SET borrowed_by=$1, borrowed_date=now(), return_date=NULL
      WHERE id=$2
      RETURNING *;
    `;
    const r = await db.query(q, [borrowed_by, req.params.id]);
    res.json(r.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Borrow failed' });
  }
});

// === KEMBALIKAN DOKUMEN ===
router.put('/:id/return', auth, async (req, res) => {
  try {
    const q = `
      UPDATE documents
      SET borrowed_by=NULL, borrowed_date=NULL, return_date=now()
      WHERE id=$1
      RETURNING *;
    `;
    const r = await db.query(q, [req.params.id]);
    res.json(r.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Return failed' });
  }
});


module.exports = router;
