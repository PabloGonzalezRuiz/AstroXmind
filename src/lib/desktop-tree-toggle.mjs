/** Desktop-only preference. Mobile sidebar remains owned by Starlight. */
export function installDesktopTreeToggle(doc){
 const button=doc.querySelector('[data-desktop-tree-toggle]');
 if(!button)return;
 const nav=doc.querySelector('[data-sync-sidebar]');
 const sidebar=nav?.closest('.sidebar-pane')??nav?.closest('#starlight__sidebar')??doc.getElementById('starlight__sidebar');
 if(!sidebar){button.hidden=true;return;}
 const win=doc.defaultView,media=win.matchMedia('(min-width:50rem)'),root=doc.documentElement;
 sidebar.setAttribute('data-desktop-tree-panel','');
 if(!sidebar.id)sidebar.id='ax-desktop-tree-panel';
 button.setAttribute('aria-controls',sidebar.id);
 let hidden=false;
 const paint=()=>{const collapsed=media.matches&&hidden;root.toggleAttribute('data-desktop-tree-hidden',collapsed);button.setAttribute('aria-expanded',String(!collapsed));const label=collapsed?'Mostrar árbol lateral':'Ocultar árbol lateral';button.title=label;button.setAttribute('aria-label',label);};
 const toggle=()=>{if(!media.matches)return;hidden=!hidden;paint();if(!hidden)win.requestAnimationFrame(()=>doc.dispatchEvent(new win.CustomEvent('astroxmind:desktop-tree-revealed')));};
 button.addEventListener('click',toggle);media.addEventListener('change',paint);paint();
 return ()=>{button.removeEventListener('click',toggle);media.removeEventListener('change',paint);root.removeAttribute('data-desktop-tree-hidden');sidebar.removeAttribute('data-desktop-tree-panel');};
}
