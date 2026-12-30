import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const articoli = (await getCollection('articoli', ({ data }) => !data.bozza)).sort((a, b) => b.data.data - a.data.data);
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return rss({
    title: 'IA semplice',
    description: "L'intelligenza artificiale in medicina, spiegata semplice.",
    site: new URL(base + '/', context.site),
    items: articoli.map((a) => ({
      title: a.data.titolo,
      description: a.data.sottotitolo,
      pubDate: a.data.data,
      link: `${base}/articoli/${a.id}/`,
    })),
    customData: '<language>it-it</language>',
  });
}
