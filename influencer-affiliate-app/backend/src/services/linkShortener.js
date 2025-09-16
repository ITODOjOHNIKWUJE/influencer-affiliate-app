const shortid = require('shortid');

async function shorten(url) {
  const base = process.env.LINK_BASE_URL || 'https://example.com';
  const id = shortid.generate();
  return `${base}/${id}`;
}

module.exports = { shorten };
