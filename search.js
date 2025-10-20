export default async function handler(req, res) {
  const q = req.query.q || '';
  const API_BASE = process.env.API_BASE || 'https://api-consumet-org-one-black.vercel.app/api/anime/gogoanime';
  if (!q) return res.status(400).json({ message: 'missing q' });
  try {
    const r = await fetch(`${API_BASE}/search?q=${encodeURIComponent(q)}`);
    const j = await r.json();
    res.status(200).json(j);
  } catch (e) {
    res.status(500).json({ message: 'failed', error: String(e) });
  }
}
