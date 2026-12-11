import {parseTreeReadingPlan,treeReadingRange} from './tree-reading-core.mjs';
import {installEcoReading} from './eco-reading.mjs';


// Proyectar exclusivamente los fragmentos legibles; el plan canónico manda sobre el DOM.
const normalize=text=>text.replace(/\s+/g,' ').trim();
export function treeSelectionPlan(table,plan,range,following=false){
  const parts=new Map(),doc=table.ownerDocument,keys=new Set(plan.map(s=>s.key));
  const cells=table.querySelectorAll('td[data-tree-key],td[data-tree-number-for][data-tree-number-origin="original"]');
  for(const cell of cells){
    const key=cell.dataset.treeKey??cell.dataset.treeNumberFor;
    if(!keys.has(key))continue;
    const label=cell.dataset.treeKey===undefined?cell.querySelector('.tree-number'):(cell.querySelector('.tree-label')??cell);
    const targets=cell.dataset.treeKey!==undefined?[...cell.querySelectorAll('.tree-number[data-tree-number-origin="original"]'),...(cell.dataset.treeReadable==='false'?[]:[label])]:[label];
    for(const target of targets.filter(Boolean)){
      const walker=doc.createTreeWalker(target,4);let selected='',hit=false;
      while(walker.nextNode()){
        const n=walker.currentNode;
        if(n.parentElement?.closest('[aria-hidden="true"],button,[data-reading-ignore]'))continue;
        // In classic markup the label is the cell itself; numbers have their own target.
        if(target===cell&&n.parentElement?.closest('.tree-number,.tree-fold-summary'))continue;
        if(range.intersectsNode(n)){
          const start=n===range.startContainer?range.startOffset:0,end=n===range.endContainer?range.endOffset:n.length;
          if(end>start){hit=true;selected+=n.data.slice(start,end);}
        }
      }
      const list=parts.get(key)??[];list.push({selected,hit,target});parts.set(key,list);
    }
  }
  const touched=plan.filter(s=>parts.get(s.key)?.some(p=>p.hit&&normalize(p.selected)));
  if(!touched.length)return [];
  const first=touched[0],last=touched.at(-1),span=treeReadingRange(plan,first.key,last.key,following);
  return span.flatMap(s=>{
    if(s.key!==first.key&&s.key!==last.key)return [s];
    if(following&&s.key!==first.key)return [s];
    const p=parts.get(s.key)??[],chosen=p.filter(x=>x.hit);
    if(!chosen.length)return [];
    if(following){
      const tail=range.cloneRange();tail.setEndAfter(p.at(-1).target);
      return treeSelectionPlan(table,[s],tail,false);
    }
    const text=normalize(chosen.map(x=>x.selected).join(' '));
    return text?[{...s,text}]:[];
  });
}

export function installTreeTableReading(table,frame,workerUrl,playerOverride){
  const win=table.ownerDocument.defaultView;
  let highlighted=[];
  const clear=()=>{highlighted.forEach(cell=>cell.removeAttribute('data-tree-reading-active'));highlighted=[];};
  const adapter={
    label:'Lectura de tabla',allLabel:'Leer tabla',selectionRoot:table,
    plan(mode){
      const plan=parseTreeReadingPlan(table.getAttribute('data-tree-reading-plan'));
      if(mode==='all')return plan;
      const selection=win.getSelection();
      if(!selection||selection.isCollapsed||!selection.rangeCount)return [];
      const range=selection.getRangeAt(0);
      if(!table.contains(range.startContainer)||!table.contains(range.endContainer))return [];
      return treeSelectionPlan(table,plan,range,mode==='from');
    },
    keyAt(target){const cell=target.closest?.('td[data-tree-key],td[data-tree-number-for][data-tree-number-origin="original"]');if(!cell||cell.closest('astro-xmind-tree-table')!==table)return null;if(target.closest('.tree-number:not([data-tree-number-origin="original"])')&&cell.dataset.treeNumberOrigin!=='original')return null;if(cell.dataset.treeReadable==='false'&&!target.closest('.tree-number[data-tree-number-origin="original"]'))return null;return cell.dataset.treeKey??cell.dataset.treeNumberFor??null;},
    syncTarget:()=>table,
    capture:()=>table.captureReadingState(),
    restore(saved){clear();table.setReadingTarget(null);table.restoreReadingState(saved);},
    reveal(segment,follow){
      clear();table.setReadingTarget(segment.key);
      const target=table.revealNode(segment.key);
      if(!target)return false;
      highlighted=[target,...table.querySelectorAll(`td[data-tree-number-for="${segment.key}"][data-tree-number-origin="original"]`)];
      highlighted.forEach(cell=>cell.setAttribute('data-tree-reading-active','true'));
      if(follow)target.scrollIntoView?.({block:'center',inline:'nearest',behavior:'instant'});
      return true;
    }
  };
  const cleanup=installEcoReading(adapter,frame,workerUrl,playerOverride);
  // Only decorate TreeTable controls; the shared Eco controller retains its DOM and handlers.
  const controls=frame.querySelector(':scope > .tree-reading-controls');
  const icons={
    all:'<path d="M8 5v14l11-7z"/>',
    selected:'<path d="M4 4h16v16H4z" stroke-dasharray="3 3"/><path d="m9 8 6 4-6 4z"/>',
    from:'<path d="M5 5v14M9 7l9 5-9 5z"/>',
    stop:'<rect x="6" y="6" width="12" height="12" rx="1"/>'
  };
  const svg=path=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
  for(const button of controls.querySelectorAll('button[data-tree-read]')){
    const label=button.textContent;
    button.setAttribute('aria-label',label);button.title=label;
    const text=docSpan(button.ownerDocument,label);
    button.replaceChildren(text);
    const icon=button.ownerDocument.createElement('span');icon.className='tree-toolbar-icon';icon.innerHTML=svg(icons[button.dataset.treeRead]);button.prepend(icon);
  }
  const loop=controls.querySelector('[data-tree-read-loop]');
  const loopLabel=loop.closest('label');loop.setAttribute('aria-label','Repetir lectura');loopLabel.title='Repetir lectura';
  const loopText=docSpan(loop.ownerDocument,'Repetir');
  const loopIcon=loop.ownerDocument.createElement('span');loopIcon.className='tree-toolbar-icon';loopIcon.innerHTML=svg('<path d="m17 2 4 4-4 4M3 11V8a2 2 0 0 1 2-2h16M7 22l-4-4 4-4m14-1v3a2 2 0 0 1-2 2H3"/>');
  loopLabel.replaceChildren(loop,loopIcon,loopText);
  return cleanup;
}

function docSpan(doc,label){const span=doc.createElement('span');span.className='tree-toolbar-label';span.textContent=label;return span;}
