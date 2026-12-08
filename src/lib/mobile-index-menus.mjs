/** Mobile-only exclusivity. Desktop state stays owned by desktop-tree-toggle. */
export function installMobileIndexMenus(doc){
 const win=doc.defaultView,bar=doc.querySelector('[data-ax-mobile-index]');
 if(!bar)return;
 const media=win.matchMedia('(max-width:71.999rem)');
 const menus=[...bar.querySelectorAll('[data-ax-mobile-menu]')];
 const header=doc.querySelector('[data-header-menu]');
 const tree=doc.querySelector('starlight-menu-button');
 const closeTree=()=>{if(tree?.getAttribute('aria-expanded')==='true'&&win.matchMedia('(max-width:49.999rem)').matches)tree.querySelector('button')?.click();};
 const closeMenus=except=>{for(const menu of menus)if(menu!==except)menu.open=false;};
 const click=event=>{
  if(!media.matches)return;
  const target=event.target;
  const menu=menus.find(m=>m.contains(target));
  if(menu){
   if(target.closest('summary')){closeMenus(menu);if(header)header.open=false;closeTree();}
   else if(target.closest('a'))menu.open=false;
  }else{closeMenus();if(header?.contains(target))closeTree();}
 };
 const key=event=>{if(event.key!=='Escape'||!media.matches)return;const open=menus.find(m=>m.open);if(open){closeMenus();open.querySelector('summary')?.focus();}};
 const resize=()=>{if(!media.matches)closeMenus();};
 doc.addEventListener('click',click,true);doc.addEventListener('keydown',key);media.addEventListener('change',resize);
 return ()=>{doc.removeEventListener('click',click,true);doc.removeEventListener('keydown',key);media.removeEventListener('change',resize);};
}
