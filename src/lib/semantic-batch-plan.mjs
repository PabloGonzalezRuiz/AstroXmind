// Pure planning contract: no IO, transformation, credentials or writes.
import {reviewStates,agents,representations} from './semantic-core.mjs';
const scopes=['document','branch','law','convocation','catalog'];
const hash=v=>typeof v==='string'&&/^[a-f0-9]{64}$/.test(v);
const nonempty=v=>typeof v==='string'&&v.trim().length>0;
export function planSemanticBatch(objects,{scope='catalog',target,states=reviewStates.filter(s=>s!=='validated'),includeValidated=false,authorized=false}={}){
 if(!Array.isArray(objects)||!scopes.includes(scope)||(scope!=='catalog'&&!nonempty(target))||!Array.isArray(states)||states.some(s=>!reviewStates.includes(s)))throw Error('SEM_INVALID');
 if(includeValidated&&!authorized)throw Error('SEM_PROTECTED');
 const counts=new Map();
 for(const o of objects)if(nonempty(o?.id))counts.set(o.id,(counts.get(o.id)||0)+1);
 const candidates=[],excluded=[],conflicts=[];
 for(const o of objects){
  if(scope!=='catalog'&&o?.[scope]!==target&&!o?.[scope+'Ids']?.includes(target))continue;
  const id=nonempty(o?.id)?o.id:null;
  if(!id||counts.get(id)!==1){conflicts.push({id,reason:id?'duplicate-id':'missing-id'});continue;}
  if(o.inventoryConflict){conflicts.push({id,reason:o.inventoryConflict});continue;}
  if(!reviewStates.includes(o.review)){conflicts.push({id,reason:'invalid-state'});continue;}
  if(o.review==='validated'&&!includeValidated){excluded.push({id,reason:'protected'});continue;}
  if(!states.includes(o.review)){excluded.push({id,reason:'state-filter'});continue;}
  if(!nonempty(o.document)||!Number.isInteger(o.revision)||o.revision<0||!hash(o.sourceHash)||!hash(o.currentSourceHash)||!hash(o.bodyHash)){conflicts.push({id,reason:'invalid-snapshot'});continue;}
  if(o.sourceHash!==o.currentSourceHash){conflicts.push({id,reason:'source-changed'});continue;}
  if(!Object.hasOwn(agents,o.agent)||!Object.hasOwn(representations,o.representation)||!representations[o.representation].agents.includes(o.agent)){conflicts.push({id,reason:'unsupported-agent'});continue;}
  candidates.push({id,document:o.document,revision:o.revision,sourceHash:o.sourceHash,bodyHash:o.bodyHash,review:o.review,agent:o.agent,agentVersion:agents[o.agent].version,previousAgentVersion:o.agentVersion??null,representation:o.representation,requiresExplicitApproval:o.review==='validated'});
 }
 return {schema:1,mode:'plan-only',scope,target:scope==='catalog'?null:target,candidates,excluded,conflicts};
}
