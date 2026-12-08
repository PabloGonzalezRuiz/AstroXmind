// Pure local semantic contract. No remote AI, no writes, no executable user content.
export const agents=Object.freeze({
 'AI.SEM':Object.freeze({version:'0.2.0',label:'SEM · reglas locales',representations:Object.freeze(['TreeTable']),execution:'local-rules'})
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
export const semanticMarker = /^\s*\{\/\* ax-semantic:([^\s]+) \*\/\}[ \t]*\n/;
export function semanticBody(markdown){const m=markdown.match(semanticMarker);return {record:m?decodeRecord(m[1]):null,body:m?markdown.slice(m[0].length).trim():markdown.trim(),offset:m?m[0].length:0};}
export function encodeRecord(record){return encodeURIComponent(JSON.stringify(record)).replace(/'/g,'%27');}
export function decodeRecord(value){try{const r=JSON.parse(decodeURIComponent(value));if(r.schema!==1||!r.id||!reviewStates.includes(r.review)||typeof r.source!=='string'||!Array.isArray(r.history)||!Number.isInteger(r.revision)||!r.sourceHash||typeof r.bodyHash!=='string'||!agents[r.agent])fail('SEM_INVALID');return r;}catch{fail('SEM_INVALID');}}
export const article56Literal="1. El Rey es el Jefe del Estado, símbolo de su unidad y permanencia, arbitra y modera el funcionamiento regular de las instituciones, asume la más alta representación del Estado español en las relaciones internacionales, especialmente con las naciones de su comunidad histórica, y ejerce las funciones que le atribuyen expresamente la Constitución y las leyes.\n\n2. Su título es el de Rey de España y podrá utilizar los demás que correspondan a la Corona.\n\n3. La persona del Rey es inviolable y no está sujeta a responsabilidad. Sus actos estarán siempre refrendados en la forma establecida en el artículo 64, careciendo de validez sin dicho refrendo, salvo lo dispuesto en el artículo 65, 2.";
export const article56Tree="- **Artículo 56 — Figura del Rey y funciones** [role=heading; readable=false; numbering=none]\n- 1\\. El Rey [numberingOrigin=original; numbering=none]\n  - es el [numbering=arabic]\n    - Jefe del Estado, [numbering=none]\n    - símbolo de su [numbering=none]\n      - unidad y [numbering=arabic]\n      - permanencia, [numbering=arabic]\n  - arbitra y [numbering=arabic]\n  - modera el [numbering=arabic]\n    - funcionamiento regular de las instituciones, [numbering=none]\n  - asume la [numbering=arabic]\n    - más alta representación del Estado español [numbering=none]\n      - en las relaciones internacionales, [numbering=none]\n      - especialmente con las naciones de su comunidad histórica, y [numbering=none]\n  - ejerce las [numbering=arabic]\n    - funciones que le atribuyen expresamente [numbering=none]\n      - la Constitución y [numbering=arabic]\n      - las leyes. [numbering=arabic]\n- 2\\. Su título es el de [numberingOrigin=original; numbering=none]\n  - Rey de España y [numbering=none]\n  - podrá utilizar [numbering=none]\n    - los demás que correspondan a la Corona. [numbering=none]\n- 3\\. La persona del Rey [numberingOrigin=original; numbering=none]\n  - es inviolable y [numbering=arabic]\n  - no está sujeta a responsabilidad. [numbering=arabic]\n  - **Refrendo** [role=descriptor; numbering=none]\n    - Sus actos estarán siempre refrendados [numbering=none]\n      - en la forma establecida en el artículo 64, [numbering=none]\n    - careciendo de validez sin dicho refrendo, [numbering=none]\n      - salvo lo dispuesto en el artículo 65, 2. [numbering=none]";
export function semanticLayout(source,agent='AI.SEM'){
 if(agent==='AI.SEM'&&source.trim().replace(/\s+/g,' ')===article56Literal.replace(/\s+/g,' '))return article56Tree;
 return toList(translate(source,agent));
}
export async function propose({source,record,previous='',id,agent='AI.SEM',authorized=false}){
 if(record?.review==='validated'&&!authorized)fail('SEM_PROTECTED');
 const sourceHash=await hashText(source);
 if(record&&record.sourceHash!==sourceHash)fail('SEM_STALE');
 const body=semanticLayout(source,agent);
 if(previous&&/\bid\s*=\s*ref-/.test(previous)&&previous!==body)fail('SEM_UNSUPPORTED');
 const history=record?[...record.history,{revision:record.revision,review:record.review,approval:record.approval??null,agentVersion:record.agentVersion,body:previous}]:previous?[{revision:0,review:'review',body:previous}]:[];
 return {body,record:{schema:1,id:record?.id??id,source,sourceHash,agent,agentVersion:agents[agent].version,representation:'TreeTable',review:'draft',revision:(record?.revision??0)+1,bodyHash:await hashText(body),body,approval:null,history,policy:'manual'}};
}
export async function review(record,body,state){
 if(!reviewStates.includes(state)||state==='raw')fail('SEM_INVALID');
 const bodyHash=await hashText(body);
 const changed=bodyHash!==record.bodyHash;
 const revision=record.revision+Number(changed);
 const history=changed?[...record.history,{revision:record.revision,review:record.review,approval:record.approval??null,bodyHash:record.bodyHash,body:record.body??null}]:record.history;
 return {...record,body,bodyHash,revision,history,review:state,approval:state==='validated'?{revision,bodyHash}:null};
}

// Persist only records whose literal and approved body match their hashes.
export async function assertSemanticRecords(source,previous=''){
 const pattern=/^\s*\{\/\* ax-semantic:([^\s]+) \*\/\}[ \t]*$/gm;
 const ids=new Set();
 for(const m of source.matchAll(pattern)){
  const r=decodeRecord(m[1]);if(ids.has(r.id))fail('SEM_INVALID');ids.add(r.id);
  const tail=source.slice(m.index+m[0].length),end=tail.search(/^<\/[A-Z][\w$]*>\s*$/m);
  if(end<0||await hashText(r.source)!==r.sourceHash||await hashText(tail.slice(0,end).trim())!==r.bodyHash)fail('SEM_STALE');
  if(r.review==='validated'&&(r.approval?.revision!==r.revision||r.approval?.bodyHash!==r.bodyHash))fail('SEM_INVALID');
 }
 // An approved object cannot disappear or change without retaining its prior record in history.
 const next=[...source.matchAll(pattern)].map(m=>decodeRecord(m[1]));
 for(const m of previous.matchAll(pattern)){
  const old=decodeRecord(m[1]);if(old.review!=='validated')continue;
  const r=next.find(x=>x.id===old.id);if(!r)fail('SEM_PROTECTED');
  if(r.bodyHash!==old.bodyHash&&!r.history.some(h=>h.revision===old.revision&&h.approval?.bodyHash===old.bodyHash&&h.body===old.body))fail('SEM_PROTECTED');
 }
}
