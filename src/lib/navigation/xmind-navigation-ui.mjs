import {loadPinnedCore} from '../tt05-core-pin.mjs';
import {readDocumentSnapshot,saveDocumentTransaction,assertNavigationSandbox,readHistoricalDocumentSnapshot} from './document-persist.mjs';
import {exportContentXmind,reviewNavigationExchange,OrphanContentError} from './xmind-content.mjs';
import {readContentBlocks} from './document-blocks.mjs';
import {splitDocumentSource} from './document-source.mjs';
import {documentSnapshot,planDocumentNavigationRestore,copyDocumentBranch,planDocumentTransaction} from './document-transaction.mjs';
import {getDescendants} from './index.mjs';

// Explicit opt-in developer surface; default production sidebar has no button.
export function installNavigationXmind(doc,{loadCore=loadPinnedCore,readSnapshot=readDocumentSnapshot,saveTransaction=saveDocumentTransaction,readHistorical=readHistoricalDocumentSnapshot}={}){
 const buttons=[...doc.querySelectorAll('[data-nav-xmind-experiment]')].filter(b=>!b.dataset.installed);
 if(!buttons.length)return;
 const win=doc.defaultView;
 const el=(tag,text)=>{const e=doc.createElement(tag);if(text)e.textContent=text;return e;};
 const button=(text,key)=>{const e=el('button',text);e.type='button';e.dataset.navXmind=key;return e;};
 const dialog=el('dialog'),title=el('h2','Editar rama XMind (experimental)'),close=button('Cerrar','close');
 dialog.dataset.branchXmindDialog='';dialog.dataset.navXmindDialog='';dialog.setAttribute('aria-label','Editar rama documental');
 const header=el('header');header.append(title,close);
 const label=el('label','Rama de ensayo GitHub (dev/nav-sandbox-…)'),target=el('input');
 target.type='text';target.placeholder='dev/nav-sandbox-prueba';target.autocomplete='off';label.append(target);
 const status=el('p');status.dataset.branchXmindStatus='';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 const progress=el('progress');progress.hidden=true;progress.setAttribute('aria-label','Procesando');
 const exportButton=button('Descargar rama editable','export'),importButton=button('Revisar XMind editado','import');
 const history=el('input');history.type='text';history.placeholder='SHA completo (40 caracteres)';history.autocomplete='off';history.dataset.navXmind='history';
 const historyLabel=el('label','Revisión histórica del nodo y sus descendientes actuales');historyLabel.append(history);
 const historyButton=button('Revisar restauración histórica','restore');
 const restoreBlocks=el('input');restoreBlocks.type='checkbox';restoreBlocks.dataset.navXmind='restore-blocks';
 const restoreLabel=el('label',' Incluir bloques compatibles con las mismas identidades');restoreLabel.prepend(restoreBlocks);
 const copyLoad=button('Elegir destino de copia','copy-load'),copyParent=el('select'),copyOrder=el('input'),copyReview=button('Revisar copia de rama','copy-review');
 copyParent.dataset.navXmind='copy-parent';copyParent.setAttribute('aria-label','Padre de la copia');copyParent.disabled=true;
 copyOrder.dataset.navXmind='copy-order';copyOrder.type='number';copyOrder.min='0';copyOrder.step='1';copyOrder.value='10';copyOrder.setAttribute('aria-label','Orden de la copia');copyReview.disabled=true;
 const copyPanel=el('details');copyPanel.append(el('summary','Copiar rama (nuevas identidades)'),copyLoad,copyParent,copyOrder,copyReview);
 const picker=el('input');picker.type='file';picker.accept='.xmind';picker.hidden=true;picker.dataset.navXmind='file';
 const download=el('a','Descargar archivo preparado');download.hidden=true;
 const review=el('div');review.dataset.branchXmindReview='';
 const save=button('Guardar transacción en rama de ensayo','save');save.hidden=true;save.disabled=true;
 const receipt=el('a','Ver commit de ensayo');receipt.hidden=true;receipt.target='_blank';receipt.rel='noopener';
 dialog.append(header,label,status,progress,exportButton,importButton,picker,download,historyLabel,restoreLabel,historyButton,copyPanel,review,save,receipt);doc.body.append(dialog);
 let scope=null,busy=false,snapshot=null,proposal=null,activeTarget=null,url=null;
 function message(text,state='idle'){status.textContent=text;status.dataset.state=state;}
 function lock(value){
  busy=value;progress.hidden=!value;
  close.disabled=target.disabled=exportButton.disabled=importButton.disabled=history.disabled=historyButton.disabled=restoreBlocks.disabled=copyLoad.disabled=copyOrder.disabled=value;
  copyParent.disabled=copyReview.disabled=value||!copyParent.options.length;
  save.disabled=value||!proposal?.plan.files.length;
 }
 function reset(){
  snapshot=null;proposal=null;activeTarget=null;copyParent.replaceChildren();review.replaceChildren();save.hidden=true;save.disabled=true;receipt.hidden=true;download.hidden=true;
  copyParent.disabled=copyReview.disabled=true;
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
   message('Selecciona una rama de ensayo. La hoja conserva jerarquía y bloques compatibles. No borra documentos ni permite editar componentes opacos.');
   if(!dialog.open){if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');}
  });
 }
 function shut(){if(busy)return;reset();if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open');}
 close.addEventListener('click',shut);dialog.addEventListener('cancel',e=>{e.preventDefault();shut();});
 target.addEventListener('input',()=>{reset();message('Rama cambiada. Descarga o revisa el mapa de nuevo.');});
 function invalidate(){proposal=null;review.replaceChildren();save.hidden=true;save.disabled=true;receipt.hidden=true;message('Selección cambiada. Vuelve a revisar.');}
 history.addEventListener('input',invalidate);restoreBlocks.addEventListener('change',invalidate);copyParent.addEventListener('change',invalidate);copyOrder.addEventListener('input',invalidate);
 win.addEventListener('pagehide',()=>{if(url)win.URL.revokeObjectURL(url);},{once:true});
 exportButton.addEventListener('click',()=>void run(async()=>{
  reset();const s=await getSnapshot();
  const result=await exportContentXmind(await loadCore(),s,scope);
  url=win.URL.createObjectURL(new win.Blob([result.bytes],{type:'application/zip'}));
  download.href=url;download.download=result.filename;download.hidden=false;download.click();
  message('Rama preparada desde '+s.revision.slice(0,7)+'. Conserva las notas de identidad.','success');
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
   const core=await loadCore(),bytes=new Uint8Array(await file.arrayBuffer());
   try{
    proposal=await reviewNavigationExchange(core,bytes,s,scope);showProposal(s);
   }catch(error){
    if(!(error instanceof OrphanContentError))throw error;
    showOrphans(error,core,bytes,s);
   }
  });
 });
 function showOrphans(error,core,bytes,s){
  message(error.message,'error');
  const choices=[];
  for(const orphan of error.orphans){
   const label=el('label',orphan.path.join(' / ')+' — '+orphan.title);
   const select=el('select');select.dataset.navXmind='orphan-destination';
   const empty=el('option','Seleccionar destino…');empty.value='';select.append(empty);
   for(const destination of error.destinations){
    const option=el('option',destination.path.join(' / ')+' · '+destination.id);
    option.value=destination.id;select.append(option);
   }
   label.append(select);review.append(label);choices.push({orphan,select});
  }
  if(!error.destinations.length){
   review.append(el('p','No hay bloques nuevos vacíos compatibles. Corrige el mapa y vuelve a revisarlo.'));return;
  }
  const confirm=button('Confirmar destinos y revisar cambios','orphan-review');review.append(confirm);
  const check=()=>{
   const selected=choices.map(c=>c.select.value);
   confirm.disabled=selected.some(v=>!v)||new Set(selected).size!==selected.length;
  };
  choices.forEach(c=>c.select.addEventListener('change',check));check();
  confirm.addEventListener('click',()=>void run(async()=>{
   if(!review.contains(confirm)||snapshot!==s||confirm.disabled)return;
   const relocations=choices.map(c=>({source:c.orphan.id,target:c.select.value}));
   proposal=null;save.hidden=true;
   proposal=await reviewNavigationExchange(core,bytes,s,scope,{relocations});
   review.replaceChildren();showProposal(s);
  }));
 }
 function showProposal(s,historical){
  const base=documentSnapshot(s),before=base.index;
  for(const c of proposal.changes){
    const row=el('section'),id=c.create?proposal.plan.aliases[c.tempId]:c.id;
    const final=proposal.plan.index.nodes[id];
    const previous=before.nodes[id];
    row.append(el('strong',(c.create?'Alta: ':'Cambio: ')+final.title),el('p',id+' · Padre: '+(final.parent??'raíz')+' · Orden: '+(final.order??'sin orden')));
    if(previous)row.append(el('p','Antes: '+previous.title+' · Padre: '+(previous.parent??'raíz')+' · Orden: '+(previous.order??'sin orden')),el('p',c.blocks?'Se mantiene ruta; revisar bloques a continuación.':'Se mantiene contenido y ruta'));
    const blocks=c.blocks??c.create?.blocks;
    if(blocks){
     const old=base.files.get(id),previousBlocks=old?readContentBlocks(splitDocumentSource(old.source).body,old.path,id):[];
     const detail=el('details');detail.append(el('summary','Bloques: '+previousBlocks.length+' → '+blocks.length));
     for(const [label,list] of [['Antes',previousBlocks],['Después',blocks]])for(const b of list){
      detail.append(el('strong',label+' · '+b.kind+' · '+b.id),el('pre',b.markdown));
     }
     row.append(detail);
    }
    if(c.create?.body!==undefined){const detail=el('details');detail.append(el('summary','Contenido de copia'),el('pre',c.create.body));row.append(detail);}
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
  const includeBlocks=restoreBlocks.checked;proposal={...planDocumentNavigationRestore(s,previous,ids,{includeBlocks}),history:{snapshot:previous,ids,includeBlocks}};
  showProposal(s,ref);
 }));
 copyLoad.addEventListener('click',()=>void run(async()=>{
  invalidate();const s=await getSnapshot(),index=documentSnapshot(s).index;copyParent.replaceChildren();
  for(const id of index.traversal){const n=index.nodes[id],option=el('option','　'.repeat(n.ancestors.length)+n.title+' · '+id);option.value=id;copyParent.append(option);}
  copyParent.value=index.nodes[scope]?.parent??index.rootId;
  message('Selecciona el destino y orden editorial. La copia recibe nuevas identidades.');
 }));
 copyReview.addEventListener('click',()=>void run(async()=>{
  invalidate();const s=await getSnapshot();
  if(!copyOrder.value.trim())throw Error('Indica un orden editorial.');
  const changes=copyDocumentBranch(s,scope,copyParent.value,Number(copyOrder.value));
  proposal={changes,plan:planDocumentTransaction(s,changes)};showProposal(s);
 }));
 save.addEventListener('click',()=>void run(async()=>{
  if(!proposal?.plan.files.length)return;
  const branch=checkedTarget();
  if(branch!==activeTarget)throw Error('La rama cambió. Vuelve a revisar.');
  const result=await saveTransaction(win,branch,snapshot,proposal.changes,proposal.plan,{progress:text=>message(text),history:proposal.history});
  reset();receipt.href=result.url;receipt.hidden=false;message('Commit confirmado en '+branch+': '+result.commit.slice(0,7)+'. No se ha modificado main.','success');
 }));
}

