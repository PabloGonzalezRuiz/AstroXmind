/** Identidad documental + referencia de origen; las posiciones nunca son persistentes. */
export function ecoTargetIdentity(root,target,segment){
  const documentId=root.closest('[data-eco-document-id]')?.dataset.ecoDocumentId;
  const scope=documentId||root.ownerDocument.location?.pathname||'document';
  const fallback=(suffix)=>({id:scope+'#'+suffix,persistent:false});
  if(target===root)return {id:scope+'#document',persistent:!!documentId};
  const table=target.matches('astro-xmind-tree-table');
  const native=table?target.getAttribute('data-eco-native-root'):null;
  const reference=segment?.referenceId;
  const anchor=reference||native||target.id;
  if(anchor){
    const qualified=scope+'#'+anchor;
    // Un ID duplicado en copias/ejemplos no identifica inequívocamente una aparición.
    const duplicates=[...root.querySelectorAll('[data-eco-native-root],[id]')].filter(el=>el.getAttribute('data-eco-native-root')===anchor||(!table&&el.id===anchor));
    if(duplicates.length>1)return fallback('local-'+[...root.querySelectorAll('h1,h2,h3,h4,h5,h6,astro-xmind-tree-table')].indexOf(target)+(segment?'-'+segment.key:''));
    return {id:qualified,persistent:!!documentId&&(!!native||!!reference||!table&&anchor.startsWith('ref-'))};
  }
  return fallback('local-'+[...root.querySelectorAll('h1,h2,h3,h4,h5,h6,astro-xmind-tree-table')].indexOf(target)+(segment?'-'+segment.key:''));
}
