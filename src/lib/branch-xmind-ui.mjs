import {branchPilot,branchDefinition,exportBranchXmind,planBranchImport} from './branch-xmind-roundtrip.mjs';
import {readBranchSnapshot,saveBranchPlan} from './branch-xmind-persist.mjs';
import {loadPinnedCore} from './tt05-core-pin.mjs';

export function installBranchXmind(doc,{loadCore=loadPinnedCore,readSnapshot=readBranchSnapshot,savePlan=saveBranchPlan}={}){
 const menus=[...doc.querySelectorAll('[data-branch-xmind-menu]')];
 if(!menus.length||menus[0].dataset.installed)return;
 let menu=menus[0],definition=branchPilot;
 menus.forEach(m=>m.dataset.installed='true');
 const sidebar=doc.querySelector('[data-xmind-navigation], [data-xmind-navigation-url]');
 let index=JSON.parse(sidebar?.dataset.xmindNavigation??'null');
 async function ensureIndex(){
  if(index)return;
  const href=sidebar?.dataset.xmindNavigationUrl;
  if(!href)throw Error('No se encuentra el índice de navegación.');
  const response=await win.fetch(href);
  if(!response.ok)throw Error('No se pudo cargar el índice de navegación.');
  const result=await response.json();
  if(!Array.isArray(result?.traversal)||!result?.nodes)throw Error('Índice de navegación inválido.');
  index=result;
 }
 function activate(m){menu=m;definition=m.dataset.branchId?branchDefinition(index,m.dataset.branchId):branchPilot;if(!definition)throw Error('La rama ya no está disponible en el índice.');title.textContent=definition.title;settings.href=m.dataset.settingsUrl;return true;}
 const win=doc.defaultView;
 const el=(tag,text)=>{const e=doc.createElement(tag);if(text)e.textContent=text;return e;};
 const button=text=>{const b=el('button',text);b.type='button';return b;};
 const dialog=el('dialog'),header=el('header'),title=el('h2',branchPilot.title),close=button('Cerrar');
 dialog.dataset.branchXmindDialog='';dialog.setAttribute('aria-label','Edición de rama XMind');header.append(title,close);
 const status=el('p');status.dataset.branchXmindStatus='';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 const progress=el('progress');progress.hidden=true;progress.setAttribute('aria-label','Procesando rama');
 const select=button('Seleccionar XMind'),file=el('input');file.type='file';file.accept='.xmind';file.hidden=true;
 const link=el('a','Descargar archivo preparado');link.hidden=true;
 const list=el('div');list.dataset.branchXmindReview='';
 const save=button('Guardar cambios');save.dataset.branchXmindSave='';save.disabled=true;save.hidden=true;
 const commitLink=el('a','Ver commit en GitHub');commitLink.hidden=true;commitLink.target='_blank';commitLink.rel='noopener';
 const settings=el('a','Configuración de GitHub');settings.href=menu.dataset.settingsUrl;settings.hidden=true;
 dialog.append(header,status,progress,select,file,link,list,save,commitLink,settings);doc.body.append(dialog);
 let busy=false,plan=null,url=null;
 function message(text,state='idle'){status.textContent=text;status.dataset.state=state;}
 function lock(value){busy=value;progress.hidden=!value;close.disabled=select.disabled=value;save.disabled=value||!plan?.documents.some(d=>!d.unchanged);}
 function clear(){plan=null;list.replaceChildren();save.hidden=true;save.disabled=true;commitLink.hidden=true;settings.hidden=true;link.hidden=true;if(url){win.URL.revokeObjectURL(url);url=null;}}
 function open(){clear();menu.open=false;if(!dialog.open){if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');}}
 function shut(){if(busy)return;clear();if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open');}
 close.addEventListener('click',shut);dialog.addEventListener('cancel',e=>{e.preventDefault();shut();});
 win.addEventListener('pagehide',()=>{if(url)win.URL.revokeObjectURL(url);},{once:true});
 function error(e){plan=null;save.disabled=true;message(e?.message??'No se pudo completar la operación.','error');settings.hidden=false;}
 async function download(){
  if(busy)return;open();select.hidden=true;lock(true);
  try{
   message('Leyendo los documentos de GitHub…');
   const {documents}=await readSnapshot(win,definition);
   message('Preparando XMind de la rama…');
   const result=await exportBranchXmind(await loadCore(),documents,definition);
   url=win.URL.createObjectURL(new win.Blob([result.bytes],{type:'application/zip'}));
   link.href=url;link.download=result.filename;link.hidden=false;link.click();
   message('XMind preparado: índice y '+(result.tableCount??7)+' hojas. Conserva las notas de las raíces.','success');
  }catch(e){error(e);}finally{lock(false);}
 }
 function choose(){if(!busy){file.value='';file.click();}}
 select.addEventListener('click',choose);
 for(const m of menus){
  m.querySelector('[data-branch-xmind-download]').addEventListener('click',()=>{void start(m,false);});
  m.querySelector('[data-branch-xmind-upload]').addEventListener('click',()=>{void start(m,true);});
 }
 async function start(m,upload){
  if(busy)return;
  menu=m;settings.href=m.dataset.settingsUrl;open();select.hidden=true;
  const alreadyLoaded=!m.dataset.branchId||!!index;
  try{
   if(!alreadyLoaded){lock(true);message('Cargando índice de navegación…');await ensureIndex();lock(false);}
   activate(m);
   if(!upload){void download();return;}
   select.hidden=false;message('Selecciona el XMind editado de la rama.');
   // El selector necesita un gesto directo: si hubo una solicitud de red,
   // dejamos el botón disponible para continuar sin perder activación.
   if(alreadyLoaded)choose();
  }catch(e){error(e);lock(false);}
 }
 function review(result){
  list.replaceChildren();plan=result;
  const count=plan.documents.filter(d=>!d.unchanged).length;
  message(count+' modificados · '+(plan.documents.length-count)+' sin cambios. '+(count?'Revisa las elaboraciones. No se ha guardado nada.':'No hay nada que guardar.'),'success');
  for(const d of plan.documents){
   const row=el('section');row.append(el('strong',d.title+' — '+(d.unchanged?'Sin cambios':d.literalVerified===false?'Modificado':'Modificado · literal verificado')));
   if(!d.unchanged){
    const details=el('details');details.append(el('summary','Comparar PMD anterior y propuesto'),el('h3','Anterior'),el('pre',d.beforeBody),el('h3','Propuesto'),el('pre',d.afterBody));row.append(details);
   }
   list.append(row);
  }
  save.hidden=!count;save.textContent='Guardar '+count+(definition===branchPilot?' artículos':' documentos')+' en un commit';
 }
 file.addEventListener('change',async()=>{
  const selected=file.files?.[0];if(!selected||busy)return;
  clear();lock(true);
  try{
   if(!/\.xmind$/i.test(selected.name)||selected.size<22||selected.size>32*1024*1024)throw Error('Selecciona un archivo .xmind de hasta 32 MiB.');
   message('Leyendo XMind: '+selected.name+'…');
   const bytes=new Uint8Array(await selected.arrayBuffer());
   message('Comprobando identidad y revisión de todos los documentos…');
   const {documents}=await readSnapshot(win,definition);
   review(await planBranchImport(await loadCore(),bytes,documents,definition));
  }catch(e){error(e);}finally{lock(false);}
 });
 save.addEventListener('click',async()=>{
  if(busy||!plan||save.disabled)return;
  lock(true);
  try{
   const result=await savePlan(win,plan,text=>message(text),definition);
   plan=null;save.hidden=true;select.hidden=true;
   if(result.unchanged){message('No hay cambios que guardar.','success');return;}
   commitLink.href=result.url;commitLink.hidden=false;
   message('Guardados '+result.count+(definition===branchPilot?' artículos':' documentos')+' en un commit. Publicación de la wiki pendiente de GitHub Actions.','success');
  }catch(e){error(e);}finally{lock(false);}
 });
}

