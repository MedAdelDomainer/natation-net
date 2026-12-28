import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE, RUBRIQUES } from '../config';
export async function GET() {
  const all = (await Promise.all(Object.keys(RUBRIQUES).map((r) => getCollection(r)))).flat();
  return rss({
    title: SITE.name, description: SITE.description, site: SITE.url, customData: '<language>fr-fr</language>',
    items: all.sort((a, b) => +b.data.date - +a.data.date).slice(0, 40).map((e) => ({
      title: e.data.title, description: e.data.description, pubDate: e.data.date, link: `/${e.collection}/${e.id}/`,
    })),
  });
}
