import {parseTreeReadingPlan,treeReadingRange} from './tree-reading-core.mjs';
import {installEcoReading} from './eco-reading.mjs';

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
      const keys=new Set([...table.querySelectorAll('td[data-tree-key],td[data-tree-number-for][data-tree-number-origin="original"]')].filter(cell=>range.intersectsNode(cell)).map(cell=>cell.dataset.treeKey??cell.dataset.treeNumberFor));
      const chosen=plan.filter(segment=>keys.has(segment.key));
      return chosen.length?treeReadingRange(plan,chosen[0].key,chosen.at(-1).key,mode==='from'):[];
    },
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
