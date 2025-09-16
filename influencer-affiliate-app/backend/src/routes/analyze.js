const express = require('express');
const router = express.Router();
const openaiSvc = require('../services/openai');

router.post('/', async (req, res) => {
  try {
    const { url, title, description, price, merchant } = req.body;

    const prompt = `You are an expert social media marketer. Given this product metadata:\nTITLE: ${title || 'N/A'}\nDESCRIPTION: ${description || 'N/A'}\nPRICE: ${price || 'N/A'}\nMERCHANT: ${merchant || 'N/A'}\nURL: ${url || 'N/A'}\n\nGenerate JSON with:\n- summary (one paragraph)\n- buyer_persona (1-2 sentences)\n- keywords (top 8)\n- hashtags (6)\n- suggested_captions: three variants (short <= 100 chars, medium 100-220, long 220-400)\n- ideal_platforms: one or more of Instagram, TikTok, Facebook\nReturn as strict JSON only.`;

    const response = await openaiSvc.generateStructured(prompt);
    return res.json({ ok: true, analysis: response });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ ok:false, error: err.message });
  }
});

module.exports = router;
