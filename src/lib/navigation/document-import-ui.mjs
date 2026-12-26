import {readDocumentSnapshot,saveDocumentTransaction,assertNavigationSandbox} from './document-persist.mjs';
import {documentSnapshot,maxDocumentTitleLength} from './document-transaction.mjs';
import {planDocumentImport,splitDocumentDraft,importOriginalBytes} from './document-import.mjs';
import {prepareImportFile,importKinds,maxOriginalBytes,maxImportDocuments,maxBatchOriginalBytes} from './document-import-format.mjs';
import {ecoRepresentationCatalog,attachEcoRepresentationIcon} from '../eco-representation-catalog.mjs';
import {loadPinnedCore} from '../tt05-core-pin.mjs';
import {leerPaginasPdf} from '../convocatoria-pdf.mjs';
import {renderEditorMarkdown} from '../markdown-gfm.mjs';
import {translate,toList} from '../semantic-core.mjs';
import {pmdRows} from '../pmd-rows.mjs';
import {renderTreeTableHtml} from '../../../examples/astro-component-lab/src/components/tree-table-model.ts';

export function installDocumentImport(doc,{readSnapshot=readDocumentSnapshot,saveTransaction=saveDocumentTransaction,readPdf=leerPaginasPdf}={}){
 const triggers=[...doc.querySelectorAll('[data-doc-import]')].filter(e=>!e.dataset.installed);
 if(!triggers.length)return;
 const win=doc.defaultView;
 const el=(tag,text='')=>{const e=doc.createElement(tag);e.textContent=text;return e;};
 const button=(text,key)=>{const b=el('button',text);b.type='button';b.dataset.docImportAction=key;return b;};
 const field=(label,control)=>{const l=el('label',label+' ');l.append(control);return l;};
 const dialog=el('dialog');dialog.dataset.branchXmindDialog='';dialog.dataset.docImportDialog='';
 dialog.setAttribute('aria-label','Importar documentos');
 const header=el('header'),close=button('Cerrar','close');header.append(el('h2','Importar documentos'),close);
 const target=el('input');target.type='text';target.placeholder='dev/nav-sandbox-prueba';target.autocomplete='off';
 const load=button('Cargar árbol de destino','load'),picker=el('input');picker.type='file';picker.multiple=true;picker.dataset.docImportFiles='';
 const branch=button('Añadir rama vacía','branch'),reviewButton=button('Revisar propuesta','review'),save=button('Guardar un único commit de ensayo','save');
 save.dataset.branchXmindSave='';save.disabled=true;
 const status=el('p');status.dataset.branchXmindStatus='';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 const itemsPanel=el('div'),review=el('div');review.dataset.branchXmindReview='';
 const receipt=el('a','Ver commit de ensayo');receipt.hidden=true;receipt.target='_blank';receipt.rel='noopener';
 dialog.append(header,el('p','Solo ramas de ensayo. El original en Base64 y los derivados quedarán en GitHub: no subas documentos privados o sensibles.'),field('Rama GitHub',target),load,status,field('Archivos (máximo 600 KiB por archivo)',picker),branch,itemsPanel,reviewButton,review,save,receipt);
 doc.body.append(dialog);
 let snapshot=null,index=null,items=[],scope=null,busy=false,proposal=null,activeTarget=null,nextId=0,created=null;
 const message=(text,state='idle')=>{status.textContent=text;status.dataset.state=state;};
 function invalidate(){proposal=null;review.replaceChildren();save.disabled=true;receipt.hidden=true;}
 function lock(value){
  busy=value;
  for(const control of dialog.querySelectorAll('button,input,textarea,select'))control.disabled=value;
  picker.disabled=branch.disabled=reviewButton.disabled=value||!snapshot;
  save.disabled=value||!proposal?.plan.files.length;
 }
 function reset(){snapshot=null;index=null;items=[];itemsPanel.replaceChildren();created=null;activeTarget=null;nextId=0;picker.value='';invalidate();lock(false);}
 function checkedTarget(){
  const value=target.value.trim();
  assertNavigationSandbox(value);
  return value;
 }
 async function run(action){if(busy)return;lock(true);try{await action();}catch(e){invalidate();message(e.message||'Operación no confirmada.','error');}finally{lock(false);}}
 function defaultParent(){return index?.nodes[scope]?scope:index.rootId;}
 function option(select,value,label){const o=el('option',label);o.value=value;select.append(o);}
 function excluded(id){return [id,...index.nodes[id].ancestors].some(k=>/(?:^|\/)(?:aurora|fuentes)(?:\/|$)/i.test(index.nodes[k].url));}
 function renderItems(){
  itemsPanel.replaceChildren();
  for(const item of items){
   const section=el('section');section.dataset.docImportItem=item.tempId;
   const remove=button('Quitar','remove');remove.addEventListener('click',()=>{if(busy)return;items=items.filter(i=>i!==item);for(const i of items)if(i.parent===item.tempId){i.parent=defaultParent();i.position=null;}invalidate();renderItems();});
   const title=el('input');title.value=item.title;title.maxLength=maxDocumentTitleLength;
   title.addEventListener('input',()=>{item.title=title.value;invalidate();});
   title.addEventListener('change',renderItems);
   section.append(el('strong',item.tempId+' · '+(item.original?.name??'Nueva rama')),remove,field('Título',title));
   if(item.warning)section.append(el('p',item.warning));
   if(item.original){
    const original=button('Descargar original','original');
    original.addEventListener('click',()=>{const data=Uint8Array.from(win.atob(item.original.base64),c=>c.charCodeAt(0)),url=win.URL.createObjectURL(new win.Blob([data]));const link=el('a');link.href=url;link.download=item.original.name;link.click();win.setTimeout(()=>win.URL.revokeObjectURL(url),1000);});
    section.append(el('small',item.original.bytes+' bytes · SHA-256 '+item.original.sha256),original);
   }
   const destination=el('select');destination.dataset.docImportDestination='';
   for(const id of index.traversal){const n=index.nodes[id];if(!excluded(id))option(destination,id,'　'.repeat(n.ancestors.length)+n.title+' · '+id);}
   for(const other of items)if(other!==item)option(destination,other.tempId,'＋ '+other.title+' · '+other.tempId);
   if(![...destination.options].some(o=>o.value===item.parent))item.parent=index.rootId;
   destination.value=item.parent;
   destination.addEventListener('change',()=>{item.parent=destination.value;item.position=null;invalidate();renderItems();});
   const position=el('select');position.dataset.docImportPosition='';
   option(position,'','Al final');
   // The exact batch order is reviewed after all inserted siblings are known.
   const siblings=[...(index.nodes[item.parent]?.children??[])];
   for(const earlier of items.slice(0,items.indexOf(item)))if(earlier.parent===item.parent)siblings.splice(earlier.position??siblings.length,0,earlier.tempId);
   siblings.forEach((id,i)=>option(position,String(i),'Antes de '+(index.nodes[id]?.title??items.find(x=>x.tempId===id)?.title??id)));
   position.value=item.position===null?'':String(item.position);
   if(position.value==='')item.position=null;
   position.addEventListener('change',()=>{item.position=position.value===''?null:Number(position.value);invalidate();renderItems();});
   section.append(field('Destino (árbol)',destination),field('Posición',position));
   if(item.headings?.length){const details=el('details');details.append(el('summary','Jerarquía de encabezados detectada'));const list=el('ul');const labels={title:'Título',chapter:'Capítulo',section:'Sección',subsection:'Subsección',article:'Artículo',annex:'Anexo',part:'Parte',disposition:'Disposición',heading:'Encabezado'};for(const h of item.headings)list.append(el('li','　'.repeat(h.level-1)+(labels[h.kind]??'Encabezado')+' · '+h.title));details.append(list);section.append(details);}
   if(item.headings?.length>1&&['markdown','text'].includes(item.method)){
    const split=button('Dividir por encabezados','split-headings');
    split.addEventListener('click',()=>{if(busy)return;try{
     const parts=splitDocumentDraft(item,()=> '@import-'+(++nextId));
     const candidate=items.flatMap(x=>x===item?parts:[x]);
     if(candidate.length>maxImportDocuments||importOriginalBytes(candidate)>maxBatchOriginalBytes)throw Error('División: supera el límite del lote.');
     items=candidate;invalidate();renderItems();message('División propuesta. Revisa destinos y contenido antes de guardar.');
    }catch(e){message(e.message,'error');}});
    section.append(split);
   }
   for(const block of item.blocks??[]){
    const panel=el('section');panel.dataset.docImportBlock=block.id;
    const icons=el('div');icons.setAttribute('role','group');icons.setAttribute('aria-label','Representación de '+block.id);
    for(const kind of importKinds){
     const choice=button(ecoRepresentationCatalog[kind].label,'representation');choice.dataset.kind=kind;
     attachEcoRepresentationIcon(doc,choice,kind);choice.setAttribute('aria-pressed',String(block.kind===kind));
     choice.addEventListener('click',()=>{block.kind=kind;for(const b of icons.children)b.setAttribute('aria-pressed',String(b.dataset.kind===kind));invalidate();});icons.append(choice);
    }
    const convert=button('Proponer lista con reglas locales','convert');
    convert.addEventListener('click',()=>{try{block.markdown=toList(translate(block.markdown));block.kind='treetable';invalidate();renderItems();message('Propuesta local: revisa la lista frente al original conservado.');}catch{message('Las reglas locales no son compatibles con este bloque. Se conserva el texto.','error');}});
    const up=button('Subir bloque','up'),down=button('Bajar bloque','down'),removeBlock=button('Quitar bloque','remove-block');
    const move=delta=>{const i=item.blocks.indexOf(block),j=i+delta;if(j<0||j>=item.blocks.length)return;[item.blocks[i],item.blocks[j]]=[item.blocks[j],item.blocks[i]];invalidate();renderItems();};
    up.addEventListener('click',()=>move(-1));down.addEventListener('click',()=>move(1));
    removeBlock.addEventListener('click',()=>{if(item.blocks.length===1){message('Conserva al menos un bloque.','error');return;}item.blocks=item.blocks.filter(b=>b!==block);invalidate();renderItems();});
    const text=el('textarea');text.rows=5;text.value=block.markdown;text.dataset.docImportText='';
    text.addEventListener('input',()=>{block.markdown=text.value;invalidate();});
    panel.append(icons,field('Contenido de '+block.id,text),convert,up,down,removeBlock);section.append(panel);
   }
   if(item.blocks){const addBlock=button('Añadir bloque','add-block');addBlock.addEventListener('click',()=>{if(item.blocks.length>=100){message('Máximo de 100 bloques.','error');return;}item.nextBlockId=(item.nextBlockId??Math.max(0,...item.blocks.map(b=>Number(b.id.slice(1)))))+1;item.blocks.push({id:'b'+item.nextBlockId,kind:'markdown',markdown:''});invalidate();renderItems();});section.append(addBlock);}
   itemsPanel.append(section);
  }
  lock(busy);
 }
 function add(data){if(items.length>=maxImportDocuments)throw Error('Máximo de '+maxImportDocuments+' documentos o ramas.');items.push({...data,initialBlocks:data.blocks?.map(b=>({...b})),tempId:'@import-'+(++nextId),parent:defaultParent(),position:null});}
 for(const trigger of triggers){
  trigger.dataset.installed='true';trigger.addEventListener('click',()=>{if(busy)return;reset();scope=trigger.closest('[data-branch-id]')?.dataset.branchId;trigger.closest('details')?.removeAttribute('open');message('Carga la rama antes de elegir los destinos.');
   if(!dialog.open){if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');}
  });
 }
 function shut(){if(busy)return;reset();if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open');}
 close.addEventListener('click',shut);dialog.addEventListener('cancel',e=>{e.preventDefault();shut();});
 target.addEventListener('input',()=>{reset();message('Rama cambiada. Carga de nuevo el árbol.');});
 load.addEventListener('click',()=>void run(async()=>{
  const value=checkedTarget();reset();lock(true);message('Leyendo inventario de la rama…');
  snapshot=await readSnapshot(win,value);index=documentSnapshot(snapshot).index;activeTarget=value;created=new Date().toISOString();
  message('Árbol cargado desde '+snapshot.revision.slice(0,7)+'. Selecciona archivos o crea ramas.','success');
 }));
 picker.addEventListener('change',()=>void run(async()=>{
  if(!snapshot)throw Error('Carga primero el árbol.');
  const files=[...picker.files];picker.value='';
  if(items.length+files.length>maxImportDocuments)throw Error('Demasiados archivos.');
  const prepared=[];
  for(const file of files){
   if(file.size>maxOriginalBytes||file.size<1)throw Error('Tamaño no admitido: '+file.name);
   message('Leyendo '+file.name+'…');
   prepared.push(await prepareImportFile(file.name,new Uint8Array(await file.arrayBuffer()),{readPdf,loadCore:loadPinnedCore}));
  }
  for(const data of prepared)add(data);
  invalidate();renderItems();message('Revisa los bloques y elige su representación.');
 }));
 branch.addEventListener('click',()=>{if(!snapshot||busy)return;try{add({title:'Nueva rama'});invalidate();renderItems();}catch(e){message(e.message,'error');}});
 reviewButton.addEventListener('click',()=>void run(async()=>{
  invalidate();
  const candidate=await planDocumentImport(snapshot,items,{created});
  // Render only safe Markdown and the shared TreeTable model after successful validation.
  for(const c of candidate.changes){
   const id=c.id??candidate.plan.aliases[c.tempId],n=candidate.plan.index.nodes[id],section=el('section');
   section.append(el('strong',(c.create?'Alta: ':'Reordenación: ')+n.title),el('p',id+' · '+candidate.plan.index.nodes[n.parent]?.title+' · orden '+n.order));
   const item=items.find(i=>i.tempId===c.tempId);
   if(item?.initialBlocks){const details=el('details');details.append(el('summary','Comparar extracción inicial'),el('pre',item.initialBlocks.map(b=>b.markdown).join('\n\n')||'Sin transcripción automática.'));section.append(details);}
   for(const block of item?.blocks??[]){
    section.append(el('small',ecoRepresentationCatalog[block.kind].label));
    const area=el('div');const template=doc.createElement('template');
    template.innerHTML=block.kind==='treetable'?renderTreeTableHtml(pmdRows(block.markdown),id+'-'+block.id+'-'):renderEditorMarkdown(block.markdown);
    // No outgoing links in a draft preview; the plan resolves doc: links.
    for(const a of template.content.querySelectorAll('a'))a.removeAttribute('href');
    area.append(template.content);section.append(area);
   }
   review.append(section);
  }
  proposal=candidate;
  message(candidate.plan.reserved.length+' altas · '+candidate.plan.files.length+' archivos · nada guardado.','success');
 }));
 save.addEventListener('click',()=>void run(async()=>{
  if(!proposal||checkedTarget()!==activeTarget)throw Error('Revisa primero el candidato.');
  const result=await saveTransaction(win,activeTarget,snapshot,proposal.changes,proposal.plan,{progress:text=>message(text)});
  reset();receipt.href=result.url;receipt.hidden=false;message('Commit confirmado: '+result.commit.slice(0,7)+' · solo rama de ensayo.','success');
 }));
 lock(false);
}
