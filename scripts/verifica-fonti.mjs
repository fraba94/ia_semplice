#!/usr/bin/env node
// Per ogni fonte dell'articolo con un DOI chiede al registro dei DOI titolo, autori, rivista e anno,
// così si può confrontare la citazione scritta con quella vera. Per gli altri indirizzi controlla che rispondano.
// Uso: node scripts/verifica-fonti.mjs <articolo>
import { readFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import * as yaml from 'js-yaml';

const id = process.argv[2];
if (!id) { console.error('Uso: node scripts/verifica-fonti.mjs <articolo>'); process.exit(2); }
const file = join(resolve(import.meta.dirname, '..'), 'src/content/articoli', id, 'index.mdx');
const d = yaml.load(readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---/)[1]);
let problemi = 0, daRiprovare = 0;
for (const [i, f] of (d.fonti ?? []).entries()) {
  console.log(`\n[${i + 1}] ${f.testo}`);
  if (!f.url) { console.log('    (senza indirizzo: va bene per libri e documenti non in rete)'); continue; }
  const doi = f.url.match(/doi\.org\/(10\.\S+)$/)?.[1];
  try {
    if (doi) {
      let r;
      for (const attesa of [0, 6, 15, 30]) {
        if (attesa) await new Promise((ok) => setTimeout(ok, attesa * 1000));
        r = await fetch(`https://doi.org/${doi}`, { headers: { Accept: 'application/vnd.citationstyles.csl+json' }, signal: AbortSignal.timeout(20000) });
        if (r.status !== 429) break;
      }
      if (r.status === 429) { console.log(`    DA RIPROVARE: il registro dei DOI è sovraccarico (429). Non è un errore della citazione: rilanciare tra qualche minuto o confrontare con PubMed.`); daRiprovare++; continue; }
      if (!r.ok || !(r.headers.get('content-type') ?? '').includes('json')) {
        const e = await fetch(`https://doi.org/api/handles/${doi}`, { signal: AbortSignal.timeout(20000) }).catch(() => null);
        if (e?.ok) { console.log(`    il DOI ${doi} esiste ma il registro non ne dà i metadati: confrontare la citazione con PubMed o con la pagina dell'editore.`); daRiprovare++; continue; }
        console.log(`    PROBLEMA il DOI ${doi} non esiste (${r.status})`); problemi++; continue;
      }
      const c = await r.json();
      const autori = (c.author ?? []).slice(0, 3).map((a) => a.family ?? a.name).join(', ') + ((c.author ?? []).length > 3 ? ' et al.' : '');
      const anno = c.issued?.['date-parts']?.[0]?.[0] ?? c.published?.['date-parts']?.[0]?.[0] ?? '?';
      console.log(`    registro DOI → ${autori}. ${Array.isArray(c.title) ? c.title[0] : c.title}. ${c['container-title'] ?? c.publisher ?? ''} ${anno};${c.volume ?? ''}:${c.page ?? c['article-number'] ?? ''}`);
    } else {
      const r = await fetch(f.url, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(20000), headers: { 'User-Agent': 'Mozilla/5.0 (controllo-collegamenti)' } });
      console.log(`    ${r.ok || [401, 403, 202].includes(r.status) ? 'risponde' : 'PROBLEMA non risponde'} (${r.status}) ${f.url}`);
      if (!(r.ok || [401, 403, 202].includes(r.status))) problemi++;
    }
  } catch (e) {
    console.log(`    non verificabile da qui (${e.name}): ${f.url}`);
  }
}
console.log(problemi ? `\n${problemi} fonti da correggere.` : '\nConfrontare a occhio ogni citazione con la riga «registro DOI».');
if (daRiprovare) console.log(`${daRiprovare} fonti non confrontate con il registro: vanno verificate in altro modo.`);
process.exit(problemi ? 1 : 0);
