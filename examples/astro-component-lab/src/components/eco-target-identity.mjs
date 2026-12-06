/** Identidad local de lectura: preferir anclas de autor; no confundir fallback posicional con ID persistente. */
export function ecoTargetIdentity(root,target){
  const documentId=root.closest('[data-eco-document-id]')?.dataset.ecoDocumentId??root.ownerDocument.location?.pathname??'document';
  if(target===root)return {id:documentId+'#document',persistent:true};
  const anchor=target.id|| (target.matches('astro-xmind-tree-table')?target.querySelector('[data-tree-key][id]')?.id:'');
  if(anchor)return {id:documentId+'#'+anchor,persistent:true};
  const targets=[...root.querySelectorAll('h1,h2,h3,h4,h5,h6,astro-xmind-tree-table')];
  return {id:documentId+'#local-'+targets.indexOf(target),persistent:false};
}
