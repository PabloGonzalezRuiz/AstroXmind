// Explicit revision plan; no inference from title or position.
import {randomUUID} from 'node:crypto';
import {allocateIdentity,deriveCells,digest} from './native-contract.mjs';
export function reconcile(documentId,before,after,previous,plan){
 const old=allocateIdentity(documentId,before,previous);
 if(!plan||plan.before!==digest(before)||plan.after!==digest(after)||plan.documentId!==documentId)throw Error('REVISION_STALE');
 const target=deriveCells(after),byOld=new Map(old.nodes.map(n=>[n.id,n])),used=new Set(),newKeys=new Set(target.map(r=>r.key)),assigned=new Map();
 if(!Array.isArray(plan.entries)||!Array.isArray(plan.deleted))throw Error('REVISION_PLAN');
 for(const e of plan.entries){
  if(!newKeys.has(e.key)||assigned.has(e.key))throw Error('REVISION_TARGET');
  if(e.kind==='retain'){
   if(!byOld.has(e.id)||used.has(e.id))throw Error('REVISION_SOURCE');
   used.add(e.id);assigned.set(e.key,e.id);
  }else if(e.kind==='copy'){
   if(!byOld.has(e.from))throw Error('REVISION_SOURCE');
   assigned.set(e.key,randomUUID());
  }else if(e.kind==='add')assigned.set(e.key,randomUUID());
  else throw Error('REVISION_KIND');
 }
 const deleted=new Set(plan.deleted);
 if(deleted.size!==plan.deleted.length||[...deleted].some(id=>!byOld.has(id)||used.has(id))||used.size+deleted.size!==byOld.size||assigned.size!==target.length)throw Error('REVISION_COVERAGE');
 if(assigned.get(target[0].key)!==old.nodes[0].id)throw Error('REVISION_ROOT');
 return {documentId,pmdSha256:digest(after),sheetId:old.sheetId,nodes:target.map(r=>({key:r.key,id:assigned.get(r.key)}))};
}
