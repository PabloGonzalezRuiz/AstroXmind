/** Shared semantic plan validator: keys identify nodes, not visible rows. */
export function parseTreeReadingPlan(raw){
  if(raw===null)throw Error('TTS_TREE_PLAN_INVALID');
  const plan=JSON.parse(raw);
  if(!Array.isArray(plan)||!plan.every((segment,i)=>{
    const key=Number(segment?.key);
    return segment && typeof segment.key==='string' && /^(?:0|[1-9]\d*)$/.test(segment.key) && Number.isSafeInteger(key) &&
      (!i||Number(plan[i-1].key)<key) && typeof segment.text==='string' && !!segment.text.trim() &&
      (segment.referenceId===undefined||typeof segment.referenceId==='string') && (segment.treeParent===undefined||typeof segment.treeParent==='string') && (segment.originalEnumeration===undefined||typeof segment.originalEnumeration==='boolean');
  }))throw Error('TTS_TREE_PLAN_INVALID');
  return plan.map(({key,text,referenceId,treeParent,originalEnumeration})=>({key,text,referenceId,...(treeParent===undefined?{}:{treeParent}),...(originalEnumeration===undefined?{}:{originalEnumeration})}));
}

export function treeReadingRange(plan,firstKey,lastKey=firstKey,following=false){
  const first=plan.findIndex(s=>s.key===firstKey),last=plan.findIndex(s=>s.key===lastKey);
  if(first<0||last<0||last<first)return [];
  return plan.slice(first,following?undefined:last+1);
}
