import {ecoTargetIdentity} from '../../examples/astro-component-lab/src/components/eco-target-identity.mjs';
/** Índice contextual de lectura de la página abierta, sin navegación ni audio automático. */
export function installEcoSidebar(doc){
 const sidebar=doc.querySelector('[data-sync-sidebar]'),current=sidebar?.querySelector('a[aria-current="page"]');
 if(!current||sidebar.querySelector('[data-eco-local-tree]'))return;
 const root=doc.querySelector('eco-markdown-reader .sl-markdown-content')??doc.querySelector('.sl-markdown-content');
 if(!root||root.closest('[data-reading-scope]'))return;
 const markdown=root.closest('eco-markdown-reader');
 const targets=[...root.querySelectorAll('h2,h3,h4,h5,h6,astro-xmind-tree-table')].filter(el=>!el.closest('details,[hidden],[data-reading-ignore]')&&(!el.closest('astro-xmind-tree-table')||el.matches('astro-xmind-tree-table')));
 if(!targets.length&&!markdown)return;
 const list=doc.createElement('ul');list.dataset.ecoLocalTree='';list.setAttribute('aria-label','Lectura de la página actual');
 const entries=[];
 const add=(label,target,mode,receiver,parent=list)=>{
  const li=doc.createElement('li'),button=doc.createElement('button');button.type='button';button.textContent=label;button.title='Opciones de lectura';const identity=ecoTargetIdentity(root,target);button.dataset.ecoTargetId=identity.id;button.dataset.ecoIdentity=identity.persistent?'anchor':'local';li.append(button);
  const actions=doc.createElement('div');actions.hidden=true;
  for(const [text,repeat] of [['Leer',false],['Leer en bucle',true]]){
   const action=doc.createElement('button');action.type='button';action.textContent=text;action.addEventListener('click',()=>{actions.hidden=true;button.setAttribute('aria-expanded','false');receiver.dispatchEvent(new doc.defaultView.CustomEvent('astroxmind:eco-read',{detail:{mode,target,repeat}}));});actions.append(action);
  }
  const toggle=()=>{actions.hidden=!actions.hidden;button.setAttribute('aria-expanded',String(!actions.hidden));};button.setAttribute('aria-expanded','false');button.addEventListener('click',toggle);button.addEventListener('contextmenu',event=>{event.preventDefault();toggle();});li.append(actions);parent.append(li);entries.push({target,receiver,button,li,mode});return li;
 };
 const stack=[];let count=0;
 // La jerarquía se deduce de los niveles de encabezado, no de textos repetidos.
 if(markdown)add('Documento actual',root,'all',root);
 for(const target of targets){
  const isTable=target.matches('astro-xmind-tree-table');
  if(!isTable&&!markdown)continue;
  const level=isTable?7:Number(target.tagName.slice(1));
  if(!isTable)while(stack.length&&stack.at(-1).level>=level)stack.pop();
  let parent=list;
  if(stack.length){const li=stack.at(-1).li;parent=li.querySelector(':scope > ul');if(!parent){parent=doc.createElement('ul');li.append(parent);}}
  const label=isTable?'Tabla '+(++count):target.textContent.trim();
  const li=add(label,target,isTable?'all':'section',isTable?target:root,parent);
  if(!isTable)stack.push({level,li});
 }
 if(!list.children.length)return;
 current.after(list);
 let active=null,owner=null;
 const clear=()=>{if(active){active.button.removeAttribute('data-eco-active');active.button.removeAttribute('aria-current');active=null;}};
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
  entry.button.dataset.ecoActive=d.state;entry.button.setAttribute('aria-current','location');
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
 return ()=>{doc.removeEventListener('astroxmind:eco-state',listener);clear();list.remove();};
}
