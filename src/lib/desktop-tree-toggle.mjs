/** Desktop preferences are independent; Starlight owns mobile navigation. */
export function measureDesktopLayout(doc){
 const win=doc.defaultView;
 const rect=selector=>{const el=doc.querySelector(selector);if(!el)return null;const r=el.getBoundingClientRect(),css=win.getComputedStyle(el);return {x:r.x,width:r.width,display:css.display};};
 return {viewport:win.innerWidth,left:rect('[data-desktop-tree-panel]'),main:rect('.main-pane'),right:rect('.right-sidebar-container'),toc:rect('.right-sidebar-panel .sl-container')};
}
export function installDesktopTreeToggle(doc){
 const win=doc.defaultView,root=doc.documentElement;
 const cleanupAnchor=installRotationAnchor(doc);
 const left=doc.querySelector('[data-desktop-tree-toggle]'),right=doc.querySelector('[data-desktop-toc-toggle]');
 const nav=doc.querySelector('[data-sync-sidebar]');
 const sidebar=nav?.closest('.sidebar-pane')??nav?.closest('#starlight__sidebar')??doc.getElementById('starlight__sidebar');
 const toc=doc.querySelector('.right-sidebar-container');
 const tablet=win.matchMedia('(min-width:600px) and (max-width:1100px)');
 const portrait=win.matchMedia('(orientation:portrait)');
 const landscape=()=>tablet.matches&&!portrait.matches;
 const controls=[],storage='astroxmind:desktop-layout:v2';
 let saved={};try{saved=JSON.parse(win.localStorage.getItem(storage))??{};}catch{}
 const updateOrientation=()=>{
  root.toggleAttribute('data-ax-tablet-landscape',landscape());
  root.toggleAttribute('data-ax-tablet-portrait',tablet.matches&&portrait.matches);
  if(tablet.matches&&portrait.matches){
   for(const menu of doc.querySelectorAll('[data-ax-mobile-menu][open]'))menu.open=false;
   const tree=doc.querySelector('starlight-menu-button[aria-expanded="true"]');
   tree?.querySelector('button')?.click();
  }
 };
 updateOrientation();
 tablet.addEventListener('change',updateOrientation);
 portrait.addEventListener('change',updateOrientation);
 const add=(button,panel,key,query,attr,label)=>{
  if(!button)return;if(!panel){button.hidden=true;return;}
  const media=win.matchMedia(query);let hidden=saved[key]===true;
  if(!panel.id)panel.id='ax-desktop-'+key+'-panel';
  button.setAttribute('aria-controls',panel.id);
  if(key==='left')panel.setAttribute('data-desktop-tree-panel','');
  const paint=()=>{const collapsed=(media.matches||(key==='right'&&landscape()))&&hidden;root.toggleAttribute(attr,collapsed);button.setAttribute('aria-expanded',String(!collapsed));button.title=(collapsed?'Mostrar ':'Ocultar ')+label;button.setAttribute('aria-label',button.title);};
  const toggle=()=>{if(!media.matches&&!(key==='right'&&landscape()))return;hidden=!hidden;saved[key]=hidden;try{win.localStorage.setItem(storage,JSON.stringify(saved));}catch{}paint();if(key==='left'&&!hidden)win.requestAnimationFrame(()=>doc.dispatchEvent(new win.CustomEvent('astroxmind:desktop-tree-revealed')));};
  button.addEventListener('click',toggle);media.addEventListener('change',paint);tablet.addEventListener('change',paint);portrait.addEventListener('change',paint);paint();
  controls.push(()=>{button.removeEventListener('click',toggle);media.removeEventListener('change',paint);tablet.removeEventListener('change',paint);portrait.removeEventListener('change',paint);root.removeAttribute(attr);if(key==='left')panel.removeAttribute('data-desktop-tree-panel');});
 };
 add(left,sidebar,'left','(min-width:50rem)','data-desktop-tree-hidden','árbol lateral');
 add(right,toc,'right','(min-width:72rem)','data-desktop-toc-hidden','índice derecho');
 if(controls.length)root.setAttribute('data-ax-desktop-layout','');
 return ()=>{cleanupAnchor();controls.forEach(fn=>fn());tablet.removeEventListener('change',updateOrientation);portrait.removeEventListener('change',updateOrientation);root.removeAttribute('data-ax-tablet-landscape');root.removeAttribute('data-ax-tablet-portrait');root.removeAttribute('data-ax-desktop-layout');};
}

// Keep a semantic viewport anchor sampled before responsive reflow.
export function installRotationAnchor(doc){
 const win=doc.defaultView;
 if(!win.requestAnimationFrame||!win.matchMedia)return ()=>{};
 const media=win.matchMedia('(orientation:portrait)');
 const selector='[data-tree-reading-active="true"],[data-eco-markdown-active="true"]';
 let anchor=null,frame=0,settling=false,disposed=false,rotation=0,previous=media.matches;
 const top=()=>Math.max(0,...Array.from(doc.querySelectorAll('header.header,[data-ax-mobile-index-host] > nav')).map(e=>{const r=e.getBoundingClientRect();return r.height&&r.bottom>0?r.bottom:0;}));
 const capture=()=>{
  if(disposed||settling||previous!==media.matches)return;
  const boundary=top(),limit=win.innerHeight;
  const visible=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&r.bottom>boundary&&r.top<limit;};
  const candidates=[...doc.querySelectorAll(selector)].filter(visible);
  const target=candidates[0]??[...doc.querySelectorAll('.sl-markdown-content :is(td[data-tree-key],p,li,h2,h3,h4)')].filter(e=>visible(e)&&!e.closest('[data-reading-ignore],.tree-eco-dock,.eco-selection-menu')&&!e.matches('li:has(li)')).sort((a,b)=>Math.abs(a.getBoundingClientRect().top-boundary)-Math.abs(b.getBoundingClientRect().top-boundary))[0];
  if(target)anchor={target,offset:Math.max(0,target.getBoundingClientRect().top-boundary)};
 };
 const sample=()=>{if(!disposed&&!frame)frame=win.requestAnimationFrame(()=>{frame=0;capture();});};
 const rotate=()=>{
  if(disposed)return;
  const changed=previous!==media.matches;previous=media.matches;
  if(!changed)return;
  const token=++rotation;settling=false;
  if(win.innerWidth<600||win.innerWidth>1100){sample();return;}
  const saved=anchor;
  if(!saved?.target.isConnected)return;
  settling=true;
  win.requestAnimationFrame(()=>win.requestAnimationFrame(()=>{
   if(disposed||token!==rotation)return;
   const {target,offset}=saved;
   if(target.isConnected&&target.getBoundingClientRect().height>0){
    const desired=top()+Math.min(offset,Math.max(0,win.innerHeight-top()-100));
    win.scrollBy({top:target.getBoundingClientRect().top-desired,behavior:'instant'});
   }
   settling=false;capture();
  }));
 };
 win.addEventListener('scroll',sample,{passive:true});
 doc.addEventListener('astroxmind:eco-state',sample);
 media.addEventListener('change',rotate);sample();
 return ()=>{disposed=true;rotation++;win.removeEventListener('scroll',sample);doc.removeEventListener('astroxmind:eco-state',sample);media.removeEventListener('change',rotate);if(frame)win.cancelAnimationFrame?.(frame);};
}
