// Dati generali del sito e dei cinque percorsi.
export const SITO = {
  nome: 'IA semplice',
  motto: "L'intelligenza artificiale in medicina, spiegata semplice.",
  descrizione:
    "Spiegazioni brevi e illustrate per capire come funziona l'intelligenza artificiale in medicina e in sanità pubblica: dalle reti neurali ai modelli linguistici, dalla valutazione alle regole.",
  lingua: 'it',
  repo: 'https://github.com/fraba94/ia_semplice',
};

export const PERCORSI = [
  {
    id: 'fondamenta',
    nome: 'Le fondamenta',
    colore: 'blu',
    sigla: 'A',
    descrizione: 'Che cosa vuol dire che una macchina «impara»: dati, modelli, reti neurali e addestramento.',
  },
  {
    id: 'linguaggio',
    nome: 'Modelli linguistici',
    colore: 'viola',
    sigla: 'B',
    descrizione: 'Come funzionano ChatGPT e gli altri: token, attenzione, allucinazioni, prompt, RAG e agenti.',
  },
  {
    id: 'valutazione',
    nome: 'Valutare un modello',
    colore: 'verde',
    sigla: 'C',
    descrizione: 'Sensibilità, curva ROC, calibrazione, validazione esterna: leggere uno studio sull’IA con occhio clinico.',
  },
  {
    id: 'pratica',
    nome: 'In corsia e sul territorio',
    colore: 'ambra',
    sigla: 'D',
    descrizione: 'Dove l’IA è già al lavoro: immagini, modelli predittivi, sorveglianza epidemiologica, documentazione.',
  },
  {
    id: 'regole',
    nome: 'Rischi e regole',
    colore: 'rosso',
    sigla: 'E',
    descrizione: 'Bias, automazione, spiegabilità, dati personali e norme europee: usare l’IA in modo responsabile.',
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
