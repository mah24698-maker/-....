# Anime Site (Consumet-based starter)

This project is a starter Next.js (App Router) app wired to your provided Consumet API base:

`API_BASE = https://api-consumet-org-one-black.vercel.app/api/anime/gogoanime`

## Features included
- Home page listing anime (uses `https://api-consumet-org-one-black.vercel.app/api/anime/gogoanime/popular` or `https://api-consumet-org-one-black.vercel.app/api/anime/gogoanime`)
- Search page
- Anime detail page
- Watch page (iframe)
- Tailwind-ready setup (you must run the Tailwind install steps)
- Simple components: AnimeCard, SearchBar, VideoPlayer

## Usage
1. Install dependencies:
```bash
npm install
```
2. Run dev:
```bash
npm run dev
```
3. Adjust `app/utils/api.js` if your provider paths differ.

> Note: I couldn't validate the API responses from my side. The code assumes common Consumet endpoints. If some endpoints differ, edit `app/utils/api.js` accordingly.

