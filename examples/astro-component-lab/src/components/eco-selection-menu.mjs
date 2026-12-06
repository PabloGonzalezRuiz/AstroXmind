/** Menú contextual compartido; guarda planes semánticos antes de que el foco cambie. */
export function installEcoSelectionMenu(root,frame,adapter,start){
  const doc=root.ownerDocument,win=doc.defaultView;
  const menu=doc.createElement('div');menu.className='eco-selection-menu';menu.hidden=true;
  menu.setAttribute('role','group');menu.setAttribute('aria-label','Opciones de lectura Eco');menu.setAttribute('data-reading-ignore','');
  menu.innerHTML='<button type="button" data-eco-choice="selected">Leer selección</button><button type="button" data-eco-choice="loop">Leer selección en bucle</button><button type="button" data-eco-choice="from">Leer desde aquí</button><button type="button" data-eco-choice="close">Cerrar</button>';
  frame.append(menu);
  const placeMenu=()=>{if(!frame.getClientRects().length)return;const host=doc.fullscreenElement?.contains(frame)?doc.fullscreenElement:frame.closest('.is-fullscreen')??doc.body??frame;if(menu.parentElement!==host)host.append(menu);};
  doc.addEventListener('fullscreenchange',placeMenu);
  let snapshot=null,timer=0,keyboard=false,returnFocus=null;
  const ownedSelection=()=>{const sel=win.getSelection();if(!sel||sel.isCollapsed||!sel.rangeCount)return false;const range=sel.getRangeAt(0);const node=range.commonAncestorContainer;return root.contains(node)&&!(root.matches('astro-xmind-tree-table')===false&&(node.nodeType===1?node:node.parentElement)?.closest('astro-xmind-tree-table'));};
  const hide=(restore=false)=>{win.clearTimeout(timer);timer=0;const previous=returnFocus;keyboard=false;returnFocus=null;menu.hidden=true;snapshot=null;if(restore&&previous?.isConnected&&previous!==doc.body)previous.focus?.({preventScroll:true});};
  const controlSelector='.tree-eco-dock,.tree-reading-controls,.eco-selection-menu,[data-eco-sidebar-menu],button,input,select,textarea,[role="button"]';
  const isControl=event=>event?.composedPath?.().some(node=>node.matches?.(controlSelector))||Boolean(event?.target?.closest?.(controlSelector));
  const capture=()=>{
    try{
      const selected=adapter.plan('selected'),following=adapter.plan('from');
      return selected.length?{selected,following}:null;
    }catch{return null;}
  };
  const show=(event)=>{
    if(isControl(event)||!ownedSelection())return false;const plans=capture();if(!plans){hide();return false;}
    const previous=keyboard?returnFocus:doc.activeElement;
    doc.dispatchEvent(new win.CustomEvent('astroxmind:eco-menu-open',{detail:{owner:menu}}));snapshot=plans;placeMenu();menu.hidden=false;
    const selection=win.getSelection(),range=selection?.rangeCount?selection.getRangeAt(0):null;
    const rect=range?.getBoundingClientRect?.();
    const x=event?.clientX||rect?.left||8,y=event?.clientY||rect?.bottom||8;
    menu.style.left=Math.max(8,Math.min(x,win.innerWidth-menu.offsetWidth-8))+'px';
    menu.style.top=Math.max(8,Math.min(y+8,win.innerHeight-menu.offsetHeight-8))+'px';
    keyboard=true;returnFocus=previous;const savedRange=range?.cloneRange();menu.querySelector('button').focus({preventScroll:true});if(savedRange&&selection?.isCollapsed){selection.removeAllRanges();selection.addRange(savedRange);}
    return true;
  };
  const context=event=>{if(show(event)){event.preventDefault();event.stopPropagation();}};
  const pointer=event=>{if(isControl(event)){if(!menu.contains(event.target))hide();return;}if(event.button!==0||menu.contains(event.target)||!ownedSelection())return;if(show(event))event.stopPropagation();win.clearTimeout(timer);timer=win.setTimeout(()=>{if(ownedSelection()&&menu.hidden)show(event);},0);};
  const key=event=>{
    if(!menu.hidden&&keyboard){
      const buttons=[...menu.querySelectorAll('button:not([disabled])')];
      if(event.key==='Tab'&&buttons.length){event.preventDefault();event.stopImmediatePropagation();const i=buttons.indexOf(doc.activeElement);buttons[(i<0?(event.shiftKey?buttons.length-1:0):(i+(event.shiftKey?-1:1)+buttons.length)%buttons.length)].focus({preventScroll:true});return;}
      if(event.key==='Enter'&&buttons.includes(doc.activeElement)){event.preventDefault();event.stopImmediatePropagation();doc.activeElement.click();return;}
      if(event.key==='Escape'){event.preventDefault();event.stopImmediatePropagation();hide(true);return;}
    }
    if(isControl(event)&&event.key!=='Escape')return;
    if(event.key==='Escape'){hide();return;}
    if(event.key==='ContextMenu'||(event.shiftKey&&event.key==='F10')){if(show(event)){event.preventDefault();event.stopImmediatePropagation();}}
  };
  const outside=event=>{if(!menu.contains(event.target))hide();};
  const other=event=>{if(event.detail?.owner!==menu)hide();};
  doc.addEventListener('astroxmind:eco-menu-open',other);
  const selectionChange=()=>{if(keyboard||menu.contains(doc.activeElement))return;const s=win.getSelection();if(!s||s.isCollapsed)hide();};
  menu.addEventListener('pointerdown',event=>event.preventDefault());
  menu.addEventListener('click',event=>{
    const action=event.target.closest('button')?.dataset.ecoChoice;if(!action)return;
    const saved=snapshot;hide(keyboard);if(!saved||action==='close')return;
    start(action==='from'?'from':'selected',action==='from'?saved.following:saved.selected,action==='loop');
  });
  root.addEventListener('contextmenu',context);doc.addEventListener('pointerup',pointer);doc.addEventListener('keydown',key,true);doc.addEventListener('pointerdown',outside);doc.addEventListener('selectionchange',selectionChange);
  return ()=>{doc.removeEventListener('astroxmind:eco-menu-open',other);root.removeEventListener('contextmenu',context);doc.removeEventListener('pointerup',pointer);doc.removeEventListener('fullscreenchange',placeMenu);doc.removeEventListener('keydown',key,true);doc.removeEventListener('pointerdown',outside);doc.removeEventListener('selectionchange',selectionChange);hide();menu.remove();};
}
