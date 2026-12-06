// Reference receiver for local integration tests; not an internet server.
import {randomBytes,createHash} from 'node:crypto';
import {prepareDiagnosticReport,reportLimit} from '../src/lib/diagnostics-transport.mjs';
export function createReceiver({origin,allowedRevisions,now=Date.now,maxReports=1000,ttlMs=30*86400000}={}){
 if(!origin||!(allowedRevisions instanceof Set)||!allowedRevisions.size)throw Error('OBS_TRANSPORT_DISABLED');
 const store=new Map();
 const purge=()=>{for(const [key,value] of store)if(value.expires<=now())store.delete(key);};
 const hash=value=>createHash('sha256').update(value).digest('hex');
 return Object.freeze({
  receive({requestOrigin,body}={}){
   purge();
   if(requestOrigin!==origin)return {status:403};
   if(typeof body!=='string'||Buffer.byteLength(body)>reportLimit)return {status:413};
   let clean,report;try{clean=prepareDiagnosticReport(JSON.parse(body));report=JSON.parse(clean);}catch{return {status:400};}
   if(!allowedRevisions.has(report.revision))return {status:400};
   if(store.size>=maxReports)return {status:429};
   const receipt=randomBytes(32).toString('hex');
   store.set(hash(receipt),{report,expires:now()+ttlMs});
   return {status:201,receipt};
  },
  withdraw(receipt){purge();return typeof receipt==='string'&&/^[a-f0-9]{64}$/.test(receipt)&&store.delete(hash(receipt));},
  // Local trusted caller only; never expose this method as a public route.
  reports(){purge();return [...store.values()].map(v=>structuredClone(v.report));}
 });
}
