import {treeBreakMarkdown} from './tree-break-markdown.mjs';
import {micromark} from 'micromark';
import {gfm,gfmHtml} from 'micromark-extension-gfm';
import {buildTreeTableRows,renderTreeTableHtml,treeReadingSegments} from '../../examples/astro-component-lab/src/components/tree-table-model.ts';
import {reportFailure} from './diagnostics.mjs';
export function renderLab(pmd,source,options={}){
 const rows=buildTreeTableRows(micromark(treeBreakMarkdown(pmd),{extensions:[gfm()],htmlExtensions:[gfmHtml()]}),{numbering:'siblings',profile:'study',collapsible:'true',numberingLayout:'separate'});
 const roots=rows.flat().filter(cell=>cell.parent==='');
 const rootProfile=options.profile==='compact-legislative-root-01';
 const root=roots[0];
 const headingText=root?.labelHtml.match(/^<strong>(Artículo \d+) — [^<>]+<\/strong>$/u);
 const editorialHeader=rootProfile
  ? (roots.length===1&&root?.role==='heading'&&root.readable&&!root.numberLabel&&headingText?.[1]===options.title ? root : undefined)
  : rows.flat().find(cell=>cell.parent===''&&cell.role==='heading'&&/^<strong>Artículo \d+<\/strong>$/u.test(cell.labelHtml));
 const literal=treeReadingSegments(rows).filter(s=>s.key!==editorialHeader?.key).map(s=>s.text).join(' ');
 const normalize=s=>s.replace(/\s+/g,' ').trim();
 return {html:renderTreeTableHtml(rows,'sem-lab-'),faithful:(!rootProfile||Boolean(editorialHeader))&&normalize(literal)===normalize(source)};
}
export function installSemanticLab(root){
 const q=s=>root.querySelector('[data-lab-'+s+']');
 const source=q('source'),pmd=q('pmd'),preview=q('preview'),status=q('status'),win=root.ownerDocument.defaultView;
 function render(){try{const r=renderLab(pmd.value,source.value);preview.innerHTML=r.html;status.textContent=r.faithful?'Literal coincide (espacios normalizados).':'El PMD no coincide con el literal actual.';}catch(e){reportFailure(win,'editor.preview',e,'expected');preview.replaceChildren();status.textContent='PMD no válido: '+e.message;}}
 source.addEventListener('input',render);pmd.addEventListener('input',render);
 q('copy').addEventListener('click',async()=>{try{await win.navigator.clipboard.writeText(root.dataset.copyFormat==='complete'?q('prompt').value:q('prompt').value+(root.dataset.copyFormat==='fenced'?'\n\nDevuelve exclusivamente un bloque de código Markdown con el PMD nativo de TreeTable. Usa el botón Copiar código. Fuente literal:\n':'\n\nDevuelve exclusivamente el PMD nativo de TreeTable, sin bloque de código. Fuente literal:\n')+ (q('display-source')?'\nLa primera cabecera editorial, si está presente, no forma parte del literal legal.\n'+q('display-source').value:source.value));q('copy-status').textContent='Petición copiada. Pégala en ChatGPT.';}catch(e){q('copy-status').textContent='No se pudo copiar. Selecciona manualmente el prompt y el texto.';}});
 render();
}
