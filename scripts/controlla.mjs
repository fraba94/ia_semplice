#!/usr/bin/env node
// Controlla uno o più articoli: intestazione, struttura del testo, regole degli schemi SVG, collegamenti.
// Uso: node scripts/controlla.mjs <articolo> [altri…]   oppure   node scripts/controlla.mjs --tutti
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import * as yaml from 'js-yaml';

const radice = resolve(import.meta.dirname, '..');
const dirArticoli = join(radice, 'src/content/articoli');
const arg = process.argv.slice(2);
const esistenti = readdirSync(dirArticoli).filter((d) => existsSync(join(dirArticoli, d, 'index.mdx')));
const piano = existsSync(join(radice, 'scripts/piano.json')) ? JSON.parse(readFileSync(join(radice, 'scripts/piano.json'), 'utf8')) : [];
const slugNoti = new Set([...esistenti, ...piano.map((p) => p.id)]);
const elenco = arg.includes('--tutti') ? esistenti : arg.filter((a) => !a.startsWith('--'));
if (!elenco.length) {
  console.error('Uso: node scripts/controlla.mjs <articolo> [altri…] | --tutti');
  process.exit(2);
}

// classi ammesse negli SVG: quelle definite in schemi.css
const cssSchemi = readFileSync(join(radice, 'src/styles/schemi.css'), 'utf8');
const classiAmmesse = new Set(['schema', ...[...cssSchemi.matchAll(/\.schema \.([a-z0-9-]+)/g)].map((m) => m[1])]);
const punteAmmesse = new Set(['freccia', 'freccia-tenue', 'freccia-blu', 'freccia-viola', 'freccia-verde', 'freccia-ambra', 'freccia-rosso']);

// Toglie dal testo i componenti (<Figura … />, <Tabella … />) lasciando il contenuto di quelli con chiusura (<Nota>…</Nota>).
// Segue virgolette e graffe, perché gli attributi possono contenere «>» e «/>».
function senzaComponenti(t) {
  let out = '', i = 0;
  while (i < t.length) {
    if (t[i] === '<' && /[A-Z]/.test(t[i + 1] ?? '')) {
      let j = i + 1, graffe = 0, virgolette = null, chiuso = false;
      for (; j < t.length; j++) {
        const c = t[j];
        if (virgolette) { if (c === '\\') j++; else if (c === virgolette) virgolette = null; continue; }
        if (c === '"' || c === "'" || c === '`') { virgolette = c; continue; }
        if (c === '{') graffe++;
        else if (c === '}') graffe--;
        else if (c === '>' && graffe === 0) { chiuso = true; break; }
      }
      if (chiuso) { out += ' '; i = j + 1; continue; }
    }
    out += t[i++];
  }
  return out;
}

// voci del glossario
const dirGlossario = join(radice, 'src/content/glossario');
const idVoci = new Set(
  readdirSync(dirGlossario).filter((f) => f.endsWith('.yaml')).flatMap((f) => (yaml.load(readFileSync(join(dirGlossario, f), 'utf8'))?.voci ?? []).map((v) => v.id)),
);

const PERCORSI = ['fondamenta', 'linguaggio', 'valutazione', 'pratica', 'regole'];
let totErrori = 0;

for (const id of elenco) {
  const errori = [];
  const avvisi = [];
  const cartella = join(dirArticoli, id);
  const fileMdx = join(cartella, 'index.mdx');
  console.log(`\n== ${id}`);
  if (!existsSync(fileMdx)) {
    console.log('  ERRORE manca index.mdx');
    totErrori++;
    continue;
  }
  const grezzo = readFileSync(fileMdx, 'utf8');
  const m = grezzo.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) {
    console.log('  ERRORE intestazione (frontmatter) assente o non chiusa da ---');
    totErrori++;
    continue;
  }
  let d = {};
  try { d = yaml.load(m[1]) ?? {}; } catch (e) { errori.push(`intestazione YAML non valida: ${e.message.split('\n')[0]}`); }
  const corpo = m[2];

  // ---- intestazione
  const testo = (k, max) => {
    if (typeof d[k] !== 'string' || !d[k].trim()) errori.push(`«${k}» manca`);
    else if (d[k].length > max) errori.push(`«${k}» è lungo ${d[k].length} caratteri, il massimo è ${max}`);
  };
  testo('titolo', 90);
  testo('sottotitolo', 220);
  if (!PERCORSI.includes(d.percorso)) errori.push(`«percorso» deve essere uno tra: ${PERCORSI.join(', ')}`);
  if (!Number.isInteger(d.ordine) || d.ordine < 1) errori.push('«ordine» deve essere un numero intero');
  if (!['base', 'intermedio', 'avanzato'].includes(d.livello)) errori.push('«livello» deve essere base, intermedio o avanzato');
  if (!d.data) errori.push('«data» manca');
  if (!Array.isArray(d.inBreve) || d.inBreve.length < 3 || d.inBreve.length > 4) errori.push('«inBreve» deve avere 3 o 4 punti');
  else for (const p of d.inBreve) if (p.length > 230) avvisi.push(`punto di «inBreve» lungo ${p.length} caratteri: accorciare sotto 230`);
  if (!Array.isArray(d.fonti) || d.fonti.length < 1) errori.push('«fonti» deve avere almeno una voce');
  else for (const f of d.fonti) {
    if (!f?.testo) errori.push('una fonte non ha «testo»');
    if (f?.url && !/^https?:\/\/\S+$/.test(f.url)) errori.push(`url della fonte non valido: ${f.url}`);
  }
  for (const k of Object.keys(d)) if (!['titolo', 'sottotitolo', 'percorso', 'ordine', 'livello', 'data', 'inBreve', 'prerequisiti', 'concetti', 'fonti', 'bozza'].includes(k)) errori.push(`campo sconosciuto nell'intestazione: «${k}»`);
  for (const p of d.prerequisiti ?? []) if (!slugNoti.has(p)) errori.push(`prerequisito sconosciuto: ${p}`);
  for (const c of d.concetti ?? []) if (!idVoci.has(c)) errori.push(`voce di glossario sconosciuta in «concetti»: ${c}`);
  const previsto = piano.find((p) => p.id === id);
  if (previsto && (previsto.percorso !== d.percorso || previsto.ordine !== d.ordine)) errori.push(`percorso e ordine devono essere ${previsto.percorso} / ${previsto.ordine} (vedi scripts/piano.json)`);

  // ---- testo
  const importati = [...corpo.matchAll(/^import\s+(\w+)\s+from\s+'\.\/([\w-]+\.svg)\?raw';?\s*$/gm)].map((x) => ({ nome: x[1], file: x[2] }));
  for (const riga of corpo.match(/^import .*$/gm) ?? []) if (!/^import\s+\w+\s+from\s+'\.\/[\w-]+\.svg\?raw';?\s*$/.test(riga)) errori.push(`import non ammesso: ${riga.trim()} (i componenti sono già disponibili, si importano solo gli SVG con ?raw)`);
  const svgInCartella = readdirSync(cartella).filter((f) => f.endsWith('.svg'));
  for (const i of importati) {
    if (!svgInCartella.includes(i.file)) errori.push(`importato ${i.file}, che non esiste`);
    if (!new RegExp(`svg=\\{${i.nome}\\}`).test(corpo)) avvisi.push(`${i.file} è importato ma non usato in una <Figura>`);
  }
  for (const f of svgInCartella) if (f !== 'copertina.svg' && !importati.some((i) => i.file === f)) avvisi.push(`${f} è nella cartella ma non compare nell'articolo`);
  if (!svgInCartella.includes('copertina.svg')) errori.push('manca copertina.svg');
  const nFigure = (corpo.match(/<Figura\b/g) ?? []).length;
  const nSchemi = nFigure + (corpo.match(/<(Flusso|Confronto|Tabella)\b/g) ?? []).length;
  if (nFigure < 2) errori.push(`servono almeno 2 disegni SVG (<Figura>), ce ne sono ${nFigure}`);
  if (nSchemi < 4) errori.push(`servono almeno 4 schemi tra Figura, Flusso, Confronto e Tabella, ce ne sono ${nSchemi}`);
  for (const t of corpo.matchAll(/<([A-Z]\w*)\b/g)) if (!['Figura', 'Flusso', 'Confronto', 'Tabella', 'Nota', 'Formula'].includes(t[1])) errori.push(`componente sconosciuto: <${t[1]}>`);
  for (const f of corpo.matchAll(/<Figura\b[^>]*?>/gs)) if (!/didascalia=/.test(f[0])) errori.push('una <Figura> non ha la didascalia');
  const h2 = [...corpo.matchAll(/^## (.+)$/gm)].map((x) => x[1].trim());
  if (h2.length < 3) errori.push('servono almeno 3 sezioni (titoli ##)');
  if (h2.at(-1) !== 'In sintesi') errori.push('l\'ultima sezione deve intitolarsi «In sintesi»');
  if (/^# /m.test(corpo)) errori.push('niente titoli di primo livello (#) nel testo: il titolo viene dall\'intestazione');
  const prosa = senzaComponenti(corpo.replace(/^import .*$/gm, '')).replace(/<\/?[A-Za-z][^>]*>/g, ' ');
  const parole = prosa.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  if (parole < 700) errori.push(`il testo ha ${parole} parole: il minimo è 700`);
  else if (parole > 1900) avvisi.push(`il testo ha ${parole} parole: oltre 1.900 conviene tagliare`);
  for (const l of corpo.matchAll(/\]\((\/[^)\s]*)\)/g)) {
    const a = l[1].match(/^\/articoli\/([\w-]+)\/(#[\w-]+)?$/);
    const g = l[1].match(/^\/glossario\/(#([\w-]+))?$/);
    if (a) { if (!slugNoti.has(a[1])) errori.push(`collegamento a un articolo che non esiste: ${l[1]}`); }
    else if (g) { if (g[2] && !idVoci.has(g[2])) errori.push(`collegamento a una voce di glossario che non esiste: ${l[1]}`); }
    else if (!/^\/(percorsi|informazioni|articoli)\/(#[\w-]+)?$/.test(l[1])) errori.push(`collegamento interno non riconosciuto: ${l[1]} (forma: /articoli/<id>/ o /glossario/#<voce>)`);
  }
  if (/[^!]\[[^\]]+\]\((?!https?:|\/|#)/.test(corpo)) avvisi.push('c\'è un collegamento relativo: usare /articoli/<id>/ oppure un indirizzo completo');
  if (/ — | – /.test(prosa)) avvisi.push('ci sono trattini lunghi usati come inciso: preferire virgole, due punti o parentesi');
  if (/\b(rivoluzion\w+|straordinari\w+|incredibil\w+|game.?changer)\b/i.test(prosa)) avvisi.push('tono: evitare parole enfatiche (rivoluzionario, straordinario, incredibile…)');

  // ---- SVG
  const idVisti = new Map();
  for (const f of svgInCartella) {
    const s = readFileSync(join(cartella, f), 'utf8');
    const E = (msg) => errori.push(`${f}: ${msg}`);
    const radiceSvg = s.match(/<svg\b[^>]*>/)?.[0];
    if (!radiceSvg) { E('non è un SVG'); continue; }
    const copertina = f === 'copertina.svg';
    if (!/class="[^"]*\bschema\b/.test(radiceSvg)) E('la radice <svg> deve avere class="schema"');
    const vb = radiceSvg.match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/);
    if (!vb) E('manca viewBox="0 0 L A"');
    else if (copertina && (vb[1] !== '320' || vb[2] !== '200')) E('la copertina deve avere viewBox="0 0 320 200"');
    else if (!copertina && vb[1] !== '760') E(`la larghezza del viewBox deve essere 760 (è ${vb[1]})`);
    else if (!copertina && (+vb[2] < 120 || +vb[2] > 640)) E(`altezza del viewBox ${vb[2]}: deve stare tra 120 e 640`);
    if (/\s(width|height)="/.test(radiceSvg)) E('togliere width e height dalla radice <svg>');
    if (/<style|<script|<image|<foreignObject|\sstyle="/.test(s)) E('niente <style>, <script>, <image>, <foreignObject> né attributi style');
    for (const c of s.matchAll(/\s(fill|stroke|font-family|font-size|font-weight|color|stop-color)="([^"]*)"/g)) if (!(['fill', 'stroke'].includes(c[1]) && c[2] === 'none')) E(`attributo ${c[1]}="${c[2]}" non ammesso: colori e caratteri si danno solo con le classi`);
    for (const c of s.matchAll(/class="([^"]*)"/g)) for (const k of c[1].split(/\s+/).filter(Boolean)) if (!classiAmmesse.has(k)) E(`classe sconosciuta: «${k}»`);
    for (const p of s.matchAll(/marker-(?:start|end|mid)="url\(#([^)]+)\)"/g)) if (!punteAmmesse.has(p[1])) E(`punta di freccia sconosciuta: #${p[1]}`);
    if (/<marker|<linearGradient|<radialGradient|<filter/.test(s)) E('niente <marker>, sfumature o filtri: le punte di freccia sono già definite dal sito');
    if (/<text\b[^>]*\btransform=/.test(s) && /rotate/.test(s)) avvisi.push(`${f}: c'è testo ruotato, di solito si legge male`);
    if (copertina) {
      if (!/aria-hidden="true"/.test(radiceSvg)) E('la copertina deve avere aria-hidden="true"');
      if (/\sid="/.test(s)) E('la copertina non deve contenere attributi id');
      if (/<text\b/.test(s)) E('la copertina non deve contenere testo');
    } else {
      if (!/role="img"/.test(radiceSvg) || !/aria-labelledby="/.test(radiceSvg)) E('la radice deve avere role="img" e aria-labelledby');
      if (!/<title\b[^>]*id="/.test(s) || !/<desc\b[^>]*id="/.test(s)) E('servono <title id> e <desc id> che descrivono lo schema a chi non lo vede');
      for (const i of s.matchAll(/\sid="([^"]+)"/g)) {
        if (idVisti.has(i[1])) E(`id «${i[1]}» già usato in ${idVisti.get(i[1])}: gli id devono essere unici nell'articolo`);
        idVisti.set(i[1], f);
        if (punteAmmesse.has(i[1]) || i[1].length < 4) E(`id «${i[1]}» troppo generico: usare un prefisso proprio della figura`);
      }
      const nTesti = (s.match(/<text\b/g) ?? []).length;
      if (nTesti > 60) avvisi.push(`${f}: ${nTesti} elementi di testo, lo schema rischia di essere affollato`);
    }
  }

  for (const e of errori) console.log(`  ERRORE ${e}`);
  for (const a of avvisi) console.log(`  avviso ${a}`);
  if (!errori.length && !avvisi.length) console.log('  a posto');
  console.log(`  (${parole} parole, ${nFigure} disegni SVG, ${nSchemi} schemi in tutto)`);
  totErrori += errori.length;
}
console.log(totErrori ? `\n${totErrori} errori.` : '\nNessun errore.');
process.exit(totErrori ? 1 : 0);
