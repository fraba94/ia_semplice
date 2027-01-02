# Guida redazionale di IA semplice

Come si scrive un articolo e come si disegna uno schema. Vale per chiunque contribuisca, persone e agenti.
L'articolo modello è [`src/content/articoli/matrice-di-confusione/`](../src/content/articoli/matrice-di-confusione/): prima di scrivere conviene leggerlo tutto, SVG compresi.

## 1. Che cos'è il sito

Spiegazioni brevi e illustrate dell'intelligenza artificiale in medicina e in sanità pubblica, in italiano.
Chi legge è un medico, un professionista sanitario o uno studente: conosce bene la clinica e l'epidemiologia, poco o nulla l'informatica. È una persona intelligente e occupata.

Ogni articolo spiega **un solo concetto**, si legge in 6–9 minuti e sta in piedi da solo. Gli schemi portano metà della spiegazione: non sono decorazioni.

## 2. Un articolo, una cartella

```
src/content/articoli/<id>/
  index.mdx        testo
  copertina.svg    miniatura per le schede (320 × 200, senza testo)
  <nome>.svg       un file per ogni disegno
```

L'`id` è il nome della cartella e diventa l'indirizzo: `/articoli/<id>/`.

### Intestazione

```yaml
---
titolo: "Calibrazione dei modelli predittivi" # massimo 70 caratteri, senza punto finale
sottotitolo: "Una o due frasi: di che cosa tratta e perché interessa la pratica."   # massimo 220 caratteri
percorso: valutazione                         # fondamenta | linguaggio | valutazione | pratica | regole | prompting
ordine: 1                                     # posizione nel percorso
livello: base                                 # base | intermedio | avanzato
data: 2026-12-29
inBreve:                                      # 3 o 4 frasi complete: l'articolo in mezzo minuto
  - "…"
prerequisiti: [rete-neurale]                  # id di articoli da leggere prima (anche nessuno)
fonti:
  - testo: "Autori. Titolo. Rivista. Anno;volume:pagine."
    url: "https://doi.org/…"
---
```

In `inBreve` e nelle didascalie si può usare `<em>` e `<strong>`; nient'altro.

### Struttura del testo

1. **Attacco** (2–3 paragrafi, senza titolo): una situazione concreta, clinica o di sanità pubblica, che fa nascere la domanda. Mai una definizione da dizionario, mai «negli ultimi anni l'IA…».
2. **3–5 sezioni** (`## Titolo`), ciascuna con un'idea e di solito uno schema. Titoli brevi, che dicono qualcosa («Il peso della prevalenza», non «Considerazioni»).
3. **`## In sintesi`**, sempre ultima: un paragrafo che tira le fila e, se serve, una frase che rimanda all'articolo successivo.

Lunghezza: **900–1.500 parole**. Almeno **4 schemi**, di cui almeno **2 disegni SVG**. Tra uno schema e l'altro non più di 250–300 parole.

### Registro e lessico

Chi legge è un collega: medico, igienista, infermiere, farmacista, dirigente di un'azienda sanitaria, specializzando. Il registro è quello di una rubrica di aggiornamento di una rivista medica italiana, non quello di un blog di divulgazione: chiaro, sobrio, con le parole che si usano in reparto, in direzione sanitaria e nella letteratura.

**Titoli.** Nominali e informativi: nominano il concetto con il termine tecnico che il professionista cercherebbe e, se serve, ne dicono l'ambito o l'uso dopo i due punti. Al massimo 70 caratteri.
- Sì: «Calibrazione dei modelli predittivi», «Curva ROC e AUC: la capacità discriminante di un modello», «Validazione esterna e deriva dei modelli».
- No: personificazioni e metafore («il modello impara a memoria», «come una rete "vede"», «aprire la scatola nera» come titolo), formule colloquiali («chi contiene chi», «in mano»), domande retoriche, «quando…» e «perché…» usati come formula fissa, virgolette d'enfasi.

**Anteprime** (`sottotitolo`, `inBreve`). Una o due frasi che dicono di che cosa tratta l'articolo e perché interessa la pratica clinica o di sanità pubblica, con i termini del settore. Niente suspense («si scoprirà»), niente prima persona plurale («la nostra azienda»), niente immagini che chiedono di essere decodificate. L'`inBreve` elenca i messaggi chiave come li scriverebbe un abstract: affermazioni complete, verificabili, senza slogan.

**Lessico.** Si usa il termine corrente tra i professionisti; l'equivalente meno usato si dà una volta tra parentesi, se aiuta.
- Clinica e organizzazione: pratica clinica, reparto, setting assistenziale, presa in carico, percorso diagnostico-terapeutico, cartella clinica elettronica, fascicolo sanitario elettronico, medico di medicina generale, professionisti sanitari, azienda sanitaria, dipartimento di prevenzione, appropriatezza, esiti clinici (*outcome*), follow-up, triage, screening.
- Metodo ed evidenze: accuratezza diagnostica, standard di riferimento (*gold standard*), valore soglia (*cut-off*), capacità discriminante, stratificazione del rischio, score di rischio, studio randomizzato controllato (RCT), studio osservazionale, validazione interna ed esterna, evidenze e prove di efficacia, confondimento, popolazione target, *performance* di un modello, valutazione delle tecnologie sanitarie (HTA).
- Sistemi di allerta: *alert*, sistema di allerta precoce (*early warning score*), *alert fatigue*; «allarme» solo per gli allarmi dei dispositivi di monitoraggio.
- IA: i termini d'uso restano in inglese e in corsivo alla prima occorrenza (*machine learning*, *deep learning*, *large language model* o LLM, *prompt*, *fine-tuning*, *dataset*, *training*, *black box*, *ambient scribe*), con la spiegazione italiana accanto. Si dice «supporto alla decisione clinica», «software come dispositivo medico», «supervisione umana» («sorveglianza umana» quando si cita il regolamento europeo), «spiegabilità», «allucinazioni», «deriva del modello (*drift*)».
- Si scrive «IA», non «AI», tranne nei nomi propri (AI Act, CONSORT-AI, *explainable AI*).

**Sintassi.** Forma impersonale o terza persona; la prima plurale solo per gli esempi guidati («consideriamo 1.000 persone»). Né «tu» né «voi». Frasi compiute, subordinazione dove serve al ragionamento: la brevità non è un fine. Niente calchi dall'inglese nella costruzione della frase, niente colloquialismi («a buon mercato», «sta in piedi da solo», «far viaggiare i dati»), niente burocratese («al fine di», «in relazione a», «effettuare»).

**Restano valide** le regole di sobrietà: niente enfasi né promozione («rivoluzionario», «straordinario»); si dice che cosa una tecnica fa, con quali evidenze e con quali limiti; dove le evidenze sono deboli o contrastanti lo si dice. Ogni termine tecnico si spiega la prima volta che compare, in grassetto. Esempi sanitari verosimili, con numeri tondi. Virgolette caporali «…». Numeri all'italiana: 0,82; 1.000; 90%. Niente trattini lunghi usati come inciso.

### Fatti e fonti

Il sito parla di medicina: **un numero sbagliato o una citazione inventata sono il difetto più grave possibile.**

- Ogni dato specifico (una percentuale, l'esito di uno studio, una data, il contenuto di una norma) deve venire da una fonte che compare in `fonti`. Se una cosa non si riesce a verificare, non la si scrive, oppure la si dice in forma qualitativa.
- Fonti ammesse: articoli scientifici con DOI, documenti di istituzioni (OMS, PAHO, Commissione europea, EMA, FDA, Ministero della Salute, Garante privacy, ISS, AIFA) e di società scientifiche, testi di legge (EUR-Lex, Gazzetta Ufficiale, Normattiva), libri di riferimento. Non blog, non comunicati stampa aziendali.
- In `fonti` e nel testo compaiono solo opere pubblicate che il lettore può consultare. Non si citano né si nominano manoscritti, bozze, libri in preparazione o altri materiali di lavoro, anche quando sono serviti per orientarsi: ciò che se ne ricava va verificato su una fonte pubblicata, ed è quella che si cita.
- Ogni fonte con DOI va controllata con `node scripts/verifica-fonti.mjs <id>`: autori, titolo, rivista e anno devono coincidere con la riga «registro DOI». Una fonte che non supera il controllo si toglie, e con lei le affermazioni che reggeva.
- Tra 3 e 8 fonti per articolo. Meglio poche e lette che molte e decorative.
- Gli esempi inventati per spiegare («immaginiamo 1.000 persone…») sono benvenuti, purché sia chiaro che sono esempi.
- Nessuna indicazione clinica rivolta al singolo paziente. Nessun giudizio su prodotti commerciali: i sistemi reali si nominano solo quando sono oggetto di uno studio citato.

### Collegamenti

- Ad altri articoli: `[curva ROC](/articoli/curva-roc-e-auc/)`. Solo verso articoli che esistono: il controllo segnala i collegamenti interrotti.
- Due o tre collegamenti interni per articolo, dove aiutano davvero.

## 3. Gli schemi

Due strumenti: i **componenti**, per gli schemi fatti di caselle e testo, che si adattano da soli al telefono; i **disegni SVG**, per tutto ciò che ha una geometria (reti, curve, assi, distribuzioni, matrici, immagini fatte di pixel).

### Componenti (già disponibili, non si importano)

```mdx
<Flusso
  passi={[
    { titolo: 'Domanda', testo: 'L’operatore chiede al sistema.' },
    { titolo: 'Recupero', testo: 'Il sistema cerca i paragrafi pertinenti.', colore: 'verde' },
  ]}
  didascalia="Che cosa mostra e che cosa bisogna notare."
/>

<Confronto
  colonne={[
    { etichetta: 'Prima', titolo: 'Regole scritte a mano', colore: 'blu', punti: ['…', '…'] },
    { etichetta: 'Dopo', titolo: 'Regole imparate dai dati', colore: 'verde', punti: ['…', '…'] },
  ]}
  didascalia="…"
/>

<Tabella colonne={['Misura', 'Che cosa dice']} righe={[['Sensibilità', '…'], ['Specificità', '…']]} didascalia="…" />

<Nota tipo="clinica" titolo="Titolo breve">Testo in Markdown.</Nota>

<Formula tex="\text{sensibilità} = \frac{VP}{VP + FN}" legenda="VP veri positivi, FN falsi negativi" />
```

- `Flusso`: da 3 a 5 passi (oltre diventa illeggibile); `verticale` per metterli in colonna. Testi brevi: titolo fino a 4 parole, testo fino a 15.
- `Confronto`: 2 o 3 colonne, da 3 a 5 punti ciascuna, frasi parallele tra le colonne.
- `Nota`: `tipo` è `clinica` (In pratica), `esempio`, `definizione` (In una frase), `attenzione`, `approfondimento`. Al massimo 3 per articolo.
- `Formula`: solo se la formula aiuta chi legge; sempre con la legenda. Nel testo corrente si può scrivere matematica tra dollari, `$p = 0{,}8$`.
- Colori: `blu`, `viola`, `verde`, `ambra`, `rosso`. Nei testi delle proprietà (`punti`, celle, didascalie) si possono usare `<em>` e `<strong>`.
- Nelle proprietà scritte tra apici semplici l'apostrofo si scrive `’` (tipografico), non `'`.

### Prove interattive

Alcuni concetti si capiscono meglio modificando un valore e osservando l'effetto. Per questo esistono tre componenti interattivi, che compaiono nel testo come figure numerate con l'etichetta «Interattivo».

```mdx
<EsploraPrevalenza
  scelte={[{ nome: 'Popolazione generale', prevalenza: 1 }, { nome: 'Ambulatorio specialistico', prevalenza: 30 }]}
  didascalia="…"
/>

<EsploraTemperatura
  frase="Il paziente riferisce dolore toracico irradiato al braccio"
  candidati={[{ token: 'sinistro', p: 0.64 }, { token: 'destro', p: 0.08 }]}
  altri={{ p: 0.28, quanti: 26, esempi: ['con', 'dopo'] }}
  didascalia="…"
/>

<ProvaPrompt
  compito="Riscrivi questa circolare in modo più semplice."
  elenco="formato"
  blocchi={[{ id: 'formato', nome: 'Formato', testo: 'Formato: …', senza: 'Forma non indicata: …', con: 'Forma fissata: …' }]}
  frammenti={[
    { se: '!formato', testo: 'Frase che compare se il blocco manca.' },
    { se: 'formato', testo: 'Frase che compare se il blocco è attivo.', marca: 'nota breve', tono: 'verde' },
  ]}
  didascalia="…"
/>
```

- `EsploraPrevalenza`: tre cursori (prevalenza, sensibilità, specificità) e la tabella 2 × 2 ricalcolata su 1.000 persone. Valori iniziali con `prevalenza`, `sensibilita`, `specificita`.
- `EsploraTemperatura`: una distribuzione di probabilità sul token successivo, ricalcolata al variare della temperatura, e dieci estrazioni a sorte. Le probabilità di `candidati` e di `altri` devono sommare a 1.
- `ProvaPrompt`: blocchi che si aggiungono a una richiesta e una risposta di esempio composta da `frammenti`. In `se` si scrivono gli identificativi dei blocchi separati da spazi, con `!` per «blocco assente»: il frammento compare quando valgono tutti. `elenco` indica il blocco che trasforma la risposta in elenco puntato.

Regole:

- **Tutto è predeterminato e avviene nel browser.** Nessuna chiamata a servizi esterni, nessun modello interrogato, nessun dato salvato. I calcoli sono formule dichiarate; i testi delle risposte sono scritti in anticipo.
- **La didascalia lo dichiara.** Chi legge deve sapere che una risposta è un esempio scritto dalla redazione e che i numeri sono calcolati, non misurati.
- **Stessi numeri del testo.** I valori iniziali sono quelli dell'esempio dell'articolo e delle sue figure; la prova non introduce dati nuovi né affermazioni senza fonte.
- **Non sostituisce uno schema.** Al massimo una prova per articolo; non conta tra i quattro schemi richiesti e l'articolo deve restare comprensibile senza usarla (stampa, lettori di schermo, script disattivati: resta visibile lo stato iniziale).
- Un componente nuovo va aggiunto in `src/components/`, in `src/pages/articoli/[id].astro` e nell'elenco `INTERATTIVI` di `scripts/controlla.mjs`; usa gli stili di `src/styles/interattivi.css`, comandi nativi (cursori, caselle, pulsanti) e i colori del sito.

### Disegni SVG

Si importano in cima al testo e si mostrano con `Figura`:

```mdx
import matrice from './matrice.svg?raw';

<Figura svg={matrice} didascalia="Che cosa mostra. Che cosa bisogna notare." />
```

`<Figura stretta …>` per un disegno piccolo che non deve occupare tutta la larghezza.

**Regole rigide** (le controlla `scripts/controlla.mjs`):

- Radice: `<svg class="schema" viewBox="0 0 760 ALTEZZA" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="xx-t xx-d">` con `<title id="xx-t">` e `<desc id="xx-d">` come primi figli. `xx` è un prefisso diverso per ogni figura dell'articolo. Larghezza sempre 760, altezza tra 120 e 640. Niente `width` e `height`.
- **Nessun colore e nessun carattere scritti nel file**: niente `fill="#…"`, `stroke="…"`, `style`, `font-size`, `<style>`. Si usano solo le classi elencate sotto (sono ammessi `fill="none"` e `stroke="none"`). È ciò che fa funzionare il tema scuro e tiene uguali tutti gli schemi.
- Niente `<marker>`, sfumature, filtri, immagini, `foreignObject`. Le punte di freccia esistono già: `marker-end="url(#freccia)"`, oppure `#freccia-tenue`, `#freccia-blu`, `#freccia-viola`, `#freccia-verde`, `#freccia-ambra`, `#freccia-rosso`.
- `copertina.svg`: `<svg class="schema" viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">`, senza testo, senza `id`, senza frecce: una versione ridotta all'osso dell'idea dell'articolo, con forme grandi (sarà vista piccola).

**Classi disponibili**

| Per | Classi |
|---|---|
| Testo (`<text>`) | base 15 px · `t-piccolo` 13 · `t-titolo` 17 grassetto · `t-grande` 24 grassetto · `t-forte` · `t-corsivo` · `t-tenue` (grigio) · `t-mono` (etichetta maiuscola 12 px) · `t-numero` (cifre monospazio) · `t-bianco` (su fondo pieno) · `t-blu` `t-viola` `t-verde` `t-ambra` `t-rosso` · allineamento `centro`, `fine` |
| Riquadri | `box` (bianco, bordo grigio) · `sfondo` (pannello grigio chiaro senza bordo) · `box-blu` `box-viola` `box-verde` `box-ambra` `box-rosso` (tinta chiara, bordo colorato) |
| Forme piene | `pieno` (inchiostro) · `pieno-tenue` (grigio) · `pieno-blu` … `pieno-rosso` · `velo` e `velo-blu` … `velo-rosso` (trasparenti, per aree sotto una curva e zone evidenziate) · `vuoto` (senza riempimento) |
| Linee | `linea` (grigio scuro) · `linea-tenue` · `linea-blu` … `linea-rosso` · `asse` · `griglia` · modificatori `sottile`, `spessa`, `tratteggio`, `puntini` |

**Come si disegna bene**

- Uno schema, un'idea. Se servono più di 25–30 elementi di testo, sono due schemi.
- Coordinate su una griglia di 4 px. Margine di almeno 16 px dai bordi del disegno. Angoli `rx="6"` (`rx="4"` per le caselle piccole).
- Il testo SVG non va a capo da solo: ogni riga è un `<text>` separato, interlinea 19–22 px. A 15 px un carattere occupa in media 7,5 px, a 13 px circa 6,5: una casella larga 200 px tiene 24 caratteri al massimo. Dentro una casella il testo sta ad almeno 8 px dal bordo.
- Testo sempre orizzontale. Mai sotto i 12 px. Mai sopra una linea: se una linea passa dietro un'etichetta, spostare una delle due.
- Il colore ha un significato e lo tiene per tutto l'articolo (per esempio verde = corretto, ambra = falso allarme, rosso = errore grave). Al massimo tre colori per schema, più i grigi. Una legenda, o etichette dirette sugli elementi.
- Gerarchia: una sola cosa in evidenza (`pieno-…` o `t-grande`), il resto più quieto. Etichette di sezione in `t-mono`.
- Curve e grafici: assi con classe `asse`, tacche e griglia con `griglia`, nomi degli assi in `t-mono`, pochi valori sulle scale. Le curve si disegnano con coordinate calcolate (meglio con un piccolo script che genera il file, come è stato fatto per l'articolo modello) e non a occhio: una ROC deve passare per i punti giusti.
- Le forme ripetute (nodi di una rete, celle di una griglia, barre) si generano con uno script, non a mano. Lo script non si salva nel repository: resta solo l'SVG.
- Le frecce vanno dal bordo di una forma al bordo dell'altra, senza entrare nelle caselle; si lascia 2–4 px prima della casella di arrivo.

### Controllare, sempre

```bash
node scripts/controlla.mjs <id>          # intestazione, struttura, regole SVG, collegamenti
node scripts/rendi-figure.mjs <id>       # disegna i PNG in anteprime/<id>/ e misura i difetti
node scripts/verifica-fonti.mjs <id>     # confronta le fonti con il registro dei DOI
node scripts/schermata.mjs /articoli/<id>/            # pagina intera (server di sviluppo acceso)
node scripts/schermata.mjs /articoli/<id>/ --telefono # la stessa pagina su un telefono
```

`rendi-figure` segnala testo che esce dai riquadri, testi sovrapposti e caratteri troppo piccoli, ma non vede tutto. **Ogni PNG va aperto e guardato**: allineamenti, spazi, frecce che arrivano dove devono, equilibrio dell'insieme. Uno schema si considera finito quando lo si mostrerebbe in un'aula senza scusarsi.

