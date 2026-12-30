// Antepone la base del sito ai link interni scritti negli articoli come «/articoli/rag/».
// Così chi scrive non deve conoscere l'indirizzo finale del sito.
export function prefissoBase({ base = '/' } = {}) {
  const b = base.replace(/\/$/, '');
  const visita = (nodo) => {
    if (nodo.type === 'element' && nodo.tagName === 'a') {
      const href = nodo.properties?.href;
      if (typeof href === 'string' && href.startsWith('/') && !href.startsWith('//') && b && !href.startsWith(b + '/')) {
        nodo.properties.href = b + href;
      }
    }
    for (const figlio of nodo.children ?? []) visita(figlio);
  };
  return (albero) => visita(albero);
}
