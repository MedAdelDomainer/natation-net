// Espaces insécables françaises, appliquées au texte des pages après le build (balises, scripts et styles exclus).
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const N = '\u00a0';
const fix = (t) => t
  .replace(/ ([:;?!»])/g, `${N}$1`).replace(/« /g, `«${N}`)
  .replace(/(\d) (?=(?:m|km|cm|mm|s|min|°C|ans|kilomètres?|mètres?|longueurs|semaines|nages)(?![\wàâéèêîôûç]))/g, `$1${N}`)
  .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${N}`);
export default () => ({
  name: 'typo-fr',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const root = fileURLToPath(dir);
      for (const f of await readdir(root, { recursive: true })) {
        if (!f.endsWith('.html')) continue;
        const s = await readFile(root + f, 'utf8');
        const out = s.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>)/).map((p, i) => (i % 2 ? p : fix(p))).join('');
        await writeFile(root + f, out);
      }
    },
  },
});
