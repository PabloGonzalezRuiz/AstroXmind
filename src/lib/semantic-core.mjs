// Pure local semantic contract. No remote AI, no writes, no executable user content.
export const agents=Object.freeze({
 'AI.SEM':Object.freeze({version:'0.1.0',label:'SEM · reglas locales',representations:Object.freeze(['TreeTable']),execution:'local-rules'})
});
export const representations=Object.freeze({TreeTable:{defaultAgent:'AI.SEM',agents:['AI.SEM']},Matrix:{defaultAgent:null,agents:[]},Tree:{defaultAgent:null,agents:[]}});
export const reviewStates=Object.freeze(['raw','draft','review','validated','rejected']);
const fail=code=>{throw Error(code);};
export async function hashText(text,crypto=globalThis.crypto){
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));
 return Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');
}
export function batchCandidates(objects,{includeValidated=false,authorized=false,scope=()=>true}={}){
 if(includeValidated&&!authorized)fail('SEM_PROTECTED');
 return objects.filter(o=>scope(o)&& (o.review!=='validated'||includeValidated));
}
export function updateStatus(record,currentHash){
 if(record.sourceHash!==currentHash)return 'source-changed';
 return agents[record.agent]?.version===record.agentVersion?'current':'update-available';
}
// Conservative first translator: only complete plain-text paragraphs or numbered
// paragraphs; preserve punctuation, case, words and order. No invented headings.
// Split coordinations only in the expressly curated Art.56 phrases, not every y/o.
export function translate(source,agent='AI.SEM'){
 if(!agents[agent]||typeof source!=='string'||!source.trim()||source.length>20000||/[\x00-\x08<>#*_\x60\[\]{}\\|&~]/u.test(source))fail('SEM_UNSUPPORTED');
 const rows=[];
 for(const raw of source.trim().split(/\n\s*\n/)){
  const text=raw.replace(/\s+/g,' ').trim();
  const number=text.match(/^(\d+)\.\s+/);
  const fragments=text.split(/(?<=unidad y) (?=permanencia)|(?<=arbitra y) (?=modera)|(?<=Constitución y) (?=las leyes)|(?<=Rey de España y) (?=podrá utilizar)|(?<=inviolable y) (?=no está sujeta)/u);
  fragments.forEach((s,i)=>rows.push({text:s,original:!!number&&i===0,level:0}));
 }
 if(rows.map(r=>r.text).join(' ')!==source.trim().replace(/\s+/g,' '))fail('SEM_INVALID');
 return rows;
}
export function toList(rows){return rows.map(r=>'- '+r.text.replace(/^(\d+)\. /,'$1\\. ')+' [numbering=none'+(r.original?'; numberingOrigin=original':'')+']').join('\n');}
export function encodeRecord(record){return encodeURIComponent(JSON.stringify(record)).replace(/'/g,'%27');}
export function decodeRecord(value){try{const r=JSON.parse(decodeURIComponent(value));if(r.schema!==1||!r.id||!reviewStates.includes(r.review)||typeof r.source!=='string'||!Array.isArray(r.history)||!Number.isInteger(r.revision)||!r.sourceHash||typeof r.bodyHash!=='string'||!agents[r.agent])fail('SEM_INVALID');return r;}catch{fail('SEM_INVALID');}}
export async function propose({source,record,previous='',id,agent='AI.SEM',authorized=false}){
 if(record?.review==='validated'&&!authorized)fail('SEM_PROTECTED');
 const sourceHash=await hashText(source);
 if(record&&record.sourceHash!==sourceHash)fail('SEM_STALE');
 const body=toList(translate(source,agent));
 const history=record?[...record.history,{revision:record.revision,review:record.review,approval:record.approval??null,agentVersion:record.agentVersion,body:previous}]:previous?[{revision:0,review:'review',body:previous}]:[];
 return {body,record:{schema:1,id:record?.id??id,source,sourceHash,agent,agentVersion:agents[agent].version,representation:'TreeTable',review:'draft',revision:(record?.revision??0)+1,bodyHash:await hashText(body),approval:null,history,policy:'manual'}};
}
export async function review(record,body,state){
 if(!reviewStates.includes(state)||state==='raw')fail('SEM_INVALID');
 const bodyHash=await hashText(body);
 const changed=bodyHash!==record.bodyHash;
 const revision=record.revision+Number(changed);
 const history=changed?[...record.history,{revision:record.revision,review:record.review,approval:record.approval??null,bodyHash:record.bodyHash}]:record.history;
 return {...record,bodyHash,revision,history,review:state,approval:state==='validated'?{revision,bodyHash}:null};
}
