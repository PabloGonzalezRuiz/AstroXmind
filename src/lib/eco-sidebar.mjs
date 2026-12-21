import {ecoTargetIdentity} from './eco/eco-target-identity.mjs';
import {ecoRepresentationCatalog,ecoRepresentationKind,attachEcoRepresentationIcon} from './eco-representation-catalog.mjs';
/** Índice contextual de lectura de la página abierta, sin navegación ni audio automático. */
export function installEcoSidebar(doc){
 const sidebar=doc.querySelector('[data-sync-sidebar]'),current=sidebar?.querySelector('a[aria-current="page"]');
 if(!current||sidebar.querySelector('[data-eco-local-tree]'))return;
 const root=doc.querySelector('eco-markdown-reader .sl-markdown-content')??doc.querySelector('.sl-markdown-content');
 if(!root)return;
 const isolated=Boolean(root.closest('[data-reading-scope]'));
 const markdown=isolated?null:root.closest('eco-markdown-reader');
 const visible=el=>{for(let n=el;n;n=n.parentElement){const s=doc.defaultView.getComputedStyle(n);if(n.hidden||n.getAttribute('aria-hidden')==='true'||s.display==='none'||s.visibility==='hidden')return false;}return el.isConnected;};
 const representationSelector=Object.entries(ecoRepresentationCatalog).filter(([kind])=>kind!=='markdown').map(([,entry])=>entry.selector).join(',');
 const targets=[...root.querySelectorAll(isolated?ecoRepresentationCatalog.treetable.selector:'h2,h3,h4,h5,h6,'+representationSelector)].filter(el=>visible(el)&&!el.closest('details,[hidden],[data-reading-ignore]')&&(!el.closest(representationSelector)||el.matches(representationSelector)));
 if(!targets.length&&!markdown)return;
 const list=doc.createElement('ul');list.dataset.ecoLocalTree='';list.setAttribute('aria-label','Lectura de la página actual');
 const entries=[],generatedTitles=[],iconCleanups=[];let closeMenu=()=>{};
 const tableLabel=(table,index)=>{
  const modelTitle=table.getAttribute('data-eco-representation-title')?.trim();
  if(modelTitle)return modelTitle;
  const explicit=table.querySelector('[data-eco-table-title],caption');
  if(explicit?.textContent.trim()&&visible(explicit))return explicit.textContent.trim();
  const native=table.getAttribute('data-eco-native-root');
  const cells=[...table.querySelectorAll('td[data-tree-key]')];
  const rootCell=native?cells.find(c=>c.id===native||c.id.endsWith(native)):null;
  const roots=cells.filter(c=>c.getAttribute('data-tree-parent')==='');
  const first=roots[0];
  const independent=first&&roots.length>1&&!cells.some(c=>c.getAttribute('data-tree-parent')===first.getAttribute('data-tree-key'))&&(first.getAttribute('data-tree-role')==='heading'||first.classList.contains('ArticuloCabecera'));
  const cell=cells.find(c=>c.hasAttribute('data-tree-header'))??(independent?first:null)??rootCell??(roots.length===1?roots[0]:null);
  const semantic=cell?.querySelector('.tree-label')??cell;
  const copy=semantic?.cloneNode(true);
  copy?.querySelectorAll('button,.tree-number,.tree-fold-summary,[aria-hidden="true"],[data-reading-ignore]').forEach(n=>n.remove());
  const label=copy?.textContent.replace(/\s+/g,' ').trim()||'Tabla '+index;
  if(semantic&&visible(semantic)&&label!=='Tabla '+index)return label;
  const title=doc.createElement('div');title.dataset.ecoTableTitle='';title.setAttribute('data-reading-ignore','');title.className='eco-representation-title';title.textContent=label;table.prepend(title);generatedTitles.push(title);return label;
 };
 const outside=e=>{if(!e.target.closest?.('[data-eco-sidebar-menu]'))closeMenu();};
 const escape=e=>{if(e.key==='Escape')closeMenu();};
 const other=e=>{if(e.detail?.owner!==list)closeMenu();};
 const add=(label,target,mode,receiver,parent=list,documentLink=null,kind=null)=>{
  const li=documentLink?doc.createElement('div'):doc.createElement('li'),button=documentLink??doc.createElement('button');if(!documentLink){button.type='button';button.textContent=label;button.title='Opciones de lectura';}if(kind)iconCleanups.push(attachEcoRepresentationIcon(doc,button,kind));const identity=ecoTargetIdentity(root,target);button.dataset.ecoTargetId=identity.id;button.dataset.ecoIdentity=identity.persistent?'anchor':'local';if(!documentLink)li.append(button);else li.dataset.ecoDocumentActions='';
  const actions=doc.createElement('div');actions.hidden=true;actions.dataset.ecoSidebarMenu='';actions.className='eco-selection-menu eco-sidebar-menu';
  for(const [text,repeat] of [['Leer',false],['Leer en bucle',true]]){
   const action=doc.createElement('button');action.type='button';action.textContent=text;action.dataset.ecoChoice=repeat?'loop':'selected';action.addEventListener('click',()=>{closeMenu();if(!visible(target))return;receiver.dispatchEvent(new doc.defaultView.CustomEvent('astroxmind:eco-read',{detail:{mode,target,repeat}}));});actions.append(action);
  }
  const xmindActions=[];
  if(kind==='treetable')for(const [label,selector] of [['Descargar XMind (punto de entrada)','[data-semantic-xmind-download]'],['Subir XMind','[data-semantic-xmind-upload]']]){
   const action=doc.createElement('button');action.type='button';action.textContent=label;action.hidden=true;action.dataset.ecoXmindAction='';
   action.addEventListener('click',()=>{closeMenu();if(visible(target))target.querySelector(selector)?.click();});
   xmindActions.push({action,selector});
  }
  const open=()=>{for(const {action,selector} of xmindActions){const control=target.querySelector(selector);if(control){action.hidden=false;action.disabled=Boolean(control.disabled);actions.append(action);}else action.remove();}closeMenu();doc.dispatchEvent(new doc.defaultView.CustomEvent('astroxmind:eco-menu-open',{detail:{owner:list}}));actions.hidden=false;more.setAttribute('aria-expanded','true');if(!documentLink)button.setAttribute('aria-expanded','true');closeMenu=()=>{actions.hidden=true;more.setAttribute('aria-expanded','false');if(!documentLink)button.setAttribute('aria-expanded','false');};};
  const navigate=()=>{closeMenu();doc.dispatchEvent(new doc.defaultView.CustomEvent('astroxmind:eco-menu-open',{detail:{owner:list}}));if(!visible(target))return;target.scrollIntoView?.({block:'start',inline:'nearest',behavior:'instant'});};
  if(!documentLink)button.setAttribute('aria-expanded','false');if(!documentLink)button.title='Ir al contenido; botón derecho para leer';if(!documentLink)button.addEventListener('click',navigate);if(!documentLink)button.addEventListener('contextmenu',event=>{event.preventDefault();open();});if(!documentLink)button.addEventListener('keydown',event=>{if(event.key==='ContextMenu'||event.shiftKey&&event.key==='F10'){event.preventDefault();event.stopPropagation();open();actions.querySelector('button').focus();}});const more=doc.createElement('button');more.type='button';more.className='eco-sidebar-more';more.textContent='⋯';more.setAttribute('aria-label','Opciones de lectura: '+label);more.setAttribute('aria-expanded','false');more.addEventListener('click',open);li.append(actions,more);if(documentLink){documentLink.before(li);li.prepend(documentLink);}else parent.append(li);entries.push({target,receiver,button,li,mode});return li;
 };
 const stack=[];let count=0;
 // La jerarquía se deduce de los niveles de encabezado, no de textos repetidos.
 const documentEntry=markdown?add(current.textContent.trim(),root,'all',root,list,current,'markdown'):null;
 for(const target of targets){
  const kind=ecoRepresentationKind(target);
  const isTable=kind==='treetable';
  const isRepresentation=Boolean(kind);
  if(!isRepresentation&&!markdown)continue;
  const level=isRepresentation?7:Number(target.tagName.slice(1));
  if(!isRepresentation)while(stack.length&&stack.at(-1).level>=level)stack.pop();
  let parent=list;
  if(stack.length){const li=stack.at(-1).li;parent=li.querySelector(':scope > ul');if(!parent){parent=doc.createElement('ul');li.append(parent);}}
  const label=isTable?tableLabel(target,++count):isRepresentation?(target.getAttribute('data-eco-representation-title')?.trim()||target.getAttribute('aria-label')?.trim()||ecoRepresentationCatalog[kind].label):target.textContent.trim();
  const li=add(label,target,isTable?'all':'section',isTable?target:root,parent,null,kind);
  if(!isRepresentation)stack.push({level,li});
 }
 if(!list.children.length&&!documentEntry)return;
 (documentEntry??current).after(list);
 doc.addEventListener('pointerdown',outside);doc.addEventListener('keydown',escape);doc.addEventListener('astroxmind:eco-menu-open',other);
 let active=null,owner=null;
 const clear=()=>{if(active){active.button.removeAttribute('data-eco-active');if(active.button!==current)active.button.removeAttribute('aria-current');active=null;}};
 const listener=event=>{
  const d=event.detail;if(!d||!d.root)return;
  if(d.state==='idle'){if(owner===d.root){clear();owner=null;}return;}
  if(!['reading','paused'].includes(d.state))return;
  const candidates=entries.filter(e=>e.receiver===d.root);
  if(!candidates.length){clear();owner=null;return;}
  let entry=entries.find(e=>e.target===d.target&&(e.receiver===d.root||e.receiver===d.target));
  if(!entry&&d.target){
   entry=candidates.filter(e=>e.mode==='section'&&(e.target.compareDocumentPosition(d.target)&4)).at(-1);
  }
  entry??=candidates.find(e=>e.mode==='all');
  if(!entry)return;
  const changed=active!==entry;clear();owner=d.root;active=entry;
  entry.button.dataset.ecoActive=d.state;if(entry.button!==current)entry.button.setAttribute('aria-current','location');
  if(changed&&d.follow){
   // Desplazar sólo el panel lateral, nunca la ventana ni el foco de lectura.
   for(let panel=entry.button.parentElement;panel&&panel!==doc.body;panel=panel.parentElement){
    if(!/auto|scroll/.test(doc.defaultView.getComputedStyle(panel).overflowY)||panel.scrollHeight<=panel.clientHeight)continue;
    const rect=entry.button.getBoundingClientRect(),box=panel.getBoundingClientRect();
    if(rect.top<box.top||rect.bottom>box.bottom)panel.scrollTop+=rect.top-box.top-(panel.clientHeight-rect.height)/2;
    break;
   }
  }
 };
 doc.addEventListener('astroxmind:eco-state',listener);
 return ()=>{closeMenu();doc.removeEventListener('pointerdown',outside);doc.removeEventListener('keydown',escape);doc.removeEventListener('astroxmind:eco-menu-open',other);doc.removeEventListener('astroxmind:eco-state',listener);clear();for(const cleanup of iconCleanups)cleanup?.();list.remove();if(documentEntry){documentEntry.before(current);documentEntry.remove();current.removeAttribute('data-eco-target-id');current.removeAttribute('data-eco-identity');current.removeAttribute('aria-expanded');}for(const title of generatedTitles)title.remove();};
}

