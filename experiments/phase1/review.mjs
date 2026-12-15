import {createHash} from 'node:crypto';
import {isDeepStrictEqual} from 'node:util';

function required(value){
  if(typeof value!=='string'||!value.trim())throw Error('Missing evidence');
  return value;
}
const digest=value=>createHash('sha256').update(required(value)).digest('hex');

// A caller must supply the current revision from an authoritative store.
export function snapshot({id,revision,agent,version,source,pmd}){
  if(!Number.isSafeInteger(revision)||revision<1)throw Error('Invalid revision');
  return Object.freeze({id:required(id),revision,agent:required(agent),version:required(version),
    sourceHash:digest(source),pmdHash:digest(pmd)});
}

export function recordDecision(history,reviewed,current,reviewer,decision){
  if(!Array.isArray(history)||!['validated','rejected'].includes(decision))throw Error('Invalid decision');
  const actual=snapshot(current);
  if(!isDeepStrictEqual(actual,reviewed))throw Error('Stale review');
  if(history.some(entry=>entry.id===actual.id && entry.revision>=actual.revision))
    throw Error('Already decided or superseded');
  const event=Object.freeze({...actual,reviewer:required(reviewer),decision});
  return Object.freeze([...history,event]);
}
