#!/usr/bin/env node
// Disegna gli SVG di un articolo come li mostrerà il sito, salva i PNG in anteprime/<articolo>/
// e segnala i difetti che si possono misurare: testo fuori dal riquadro, testi sovrapposti, testo troppo piccolo.
// Uso: node scripts/rendi-figure.mjs <articolo> [nome-figura] [--scuro]
import { readFileSync, writeFileSync, rmSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, join, basename } from 'node:path';
import { pathToFileURL } from 'node:url';
import { apriBrowser } from './lib/browser.mjs';

const arg = process.argv.slice(2);
const scuro = arg.includes('--scuro');
const [articolo, soloFigura] = arg.filter((a) => !a.startsWith('--'));
if (!articolo) {
  console.error('Uso: node scripts/rendi-figure.mjs <articolo> [nome-figura] [--scuro]');
  process.exit(2);
}
const radice = resolve(import.meta.dirname, '..');
const cartella = existsSync(articolo) ? resolve(articolo) : join(radice, 'src/content/articoli', articolo);
if (!existsSync(cartella)) {
  console.error(`Cartella non trovata: ${cartella}`);
  process.exit(2);
}
const file = readdirSync(cartella).filter((f) => f.endsWith('.svg') && (!soloFigura || basename(f, '.svg') === soloFigura)).sort();
const uscita = join(radice, 'anteprime', basename(cartella));
mkdirSync(uscita, { recursive: true });

const css = (p) => `<link rel="stylesheet" href="${pathToFileURL(join(radice, p))}">`;
const punte = readFileSync(join(radice, 'src/components/punte.svg'), 'utf8');
const pagina = (svg, larghezza) => `<!doctype html><html lang="it"${scuro ? ' data-tema="scuro"' : ''}><head><meta charset="utf-8">
${css('node_modules/@fontsource-variable/inter/index.css')}
${css('node_modules/@fontsource/ibm-plex-mono/400.css')}${css('node_modules/@fontsource/ibm-plex-mono/500.css')}
${css('src/styles/tokens.css')}${css('src/styles/schemi.css')}
<style>body{margin:0;background:var(--carta);padding:24px}#tela{width:${larghezza}px;background:var(--superficie);border:1px solid var(--linea);border-radius:6px;padding:${larghezza > 400 ? 20 : 0}px;box-sizing:content-box}</style>
</head><body>${punte}<div id="tela">${svg}</div></body></html>`;

const browser = await apriBrowser();
const scheda = await browser.newPage({ viewport: { width: 860, height: 700 }, deviceScaleFactor: 1 });
let avvisi = 0;
for (const f of file) {
  const svg = readFileSync(join(cartella, f), 'utf8');
  const copertina = f === 'copertina.svg';
  const html = join(uscita, '.pagina.html');
  writeFileSync(html, pagina(svg, copertina ? 320 : 760));
  await scheda.goto(pathToFileURL(html).href, { waitUntil: 'load' });
  await scheda.evaluate(() => document.fonts.ready);
  const problemi = await scheda.evaluate(() => {
    const out = [];
    const svg = document.querySelector('#tela svg');
    if (!svg) return ['non contiene un elemento <svg>'];
    const cornice = svg.getBoundingClientRect();
    const r = (e) => e.getBoundingClientRect();
    const testi = [...svg.querySelectorAll('text')].map((e) => ({ e, b: r(e), s: e.textContent.trim().replace(/\s+/g, ' ').slice(0, 40) })).filter((t) => t.s);
    const forme = [...svg.querySelectorAll('rect, circle, ellipse')]
      .filter((e) => /(^|\s)(box|pieno|sfondo)/.test(e.getAttribute('class') ?? ''))
      .map((e) => ({ e, b: r(e) }));
    for (const t of testi) {
      const px = parseFloat(getComputedStyle(t.e).fontSize);
      if (px < 12) out.push(`«${t.s}»: carattere di ${px} px, il minimo è 12`);
      const fuori = Math.max(cornice.left - t.b.left, t.b.right - cornice.right, cornice.top - t.b.top, t.b.bottom - cornice.bottom);
      if (fuori > 1) out.push(`«${t.s}»: esce dal disegno di ${Math.round(fuori)} px`);
      const cx = (t.b.left + t.b.right) / 2, cy = (t.b.top + t.b.bottom) / 2;
      const dentro = forme.filter((f) => cx > f.b.left && cx < f.b.right && cy > f.b.top && cy < f.b.bottom).sort((a, b) => a.b.width * a.b.height - b.b.width * b.b.height)[0];
      if (dentro) {
        const sporge = Math.max(dentro.b.left - t.b.left, t.b.right - dentro.b.right);
        if (sporge > 0.5) out.push(`«${t.s}»: esce dal riquadro di ${Math.ceil(sporge)} px per lato (testo largo ${Math.round(t.b.width)}, riquadro ${Math.round(dentro.b.width)})`);
        else if (sporge > -6 && dentro.b.width > 40) out.push(`«${t.s}»: tocca quasi il bordo del riquadro (margine ${Math.round(-sporge)} px, ne servono almeno 6)`);
      }
    }
    for (let i = 0; i < testi.length; i++)
      for (let j = i + 1; j < testi.length; j++) {
        const a = testi[i].b, b = testi[j].b;
        const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (ox > 2 && oy > Math.min(a.height, b.height) * 0.3) out.push(`«${testi[i].s}» e «${testi[j].s}» si sovrappongono`);
      }
    return out;
  });
  const png = join(uscita, basename(f, '.svg') + (scuro ? '-scuro' : '') + '.png');
  await scheda.locator('#tela').screenshot({ path: png });
  console.log(`${f} → ${png.replace(radice + '/', '')}`);
  for (const p of problemi) console.log(`  ATTENZIONE ${p}`);
  avvisi += problemi.length;
}
await browser.close();
rmSync(join(uscita, '.pagina.html'), { force: true });
console.log(avvisi ? `\n${avvisi} avvisi: correggere e rilanciare.` : '\nNessun difetto misurabile. Guardare comunque i PNG.');
process.exit(avvisi ? 1 : 0);
