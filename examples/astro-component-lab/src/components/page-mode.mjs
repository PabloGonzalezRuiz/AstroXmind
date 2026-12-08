// Page mode overrides only the profile, never explicit component properties.
export const pageModeKey='astroxmind:page-mode';
export function resolvePageMode(win,documentMode=null){
 const valid=x=>x==='normal'||x==='study';
 const url=new URL(win.location.href).searchParams.get('mode');
 if(valid(url))return url;
 try{const saved=win.localStorage.getItem(pageModeKey);if(valid(saved))return saved;}catch{}
 if(win.matchMedia?.('(min-width:600px) and (max-width:1100px)').matches)return 'study';
 return valid(documentMode)?documentMode:null;
}
export function pageProfileProps(props,mode){
 return mode==='normal'||mode==='study'?{...props,profile:mode==='study'?'study':'classic'}:props;
}
export function pageModeUrl(win,mode){
 if(!['normal','study'].includes(mode))return null;
 const url=new URL(win.location.href);url.searchParams.set('mode',mode);return url.href;
}
export function applyPageModeTemplates(doc){
 const mode=resolvePageMode(doc.defaultView,doc.documentElement.dataset.pageMode);
 if(!mode)return;
 for(const wrapper of doc.querySelectorAll('[data-page-mode-table]')){
  const template=wrapper.querySelector('template[data-page-mode-variant="'+mode+'"]');
  const current=wrapper.querySelector(':scope > astro-xmind-tree-table');
  if(template&&current&&!current.dataset.ready&&wrapper.dataset.pageModeApplied!==mode){
   const variant=doc.createElement('template');
   variant.innerHTML=template.content.textContent;
   const replacement=variant.content.firstElementChild;
   if(!replacement?.matches('astro-xmind-tree-table'))continue;
   // Build-time citation annotation belongs to the active representation.
   // Preserve it by matching stable cell keys and anchor order within each cell.
   const oldCells=new Map([...current.querySelectorAll('td[data-tree-key]')].map(cell=>[cell.dataset.treeKey,cell]));
   for(const cell of replacement.querySelectorAll('td[data-tree-key]')){
    const original=oldCells.get(cell.dataset.treeKey);
    const oldLinks=[...original?.querySelectorAll('a[href]')??[]];
    const newLinks=[...cell.querySelectorAll('a[href]')];
    if(oldLinks.length===newLinks.length&&oldLinks.every((link,i)=>link.getAttribute('href')===newLinks[i].getAttribute('href'))){
     oldLinks.forEach((link,i)=>{if(link.id)newLinks[i].id=link.id;});
    }
   }
   current.replaceWith(replacement);
   wrapper.dataset.pageModeApplied=mode;
  }
 }
}
export function installPageModeSelector(doc){
 const win=doc.defaultView;
 for(const select of doc.querySelectorAll('[data-page-mode-select]')){
  select.value=resolvePageMode(win,doc.documentElement.dataset.pageMode)??'auto';
  select.addEventListener('change',()=>{
   const mode=select.value;
   if(mode==='auto'){
    try{win.localStorage.removeItem(pageModeKey);}catch{}
    const url=new URL(win.location.href);url.searchParams.delete('mode');win.location.assign(url.href);return;
   }
   const url=pageModeUrl(win,mode);if(!url)return;
   try{win.localStorage.setItem(pageModeKey,mode);}catch{}
   win.location.assign(url);
  });
 }
}
