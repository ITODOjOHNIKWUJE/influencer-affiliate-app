const express = require('express');
const router = express.Router();

router.post('/click', async (req, res) => {
  const click = { ...req.body, timestamp: new Date().toISOString() };
  console.log('Click recorded:', click);
  res.json({ ok:true });
});

module.exports = router;
