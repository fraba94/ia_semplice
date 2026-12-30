import { getCollection, type CollectionEntry } from 'astro:content';
import { PERCORSI } from './sito';

export type Articolo = CollectionEntry<'articoli'>;

const copertine = import.meta.glob<string>('../content/articoli/*/copertina.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
});

/** Copertina SVG dell'articolo, se c'è. */
export function copertina(id: string): string | undefined {
  return copertine[`../content/articoli/${id}/copertina.svg`];
}

/** Tutti gli articoli pubblicati, nell'ordine dei percorsi. */
export async function articoliOrdinati(): Promise<Articolo[]> {
  const tutti = await getCollection('articoli', ({ data }) => !data.bozza);
  const posto = (a: Articolo) => PERCORSI.findIndex((p) => p.id === a.data.percorso) * 1000 + a.data.ordine;
  return tutti.sort((a, b) => posto(a) - posto(b));
}

export function minutiDiLettura(a: Articolo): number {
  const testo = (a.body ?? '').replace(/<[^>]+>/g, ' ').replace(/^import .*$/gm, '');
  const parole = testo.split(/\s+/).filter(Boolean).length;
  return Math.max(3, Math.round(parole / 200));
}

/** Voci del glossario, in un unico elenco. */
export async function vociGlossario() {
  const categorie = (await getCollection('glossario')).sort((a, b) => a.data.categoria.localeCompare(b.data.categoria));
  return categorie.flatMap((c) => c.data.voci.map((v) => ({ ...v, categoria: c.data.categoria, categoriaTitolo: c.data.titolo })));
}
