import {loadPinnedCore} from '../tt05-core-pin.mjs';
import {readDocumentSnapshot,saveDocumentTransaction,assertNavigationSandbox,readHistoricalDocumentSnapshot} from './document-persist.mjs';
import {exportNavigationXmind,planNavigationXmindImport} from './xmind-navigation.mjs';
import {documentSnapshot,planDocumentNavigationRestore} from './document-transaction.mjs';
import {getDescendants} from './index.mjs';

// Explicit opt-in developer surface; default production sidebar has no button.
export function installNavigationXmind(doc,{loadCore=loadPinnedCore,readSnapshot=readDocumentSnapshot,saveTransaction=saveDocumentTransaction,readHistorical=readHistoricalDocumentSnapshot}={}){
 const buttons=[...doc.querySelectorAll('[data-nav-xmind-experiment]')].filter(b=>!b.dataset.installed);
 if(!buttons.length)return;
 const win=doc.defaultView;
 const el=(tag,text)=>{const e=doc.createElement(tag);if(text)e.textContent=text;return e;};
 const button=(text,key)=>{const e=el('button',text);e.type='button';e.dataset.navXmind=key;return e;};
 const dialog=el('dialog'),title=el('h2','Editar jerarquía XMind (experimental)'),close=button('Cerrar','close');
 dialog.dataset.branchXmindDialog='';dialog.dataset.navXmindDialog='';dialog.setAttribute('aria-label','Editar jerarquía documental');
 const header=el('header');header.append(title,close);
 const label=el('label','Rama de ensayo GitHub (dev/nav-sandbox-…)'),target=el('input');
 target.type='text';target.placeholder='dev/nav-sandbox-prueba';target.autocomplete='off';label.append(target);
 const status=el('p');status.dataset.branchXmindStatus='';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 const progress=el('progress');progress.hidden=true;progress.setAttribute('aria-label','Procesando');
 const exportButton=button('Descargar índice editable','export'),importButton=button('Revisar XMind editado','import');
 const history=el('input');history.type='text';history.placeholder='SHA completo (40 caracteres)';history.autocomplete='off';history.dataset.navXmind='history';
 const historyLabel=el('label','Revisión histórica del nodo y sus descendientes actuales');historyLabel.append(history);
 const historyButton=button('Revisar restauración de jerarquía','restore');
 const picker=el('input');picker.type='file';picker.accept='.xmind';picker.hidden=true;picker.dataset.navXmind='file';
 const download=el('a','Descargar archivo preparado');download.hidden=true;
 const review=el('div');review.dataset.branchXmindReview='';
 const save=button('Guardar transacción en rama de ensayo','save');save.hidden=true;save.disabled=true;
 const receipt=el('a','Ver commit de ensayo');receipt.hidden=true;receipt.target='_blank';receipt.rel='noopener';
 dialog.append(header,label,status,progress,exportButton,importButton,picker,download,historyLabel,historyButton,review,save,receipt);doc.body.append(dialog);
 let scope=null,busy=false,snapshot=null,proposal=null,activeTarget=null,url=null;
 function message(text,state='idle'){status.textContent=text;status.dataset.state=state;}
 function lock(value){
  busy=value;progress.hidden=!value;
  close.disabled=target.disabled=exportButton.disabled=importButton.disabled=history.disabled=historyButton.disabled=value;
  save.disabled=value||!proposal?.plan.files.length;
 }
 function reset(){
  snapshot=null;proposal=null;activeTarget=null;review.replaceChildren();save.hidden=true;save.disabled=true;receipt.hidden=true;download.hidden=true;
  if(url){win.URL.revokeObjectURL(url);url=null;}
 }
 function checkedTarget(){
  const value=target.value.trim();
  assertNavigationSandbox(value);
  return value;
 }
 async function run(action){
  if(busy)return;lock(true);
  try{await action();}
  catch(error){reset();message(error.message||'Operación no confirmada.','error');}
  finally{lock(false);}
 }
 async function getSnapshot(){
  const branch=checkedTarget();
  if(!snapshot||activeTarget!==branch){
   message('Leyendo inventario completo de la rama de ensayo…');
   snapshot=await readSnapshot(win,branch);activeTarget=branch;
  }
  return snapshot;
 }
 for(const b of buttons){
  b.dataset.installed='true';
  b.addEventListener('click',()=>{
   if(busy)return;reset();scope=b.closest('[data-branch-id]')?.dataset.branchId;
   b.closest('details')?.removeAttribute('open');
   message('Selecciona una rama de ensayo. El índice solo edita jerarquía, orden y títulos; no borra documentos ni modifica tablas.');
   if(!dialog.open){if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');}
  });
 }
 function shut(){if(busy)return;reset();if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open');}
 close.addEventListener('click',shut);dialog.addEventListener('cancel',e=>{e.preventDefault();shut();});
 target.addEventListener('input',()=>{reset();message('Rama cambiada. Descarga o revisa el mapa de nuevo.');});
 history.addEventListener('input',()=>{proposal=null;review.replaceChildren();save.hidden=true;save.disabled=true;receipt.hidden=true;message('Revisión histórica cambiada. Vuelve a revisar.');});
 win.addEventListener('pagehide',()=>{if(url)win.URL.revokeObjectURL(url);},{once:true});
 exportButton.addEventListener('click',()=>void run(async()=>{
  reset();const s=await getSnapshot();
  const result=exportNavigationXmind(await loadCore(),s,scope);
  url=win.URL.createObjectURL(new win.Blob([result.bytes],{type:'application/zip'}));
  download.href=url;download.download=result.filename;download.hidden=false;download.click();
  message('Índice preparado desde '+s.revision.slice(0,7)+'. Conserva las notas de identidad.','success');
 }));
 importButton.addEventListener('click',()=>{
  if(busy)return;try{checkedTarget();picker.value='';picker.click();}catch(e){message(e.message,'error');}
 });
 picker.addEventListener('change',()=>{
  const file=picker.files?.[0];if(!file)return;
  void run(async()=>{
   proposal=null;save.hidden=true;review.replaceChildren();
   if(!/\.xmind$/i.test(file.name)||file.size<22||file.size>32*1024*1024)throw Error('Selecciona un XMind de hasta 32 MiB.');
   const s=await getSnapshot();
   proposal=planNavigationXmindImport(await loadCore(),new Uint8Array(await file.arrayBuffer()),s,scope);
   showProposal(s);
  });
 });
 function showProposal(s,historical){
  const before=documentSnapshot(s).index;
  for(const c of proposal.changes){
    const row=el('section'),id=c.create?proposal.plan.aliases[c.tempId]:c.id;
    const final=proposal.plan.index.nodes[id];
    const previous=before.nodes[id];
    row.append(el('strong',(c.create?'Alta: ':'Cambio: ')+final.title),el('p',id+' · Padre: '+(final.parent??'raíz')+' · Orden: '+(final.order??'sin orden')));
    if(previous)row.append(el('p','Antes: '+previous.title+' · Padre: '+(previous.parent??'raíz')+' · Orden: '+(previous.order??'sin orden')),el('p','Se mantiene contenido y ruta'));
    review.append(row);
   }
   message((historical?'Restauración desde '+historical.slice(0,7)+' · los documentos nuevos se conservan. ':'')+proposal.changes.length+' cambios documentales · '+proposal.plan.files.length+' archivos · '+proposal.plan.reserved.length+' IDs nuevos. Nada guardado.','success');
   save.hidden=!proposal.plan.files.length;
 }
 historyButton.addEventListener('click',()=>void run(async()=>{
  const ref=history.value.trim();
  if(!/^[a-f0-9]{40}$/.test(ref))throw Error('Indica el SHA completo del commit histórico.');
  reset();const s=await getSnapshot();
  message('Verificando el ancestro y su inventario documental…');
  const previous=await readHistorical(win,activeTarget,s,ref);
  const old=documentSnapshot(previous),current=documentSnapshot(s);
  if(!old.index.nodes[scope])throw Error('El nodo seleccionado no existía en esa revisión.');
  const ids=getDescendants(current.index,scope,{includeSelf:true}).map(n=>n.id).filter(id=>old.index.nodes[id]);
  proposal={...planDocumentNavigationRestore(s,previous,ids),history:{snapshot:previous,ids}};
  showProposal(s,ref);
 }));
 save.addEventListener('click',()=>void run(async()=>{
  if(!proposal?.plan.files.length)return;
  const branch=checkedTarget();
  if(branch!==activeTarget)throw Error('La rama cambió. Vuelve a revisar.');
  const result=await saveTransaction(win,branch,snapshot,proposal.changes,proposal.plan,{progress:text=>message(text),history:proposal.history});
  reset();receipt.href=result.url;receipt.hidden=false;message('Commit confirmado en '+branch+': '+result.commit.slice(0,7)+'. No se ha modificado main.','success');
 }));
}
