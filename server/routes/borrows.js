const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'Borrows route is active ✅' });
});

module.exports = router;
