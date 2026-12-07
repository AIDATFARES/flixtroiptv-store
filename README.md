# Flixtro IPTV website

Next.js 16 (App Router, JavaScript) site for **Flixtro IPTV**: https://www.flixtroiptv.store (www is the canonical host).

- `npm run dev` / `npm run build` / `npm start`
- `npm run assets` rebuilds brand files and blog figures (`scripts/generate-assets.mjs`); `node scripts/prepare-images.mjs` rebuilds the photos from the image pool.
- Central config: `src/config/site.js`, `src/config/pricing.js`. Content: `src/data/*`.
- Add `www.flixtroiptv.store` as the production domain (no redirect) and redirect the apex to it with a 308.
