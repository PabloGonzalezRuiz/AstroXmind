import {mirrorArticle,transitionMirror} from './leg-approval.mjs';
import {splitEditorMdx} from './wiki-editor-mdx.mjs';
import {relativeComponentImport,catalogComponentAliases} from './wiki-editor-transform.mjs';
import {propose,review,decodeRecord,encodeRecord,hashText,updateStatus,semanticBody} from './semantic-core.mjs';
import {renderLab} from './semantic-lab.mjs';
import {reviseSemanticPmd} from './semantic-core.mjs';
import {reportFailure} from './diagnostics.mjs';
function extractPart(source,part){return semanticBody(part.markdown);}
function writeBody(record,body){return '{/* ax-semantic:'+encodeRecord(record)+' */}\n\n'+body;}
function literal(source){
 const a=source.match(/^## Texto legal consolidado \(BOE\)\s*$/m),b=source.match(/^## Elaboración de estudio\s*$/m);
 if(!a||!b||b.index<=a.index)throw Error('SEM_SOURCE_UNVERIFIED');
 return source.slice(a.index+a[0].length,b.index).split(/^## Notas de consolidación BOE\s*$/m)[0].trim();
}
export function installSemanticEditor(root,input,preview,history){
 const doc=root.ownerDocument,win=doc.defaultView,panel=root.querySelector('[data-semantic-panel]');
 if(!panel)return;
 const q=s=>panel.querySelector('[data-semantic-'+s+']'),status=q('status'),apply=q('apply');
 let target=null,plan=null;
 const workspace=root.querySelector('[data-editor-workspace]');
 function setPanel(active){panel.hidden=!active;workspace?.toggleAttribute('data-semantic-active',active);}
 function dirty(){return !!target?.item?.record&&q('pmd').value!==target.item.body;}
 function closePanel(force=false){if(!force&&dirty()&&!win.confirm('Hay cambios PMD sin guardar. ¿Descartarlos?'))return false;setPanel(false);target=null;plan=null;return true;}
 root.semanticCanClose=()=>!dirty()||win.confirm('Hay cambios PMD sin guardar. ¿Descartarlos?');
 workspace?.addEventListener('close',()=>{if(!workspace.open)closePanel(true);});
 const parts=()=>splitEditorMdx(input.value,root.dataset.sourcePath).parts.filter(p=>p.tree&&!p.unclosed);
 function error(e){reportFailure(win,'editor.preview',e,'expected');status.textContent='Operación no aplicada: '+e.message;apply.disabled=true;plan=null;}
 function open(part=null){
  plan=null;apply.disabled=true;setPanel(true);
  try{
   if(input.readOnly)throw Error('SEM_STALE');
   const start=input.selectionStart,end=input.selectionEnd;
   part=part??parts().find(p=>start>=p.start&&start<=p.end);
   const item=part?extractPart(input.value,part):null;
   target={snapshot:input.value,part,start,end,item};
   q('review').value=item?.record?.review==='raw'?'draft':item?.record?.review??'review';
   q('revision').textContent=item?.record?'Revisión '+item.record.revision+' · '+(labels[item.record.review]??item.record.review):'';
   status.textContent=item?.record?'Markdown original conservado.':part?'Tabla existente: requiere fuente literal identificada.':'Selecciona un párrafo completo de Markdown.';
   q('comparison').textContent=item?.body??input.value.slice(start,end);
   const lab=q('lab');lab.hidden=!item?.record;
   if(item?.record){q('original').value=item.record.source;q('pmd').value=item.body;drawLab();q('pmd').focus();}
  }catch(e){target=null;error(e);}
 }
 function drawLab(){try{const r=renderLab(q('pmd').value,q('original').value);q('live').innerHTML=r.html;q('fidelity').textContent=r.faithful?'Literal coincide':'El PMD no coincide con el original';return r.faithful;}catch(e){q('live').replaceChildren();q('fidelity').textContent='PMD no válido: '+e.message;return false;}}
 q('pmd').addEventListener('input',drawLab);
 q('copy').addEventListener('click',async()=>{try{const t=fresh();if(!t.item?.record)throw Error('SEM_SOURCE_UNVERIFIED');const mode=q('mode').value;await win.navigator.clipboard.writeText('Genera exclusivamente PMD nativo TreeTable. Conserva palabras, puntuación, orden y numeración original. Anida sujeto, predicado, complementos y coordinaciones; conjunción al final de rama; numeración editorial arábiga, cabecera hermana no legible. '+(mode==='from-scratch'?'Interpreta desde cero, ignora cualquier elaboración previa.':'Aprovecha la estructura del Markdown estándar.')+'\n\n'+t.item.record.source);status.textContent='Petición copiada. Pégala en ChatGPT y pega el PMD resultante aquí.';}catch(e){error(e);}});
 q('save-pmd').addEventListener('click',async()=>{try{const t=fresh(),old=t.item?.record;if(!old||!drawLab())throw Error('SEM_INVALID');if(old.review==='validated'&&!win.confirm('¿Sustituir la revisión validada conservando su historial?'))return;const save=root.querySelector('[data-pat-save]');if(!save||save.disabled){status.textContent='Configura o recupera la conexión GitHub antes de guardar. Tu PMD sigue aquí.';return;}const body=q('pmd').value.trim();if(old.agent==='LEG-MIRROR'){const next=await transitionMirror(input.value,{path:root.dataset.sourcePath,id:root.dataset.documentId,state:'draft',body,expectedSource:t.snapshot});fresh();commit({ok:true,before:{value:input.value,start:0,end:0},after:{value:next,start:0,end:0}});save.click();return;}const r=await reviseSemanticPmd(old,body,q('mode').value,old.review==='validated');fresh();commit(transaction(t,wrap(t,r,body)));save.click();}catch(e){error(e);}});
 function fresh(){if(!target||target.snapshot!==input.value||input.readOnly)throw Error('SEM_STALE');return target;}
 function transaction(t,replacement){
  const from=t.part?.start??t.start,to=t.part?.end??t.end;
  let value=input.value.slice(0,from)+replacement+input.value.slice(to);
  if(!t.part&&!catalogComponentAliases(input.value,root.dataset.sourcePath).length){
   const fm=value.match(/^---\n[\s\S]*?\n---(?:\n|$)/)?.[0].length??0;
   value=value.slice(0,fm)+'\nimport TreeTable from "'+relativeComponentImport(root.dataset.sourcePath,'examples/astro-component-lab/src/components/TreeTable.astro')+'";\n\n'+value.slice(fm);
  }
  return {ok:true,before:{value:input.value,start:from,end:to},after:{value,start:from,end:from}};
 }
 function wrap(t,r,b){
  const tag=t.part?.opening.match(/^<([A-Z]\w*)/)?.[1]??catalogComponentAliases(input.value,root.dataset.sourcePath)[0]??'TreeTable';
  const opening=t.part?.opening??'<'+tag+' numbering="siblings" collapsible="true" enumerationCase="capitalize">';
  return opening+'\n\n'+writeBody(r,b)+'\n\n</'+tag+'>';
 }
 function commit(p){if(!history.apply(p))throw Error('SEM_STALE');closePanel(true);}
 root.querySelector('[data-semantic-open]')?.addEventListener('click',()=>open());
 q('close').addEventListener('click',()=>{if(closePanel())input.focus();});
 q('generate').addEventListener('click',async()=>{try{
  const t=fresh(),old=t.item?.record;
  if(old?.review==='validated'&&!win.confirm('¿Preparar sustitución de una elaboración validada? Se conserva la revisión anterior.'))return;
  let source;
  if(old){source=old.source;if(t.part&&old.sourceKind==='legal'&&literal(input.value)!==source)throw Error('SEM_STALE');}
  else if(t.part){if(parts().length!==1)throw Error('SEM_SOURCE_UNVERIFIED');source=literal(input.value);}
  else{
   const block=splitEditorMdx(input.value,root.dataset.sourcePath).parts.find(p=>p.markdown!==undefined&&!p.tree&&t.start>=p.start&&t.end<=p.start+p.markdown.length);
   if(!block||t.start===t.end||!(/^\s*$/.test(input.value.slice(input.value.lastIndexOf('\n',t.start-1)+1,t.start)))||!(/^\s*$/.test(input.value.slice(t.end,input.value.indexOf('\n',t.end)<0?input.value.length:input.value.indexOf('\n',t.end)))))throw Error('SEM_UNSUPPORTED');
   source=input.value.slice(t.start,t.end);
  }
  const r=await propose({source,record:old,previous:t.item?.body??'',id:root.dataset.documentId+':'+win.crypto.randomUUID(),agent:q('agent').value,authorized:old?.review==='validated'});
  r.record.sourceKind=old?.sourceKind??(t.part?'legal':'selection');fresh();plan=transaction(t,wrap(t,r.record,r.body));q('comparison').textContent='ORIGINAL\n'+source+'\n\nANTERIOR\n'+(t.item?.body??'')+'\n\nPROPUESTA\n'+r.body;panel.querySelector('details').open=true;apply.disabled=false;status.textContent='Propuesta local preparada. No se ha guardado.';
 }catch(e){error(e);}});
 apply.addEventListener('click',()=>{try{fresh();if(!plan)throw Error('SEM_STALE');commit(plan);}catch(e){error(e);}});
 q('mark').addEventListener('click',async()=>{try{const t=fresh();if(!t.item?.record)throw Error('SEM_SOURCE_UNVERIFIED');if(t.item.record.review==='validated'&&!win.confirm('¿Reabrir o actualizar la revisión aprobada?'))return;const r=await review(t.item.record,t.item.body,q('review').value);fresh();commit(transaction(t,wrap(t,r,t.item.body)));}catch(e){error(e);}});
 q('restore').addEventListener('click',()=>{try{const t=fresh();if(!t.item?.record)throw Error('SEM_SOURCE_UNVERIFIED');if(t.item.record.review==='validated')throw Error('SEM_PROTECTED');if(!win.confirm('¿Restaurar Markdown original? El historial publicado permanece en Git y puedes deshacer antes de guardar.'))return;commit(transaction(t,t.item.record.source));}catch(e){error(e);}});
 // The preview uses exact source offsets, not title matching. No TT05 edits.
 const labels={raw:'Sin elaborar',draft:'Pendiente de revisión',review:'En revisión',validated:'Validado',rejected:'Rechazado'};
 function addButton(table,part,source,isPublished){
  if(table.querySelector('[data-semantic-table-button]'))return;
  const btn=doc.createElement('button');btn.type='button';btn.dataset.semanticTableButton='';btn.dataset.readingIgnore='';
  btn.textContent='Editar elaboración';
  const actions=doc.createElement('div');actions.dataset.semanticTableActions='';actions.dataset.readingIgnore='';
  const state=doc.createElement('span');state.dataset.semanticTableState='';
  try{const item=extractPart(source,part);state.textContent=labels[item.record?.review]??'Sin revisar';}catch{state.textContent='Metadatos inválidos';}
  actions.append(btn,state);
  let mirror=null;try{mirror=mirrorArticle(source,root.dataset.sourcePath,root.dataset.documentId);}catch{}
  if(isPublished&&mirror&&mirror.state!=='validated'){
   btn.textContent='Editar elaboración';
   const feedback=doc.createElement('span');feedback.setAttribute('role','status');
   const buttons=[];
   for(const [label,decision] of [['Validar elaboración','validated'],['Rechazar elaboración','rejected']]){
    const action=doc.createElement('button');action.type='button';action.textContent=label;action.dataset.legApproval=decision;buttons.push(action);actions.append(action);
    action.addEventListener('click',async()=>{
     if(!win.confirm(label+' de '+mirror.title+'?'))return;
     buttons.forEach(b=>b.disabled=true);
     try{
      const ok=await root.semanticOpenEditor?.();const save=root.querySelector('[data-pat-save]');
      if(!ok||!save||save.disabled)throw Error('Conecta GitHub antes de guardar.');
      if(input.value!==source)throw Error('SEM_STALE: actualiza la página antes de aprobar.');
      const next=await transitionMirror(input.value,{path:root.dataset.sourcePath,id:root.dataset.documentId,state:decision,expectedSource:source});
      if(input.value!==source||save.disabled)throw Error('SEM_STALE');
      if(!history.apply({ok:true,before:{value:source,start:0,end:0},after:{value:next,start:0,end:0}}))throw Error('SEM_STALE');
      save.click();feedback.textContent='Solicitud de guardado; comprueba la confirmación de GitHub.';
     }catch(e){feedback.textContent=e.message;status.textContent=e.message;}finally{buttons.forEach(b=>b.disabled=false);}
    });
   }
   actions.append(feedback);
  }
  btn.addEventListener('click',async()=>{
   if(!isPublished){if(input.value!==source)return error(Error('SEM_STALE'));open(part);return;}
   // Opening the editor also loads the remote revision. Never use a stale offset.
   const ok=await root.semanticOpenEditor?.();
   if(!ok)return error(Error('SEM_STALE'));
   const id=extractPart(source,part).record?.id;
   const current=id?parts().find(p=>extractPart(input.value,p).record?.id===id):input.value===source?parts().find(p=>p.start===part.start):null;
   if(!current)return error(Error('SEM_STALE'));
   if(mirror){try{if(input.value!==source)throw Error('SEM_STALE');if(mirror.state==='validated')throw Error('SEM_PROTECTED');if(!mirror.item.record){const next=await transitionMirror(source,{path:root.dataset.sourcePath,id:root.dataset.documentId,state:'draft',expectedSource:source});if(input.value!==source)throw Error('SEM_STALE');if(!history.apply({ok:true,before:{value:source,start:0,end:0},after:{value:next,start:0,end:0}}))throw Error('SEM_STALE');}open(parts()[0]);return;}catch(e){return error(e);}}
   open(current);
  });
  table.querySelector('.tree-table-frame')?.prepend(actions);
 }
 // Only bind the published table when exactly one canonical table exists.
 // Multiple / ambiguous instances fail closed; no title guessing.
 function bindPublished(){
  const source=input.defaultValue,ps=splitEditorMdx(source,root.dataset.sourcePath).parts.filter(p=>p.tree&&!p.unclosed);
  const ts=[...doc.querySelectorAll('eco-markdown-reader .sl-markdown-content astro-xmind-tree-table')].filter(t=>!t.closest('template'));
  if(ps.length===1&&ts.length===1)addButton(ts[0],ps[0],source,true);
 }
 bindPublished();doc.addEventListener('astroxmind:page-mode-change',bindPublished);
 const observer=new win.MutationObserver(()=>{for(const table of preview.querySelectorAll('astro-xmind-tree-table[data-source-start]')){
  const p=parts().find(p=>p.start===Number(table.dataset.sourceStart));if(p)addButton(table,p,input.value,false);
 }});
 observer.observe(preview,{childList:true,subtree:true});
}
