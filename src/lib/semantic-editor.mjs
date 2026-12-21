import {mirrorArticle,transitionMirror} from './leg-approval.mjs';
import {splitEditorMdx} from './wiki-editor-mdx.mjs';
import {relativeComponentImport,catalogComponentAliases} from './wiki-editor-transform.mjs';
import {propose,review,encodeRecord,semanticBody,reviseSemanticPmd} from './semantic-core.mjs';
import {renderLab} from './semantic-lab.mjs';
import {reportFailure} from './diagnostics.mjs';
import {documentTables,exportTableXmind,planTableImport} from './table-xmind-roundtrip.mjs';
import {loadPinnedCore} from './tt05-core-pin.mjs';
import {previewTopicStyles} from './semantic-lab-xmind.mjs';
function extractPart(part){return semanticBody(part.markdown);}
function writeBody(record,body){return '{/* ax-semantic:'+encodeRecord(record)+' */}\n\n'+body;}
function literal(source){
 const a=source.match(/^## Texto legal consolidado \(BOE\)\s*$/m),b=source.match(/^## Elaboración de estudio\s*$/m);
 if(!a||!b||b.index<=a.index)throw Error('SEM_SOURCE_UNVERIFIED');
 return source.slice(a.index+a[0].length,b.index).split(/^## Notas de consolidación BOE\s*$/m)[0].trim();
}
export function installSemanticEditor(root,input,preview,history,{loadCore=loadPinnedCore}={}){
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
   const item=part?extractPart(part):null;
   target={snapshot:input.value,part,start,end,item};
   q('review').value=item?.record?.review==='raw'?'draft':item?.record?.review??'review';
   q('revision').textContent=item?.record?'Revisión '+item.record.revision+' · '+(labels[item.record.review]??item.record.review):'';
   status.textContent=item?.record?'Markdown original conservado.':part?'Tabla existente: requiere fuente literal identificada.':'Selecciona un párrafo completo de Markdown.';
   q('comparison').textContent=item?.body??input.value.slice(start,end);
   const lab=q('lab');lab.hidden=!item?.record;
   if(item?.record){q('original').value=item.record.source;q('pmd').value=item.body;drawLab();q('pmd').focus();}
  }catch(e){target=null;error(e);}
 }
 function drawLab(){try{const article=root.dataset.documentId?.match(/\.Articulo(\d+)$/u);const r=renderLab(q('pmd').value,q('original').value,article?'Artículo '+Number(article[1]):undefined);q('live').innerHTML=r.html;q('fidelity').textContent=r.faithful?'Literal coincide':'El PMD no coincide con el original';return r.faithful;}catch(e){q('live').replaceChildren();q('fidelity').textContent='PMD no válido: '+e.message;return false;}}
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
  try{const item=extractPart(part);state.textContent=labels[item.record?.review]??'Sin revisar';}catch{state.textContent='Metadatos inválidos';}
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
  // Article-local native editing. The same canonical source feeds the sidebar and table actions.
  if(isPublished){
   let tableId;try{tableId=documentTables(source,root.dataset.sourcePath,root.dataset.documentId).find(t=>t.part.start===part.start)?.tableId;}catch{}
   const download=doc.createElement('button'),upload=doc.createElement('button'),file=doc.createElement('input'),feedback=doc.createElement('span'),link=doc.createElement('a');
   download.type=upload.type='button';download.textContent='Descargar XMind';upload.textContent='Subir XMind';
   download.dataset.semanticXmindDownload='';upload.dataset.semanticXmindUpload='';file.type='file';file.accept='.xmind';file.hidden=true;link.hidden=true;
   link.textContent='Descargar archivo preparado';feedback.setAttribute('role','status');
   actions.append(download,upload,file,link,feedback);
   let url=null,busy=false;
   const lock=active=>{busy=active;download.disabled=upload.disabled=active;};
   const report=e=>{feedback.textContent=e.message;status.textContent=e.message;};
   win.addEventListener('pagehide',()=>{if(url)win.URL.revokeObjectURL(url);},{once:true});
   download.addEventListener('click',async()=>{
    if(busy)return;lock(true);feedback.textContent='Preparando XMind…';link.hidden=true;
    if(url){win.URL.revokeObjectURL(url);url=null;}
    try{
     const styles=previewTopicStyles(table);
     if(!tableId)throw Error('No se pudo identificar la tabla de origen.');
     const result=await exportTableXmind(await loadCore(),source,root.dataset.sourcePath,root.dataset.documentId,tableId,styles);
     url=win.URL.createObjectURL(new win.Blob([result.bytes],{type:'application/zip'}));
     link.href=url;link.download=result.filename;link.hidden=false;link.click();feedback.textContent='XMind preparado. Conserva las notas de la raíz.';
    }catch(e){report(e);}finally{lock(false);}
   });
   // Feedback must be visible even when the action originated in the sidebar.
   let notice=null;
   function notifyImport(message,active=false,failed=false){
    if(!notice){
     const box=doc.createElement('div'),label=doc.createElement('div'),bar=doc.createElement('progress'),dismiss=doc.createElement('button');
     box.dataset.semanticXmindNotice='';box.dataset.readingIgnore='';
     box.style.cssText='position:fixed;bottom:1rem;right:1rem;z-index:10000;width:min(28rem,calc(100vw - 2rem));padding:1rem;border:1px solid var(--sl-color-gray-3,#888);border-radius:.5rem;background:var(--sl-color-bg,#222);color:var(--sl-color-text,#fff);box-shadow:0 4px 20px #0005';
     label.setAttribute('role','status');label.setAttribute('aria-live','polite');label.setAttribute('aria-atomic','true');
     bar.setAttribute('aria-label','Importando XMind');bar.style.width='100%';
     dismiss.type='button';dismiss.textContent='Cerrar';dismiss.addEventListener('click',()=>{box.hidden=true;});
     box.append(label,bar,dismiss);notice={box,label,bar,dismiss};
    }
    const {box,label,bar,dismiss}=notice;
    const host=workspace?.open?workspace:doc.body;
    if(box.parentNode!==host)host.append(box);
    box.hidden=false;box.dataset.state=active?'progress':failed?'error':'done';
    label.textContent=message;bar.hidden=!active;dismiss.hidden=active;
    feedback.textContent=message;
   }
   upload.addEventListener('click',()=>{if(!busy){file.value='';file.click();}});
   file.addEventListener('change',async()=>{
    const chosen=file.files?.[0];if(!chosen||busy)return;
    lock(true);notifyImport('Leyendo XMind: '+chosen.name,true);
    try{
     if(!/\.xmind$/i.test(chosen.name)||chosen.size<22||chosen.size>32*1024*1024)throw Error('Selecciona un archivo .xmind de hasta 32 MiB.');
     if(!root.semanticCanClose()){notifyImport('Importación cancelada. Se conservan tus cambios.');return;}
     const bytes=new Uint8Array(await chosen.arrayBuffer());
     notifyImport('Cargando motor y comprobando identidad, numeración y literal…',true);
     const core=await loadCore();
     if(!tableId)throw Error('No se pudo identificar la tabla de origen.');
     const result=await planTableImport(core,bytes,source,root.dataset.sourcePath,root.dataset.documentId,tableId);
     if(result.unchanged){notifyImport('Sin cambios en la elaboración. No se ha guardado nada.');return;}
     notifyImport('XMind verificado. Abriendo el editor…',true);
     const opening=root.semanticOpenEditor?.();
     // The native editor dialog may enter the top layer before GitHub responds.
     notifyImport('XMind verificado. Cargando la revisión de GitHub…',true);
     const ok=await opening;
     if(!ok||input.value!==source||input.readOnly)throw Error('La revisión actual no coincide. Actualiza la wiki o conecta GitHub.');
     if(result.kind!=='article'||!mirror?.item.record){
      closePanel(true);
      if(!history.apply({ok:true,before:{value:source,start:0,end:0},after:{value:result.next,start:0,end:0}}))throw Error('No se pudo preparar la edición.');
      notifyImport('XMind importado. Revisa la vista previa y pulsa Guardar. Todavía no se ha guardado.');return;
     }
     const current=parts().find(p=>extractPart(p).record?.id===mirror.item.record.id);
     if(!current)throw Error('No se encuentra la elaboración original.');
     open(current);
     if(!target)throw Error('No se pudo abrir la elaboración.');
     q('pmd').value=result.body;
     if(!drawLab())throw Error('La vista previa no conserva el literal. No se ha guardado nada.');
     q('pmd').focus();
     const message='XMind importado. Revisa la tabla y pulsa Guardar PMD para sustituir únicamente la elaboración. Todavía no se ha guardado.';
     status.textContent=message;notifyImport(message);
    }catch(e){const message='Importación no aplicada: '+(e?.message??String(e));report(Error(message));notifyImport(message,false,true);}finally{lock(false);}
   });
  }
  btn.addEventListener('click',async()=>{
   if(!isPublished){if(input.value!==source)return error(Error('SEM_STALE'));open(part);return;}
   // Opening the editor also loads the remote revision. Never use a stale offset.
   const ok=await root.semanticOpenEditor?.();
   if(!ok)return error(Error('SEM_STALE'));
   const id=extractPart(part).record?.id;
   const current=id?parts().find(p=>extractPart(p).record?.id===id):input.value===source?parts().find(p=>p.start===part.start):null;
   if(!current)return error(Error('SEM_STALE'));
   if(mirror){try{if(input.value!==source)throw Error('SEM_STALE');if(mirror.state==='validated')throw Error('SEM_PROTECTED');if(!mirror.item.record){const next=await transitionMirror(source,{path:root.dataset.sourcePath,id:root.dataset.documentId,state:'draft',expectedSource:source});if(input.value!==source)throw Error('SEM_STALE');if(!history.apply({ok:true,before:{value:source,start:0,end:0},after:{value:next,start:0,end:0}}))throw Error('SEM_STALE');}open(parts()[0]);return;}catch(e){return error(e);}}
   open(current);
  });
  table.querySelector('.tree-table-frame')?.prepend(actions);
 }
 // Canonical source order, excluding generated example components.
 // Count mismatch fails closed rather than binding to another table.
 function bindPublished(){
  const source=input.defaultValue,ps=splitEditorMdx(source,root.dataset.sourcePath).parts.filter(p=>p.tree&&!p.unclosed);
  const ts=[...doc.querySelectorAll('.sl-markdown-content astro-xmind-tree-table')].filter(t=>!t.closest('template,[data-example-file],[data-frame-ejemplo],[data-editor-workspace]'));
  if(ps.length===ts.length)ts.forEach((t,i)=>addButton(t,ps[i],source,true));
 }
 bindPublished();doc.addEventListener('astroxmind:page-mode-change',bindPublished);
 const observer=new win.MutationObserver(()=>{for(const table of preview.querySelectorAll('astro-xmind-tree-table[data-source-start]')){
  const p=parts().find(p=>p.start===Number(table.dataset.sourceStart));if(p)addButton(table,p,input.value,false);
 }});
 observer.observe(preview,{childList:true,subtree:true});
}


