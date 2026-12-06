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
 const add=(label,target,mode,receiver)=>{
  const li=doc.createElement('li'),button=doc.createElement('button');button.type='button';button.textContent=label;button.title='Opciones de lectura';li.append(button);
  const actions=doc.createElement('div');actions.hidden=true;
  for(const [text,repeat] of [['Leer',false],['Leer en bucle',true]]){
   const action=doc.createElement('button');action.type='button';action.textContent=text;action.addEventListener('click',()=>{actions.hidden=true;button.setAttribute('aria-expanded','false');receiver.dispatchEvent(new doc.defaultView.CustomEvent('astroxmind:eco-read',{detail:{mode,target,repeat}}));});actions.append(action);
  }
  const toggle=()=>{actions.hidden=!actions.hidden;button.setAttribute('aria-expanded',String(!actions.hidden));};button.setAttribute('aria-expanded','false');button.addEventListener('click',toggle);button.addEventListener('contextmenu',event=>{event.preventDefault();toggle();});li.append(actions);list.append(li);
 };
 if(markdown)add('Documento actual',root,'all',root);
 let count=0;
 for(const target of targets){
  if(target.matches('astro-xmind-tree-table'))add('Tabla '+(++count),target,'all',target);
  else if(markdown)add(target.textContent.trim(),target,'section',root);
 }
 if(list.children.length)current.after(list);
}
