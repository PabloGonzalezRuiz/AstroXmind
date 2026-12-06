import {reportFailure} from './diagnostics.mjs';

/** Read the model's semantic projection, not the visible cells (which may be
 * detached by folding). Keys are scoped to this particular table instance. */
export function readTreeReadingPlan(table) {
  try {
    const raw=table.getAttribute('data-tree-reading-plan');
    if(raw===null)throw Error('TTS_TREE_PLAN_INVALID');
    const plan=JSON.parse(raw);
    if(!Array.isArray(plan)||!plan.every((segment,i)=>{
      const key=Number(segment?.key);
      return segment && typeof segment.key==='string' && /^(?:0|[1-9]\d*)$/.test(segment.key) && Number.isSafeInteger(key) &&
        (!i||Number(plan[i-1].key)<key) && typeof segment.text==='string' && !!segment.text.trim() &&
        (segment.referenceId===undefined||typeof segment.referenceId==='string');
    }))throw Error('TTS_TREE_PLAN_INVALID');
    return plan.map(({key,text,referenceId})=>({key,text,referenceId}));
  }catch{
    reportFailure(table.ownerDocument.defaultView,'lectura.audio','TTS_TREE_PLAN_INVALID','expected');
    throw Error('TTS_TREE_PLAN_INVALID: Plan de lectura de tabla no válido.');
  }
}

/** Whole-node range for the future reader: never infer a node from a title. */
export function treeReadingRange(plan,firstKey,lastKey=firstKey,following=false){
  const first=plan.findIndex(s=>s.key===firstKey),last=plan.findIndex(s=>s.key===lastKey);
  if(first<0||last<0||last<first)return [];
  return plan.slice(first,following?undefined:last+1);
}
