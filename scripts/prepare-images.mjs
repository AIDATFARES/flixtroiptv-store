/**
 * Prepares every photo for Flixtro (run: node scripts/prepare-images.mjs).
 * Player captures: top 58px (app title bar) cropped, upscaled to 1920px wide (lanczos3 + light sharpen), WebP q92.
 * Posters: cover-cropped to 2:3 at 240x360, WebP q90. Section photos: 1200x800 WebP q90.
 * Pixel sizes of the player images go to src/data/screen-sizes.json for next/image.
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, 'public', 'images', ...p);
const POOL = 'D:/iptv img';
const TV = `${POOL}/tv`;
const PL = `${POOL}/player`;
const cap = (dir, stamp, ext = 'png') => `${dir}/Capture d'écran ${stamp}.${ext}`;

for (const d of ['player', 'posters', 'sections', 'blog']) await mkdir(out(d), { recursive: true });

const screens = {
  'fx-hero-anime-wall': cap(TV, '2026-10-06 041929'),
  'fx-series-library': cap(TV, '2026-10-06 041844'),
  'fx-movie-shelf': cap(PL, '2026-10-05 181800', 'webp'),
  'fx-football-live': cap(TV, '2026-10-06 042134'),
  'fx-baseball-night': cap(TV, '2026-10-06 042328'),
  'fx-world-news': cap(TV, '2026-10-06 042736'),
  'fx-sports-desk': cap(TV, '2026-10-06 042811'),
  'fx-motorsport-talk': cap(TV, '2026-10-06 042934'),
  'fx-football-replay': cap(TV, '2026-10-06 043015'),
  'fx-hockey-arena': cap(TV, '2026-11-28 133143'),
  'fx-cinema-night': cap(TV, '2026-11-28 133005'),
  'fx-family-musical': cap(PL, '2026-10-05 182701-optimized', 'webp'),
  'fx-spider-feature': cap(PL, '2026-10-05 182644', 'webp'),
};
const sizes = {};
for (const [name, src] of Object.entries(screens)) {
  const meta = await sharp(src).metadata();
  const cropped = await sharp(src).extract({ left: 0, top: 58, width: meta.width, height: meta.height - 58 }).toBuffer();
  const info = await sharp(cropped).resize({ width: 1920, kernel: 'lanczos3' }).sharpen({ sigma: 0.6 }).webp({ quality: 92 }).toFile(out('player', `${name}.webp`));
  sizes[name] = [info.width, info.height];
}
await writeFile(path.join(root, 'src', 'data', 'screen-sizes.json'), `${JSON.stringify(sizes, null, 2)}\n`);

// Posters: 42 portrait covers from the pool (movie and filem folders)
const F = `${POOL}/filem`;
const M = `${POOL}/movie`;
const posterSources = [
  `${F}/46803563a8701aa615fb654fb4ef7639.webp`, `${F}/6da9e60dfd50f7ad0e5e344ee94e4c7e.webp`, `${F}/8f516efb87c6d10460e585bb938d8fe1.jpg`,
  `${F}/bf75b83425cb9b5d998ae005d5ee7147.webp`, `${F}/dffs.webp`, `${F}/f33fe284009a72dbbd043f18f05ace39.webp`,
  ...['1-e1736574874664', '10-e1736574986310', '12-e1736575004499', '13-e1736575043741', '18-e1736575106703', '19-e1736575114454', '2-e1736574891758', '20-e1736575123747', '22-e1736575140704', '23-e1736575149450', '24-e1736575160161', '3-e1736574911385', '4-e1736574926107', '5-e1736574938665', '6-e1736574948584', '7-e1736574959152', '8-e1736574969539'].map((s) => `${F}/new-movie${s}.jpg.webp`),
  `${F}/new-movie9-e1736574978899.jpg (1).webp`,
  `${F}/oMutDMODnbCZf46w0dK4wncQmDB.webp`,
  `${M}/7R05LaU8Em2zN0LaAqEZMVCx3wb.webp`, `${M}/8iFUWLKBAWDrJ9rOunscgIDrGQ1.webp`, `${M}/c987gxFjXqYOxZEZKcTkS1ONTWH.webp`, `${M}/hFborW6HmffKL05GIWlkTFdvVpN.webp`,
  `${M}/iLhi3wqsLOdHB61vySJRm7y09XS.webp`, `${M}/iwCeOpuBtuTP1kLosqgniey5OvX.webp`, `${M}/Lanterns-S01E.jpg`, `${M}/Mutiny-2026.jpg`, `${M}/OBX-S05.jpg`, `${M}/SMBND-2026-5.jpg`,
  `${M}/zqxIT48mWFsC4NSjGEHAcp1pjEo.webp`, `${M}/فيلم-Demon-Slayer-Infinity-Castle-2025-مترجم.jpg`, `${M}/فيلم-Evil-Dead-Burn-2026-مترجم.jpg`, `${M}/فيلم-The-Last-House-2026-مترجم.jpg`,
  `${M}/مسلسل-From-الموسم-الرابع-مترجم-كامل.jpg`, `${M}/مسلسل-House-of-The-Dragon-الموسم-الثالث.jpg`, `${M}/مسلسل-Reacher-الموسم-الرابع-مترجم-كامل.jpg`,
];
let n = 0;
for (const src of posterSources) {
  n += 1;
  await sharp(src).resize(240, 360, { fit: 'cover', position: 'centre', kernel: 'lanczos3' }).sharpen({ sigma: 0.5 }).webp({ quality: 90 }).toFile(out('posters', `fxp-${String(n).padStart(2, '0')}.webp`));
}
console.log('posters', n);

// Section photos
const photo = async (src, name, w = 1200, h = 800, pos = 'centre') =>
  sharp(src).resize(w, h, { fit: 'cover', position: pos, kernel: 'lanczos3' }).sharpen({ sigma: 0.5 }).webp({ quality: 90 }).toFile(out(...name.split('/')));
await photo(`${POOL}/streaming-video-services-man-using-remote-control-change-channels-tv-closeup-2048x1392.jpg`, 'sections/fx-remote-and-content.webp');
await photo(`${POOL}/best-internet-speed-for-smooth-iptv.webp.jpg`, 'sections/fx-living-room-iptv.webp', 1200, 800, 'centre');
console.log('done');
