#!/usr/bin/env node
// Fotografa una pagina del sito dal server di sviluppo (npm run dev) e salva il PNG in anteprime/pagine/.
// Uso: node scripts/schermata.mjs /articoli/rag/ [--telefono] [--scuro] [--alta]
import { apriBrowser } from './lib/browser.mjs';
import { mkdirSync } from 'node:fs';

const arg = process.argv.slice(2);
const percorso = arg.find((a) => !a.startsWith('--')) ?? '/';
const telefono = arg.includes('--telefono');
const scuro = arg.includes('--scuro');
const base = (process.env.SITO_BASE ?? '/ia_semplice').replace(/\/$/, '');
const origine = process.env.SITO_DEV ?? 'http://localhost:4321';

const browser = await apriBrowser();
const pagina = await browser.newPage({
  viewport: telefono ? { width: 390, height: 844 } : { width: 1280, height: 900 },
  deviceScaleFactor: arg.includes('--alta') ? 2 : 1,
});
if (scuro) await pagina.addInitScript(() => localStorage.setItem('tema', 'scuro'));
const errori = [];
pagina.on('pageerror', (e) => errori.push(String(e)));
const risposta = await pagina.goto(origine + base + percorso, { waitUntil: 'networkidle' });
if (!risposta || !risposta.ok()) {
  console.error(`La pagina ${percorso} ha risposto ${risposta?.status()}. Il server di sviluppo è acceso? L'articolo supera «npm run controlla»?`);
  await browser.close();
  process.exit(1);
}
await pagina.evaluate(() => document.fonts.ready);
const sbordo = await pagina.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
mkdirSync('anteprime/pagine', { recursive: true });
const nome = (percorso.replace(/^\/|\/$/g, '').replace(/\//g, '_') || 'home') + (telefono ? '-telefono' : '') + (scuro ? '-scuro' : '');
const file = `anteprime/pagine/${nome}.png`;
await pagina.screenshot({ path: file, fullPage: true });
await browser.close();
console.log(file);
if (sbordo > 1) console.log(`ATTENZIONE: la pagina è più larga dello schermo di ${sbordo} px (scorrimento orizzontale).`);
for (const e of errori) console.log('ERRORE nella pagina:', e);
