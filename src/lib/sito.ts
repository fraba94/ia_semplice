// Dati generali del sito e dei percorsi.
export const SITO = {
  nome: 'IA semplice',
  motto: "Intelligenza artificiale per la clinica e la sanità pubblica.",
  descrizione:
    "Articoli brevi e illustrati sull'intelligenza artificiale in medicina e in sanità pubblica, per medici e professionisti sanitari: reti neurali, modelli linguistici, validazione, applicazioni e normativa.",
  lingua: 'it',
  repo: 'https://github.com/fraba94/ia_semplice',
};

export const PERCORSI = [
  {
    id: 'fondamenta',
    nome: 'Fondamenti di IA',
    colore: 'blu',
    sigla: 'A',
    descrizione: 'Machine learning, deep learning, reti neurali, addestramento e overfitting: i concetti di base.',
  },
  {
    id: 'linguaggio',
    nome: 'Modelli linguistici',
    colore: 'viola',
    sigla: 'B',
    descrizione: 'Large language model (LLM): token, architettura, funzionamento, allucinazioni, RAG e agenti.',
  },
  {
    id: 'valutazione',
    nome: 'Valutazione e validazione',
    colore: 'verde',
    sigla: 'C',
    descrizione: 'Accuratezza diagnostica, curva ROC, calibrazione, validazione esterna ed esiti clinici: la lettura critica degli studi sull’IA.',
  },
  {
    id: 'pratica',
    nome: 'Clinica e sanità pubblica',
    colore: 'ambra',
    sigla: 'D',
    descrizione: 'Diagnostica per immagini, sistemi di allerta precoce, sorveglianza epidemiologica e documentazione clinica: applicazioni ed evidenze.',
  },
  {
    id: 'regole',
    nome: 'Rischi e normativa',
    colore: 'rosso',
    sigla: 'E',
    descrizione: 'Bias ed equità, supervisione umana, spiegabilità, protezione dei dati, AI Act e dispositivi medici.',
  },
  {
    id: 'prompting',
    nome: 'Prompt engineering',
    colore: 'magenta',
    sigla: 'F',
    descrizione: 'Formulazione e revisione del prompt, contesto e scelta del modello, documenti e formati, fonti, context engineering, modelli locali: l’uso professionale dei modelli linguistici.',
  },
] as const;

export type PercorsoId = (typeof PERCORSI)[number]['id'];
export const percorso = (id: string) => PERCORSI.find((p) => p.id === id)!;

export const LIVELLI = { base: 'Base', intermedio: 'Intermedio', avanzato: 'Avanzato' } as const;

/** Antepone la base del sito a un percorso interno. */
export function url(percorsoInterno: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (percorsoInterno.startsWith('/') ? percorsoInterno : '/' + percorsoInterno);
}

export function dataEstesa(d: Date) {
  return d.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
