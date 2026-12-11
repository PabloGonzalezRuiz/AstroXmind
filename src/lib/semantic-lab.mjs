import {treeBreakMarkdown} from './tree-break-markdown.mjs';
import {micromark} from 'micromark';
import {gfm,gfmHtml} from 'micromark-extension-gfm';
import {buildTreeTableRows,renderTreeTableHtml,treeReadingSegments} from '../../examples/astro-component-lab/src/components/tree-table-model.ts';
import {installEditorKeys,applyEditorKey} from './wiki-editor-keys.mjs';
import {instalarGuiasSangria} from './guias-sangria.mjs';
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
 const editor=pmd.closest('[data-pmd-editor]');
 if(editor){
  installEditorKeys(pmd);
  const el=s=>editor.querySelector('[data-pmd-'+s+']');
  const guides=instalarGuiasSangria(pmd,el('canvas'),el('guides'),el('spaces'),el('level'));
  const expand=editor.querySelector('[data-pmd-action="expand"]');
  const setExpanded=active=>{
   editor.toggleAttribute('data-expanded',active);expand.setAttribute('aria-pressed',String(active));expand.textContent=active?'Cerrar editor ampliado':'Ampliar editor';guides.actualizar();
  };
  editor.addEventListener('keydown',e=>{if(e.key==='Escape'&&editor.hasAttribute('data-expanded')){setExpanded(false);e.preventDefault();}});
  for(const button of editor.querySelectorAll('[data-pmd-action]')){
   button.addEventListener('pointerdown',e=>{if(button.dataset.pmdAction!=='expand')e.preventDefault();});
   button.addEventListener('click',()=>{
    const action=button.dataset.pmdAction;
    if(action==='expand'){setExpanded(!editor.hasAttribute('data-expanded'));return;}
    const start=pmd.selectionStart,end=pmd.selectionEnd,direction=pmd.selectionDirection;
    pmd.focus();pmd.setSelectionRange(start,end,direction);
    if(action==='indent'||action==='outdent')applyEditorKey(pmd,'Tab',action==='outdent');
    else if(action==='undo'||action==='redo'){
     let ok=false;try{ok=pmd.ownerDocument.execCommand(action);}catch{}
     el('feedback').textContent=ok?'':action==='undo'?'Nada que deshacer o historial no disponible.':'Nada que rehacer o historial no disponible.';
    }
    guides.actualizar();
   });
  }
 }
 function render(){try{const r=renderLab(pmd.value,source.value);preview.innerHTML=r.html;status.textContent=r.faithful?'Literal coincide (espacios normalizados).':'El PMD no coincide con el literal actual.';}catch(e){reportFailure(win,'editor.preview',e,'expected');preview.replaceChildren();status.textContent='PMD no válido: '+e.message;}}
 source.addEventListener('input',render);pmd.addEventListener('input',render);
 q('copy').addEventListener('click',async()=>{try{await win.navigator.clipboard.writeText(root.dataset.copyFormat==='complete'?q('prompt').value:q('prompt').value+(root.dataset.copyFormat==='fenced'?'\n\nDevuelve exclusivamente un bloque de código Markdown con el PMD nativo de TreeTable. Usa el botón Copiar código. Fuente literal:\n':'\n\nDevuelve exclusivamente el PMD nativo de TreeTable, sin bloque de código. Fuente literal:\n')+ (q('display-source')?'\nLa primera cabecera editorial, si está presente, no forma parte del literal legal.\n'+q('display-source').value:source.value));q('copy-status').textContent='Petición copiada. Pégala en ChatGPT.';}catch(e){q('copy-status').textContent='No se pudo copiar. Selecciona manualmente el prompt y el texto.';}});
 render();
}
