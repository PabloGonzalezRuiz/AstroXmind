// Shared Eco representation contract. Icons contain no text or reading content.
export const ecoRepresentationCatalog=Object.freeze({
 treetable:{label:'Tabla árbol',selector:'astro-xmind-tree-table',path:'M3 2h10q1 0 1 1v10q0 1-1 1H3q-1 0-1-1V3q0-1 1-1z M2 6h12 M6 6v8 M6 10h8 M10 10v4'},
 matrix:{label:'Tabla matriz',selector:'[data-eco-representation="matrix"],section.matrix[data-matrix-id]',path:'M3 2h10q1 0 1 1v10q0 1-1 1H3q-1 0-1-1V3q0-1 1-1z M6 2v12 M2 5h12 M2 8h12 M2 11h12'},
 tree:{label:'Árbol',selector:'[data-eco-representation="tree"]',path:'M4 2h7q1 0 1 1v3q0 1-1 1H4q-1 0-1-1V3q0-1 1-1z M6 7v5q0 2 2 2h4 M6 9h6'},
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
