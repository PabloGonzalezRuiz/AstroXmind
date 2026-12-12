import {treeBreakMarkdown} from './tree-break-markdown.mjs';
import {micromark} from 'micromark';
import {gfm,gfmHtml} from 'micromark-extension-gfm';
import {buildTreeTableRows,renderTreeTableHtml,treeReadingSegments} from '../../examples/astro-component-lab/src/components/tree-table-model.ts';
import {installEditorKeys,applyEditorKey} from './wiki-editor-keys.mjs';
import {instalarGuiasSangria} from './guias-sangria.mjs';
import {reportFailure} from './diagnostics.mjs';
import {buildSemanticPrompt} from './semantic-prompt.mjs';

export function semanticLabRows(pmd){
 const fenced=/^\s*```(?:markdown|md|pmd)?[ \t]*\r?\n([\s\S]*?)\r?\n```\s*$/i.exec(pmd);
 return buildTreeTableRows(micromark(treeBreakMarkdown(fenced?.[1]??pmd),{extensions:[gfm()],htmlExtensions:[gfmHtml()]}),{numbering:'siblings',profile:'study',collapsible:'true',numberingLayout:'separate'});
}
export function renderLab(pmd,source,title){
 const rows=semanticLabRows(pmd);
 const roots=rows.flat().filter(cell=>cell.parent==='');
 const editorialHeader=roots.find(cell=>{
  if(cell.role!=='heading')return false;
  const label=cell.labelHtml.match(/^<strong>([^<>]+)<\/strong>$/u)?.[1];
  if(!label)return false;
  if(/^Artículo \d+$/u.test(label))return true;
  return roots.length===1&&Boolean(title)&&label.startsWith(title+' — ')&&label.length>title.length+3;
 });
 const literal=treeReadingSegments(rows).filter(s=>s.key!==editorialHeader?.key).map(s=>s.text).join(' ');
 const normalize=s=>s.replace(/\s+/g,' ').trim();
 return {html:renderTreeTableHtml(rows,'sem-lab-'),faithful:normalize(literal)===normalize(source)};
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
 function render(){try{const r=renderLab(pmd.value,source.value,q('title')?.value.trim());preview.innerHTML=r.html;status.textContent=r.faithful?'Literal coincide (espacios normalizados).':'El PMD no coincide con el literal actual.';}catch(e){reportFailure(win,'editor.preview',e,'expected');preview.replaceChildren();status.textContent='PMD no válido: '+e.message;}}
 source.addEventListener('input',render);pmd.addEventListener('input',render);
 const prompt=q('prompt'),copy=q('copy'),copyStatus=q('copy-status');
 const title=q('title'),rules=q('rules');
 const promptVersion=q('prompt-version'),pmdVersion=q('pmd-version');
 title?.addEventListener('input',render);
 if(pmdVersion){
  const setProvenance=()=>{
   if(pmdVersion.value)preview.dataset.promptVersion=pmdVersion.value;
   else delete preview.dataset.promptVersion;
  };
  pmdVersion.addEventListener('change',setProvenance);
  pmd.addEventListener('paste',()=>{
   pmdVersion.value='';
   pmdVersion.dispatchEvent(new win.Event('change'));
  });
  setProvenance();
 }
 if(title&&rules){
  const assemble=()=>{
   const ready=Boolean(title.value.trim()&&rules.value.trim()&&source.value.trim());
   prompt.value=ready?buildSemanticPrompt(rules.value,{source:source.value,provenance:{title:title.value.trim()}},{explicitHeading:false}):'';
   copy.disabled=!ready;
   copyStatus.textContent='';
  };
  for(const field of [source,title,rules])field.addEventListener('input',assemble);
  if(promptVersion){
   const selectRules=()=>{
    rules.value=q(promptVersion.value==='SEM-PROMPT-05'?'rules-05':'rules-03').content.textContent;
    assemble();
   };
   promptVersion.addEventListener('change',selectRules);
   selectRules();
  }else assemble();
 }
 copy.addEventListener('click',async()=>{
  try{
   const packet=root.dataset.copyFormat==='complete'?prompt.value:prompt.value+(root.dataset.copyFormat==='fenced'?'\n\nDevuelve exclusivamente un bloque de código Markdown con el PMD nativo de TreeTable. Usa el botón Copiar código. Fuente literal:\n':'\n\nDevuelve exclusivamente el PMD nativo de TreeTable, sin bloque de código. Fuente literal:\n')+ (q('display-source')?'\nLa primera cabecera editorial, si está presente, no forma parte del literal legal.\n'+q('display-source').value:source.value);
   await win.navigator.clipboard.writeText(packet);
   copyStatus.textContent='Petición copiada. Pégala en un chat temporal nuevo.';
  }catch{
   if(root.dataset.copyFormat==='complete'){
    const details=prompt.closest('details');
    if(details)details.open=true;
    prompt.focus();prompt.select();
    copyStatus.textContent='Copia manualmente la petición seleccionada.';
   }else copyStatus.textContent='No se pudo copiar. Selecciona manualmente el prompt y el texto.';
  }
 });
 render();
}
