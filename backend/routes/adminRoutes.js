const express = require('express');
const router = express.Router();

router.get('/stats', async (req, res) => {
  res.json({ message: 'Admin stats' });
});

module.exports = router;
