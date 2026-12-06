import {sanitizeDiagnosticReport} from './diagnostics.mjs';
export const reportLimit=32768;
export function prepareDiagnosticReport(input){
 const report=sanitizeDiagnosticReport(input);
 if(!report)throw Error('OBS_REPORT_INVALID');
 const body=JSON.stringify(report);
 if(new TextEncoder().encode(body).length>reportLimit)throw Error('OBS_REPORT_INVALID');
 return body;
}
// No default endpoint, no automatic requests, no cookies, no retries.
export function createDiagnosticTransport({endpoint,fetcher,diagnostics}={}){
 let url=null;
 if(endpoint){try{const u=new URL(endpoint);if(u.protocol==='https:'&&!u.username&&!u.password&&!u.search&&!u.hash)url=u.href;}catch{}}
 const fail=code=>{diagnostics?.record('diagnostics.transport','error',code,undefined,'expected');throw Error(code);};
 return Object.freeze({
  enabled:!!url&&typeof fetcher==='function',
  async send({preview,consent=false}={}){
   if(!url||typeof fetcher!=='function')return fail('OBS_TRANSPORT_DISABLED');
   if(consent!==true)return fail('OBS_CONSENT_REQUIRED');
   let body;try{body=prepareDiagnosticReport(JSON.parse(preview));}catch{return fail('OBS_REPORT_INVALID');}
   if(body!==preview)return fail('OBS_REPORT_INVALID');
   const operation=diagnostics?.begin();operation?.record('diagnostics.transport','start');
   let response;try{response=await fetcher(url,{method:'POST',headers:{'Content-Type':'application/json'},body,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer'});}catch{operation?.record('diagnostics.transport','error','OBS_SEND_FAILED','unexpected');throw Error('OBS_SEND_FAILED');}
   if(!response.ok){operation?.record('diagnostics.transport','error','OBS_SEND_FAILED','unexpected');throw Error('OBS_SEND_FAILED');}
   let receipt;try{receipt=await response.json();}catch{}
   if(typeof receipt?.receipt!=='string'||!/^[a-f0-9]{64}$/.test(receipt.receipt)){operation?.record('diagnostics.transport','error','OBS_RECEIPT_INVALID','unexpected');throw Error('OBS_RECEIPT_INVALID');}
   operation?.record('diagnostics.transport','ok');return {receipt:receipt.receipt};
  }
 });
}
