// DEV-08 integration: pure state transitions; caller must persist with revision CAS before dispatch.
// No transport or credentials. All amounts are integer micro-USD.
export const LIMIT_TOTAL=2500000,LIMIT_PILOT=100000;
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const amount=n=>Number.isSafeInteger(n)&&n>=0;
export function nuevaColaIA(){return {schema:1,enabled:false,revision:0,spent:0,pilotSpent:0,jobs:{},cache:{}};}
export function claveIA(parts){check(Array.isArray(parts)&&parts.length===5&&parts.every(x=>typeof x==='string'&&x.length>0),'Clave incompleta');return JSON.stringify(parts);}
function edit(s,rev){check(s.schema===1&&s.revision===rev,'Conflicto de revisión');const n=structuredClone(s);n.revision++;return n;}
export function reservarIA(s,rev,{id,key,cost,pilot=false}){
 const n=edit(s,rev);check(typeof id==='string'&&id&&typeof key==='string'&&key&&amount(cost)&&cost>0&&!Object.hasOwn(n.jobs,id),'Reserva inválida');
 if(Object.hasOwn(n.cache,key))return {state:s,cached:structuredClone(n.cache[key])};
 check(!Object.values(n.jobs).some(j=>j.key===key&&['reserved','uncertain'].includes(j.status)),'Trabajo duplicado');
 const held=Object.values(n.jobs).filter(j=>['reserved','uncertain'].includes(j.status));
 check(n.spent+held.reduce((a,j)=>a+j.cost,0)+cost<=LIMIT_TOTAL,'Límite acumulado');
 check(!pilot||n.pilotSpent+held.filter(j=>j.pilot).reduce((a,j)=>a+j.cost,0)+cost<=LIMIT_PILOT,'Límite piloto');
 n.jobs[id]={id,key,cost,pilot,status:'reserved'};return {state:n,cached:null};
}
export function liquidarIA(s,rev,id,{actual,result,validate}){
 const n=edit(s,rev),j=Object.hasOwn(n.jobs,id)?n.jobs[id]:null;
 check(j&&['reserved','uncertain'].includes(j.status)&&amount(actual),'Liquidación inválida');
 n.spent+=actual;if(j.pilot)n.pilotSpent+=actual;
 j.status=actual>j.cost?'overrun':'settled';j.actual=actual;
 if(j.status==='overrun')n.enabled=false;
 if(typeof validate==='function'&&validate(result)===true&&j.status==='settled')Object.defineProperty(n.cache,j.key,{value:structuredClone(result),enumerable:true,writable:true,configurable:true});
 return n;
}
export function marcarInciertoIA(s,rev,id){const n=edit(s,rev);check(Object.hasOwn(n.jobs,id)&&n.jobs[id].status==='reserved','Trabajo inválido');n.jobs[id].status='uncertain';return n;}
export function cancelarReservaIA(s,rev,id){const n=edit(s,rev);check(Object.hasOwn(n.jobs,id)&&n.jobs[id].status==='reserved','Reserva no cancelable');n.jobs[id].status='cancelled';return n;}
export function exigirProveedorIA(){throw Error('Proveedor desactivado: no se permite transporte real en MVP');}

/** Reuse the private snapshot store. Never dispatch from this adapter. */
export async function persistirColaIA(abrir,revision,transition){
 const session=await abrir();
 const current=session.seguimiento.colaIA??nuevaColaIA();
 check(current.revision===revision,'Conflicto de revisión');
 const result=transition(structuredClone(current));
 const next=result.state??result;
 if(next.revision===current.revision)return result;
 check(next.revision===revision+1&&next.enabled===false,'Transición inválida');
 await session.guardar({...session.seguimiento,colaIA:next});
 return result;
}
export async function recuperarColaIA(abrir){
 const session=await abrir();return structuredClone(session.seguimiento.colaIA??nuevaColaIA());
}
