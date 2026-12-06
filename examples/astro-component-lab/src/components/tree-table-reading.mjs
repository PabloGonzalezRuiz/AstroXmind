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
  return installEcoReading(adapter,frame,workerUrl,playerOverride);
}
