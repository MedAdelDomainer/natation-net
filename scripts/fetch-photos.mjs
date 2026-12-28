// Télécharge les photos libres (Pexels) au moment du build et crée les formats web.
// Si une photo est injoignable, la page utilise directement le CDN de Pexels : le build n'échoue jamais.
import { readFile, mkdir, access } from 'node:fs/promises';
import sharp from 'sharp';

const photos = JSON.parse(await readFile(new URL('../src/data/photos.json', import.meta.url)));
const out = new URL('../public/photos/', import.meta.url).pathname;
await mkdir(out, { recursive: true });
const exists = (p) => access(p).then(() => true, () => false);

await Promise.all(Object.entries(photos).map(async ([name, { id }]) => {
  if (await exists(`${out}${name}-og.jpg`)) return;
  try {
    const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1920`;
    const res = await fetch(url, { signal: AbortSignal.timeout(30000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    for (const w of [480, 960, 1600]) {
      await sharp(buf).resize({ width: w, withoutEnlargement: true }).webp({ quality: 76 }).toFile(`${out}${name}-${w}.webp`);
    }
    await sharp(buf).resize(1200, 630, { fit: 'cover', position: 'attention' }).jpeg({ quality: 80 }).toFile(`${out}${name}-og.jpg`);
    console.log(`photo ${name} : ok`);
  } catch (e) {
    console.warn(`photo ${name} : ${e.message}, repli sur le CDN Pexels`);
  }
}));
