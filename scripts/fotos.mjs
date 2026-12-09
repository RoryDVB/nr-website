// Zet de originelen uit Foto's/ (niet in de repo) om naar webp + jpg in public/media. node scripts/fotos.mjs [map met avatars]
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
const dl = process.argv[2];
const jobs = [
  ["Foto's/20211030-IMG_3459-bewerkt 1.jpg", 'photos/sparring', 1800],
  ["Foto's/_83A4222 1.jpg", 'photos/training-groot-scherm', 1200],
  ["Foto's/_83A4714 1.jpg", 'photos/stoot-met-timer', 1000],
  ["Foto's/_83A4942 1.jpg", 'photos/sporter-bij-bokszak', 1200],
  ["Foto's/pexels-cottonbro-4753993 1.jpg", 'photos/bokser-in-beweging', 1800],
  ["Foto's/Franklin Lopes Foto  1.jpg", 'reviews/franklin-lopes', 800],
  ["Foto's/John nakama gym.jpg", 'reviews/nakama-gym', 800],
  ["Foto's/Robby's coaching.jpg", 'reviews/robbys-coaching', 800],
  ...(dl ? [[`${dl}/thijs.png`, 'reviews/thijs-van-den-brand', 200], [`${dl}/pim.png`, 'reviews/pim-klement', 200]] : []),
];
for (const d of ['photos', 'reviews']) mkdirSync(`public/media/${d}`, { recursive: true });
for (const [src, out, w] of jobs) {
  const img = sharp(src).rotate().resize({ width: w, withoutEnlargement: true });
  const a = await img.clone().webp({ quality: 74 }).toFile(`public/media/${out}.webp`);
  const b = await img.clone().flatten({ background: '#fff' }).jpeg({ quality: 78, mozjpeg: true }).toFile(`public/media/${out}.jpg`);
  console.log(out, `${a.width}x${a.height}`, Math.round(a.size / 1024) + 'kB webp', Math.round(b.size / 1024) + 'kB jpg');
}
