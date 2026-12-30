import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articoli = defineCollection({
  loader: glob({
    pattern: '*/index.mdx',
    base: './src/content/articoli',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: z.object({
    titolo: z.string().max(90),
    sottotitolo: z.string().max(220),
    percorso: z.enum(['fondamenta', 'linguaggio', 'valutazione', 'pratica', 'regole']),
    ordine: z.number().int().positive(),
    livello: z.enum(['base', 'intermedio', 'avanzato']),
    data: z.coerce.date(),
    inBreve: z.array(z.string()).min(3).max(4),
    prerequisiti: z.array(z.string()).default([]),
    concetti: z.array(z.string()).default([]),
    fonti: z
      .array(z.object({ testo: z.string(), url: z.string().url().optional() }))
      .min(1),
    bozza: z.boolean().default(false),
  }),
});

const glossario = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/glossario' }),
  schema: z.object({
    categoria: z.string(),
    titolo: z.string(),
    descrizione: z.string(),
    voci: z.array(
      z.object({
        id: z.string().regex(/^[a-z0-9-]+$/),
        termine: z.string(),
        inglese: z.string().optional(),
        definizione: z.string(),
        esempio: z.string().optional(),
        articolo: z.string().optional(),
      }),
    ),
  }),
});

export const collections = { articoli, glossario };
