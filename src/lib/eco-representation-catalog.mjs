// Shared Eco representation contract. Icons contain no text or reading content.
export const ecoRepresentationCatalog=Object.freeze({
 treetable:{label:'Tabla árbol',selector:'astro-xmind-tree-table',path:'M2 3h12v10H2z M2 6h12 M6 6v7 M10 6v7 M6 9h8'},
 matrix:{label:'Matriz',selector:'[data-eco-representation="matrix"],section.matrix[data-matrix-id]',path:'M2 2h12v12H2z M6 2v12 M10 2v12 M2 6h12 M2 10h12'},
 tree:{label:'Árbol',selector:'[data-eco-representation="tree"]',path:'M6 1h4v4H6z M8 5v3 M3 11V8h10v3 M1 11h4v4H1z M11 11h4v4h-4z'},
 markdown:{label:'Documento Markdown',selector:'eco-markdown-reader',path:'M3 1h7l3 3v11H3z M10 1v4h3 M5 8h6 M5 11h6'}
});
export function ecoRepresentationKind(element){
 return Object.keys(ecoRepresentationCatalog).find(k=>element.matches(ecoRepresentationCatalog[k].selector));
}
export function attachEcoRepresentationIcon(doc,button,kind){
 const entry=ecoRepresentationCatalog[kind];if(!entry)return;
 const svg=doc.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 16 16');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');svg.setAttribute('data-reading-ignore','');svg.setAttribute('data-eco-representation-icon',kind);
 const path=doc.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',entry.path);path.setAttribute('fill','none');path.setAttribute('stroke','currentColor');path.setAttribute('stroke-width','1.2');path.setAttribute('stroke-linejoin','round');svg.append(path);
 const previous=button.getAttribute('aria-label');button.setAttribute('aria-label',entry.label+': '+(previous??button.textContent.trim()));button.prepend(svg);
 return ()=>{svg.remove();if(previous===null)button.removeAttribute('aria-label');else button.setAttribute('aria-label',previous);};
}
