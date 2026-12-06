/** Menú contextual compartido; guarda planes semánticos antes de que el foco cambie. */
export function installEcoSelectionMenu(root,frame,adapter,start){
  const doc=root.ownerDocument,win=doc.defaultView;
  const menu=doc.createElement('div');menu.className='eco-selection-menu';menu.hidden=true;
  menu.setAttribute('role','group');menu.setAttribute('aria-label','Opciones de lectura Eco');menu.setAttribute('data-reading-ignore','');
  menu.innerHTML='<button type="button" data-eco-choice="selected">Leer selección</button><button type="button" data-eco-choice="loop">Leer selección en bucle</button><button type="button" data-eco-choice="from">Leer desde aquí</button><button type="button" data-eco-choice="close">Cerrar</button>';
  frame.append(menu);
  let snapshot=null;
  const hide=()=>{menu.hidden=true;snapshot=null;};
  const capture=()=>{
    try{
      const selected=adapter.plan('selected'),following=adapter.plan('from');
      return selected.length?{selected,following}:null;
    }catch{return null;}
  };
  const show=(event)=>{
    const plans=capture();if(!plans){hide();return false;}
    doc.dispatchEvent(new win.CustomEvent('astroxmind:eco-menu-open',{detail:{owner:menu}}));snapshot=plans;menu.hidden=false;
    const selection=win.getSelection(),range=selection?.rangeCount?selection.getRangeAt(0):null;
    const rect=range?.getBoundingClientRect?.();
    const x=event?.clientX||rect?.left||8,y=event?.clientY||rect?.bottom||8;
    menu.style.left=Math.max(8,Math.min(x,win.innerWidth-menu.offsetWidth-8))+'px';
    menu.style.top=Math.max(8,Math.min(y+8,win.innerHeight-menu.offsetHeight-8))+'px';
    return true;
  };
  const context=event=>{if(show(event)){event.preventDefault();event.stopPropagation();}};
  const pointer=event=>{if(event.button===0&&!menu.contains(event.target)&&show(event))event.stopPropagation();};
  const key=event=>{
    if(event.key==='Escape'){hide();return;}
    if(event.key==='ContextMenu'||(event.shiftKey&&event.key==='F10')){if(show(event)){event.preventDefault();event.stopPropagation();menu.querySelector('button').focus();}}
  };
  const outside=event=>{if(!menu.contains(event.target))hide();};
  const other=event=>{if(event.detail?.owner!==menu)hide();};
  doc.addEventListener('astroxmind:eco-menu-open',other);
  const selectionChange=()=>{if(menu.contains(doc.activeElement))return;const s=win.getSelection();if(!s||s.isCollapsed)hide();};
  menu.addEventListener('pointerdown',event=>event.preventDefault());
  menu.addEventListener('click',event=>{
    const action=event.target.closest('button')?.dataset.ecoChoice;if(!action)return;
    const saved=snapshot;hide();if(!saved||action==='close')return;
    start(action==='from'?'from':'selected',action==='from'?saved.following:saved.selected,action==='loop');
  });
  root.addEventListener('contextmenu',context);root.addEventListener('pointerup',pointer);doc.addEventListener('keydown',key);doc.addEventListener('pointerdown',outside);doc.addEventListener('selectionchange',selectionChange);
  return ()=>{doc.removeEventListener('astroxmind:eco-menu-open',other);root.removeEventListener('contextmenu',context);root.removeEventListener('pointerup',pointer);doc.removeEventListener('keydown',key);doc.removeEventListener('pointerdown',outside);doc.removeEventListener('selectionchange',selectionChange);hide();menu.remove();};
}
