# IA semplice

Intelligenza artificiale per la clinica e la sanità pubblica: articoli brevi e illustrati, in italiano, per medici, professionisti sanitari e studenti.

Il sito è statico, costruito con [Astro](https://astro.build). Gli articoli sono file MDX, gli schemi sono SVG o componenti HTML che seguono un unico sistema grafico (tema chiaro e scuro).

## Struttura

| Percorso | Contenuto |
|---|---|
| `src/content/articoli/<id>/` | un articolo: `index.mdx`, `copertina.svg`, un file SVG per ogni disegno |
| `src/components/` | componenti per gli schemi (`Figura`, `Flusso`, `Confronto`, `Tabella`, `Nota`, `Formula`), prove interattive (`EsploraPrevalenza`, `EsploraTemperatura`, `ProvaPrompt`) e parti del sito |
| `src/styles/` | `tokens.css` (colori e caratteri), `schemi.css` (classi degli schemi), `base.css` (pagine) |
| `src/pages/` | pagina iniziale, archivio, percorsi, ricerca, informazioni, crediti e note legali, dati personali e cookie, feed RSS |
| `src/lib/crediti.ts` | autore, contatto per le segnalazioni e licenza dei contenuti |
| `scripts/` | controlli per chi scrive |
| `docs/guida-redazionale.md` | come si scrive un articolo e come si disegna uno schema |
| `docs/punti-da-controllare.md` | ciò che la revisione non ha potuto verificare fino in fondo, articolo per articolo |

## Contenuti

34 articoli in sei percorsi di lettura (fondamenti di IA, modelli linguistici, valutazione e validazione, clinica e sanità pubblica, rischi e normativa, prompt engineering). Ogni articolo ha da tre a cinque disegni originali e un elenco di fonti verificate.

## Lavorare al sito

```bash
npm install
npm run dev        # http://localhost:4321/ia_semplice/
npm run build      # genera dist/ e l'indice per la ricerca
```

Per aggiungere un articolo: creare la cartella in `src/content/articoli/`, seguire la [guida redazionale](docs/guida-redazionale.md) e usare come modello `src/content/articoli/matrice-di-confusione/`.

```bash
node scripts/controlla.mjs <id>        # intestazione, struttura, regole degli SVG, collegamenti
node scripts/rendi-figure.mjs <id>     # anteprima PNG degli schemi e difetti misurabili
node scripts/verifica-fonti.mjs <id>   # confronto delle fonti con il registro dei DOI
node scripts/schermata.mjs /articoli/<id>/ [--telefono] [--scuro]
```

Le anteprime (`anteprime/`) richiedono Playwright con Chromium, che non è tra le dipendenze del sito:
`npm install --no-save playwright && npx playwright install chromium`.

## Pubblicazione

Il file `.github/workflows/pubblica.yml` costruisce il sito e lo pubblica su GitHub Pages a ogni modifica del ramo `main`. Va attivato una volta in *Settings → Pages → Source: GitHub Actions*.

Con le impostazioni predefinite il sito risponde a `https://fraba94.github.io/ia_semplice/`. Per un dominio proprio basta definire nel repository le variabili `SITO_URL` (per esempio `https://www.esempio.it`) e `SITO_BASE` (`/`).

## Licenza

Codice con licenza MIT (vedi `LICENSE`). Testi e schemi: © fraba94, licenza CC BY 4.0 (vedi `LICENSE-CONTENUTI.md`).
