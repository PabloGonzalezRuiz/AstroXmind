import {buildUnifiedJsonRequest,assertNoIsolatedFunctionWords} from '../../experiments/json05/openai-unified-01.mjs';
import {json05ToPmd} from '../../experiments/json05/json05-to-pmd.mjs';
import {renderLab} from './semantic-lab.mjs';

export const LEDGER_KEY='astroxmind:openai-lab:ledger:v1';
export const CACHE_PREFIX='astroxmind:openai-lab:result:v1:';
export const BASE_NANO=153353800;
export const PILOT_NANO=100000000;
export const GLOBAL_NANO=2500000000;
const MAX_CALL_NANO=70000000;
const ENDPOINT='https://api.openai.com/v1/responses';
const GEMINI_ENDPOINT='https://generativelanguage.googleapis.com/v1beta/models/gemini-helium:generateContent';
export function buildGeminiRequest(prompt,schema,objective){
 return {systemInstruction:{parts:[{text:prompt}]},contents:[{role:'user',parts:[{text:objective}]}],
 generationConfig:{responseMimeType:'application/json',responseJsonSchema:schema,maxOutputTokens:3800,candidateCount:1}};
}
export function estimateGeminiUsageNano(usage){
 const input=usage?.promptTokenCount,cached=usage?.cachedContentTokenCount??0,answer=usage?.candidatesTokenCount??0,thinking=usage?.thoughtsTokenCount??0;
 check([input,cached,answer,thinking].every(integer)&&cached<=input&&(usage.toolUsePromptTokenCount??0)===0,'Uso Gemini no verificable.');
 const output=answer+thinking;
 // Conservative paid standard rate, even for free-tier or cache hits.
 const costNano=input*1500+output*7500;
 check(integer(costNano),'Coste Gemini no verificable.');return {costNano,input,output,cached,thinking};
}
const integer=x=>Number.isSafeInteger(x)&&x>=0;
const check=(v,m)=>{if(!v)throw Error(m);};
export function makeObjective(title,source){
 title=title.trim(); source=source.trim().replace(/\r\n/g,'\n');
 check(title&&title.length<=120&&!/[\r\n]/.test(title)&&source,'Falta título o literal.');
 const parts=source.split(/\n+(?=\d+\. )/);
 check(parts.every((p,i)=>p.startsWith(String(i+1)+'. ')),'El contrato actual admite artículos con apartados consecutivos 1., 2., etc.');
 return '=== 07 · Objetivo ===\n'+title+'\n\n'+source+'\n';
}
export function estimateUsageNano(usage){
 const d=usage?.input_tokens_details??{},w=d.cache_write_tokens_details??{};
 const input=usage?.input_tokens,output=usage?.output_tokens,cached=d.cached_tokens??0,w30=w.ttl_30m_tokens??d.cache_write_tokens??0,w12=w.ttl_12h_tokens??0;
 check([input,output,cached,w30,w12].every(integer)&&cached+w30+w12<=input,'Uso no verificable.');
 const costNano=(input-cached-w30-w12)*1000+cached*50+w30*1250+w12*2500+output*5000;
 check(integer(costNano),'Coste no verificable.');return {costNano,input,output,cached,w30,w12};
}
function loadLedger(storage){
 const raw=storage.getItem(LEDGER_KEY);
 if(raw===null)return {version:1,baseNano:BASE_NANO,entries:[]};
 const data=JSON.parse(raw);
 check(data.version===1&&data.baseNano===BASE_NANO&&Array.isArray(data.entries)&&data.entries.every(e=>typeof e.id==='string'&&integer(e.reservedNano)&&['reserved','unknown','settled'].includes(e.state)&&(e.state!=='settled'||integer(e.costNano)))&&new Set(data.entries.map(e=>e.id)).size===data.entries.length,'Registro local inválido: no se permite generar.');
 return data;
}
function saveLedger(storage,data){
 const text=JSON.stringify(data);storage.setItem(LEDGER_KEY,text);
 check(storage.getItem(LEDGER_KEY)===text,'No se pudo persistir la reserva.');
}
export function budgetSummary(storage){
 const d=loadLedger(storage),spent=d.entries.filter(e=>e.state==='settled').reduce((n,e)=>n+e.costNano,0),held=d.entries.filter(e=>e.state!=='settled').reduce((n,e)=>n+e.reservedNano,0);
 return {previousNano:BASE_NANO,spentNano:spent,heldNano:held,availableNano:Math.max(0,Math.min(PILOT_NANO-spent-held,GLOBAL_NANO-BASE_NANO-spent-held)),estimatedTotalNano:BASE_NANO+spent};
}
function validated(data,title,source){
 const r=json05ToPmd(data,title+'\n'+source);
 assertNoIsolatedFunctionWords(data);
 check(r.sourceVerified&&renderLab(r.pmd,source,title).faithful,'Literal de TreeTable no coincide.');
 return r;
}
export function createOpenAiLabService({storage,locks,crypto,fetchFn,prompt,schema,enabled=false,archives=[],provider='openai'}){
 check(['openai','gemini'].includes(provider),'Proveedor no admitido.');
 const gemini=provider==='gemini',name=gemini?'Gemini':'OpenAI';
 function quote(title,source){
  const objective=makeObjective(title,source),body=gemini?buildGeminiRequest(prompt,schema,objective):buildUnifiedJsonRequest(prompt,schema,objective);
  const bytes=new TextEncoder().encode(JSON.stringify(body));
  const reserveNano=gemini?(bytes.length+1000)*1500+body.generationConfig.maxOutputTokens*7500:(bytes.length+1000)*2250+body.max_output_tokens*5000;
  check(reserveNano<=MAX_CALL_NANO,'El artículo supera el máximo preventivo de esta prueba.');
  return {title:title.trim(),source:source.trim().replace(/\r\n/g,'\n'),objective,body,reserveNano};
 }
 async function prepare(title,source){
  const quoted=quote(title,source);
  const promptHash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(prompt))),b=>b.toString(16).padStart(2,'0')).join('');
  check(promptHash==='409db4736a154b6ed4f738ade4984755d52b2219725a2ebe2bea48cc50375a1f','El prompt congelado ha cambiado.');
  const bytes=new TextEncoder().encode(JSON.stringify(gemini?{endpoint:GEMINI_ENDPOINT,body:quoted.body}:quoted.body));
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
  return {...quoted,hash};
 }
 function cacheResult(p){
  let stored;
  try{stored=JSON.parse(storage.getItem(CACHE_PREFIX+p.hash)??'null');}catch{}
  const archive=!gemini&&archives.find(f=>f.version==='UNIFIED-02'&&f.source.trim()===p.objective.trim()&&typeof f.json==='string');
  for(const entry of [stored,archive&&{hash:p.hash,version:'UNIFIED-02',json:archive.json,archive:true}]){
   if(!entry||entry.hash!==p.hash||entry.version!=='UNIFIED-02'||typeof entry.json!=='string')continue;
   try{validated(JSON.parse(entry.json),p.title,p.source);return {kind:'cache',raw:entry.json,version:'UNIFIED-02',archive:!!entry.archive,provider};}catch{}
  }
  return null;
 }
 async function lookup(title,source){return cacheResult(await prepare(title,source));}
 async function generate({title,source,key,force=false}){
  const p=await prepare(title,source);
  const cached=!force&&cacheResult(p);if(cached)return cached;
  check(enabled,'Transporte directo desactivado en este entorno.');
  check(typeof key==='string'&&key.trim()&&!/\s/.test(key.trim())&&!/^sk-admin/i.test(key.trim()),'Introduce una clave de proyecto para esta petición.');
  check(locks&&typeof locks.request==='function','Este navegador no permite una reserva segura entre pestañas.');
  return locks.request(LEDGER_KEY,{mode:'exclusive',ifAvailable:true},async lock=>{
   check(lock,'Hay otra petición en curso en este navegador.');
   const again=!force&&cacheResult(p);if(again)return again;
   check(budgetSummary(storage).availableNano>=p.reserveNano,'Presupuesto local insuficiente para reservar esta llamada.');
   const ledger=loadLedger(storage),entry={id:crypto.randomUUID(),requestHash:p.hash,state:'reserved',reservedNano:p.reserveNano,time:new Date().toISOString()};
   ledger.entries.push(entry);saveLedger(storage,ledger);
   let data;
   try{
    const response=await fetchFn(gemini?GEMINI_ENDPOINT:ENDPOINT,{method:'POST',headers:{...(gemini?{'x-goog-api-key':key.trim()}:{Authorization:'Bearer '+key.trim()}),'Content-Type':'application/json'},body:JSON.stringify(p.body),redirect:'error',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(180000)});
    if(!response.ok)throw Error('HTTP '+response.status);
    data=await response.json();
   }catch(e){
    const detail=/^HTTP [1-5]\d\d$/.test(e?.message)?' ('+e.message+')':'';
    entry.state='unknown';saveLedger(storage,ledger);
    throw Error(name+' no ha devuelto uso verificable'+detail+'. Reserva retenida; no se reintentará automáticamente.');
   }
   let usage;
   try{usage=gemini?estimateGeminiUsageNano(data.usageMetadata):estimateUsageNano(data.usage);}
   catch{entry.state='unknown';saveLedger(storage,ledger);throw Error('Respuesta sin uso verificable. Reserva retenida.');}
   entry.state='settled';entry.costNano=usage.costNano;entry.usage=usage;entry.provider=provider;
   if(typeof (gemini?data.responseId:data.id)==='string')entry.responseId=gemini?data.responseId:data.id;
   saveLedger(storage,ledger);
   const raw=gemini?(data.candidates?.[0]?.content?.parts??[]).filter(x=>!x.thought&&typeof x.text==='string').map(x=>x.text).join(''):(data.output??[]).flatMap(x=>x.content??[]).filter(x=>x.type==='output_text'&&typeof x.text==='string').map(x=>x.text).join('');
   if(usage.costNano>p.reserveNano)return {kind:'invalid',raw,usage,reason:'Coste superior a la reserva. Se ha registrado el importe; no se utiliza la respuesta.'};
   try{
    check((gemini?data.candidates?.length===1&&data.candidates[0].finishReason==='STOP':data.status==='completed')&&raw,'Respuesta incompleta.');
    const parsed=JSON.parse(raw);validated(parsed,p.title,p.source);
    const pretty=JSON.stringify(parsed,null,2);
    try{storage.setItem(CACHE_PREFIX+p.hash,JSON.stringify({hash:p.hash,version:'UNIFIED-02',json:pretty}));}catch{}
    return {kind:'generated',raw:pretty,version:'UNIFIED-02',usage,provider};
   }catch{return {kind:'invalid',raw,usage,reason:'JSON incompleto o validación literal/estructural fallida.'};}
  });
 }
 return {quote,prepare,lookup,generate,budget:()=>budgetSummary(storage)};
}
