import {splitEditorMdx} from './wiki-editor-mdx.mjs';
import {relativeComponentImport,catalogComponentAliases} from './wiki-editor-transform.mjs';
import {propose,review,decodeRecord,encodeRecord,hashText,updateStatus} from './semantic-core.mjs';
import {reportFailure} from './diagnostics.mjs';
const marker=/^\s*\{\/\* ax-semantic:([^\s]+) \*\/\}\s*\n/;
function extractPart(source,part){
 const body=part.markdown.trim();
 const match=body.match(marker);
 return {record:match?decodeRecord(match[1]):null,body:match?body.slice(match[0].length).trim():body};
}
function writeBody(record,body){return '{/* ax-semantic:'+encodeRecord(record)+' */}\n\n'+body;}
function literal(source){
 const a=source.match(/^## Texto legal consolidado \(BOE\)\s*$/m),b=source.match(/^## Elaboración de estudio\s*$/m);
 if(!a||!b||b.index<=a.index)throw Error('SEM_SOURCE_UNVERIFIED');
 return source.slice(a.index+a[0].length,b.index).trim();
}
export function installSemanticEditor(root,input,preview,history){
 const doc=root.ownerDocument,win=doc.defaultView,panel=root.querySelector('[data-semantic-panel]');
 if(!panel)return;
 const q=s=>panel.querySelector('[data-semantic-'+s+']'),status=q('status'),apply=q('apply');
 let target=null,plan=null;
 const parts=()=>splitEditorMdx(input.value,root.dataset.sourcePath).parts.filter(p=>p.tree&&!p.unclosed);
 function error(e){reportFailure(win,'editor.preview',e,'expected');status.textContent='Operación no aplicada: '+e.message;apply.disabled=true;plan=null;}
 function open(part=null){
  plan=null;apply.disabled=true;panel.hidden=false;
  try{
   if(input.readOnly)throw Error('SEM_STALE');
   const start=input.selectionStart,end=input.selectionEnd;
   part=part??parts().find(p=>start>=p.start&&start<=p.end);
   const item=part?extractPart(input.value,part):null;
   target={snapshot:input.value,part,start,end,item};
   q('review').value=item?.record?.review==='raw'?'draft':item?.record?.review??'review';
   status.textContent=item?.record?'Revisión '+item.record.revision+' · '+item.record.review+' · '+updateStatus(item.record,item.record.sourceHash):part?'Tabla existente: requiere fuente literal identificada.':'Selecciona un párrafo completo de Markdown.';
   q('comparison').textContent=item?.body??input.value.slice(start,end);
  }catch(e){target=null;error(e);}
 }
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
 function commit(p){if(!history.apply(p))throw Error('SEM_STALE');panel.hidden=true;target=null;plan=null;}
 root.querySelector('[data-semantic-open]')?.addEventListener('click',()=>open());
 q('close').addEventListener('click',()=>{panel.hidden=true;target=null;plan=null;});
 q('generate').addEventListener('click',async()=>{try{
  const t=fresh(),old=t.item?.record;
  if(old?.review==='validated'&&!win.confirm('¿Preparar sustitución de una elaboración validada? Se conserva la revisión anterior.'))return;
  let source;
  if(old)source=old.source;
  else if(t.part){if(parts().length!==1)throw Error('SEM_SOURCE_UNVERIFIED');source=literal(input.value);}
  else{
   const block=splitEditorMdx(input.value,root.dataset.sourcePath).parts.find(p=>p.markdown!==undefined&&!p.tree&&t.start>=p.start&&t.end<=p.start+p.markdown.length);
   if(!block||t.start===t.end||!(/^\s*$/.test(input.value.slice(input.value.lastIndexOf('\n',t.start-1)+1,t.start)))||!(/^\s*$/.test(input.value.slice(t.end,input.value.indexOf('\n',t.end)<0?input.value.length:input.value.indexOf('\n',t.end)))))throw Error('SEM_UNSUPPORTED');
   source=input.value.slice(t.start,t.end);
  }
  const r=await propose({source,record:old,previous:t.item?.body??'',id:root.dataset.documentId+':'+win.crypto.randomUUID(),agent:q('agent').value,authorized:old?.review==='validated'});
  fresh();plan=transaction(t,wrap(t,r.record,r.body));q('comparison').textContent='ORIGINAL\n'+source+'\n\nANTERIOR\n'+(t.item?.body??'')+'\n\nPROPUESTA\n'+r.body;panel.querySelector('details').open=true;apply.disabled=false;status.textContent='Propuesta local preparada. No se ha guardado.';
 }catch(e){error(e);}});
 apply.addEventListener('click',()=>{try{fresh();if(!plan)throw Error('SEM_STALE');commit(plan);}catch(e){error(e);}});
 q('mark').addEventListener('click',async()=>{try{const t=fresh();if(!t.item?.record)throw Error('SEM_SOURCE_UNVERIFIED');const r=await review(t.item.record,t.item.body,q('review').value);fresh();commit(transaction(t,wrap(t,r,t.item.body)));}catch(e){error(e);}});
 q('restore').addEventListener('click',()=>{try{const t=fresh();if(!t.item?.record)throw Error('SEM_SOURCE_UNVERIFIED');if(!win.confirm('¿Restaurar Markdown original? El historial publicado permanece en Git y puedes deshacer antes de guardar.'))return;commit(transaction(t,t.item.record.source));}catch(e){error(e);}});
 // The preview uses exact source offsets, not title matching. No TT05 edits.
 const observer=new win.MutationObserver(()=>{for(const table of preview.querySelectorAll('astro-xmind-tree-table[data-source-start]')){
  if(table.querySelector('[data-semantic-table-button]'))continue;
  const btn=doc.createElement('button');btn.type='button';btn.dataset.semanticTableButton='';btn.dataset.readingIgnore='';btn.textContent='Transformación semántica';btn.addEventListener('click',()=>{const p=parts().find(p=>p.start===Number(table.dataset.sourceStart));if(p)open(p);else error(Error('SEM_STALE'));});table.querySelector('.tree-table-frame')?.prepend(btn);
 }});
 observer.observe(preview,{childList:true,subtree:true});
}
