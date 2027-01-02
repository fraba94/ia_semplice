import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITO } from '../lib/sito';
import { CREDITI } from '../lib/crediti';

export async function GET(context) {
  const articoli = (await getCollection('articoli', ({ data }) => !data.bozza)).sort((a, b) => b.data.data - a.data.data);
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return rss({
    title: SITO.nome,
    description: SITO.motto,
    customData: `<language>it</language><copyright>© ${CREDITI.autore}. Testi e schemi con licenza ${CREDITI.licenza.sigla}.</copyright>`,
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
