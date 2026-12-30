// Apre Chromium con Playwright. Playwright non è tra le dipendenze del sito (serve solo per le anteprime):
// si usa quello installato nel sistema, oppure «npm install --no-save playwright && npx playwright install chromium».
import { createRequire } from 'node:module';

export async function apriBrowser() {
  let playwright;
  try {
    playwright = createRequire(import.meta.url)('playwright');
  } catch {
    console.error('Playwright non trovato. Per le anteprime: npm install --no-save playwright && npx playwright install chromium');
    process.exit(2);
  }
  return playwright.chromium.launch();
}
