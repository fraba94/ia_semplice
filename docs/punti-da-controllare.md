# Punti da controllare a mano

Ogni articolo è stato scritto da un agente e riletto da un secondo, che ha confrontato le citazioni con il registro dei DOI e i dati con gli abstract o i testi delle fonti. Qui sotto, articolo per articolo, ciò che i revisori **non** hanno potuto verificare fino in fondo o che richiede una decisione umana. Va letto prima di pubblicare.

## Prima di tutto

- **Norme (articoli E4 ed E5, e i richiami in B6, D4, E1–E3, F6, F9).** I testi sono stati riscontrati su EUR-Lex e Normattiva a fine dicembre 2026, compreso il rinvio del calendario del regolamento sull'IA disposto dal regolamento (UE) 2026/1744. Serve comunque la lettura di un giurista, e una rilettura a ogni modifica delle norme.
- **Errata corrige non lette.** Esistono correzioni pubblicate per alcuni studi citati (Wong 2021, Sjoding 2020, Bean 2026, Budzyń 2025, STARD-AI): va verificato che non tocchino i numeri riportati.
- **Preprint.** Alcune fonti di informatica sono preprint su arXiv (per esempio in B2, B3, B5, B6 e in quasi tutto il percorso F): decidere se accettarli.
- **Esempi inventati.** Sono dichiarati tali nelle didascalie; conviene che un clinico li rilegga perché nessuno possa scambiarli per indicazioni operative (in particolare B4, B5, F1 e gli esercizi guidati del percorso F).

## A. Fondamenti di IA

### A1 · IA, machine learning e deep learning: definizioni e differenze
`src/content/articoli/ia-machine-learning-deep-learning/`

La domanda di Turing del 1950 non l'ho riletta sull'originale. «Pochi anni dopo» è volutamente generico: se si vuole rimettere il 1956 serve una fonte apribile. Il blu indica sia il riquadro del machine learning sia la colonna «IA predittiva» del Confronto: accettabile, ma è un doppio uso.

### A2 · Apprendimento supervisionato, non supervisionato e per rinforzo
`src/content/articoli/come-impara-una-macchina/`

«La mortalità non ha guidato la formazione dei gruppi» (Seymour) non sta nell'abstract: è nel testo dell'articolo, che non ho riletto. La frase sull'apprendimento per rinforzo dal feedback umano non ha una fonte propria in questo articolo (la fonte è nell'articolo sui modelli linguistici). Il verde indica sia la ricompensa sia «uguale al riferimento» in due figure diverse.

### A3 · Reti neurali: neuroni artificiali, strati e parametri
`src/content/articoli/rete-neurale/`

McCulloch e Pitts 1943 verificato solo per titolo e dati bibliografici. I criteri del qSOFA sono riportati a memoria dalla definizione Sepsis-3, non riletti. La Nota su Christodoulou ripete una frase dell'articolo 1 (coerente). Le citazioni usano il trattino medio negli intervalli di pagine, gli altri articoli il trattino corto.

### A4 · Addestramento di una rete neurale: la discesa del gradiente
`src/content/articoli/discesa-del-gradiente/`

Rumelhart 1986 confermato solo dal registro DOI. Le curve delle figure «epoche» e «colpa» vengono dagli script dell'autore e non le ho ricalcolate. Nella figura dei tre tassi di apprendimento la freccia del riquadro centrale passa vicino alla curva: leggibile, ma migliorabile.

### A5 · Overfitting e validazione interna dei modelli
`src/content/articoli/overfitting/`

L'esempio sull'ipertensione è di seconda mano (riportato da Kapoor, studio originale non letto). Nella figura delle curve di errore la curva di validazione parte sotto quella di addestramento: è calcolata, ma un lettore attento può stupirsi. I numeri della figura tre-curve vengono dallo script dell'autore. Il registro DOI non riporta il volume del BMJ.

## B. Modelli linguistici

### B1 · Token, embedding e finestra di contesto
`src/content/articoli/token-ed-embedding/`

I dati su BERT (circa 30.000 voci, vettori di 768 o 1.024 valori, 512 token) e l'esempio di «naloxone» diviso in quattro pezzi (Gu) li ho confermati a memoria, non riletti. «La parte in eccesso viene tagliata o riassunta» resta qualitativo, senza fonte propria. Per Li il registro dà 2022 (uscita in rete), PubMed 2023;30(2):340-347: la citazione segue PubMed. L'articolo nomina ChatGPT e GPT-4 perché sono l'oggetto dello studio di Petrov.

### B2 · Transformer e meccanismo di attenzione
`src/content/articoli/transformer-e-attenzione/`

I dati di Vaswani (6 strati, 8 teste, tre giorni e mezzo su otto schede grafiche, punteggio migliore dei sistemi precedenti nella traduzione inglese-tedesco) e di Clark 2019 (87%, 94%, 65%) coincidono con ciò che ricordo degli articoli, ma in questa sessione non li ho riletti riga per riga: l'autore dichiara di averli letti nel PDF. «NIPS 2017, vol. 30» nella citazione non è confermato da un registro. I pesi delle figure sono inventati e dichiarati tali. Il confronto dei costi (lineare contro quadratico) tace la dipendenza dalla dimensione dei vettori: semplificazione accettabile. Gli archi di spessore variabile sono tracciati che rendi-figure non misura: controllati a occhio, a posto.

### B3 · Modelli linguistici (LLM): funzionamento e limiti
`src/content/articoli/come-funziona-un-llm/`

Sharma et al. è un preprint arXiv: la guida ammette arXiv, ma se si vogliono solo fonti con revisione va sostituito o tolto insieme alla frase. Shanahan: la versione sulla rivista non si apre; la parafrasi viene dal preprint. Ouyang 2022 (1,3 miliardi contro 175 miliardi di parametri) confermato a memoria dall'abstract. Thirunavukarasu 2023 letto solo in abstract e non regge numeri. «È la fase più costosa» (pre-addestramento) resta senza fonte. Le percentuali della figura sulla temperatura dipendono da un'ipotesi arbitraria sulla coda, dichiarata in didascalia. In Griot il testo indica «162 quesiti» per l'opzione «non lo so»: lettura coerente con l'articolo, ma la frase originale è ellittica.

### B4 · Allucinazioni: cause, forme e controlli
`src/content/articoli/allucinazioni/`

Le figure usano nomi di riviste vere (Vaccine, Eurosurveillance, Annali di Igiene) e una finta citazione «Bianchi et al., Vaccine, 2019» in un esempio dichiarato inventato: un autore con quel cognome potrebbe avere davvero pubblicato lì, meglio decidere se passare a nomi generici. Farquhar: che il metodo non colga gli errori ripetuti con coerenza lo so dall'articolo, l'abstract regge solo «invenzioni arbitrarie». Asgari: i tassi sono medie su 18 configurazioni sperimentali con un solo modello, non il tasso di un prodotto in uso. La riga «calcolo sbagliato» della tabella poggia sul meccanismo, non su uno studio. L'accostamento tra lo studio di Omar e la compiacenza è dell'autore. La figura del riassunto chiama «distorsione» ciò che Asgari classifica come allucinazione per negazione.

### B5 · Retrieval-augmented generation (RAG) su linee guida e procedure
`src/content/articoli/rag/`

1) PoisonedRAG (5 testi, milioni di testi, 90%) e Ovadia 2024 sono coerenti con gli abstract noti ma non li ho riscaricati; PoisonedRAG è un preprint e non è di ambito sanitario. 2) «Il confronto diretto favorisce il recupero» poggia sul solo studio di Ovadia, che non è medico. 3) L'estensione ai sistemi RAG chiusi della «lezione» di Wu 2025 (che riguarda assistenti generici) è un ragionamento dell'autore, dichiarato nel testo. 4) Senza fonte specifica: ricerca per parole esatte e filtri sull'etichetta, «centinaia o migliaia» di dimensioni, caratteristiche del fine-tuning nel confronto. 5) La procedura «PV-07» è inventata (dichiarato in didascalia): un revisore clinico dovrebbe confermare che la frase sui vaccini esposti non possa essere letta come indicazione operativa. 6) Quattro collegamenti interni, uno più della guida.

### B6 · Agenti di IA: strumenti, autonomia e supervisione
`src/content/articoli/agenti-ia/`

1) Le fonti ReAct, Greshake, Feng e Hou (arXiv/ACM) non sono state riscaricate: coerenti con gli abstract noti, ma tre sono preprint. 2) I limiti attribuiti a MedAgentBench v2 («istruzioni più esplicite», far controllare le note a un medico) vengono dal testo completo letto dall'autore, non dall'abstract che ho verificato io. 3) «Almeno sei mesi» per la conservazione dei log semplifica l'art. 26(6), che dice «salvo diversamente disposto»: un giurista dovrebbe confermare la formulazione.

## C. Valutazione e validazione

### C1 · Matrice di confusione: sensibilità, specificità e valori predittivi
`src/content/articoli/matrice-di-confusione/`

1) Nel riquadro finale «Se positivo: molti positivi risulteranno sani» vale per la prevalenza dell'esempio (10%, un positivo su due); nello studio reale la prevalenza era 23,8% e i falsi tra i positivi circa uno su quattro. Si può lasciare, ma «una parte» sarebbe più prudente. 2) «Nuovo controllo tra dodici mesi» corrisponde alle indicazioni d'uso del dispositivo, ma non l'ho ritrovato alla lettera nell'articolo. 3) Le due note di Altman e Bland non hanno abstract: verificata solo l'identità del riferimento.

### C2 · Curva ROC e AUC: capacità discriminante e scelta della soglia
`src/content/articoli/curva-roc-e-auc/`

Le due note di Altman e Bland (BMJ 1994) non hanno abstract: ho potuto verificare solo che esistono e che il riferimento è giusto. L'AUC identica (0,85) dei due modelli immaginari della figura è stata calcolata dallo script dell'autore, non da me.

### C3 · Calibrazione dei modelli predittivi
`src/content/articoli/calibrazione/`

1) «Circa 5 punti percentuali» traduce «about 5%» di Collins e Altman: è un'interpretazione sostenuta dall'equivalenza 20%/15% tra le soglie, ma la fonte non dice «punti». 2) I numeri del beneficio netto nella figura (A circa 8,3, B circa 6,2 alla soglia del 20%; B sotto zero intorno al 37%) vengono dalla simulazione dell'autore, che non ho rieseguito. 3) Van Calster e Vickers: il registro DOI dà 2014 (data online), la citazione 2015 (fascicolo): va bene così, ma è una discrepanza visibile.

### C4 · Validazione esterna e deriva dei modelli
`src/content/articoli/validazione-e-deriva/`

1) Esiste un erratum dell'articolo di Wong su JAMA Internal Medicine che non ho letto. 2) La frase sulle prestazioni «molto peggiori di quelle dichiarate dallo sviluppatore» viene dai Key Points, non dall'abstract che ho riletto. 3) Ramspek: il registro DOI dà 2020 (online), la citazione 2021 (fascicolo).

### C5 · Valutazione clinica dell'IA: dall'accuratezza agli esiti
`src/content/articoli/dalle-metriche-all-impatto/`

1) Di STARD-AI esiste una correzione pubblicata (Nat Med 2026;32:3493) che non ho letto: va controllato che non tocchi il numero di voci. 2) I passaggi su contaminazione dei dati di valutazione e sulle dimensioni dell'HTA sono qualitativi e non hanno una fonte dedicata (le fonti sono già 8, il massimo).

## D. Clinica e sanità pubblica

### D1 · Reti convoluzionali nella diagnostica per immagini
`src/content/articoli/reti-convoluzionali/`

Le affermazioni tratte da LeCun 2015 (gerarchia delle caratteristiche, max pooling) non sono state rilette sul testo completo: coerenti con il contenuto noto dell'articolo, ma non riscontrate riga per riga. Il nome commerciale del sistema usato in MASAI non è citato (scelta corretta). Due avvisi di controlla.mjs (pixel.svg 73 e convoluzione.svg 79 elementi di testo) dipendono dalle griglie di numeri e sono giustificati. La schermata della pagina è stata guardata prima della correzione di una parola, non dopo.

### D2 · Modelli predittivi e sistemi di allerta precoce in ospedale
`src/content/articoli/modelli-predittivi-in-corsia/`

L'errata corrige di Wong 2021 (JAMA Intern Med 2021;181:1144) esiste ma non è stata letta: verificare che non tocchi i numeri citati. Il Royal College of Physicians non è tra gli enti ammessi come fonte dalla guida redazionale: decidere se va bene. Lo stesso studio sull'Epic Sepsis Model è raccontato anche in validazione-e-deriva, che usa «allerte» dove qui si usa «allarmi».

### D3 · Sorveglianza epidemiologica: allerte automatiche e nowcasting
`src/content/articoli/sorveglianza-epidemiologica/`

I numeri di Lazer 2014 (100 settimane su 108, 50 milioni di termini, errori medi 0,486 / 0,311 / 0,232) non hanno riassunto su PubMed e non sono stati riletti sull'articolo impaginato di Science: l'autore li aveva presi da una bozza in PDF. Vanno controllati sull'originale, compresa l'unità di misura dell'errore, che il testo non dichiara. Il documento OMS del 2014 non è stato riletto. Il testo è di 1.548 parole, poco sopra il limite di 1.500 della guida.

### D4 · Modelli linguistici in ambulatorio: documentazione e comunicazione
`src/content/articoli/llm-in-ambulatorio/`

Per Bean 2026 esiste un'errata corrige (maggio 2026) non letta. Lo schema finale (mappa.svg) è una sintesi di chi scrive, con posizioni indicative: è dichiarato nella didascalia, ma non è un dato misurato. I richiami all'articolo 50 del regolamento sull'IA e all'articolo 7 della legge 132/2025 sono coerenti con i testi che ho letto per l'articolo sulle regole.

## E. Rischi e normativa

### E1 · Bias ed equità degli algoritmi in sanità
`src/content/articoli/bias-ed-equita/`

Di Obermeyer 2019 ho potuto rileggere solo il riassunto: i numeri che stanno nel testo completo (4,8 contro 3,8 malattie croniche, circa 1.800 dollari l'anno, riduzione dell'84%) coincidono con quanto riportato dall'autore, che aveva letto un PDF, ma non li ho ricontrollati su Science. L'errata corrige di Sjoding (NEJM 2021;385:2496) non è stata letta.

### E2 · Automation bias e supervisione umana
`src/content/articoli/automation-bias/`

L'errata corrige di Budzyń 2025 non ha testo consultabile: non so che cosa corregga. Le linee guida del gruppo di esperti della Commissione (2019) non sono state rilette in questa sessione. Nel disegno quattro-esiti.svg l'etichetta «Per abitudine:» è poco chiara: l'ho lasciata, ma vale uno sguardo.

### E3 · Spiegabilità dei modelli: metodi e limiti
`src/content/articoli/spiegabilita/`

L'esempio del paracetamolo attribuito a Ghassemi 2021 non è nel riassunto, l'unica parte che ho riletto: va controllato sul testo completo. Dell'articolo 13 del regolamento non ho riletto la formulazione nel testo consolidato (il 14 sì). Il testo è di 1.510 parole, al limite della guida.

### E4 · Dati sanitari: anonimizzazione, GDPR e uso secondario
`src/content/articoli/privacy-e-dati/`

Sulla legge 132 il testo dice che il trattamento va «comunicato prima al Garante»: è corretto ma semplificato (può partire trenta giorni dopo la comunicazione, se il Garante non lo blocca). Il GDPR è stato modificato dal regolamento (UE) 2026/2835, pubblicato il 29 dicembre 2026: tocca solo gli articoli 4 (due nuove definizioni), 30, 40 e 42 e non cambia nulla di quanto scritto, ma il collegamento in fonti porta al testo originale del 2016. La tabella su che cosa non incollare in un chatbot è una regola pratica, non un parere legale: è dichiarato, ma conviene farla leggere a un responsabile della protezione dei dati. L'articolo non ha prerequisiti.

### E5 · AI Act, dispositivi medici e GDPR: il quadro normativo
`src/content/articoli/ai-act-e-regole/`

È un articolo giuridico: prima della pubblicazione serve la lettura di un giurista. La pagina della Commissione sui quattro livelli di rischio non l'ho riaperta in questa sessione (mi sono basato sulla copia scaricata dall'autore). Gli esempi nei tre cerchi sono indicativi, come dice la didascalia. Il sottotitolo dice «secondo i testi in vigore alla fine del 2026»: resta vero, ma il 29 dicembre 2026 è uscito il regolamento (UE) 2026/2835, che modifica il GDPR (articoli 4, 30, 40, 42) ed entra in vigore venti giorni dopo; non tocca il contenuto dell'articolo. Gli atti delegati attesi entro il 2 agosto 2027 potranno limitare i requisiti per i dispositivi medici: l'articolo andrà riletto allora.

## F. Prompt engineering

Gli otto articoli F2–F9 sono stati scritti a gennaio 2027, ciascuno da un agente, e riletti da un secondo agente che ha riscontrato sulle fonti i dati riportati nel testo e nei disegni. Valgono per tutti due avvertenze: molte indicazioni operative poggiano sulle guide dei produttori o sulla pratica d'uso (i testi lo dichiarano), e ciò che è tratto dalla documentazione dei fornitori può invecchiare in pochi mesi.

### F1 · Prompt: struttura della richiesta e tecniche di formulazione
`src/content/articoli/prompt/`

1) Guida PAHO: verificata solo sul riassunto del deposito, non sul PDF (il sito ha rifiutato lo scaricamento automatico). 2) «Può essere conservato o usato per addestrare i modelli», i testi «anonimi» riconoscibili da età, comune e date, e il consiglio di rivolgersi al responsabile della protezione dei dati sono indicazioni generali senza fonte specifica. 3) Le righe «risposta strutturata» e «più risposte a confronto» della tabella non hanno una fonte tra quelle elencate. 4) Turpin 2023 è un preprint su modelli del 2023; la sintesi corrisponde all'abstract noto, che non ho riscaricato. 5) La regola «acqua potabile = alimentare» della figura è inventata (dichiarato in didascalia): un igienista dovrebbe confermare che non confonda. 6) Quattro collegamenti interni, uno più dei «due o tre» della guida. 7) EUR-Lex ha risposto 202 anziché 200 al controllo automatico del nuovo indirizzo (è lo stesso usato in altri due articoli).

La prova interattiva «La richiesta, un blocco alla volta» mostra risposte scritte dalla redazione, non generate da un modello (la didascalia lo dice): conviene che un clinico rilegga i consigli sul caldo usati come esempio, in particolare la frase sugli integratori, presentata come aggiunta non autorizzata.

### F2 · Tecniche di prompting: specificità, delimitatori, ruolo, incertezza
`src/content/articoli/tecniche-di-prompting/`

Moura Junior 2026 è stato letto solo nell'abstract. «Motivare i vincoli» poggia sulla sola guida di un produttore. Griot 2025 riguarda un solo modello del 2024 e quesiti a scelta multipla; lo stesso studio è citato in B3, con gli stessi numeri. Omar 2025 misura dettagli falsi inseriti nei casi: il collegamento con l'astensione è indiretto, e il testo lo dice.

### F3 · Revisione del prompt: diagnosi, autocritica e casi di prova
`src/content/articoli/revisione-del-prompt/`

Savage 2025 è stato letto solo nell'abstract. Le sedi di Self-Refine (NeurIPS 2023) e di Zhou e colleghi (ICLR 2023) non sono state verificate sugli atti ufficiali; per Zhou l'abstract dice 19 compiti su 24 e il testo 24 su 24 (nell'articolo: «nella maggior parte»). Il calo del 39% di Laban 2025 riguarda indicazioni date un po' per volta, non correzioni di errori. «Ripartire dopo due correzioni», «un elemento alla volta» e «una decina di casi» sono criteri pratici, dichiarati come tali.

### F4 · Finestra di contesto e scelta del modello linguistico
`src/content/articoli/contesto-e-scelta-del-modello/`

Weaver 2026 e Windisch 2025 sono stati letti solo nell'abstract. Le fonti sono 9, una più del massimo indicato dalla guida. Le definizioni di modello di frontiera, piccolo, a pesi aperti e locale non hanno una fonte in elenco. Tra la figura sulla posizione e il confronto restano circa 400 parole senza schemi.

### F5 · Documenti, tabelle e formati di output
`src/content/articoli/documenti-e-formati/`

Konet 2024 e Fan 2026 sono stati letti solo nell'abstract. Ciò che l'articolo dice sul trattamento degli allegati viene dalla documentazione dei fornitori per sviluppatori: le applicazioni di conversazione possono comportarsi in modo diverso. Trascrizione di controllo e colonna con la citazione sono accorgimenti pratici non validati da studi (dichiarato). Lo schema `prima-dopo.svg` ha molti testi: leggibile, ma da riguardare su schermi piccoli.

### F6 · Ragionamento guidato e prompt chaining
`src/content/articoli/ragionamento-e-prompt-chaining/`

1) La definizione di caso del morbillo è quella della decisione di esecuzione (UE) 2018/945, riscontrata sul testo ufficiale; il regolamento (UE) 2026/2097 la sostituisce dal 1° luglio 2028. La norma non indica dopo quanti giorni una vaccinazione è «recente»: il *prompt* lascia il valore da definire, ma la figura tratta nove giorni come recente. Serve il parere di chi fa sorveglianza. 2) Wu 2025 e Chen 2025 sono preprint; di Guo e colleghi (Nature) sono stati verificati solo i dati bibliografici. 3) Le fonti sono 13. 4) L'evidenza diretta sul ragionamento guidato in sanità è un solo studio su casi simulati (Li 2026), e il testo lo dice.

### F7 · Risposte ancorate alle fonti: contesto lungo, notebook, deep research
`src/content/articoli/fonti-e-deep-research/`

Taloni 2026 e Şengül 2026 sono stati letti solo nell'abstract: per Taloni non è noto come lo studio definisca un riferimento «valido» (79,2% e 91,4%). La figura sulla copertura affianca due studi non confrontabili tra loro, come avverte la didascalia. L'albero per la scelta dello strumento è un'indicazione di metodo non validata, e l'articolo non lo dice in modo esplicito.

### F8 · Context engineering: spazio di lavoro e istruzioni per gli agenti
`src/content/articoli/context-engineering/`

Gran parte delle indicazioni viene dalla documentazione di un solo produttore; il dato sull'«oltre 80%» di istruzioni eliminate è una sua dichiarazione senza riscontro indipendente (il testo lo dice). La scheda OWASP citata è quella dell'edizione 2026. Jing 2026 è stato letto solo nell'abstract. Le conseguenze elencate nello schema del mandato sono ragionate, non misurate.

### F9 · Modelli locali e open-weight: requisiti, limiti e usi in sanità
`src/content/articoli/modelli-locali/`

1) Il comportamento di troncamento del contesto è ricavato dal codice sorgente dello strumento citato, non provato su un'installazione, ed è datato a inizio 2027: va ricontrollato a ogni aggiornamento. 2) Mahmoudi 2025 e Jabal 2025 sono stati letti solo nell'abstract. 3) Gli articoli 6 e 9 del GDPR sono stati aggiunti in bibliografia senza rileggerne il testo in questa revisione. 4) L'articolo nomina tre strumenti (llama.cpp, Ollama, MedGemma) per identificarli, non per raccomandarli. 5) Quale modello regga un computer portatile è un'indicazione di massima; nella tabella sui modelli piccoli, lingua e formato si fondano sulla pratica d'uso.

## Crediti, note legali e informativa sui dati

Le pagine `/note-legali/` e `/privacy/` descrivono fatti verificati sul codice e sul sito pubblicato (nessun cookie, nessuno strumento di analisi, nessuna risorsa da altri domini, preferenza del tema in *localStorage*, ricerca eseguita nel browser). Restano da far valutare a una persona competente:

- **Identificazione di chi gestisce il sito.** L'autore compare con il solo nome utente. L'articolo 13 del regolamento (UE) 2016/679 chiede «l'identità e i dati di contatto del titolare del trattamento»: se e in che misura l'autore sia titolare di un trattamento (i dati tecnici delle visite sono registrati da GitHub) è una valutazione giuridica, e uno pseudonimo potrebbe non bastare.
- **Canale di contatto.** Le *issue* di GitHub sono pubbliche e richiedono un account: sono poco adatte a richieste sui dati personali. Una casella dedicata risolverebbe.
- **Legge 7 marzo 2001, n. 62, articolo 1, comma 3.** Il testo è stato letto nelle note alla legge 198/2016 pubblicate in Gazzetta Ufficiale; non è stato possibile escludere modifiche successive.
- **Dichiarazioni dell'autore.** Revisione di testi e schemi, assenza di finanziamenti e di rapporti con i produttori dei sistemi citati: sono dichiarazioni personali, da rileggere e confermare.
- **Informativa di GitHub.** La sintesi riguarda la versione in vigore dal 27 aprile 2026: va riletta quando GitHub la aggiorna.
