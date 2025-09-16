const express = require('express');
const router = express.Router();
const linkShortener = require('../services/linkShortener');

router.post('/', async (req, res) => {
  try {
    const { platform, caption, mediaUrls = [], affiliateLink } = req.body;
    const short = await linkShortener.shorten(affiliateLink);

    const campaign = {
      id: Date.now().toString(),
      platform,
      caption,
      mediaUrls,
      affiliateLink,
      shortLink: short
    };

    return res.json({ ok: true, campaign });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ ok:false, error: err.message });
  }
});

module.exports = router;
