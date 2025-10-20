export const API_BASE = "https://api-consumet-org-one-black.vercel.app/api/anime/gogoanime";

// Helper functions: adjust endpoints if your consumet instance uses different paths.
export async function getPopular() {
  try {
    const res = await fetch(`${API_BASE}/popular`);
    if (!res.ok) throw new Error('Failed');
    return await res.json();
  } catch (e) {
    // fallback: try base endpoint
    try {
      const r = await fetch(API_BASE);
      return await r.json();
    } catch (e2) {
      return null;
    }
  }
}

export async function search(query) {
  const res = await fetch(`${API_BASE}/search?q=${encodeURIComponent(query)}`);
  return res.ok ? await res.json() : null;
}

export async function getAnimeBySlug(slug) {
  const res = await fetch(`${API_BASE}/${slug}`);
  return res.ok ? await res.json() : null;
}

export async function getWatchSources(episodeId) {
  // Many consumet instances use /watch/:id
  const res = await fetch(`${API_BASE}/watch/${episodeId}`);
  return res.ok ? await res.json() : null;
}
