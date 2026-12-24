// DEV-04: deterministic evidence, never confirmed coverage.
const norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
const hits=(p,s)=>[...new Set(s.match(new RegExp('(?<![\\p{L}\\p{N}_])(?:'+p+')(?![\\p{L}\\p{N}_])','gu'))??[])].sort();
export function crearClasificador(syllabus,inventory,rules){
 const topics=new Map(syllabus.blocks.flatMap(b=>b.topics).map(t=>[t.id,t]));
 const docs=new Set(inventory.documents.map(d=>d.id));
 if(Object.keys(rules.rules).some(k=>!topics.has(k))||Object.keys(rules.laws).some(k=>!docs.has(k)))throw Error('Catálogo incompatible.');
 return q=>{
  const s=norm(q.stem),laws=Object.keys(rules.laws).filter(k=>hits(rules.laws[k],s).length).sort(),evidence={};
  for(const [k,p] of Object.entries(rules.rules)){const h=hits(p,s);if(h.length)evidence[k]=h;}
  for(const [k,t] of topics)if(t.references.some(d=>laws.includes(d)))(evidence[k]??=[]).push('referencia normativa');
  const max=Math.max(0,...Object.values(evidence).map(v=>v.length)),best=Object.keys(evidence).filter(k=>evidence[k].length===max).sort();
  const articles=laws.length===1?inventory.units.filter(u=>u.document===laws[0]&&u.kind==='article'&&hits('articulo\\s+\\d+(?:\\s+(?:bis|ter|quater|quinquies|sexies))?',s).some(a=>norm(u.title).startsWith(a+'.')||norm(u.title)===a||norm(u.title).startsWith(a+':')||norm(u.title).startsWith(a+' -')||norm(u.title).startsWith(a+'-'))).map(u=>u.key).sort():[];
  return {topics:best,blocks:[...new Set(best.map(k=>k.split('.')[0]))].sort(),laws,articles,evidence,confidence:!best.length?'none':best.length>1?'ambiguous':max>1?'multiple_signals':'single_signal',status:best.length?'candidate':'unclassified'};
 };
}

export function clasificarBanco(bank,syllabus,inventory,rules){
 const ids=Object.keys(bank.questions),members=Object.values(bank.groups).flat();
 if(members.length!==ids.length||new Set(members).size!==ids.length||members.some(id=>!Object.hasOwn(bank.questions,id)))throw Error('Partición de grupos inválida.');
 const classify=crearClasificador(syllabus,inventory,rules);
 return Object.fromEntries(ids.sort().map(id=>[id,{...classify(bank.questions[id]),content_hash:bank.questions[id].content_hash}]));
}

function validarCorreccion(bank,syllabus,inventory,uid,o){
 const q=bank.questions[uid],topics=new Set(syllabus.blocks.flatMap(b=>b.topics.map(t=>t.id))),docs=new Set(inventory.documents.map(d=>d.id)),units=new Map(inventory.units.map(u=>[u.key,u]));
 if(!Object.hasOwn(bank.questions,uid)||!q||!o||o.content_hash!==q.content_hash||typeof o.reason!=='string'||!o.reason.trim()||!['topics','laws','articles'].every(k=>Array.isArray(o[k]))||o.topics.some(t=>!topics.has(t))||o.laws.some(d=>!docs.has(d))||o.articles.some(a=>units.get(a)?.kind!=='article'||!o.laws.includes(units.get(a).document)))throw Error('Corrección obsoleta o inválida.');
 return Object.fromEntries([...['topics','laws','articles'].map(k=>[k,[...new Set(o[k])].sort()]),['reason',o.reason],['content_hash',o.content_hash]]);
}
export function corregirClasificacion(bank,syllabus,inventory,overrides,uid,correction){
 const o=validarCorreccion(bank,syllabus,inventory,uid,correction);
 return {...overrides,[uid]:o};
}
export function ejecutarClasificacion(bank,syllabus,inventory,rules,overrides={}){
 const rows=clasificarBanco(bank,syllabus,inventory,rules);
 for(const [uid,o] of Object.entries(overrides)){
  const v=validarCorreccion(bank,syllabus,inventory,uid,o);
  rows[uid]={...rows[uid],...v,status:'manual',confidence:'manual',blocks:[...new Set(v.topics.map(t=>t.split('.')[0]))].sort()};
 }
 const states={},freq={},confidence={},inc=(o,k)=>{o[k]=(o[k]??0)+1;};
 for(const ids of Object.values(bank.groups)){
  const eligible=ids.filter(u=>!bank.questions[u].reserve&&bank.questions[u].answer_status==='definitive');
  if(!eligible.length){inc(states,'excluded');continue;}
  const ts=new Set(eligible.map(u=>JSON.stringify(rows[u].topics)));
  if(ts.size===1&&rows[eligible[0]].topics.length===1){inc(states,'classified');inc(freq,rows[eligible[0]].topics[0]);}else inc(states,'unresolved');
 }
 for(const row of Object.values(rows))inc(confidence,row.confidence);
 return {rows,statistics:{records:Object.keys(rows).length,groups:Object.keys(bank.groups).length,group_states:states,topic_frequency:freq,record_confidence:confidence}};
}
