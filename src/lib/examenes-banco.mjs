// DEV-03: preserve occurrences; candidate groups never merge answers.
const norm=s=>s.replace(/\s+/gu,' ').trim();
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
const digest=async x=>Array.from(new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(canonical(x))))),b=>b.toString(16).padStart(2,'0')).join('');
export async function importarBancoExamenes(banco){
 if(!Array.isArray(banco?.exams))throw Error('Banco DEV-03 inválido.');
 const exams=Object.create(null),questions=Object.create(null),groups=Object.create(null);
 for(const e of banco.exams){
  const eid=e.exam_id??e.id;
  if(typeof eid!=='string'||eid.split('-',2).length!==2||Object.hasOwn(exams,eid)||!Array.isArray(e.questions))throw Error('Examen inválido o duplicado.');
  const {questions:originales,...meta}=e;
  const ids=[];
  for(const q of originales){
   const {section,number,reserve,stem,options}=q;
   if(typeof section!=='string'||!section.trim()||!Number.isInteger(number)||number<1||typeof reserve!=='boolean'||typeof stem!=='string'||!stem.trim()||!options||Object.keys(options).sort().join('')!=='abcd'||Object.values(options).some(v=>typeof v!=='string'||!v.trim()))throw Error('Pregunta inválida.');
   const uid='q-'+await digest([eid,section,reserve,number]);
   if(Object.hasOwn(questions,uid))throw Error('Ocurrencia duplicada.');
   const ctx=e.contexts?.[section]??[];
   const st=q.answer_status,a=q.answer;
   if(!['definitive','provisional','missing','annulled'].includes(st)||(['definitive','provisional'].includes(st)?!Object.hasOwn(options,a):a!==null))throw Error('Respuesta o estado inválido.');
   const group=await digest([eid.split('-',2),section,norm(Array.isArray(ctx)?ctx.join(' '):String(ctx)),norm(stem),Object.values(options).map(norm).sort()]);
   questions[uid]={...structuredClone(q),uid,context:structuredClone(ctx),exam_id:eid,candidate_group:group,content_hash:await digest([stem,options,ctx]),answer_history:[{status:st,answer:a,source:e.answer_source??null}]};
   (groups[group]??=[]).push(uid);ids.push(uid);
  }
  exams[eid]={...structuredClone(meta),convocatoria:null,question_ids:ids};
 }
 return {schema:1,exams,questions,groups,warnings:advertencias(questions,groups)};
}

function advertencias(questions,groups){
 return Object.entries(groups).filter(([,ids])=>new Set(ids.map(id=>questions[id]).filter(q=>q.answer_status==='definitive').map(q=>norm(q.options[q.answer]))).size>1).map(([group])=>({group,reason:'conflicting_definitive_answers'}));
}
// Parsed template entries: section, reserve, number, answer. No inferred keys.
export function aplicarPlantilla(db,eid,entries,source,version){
 if(!['provisional','definitive'].includes(version)||typeof source!=='string'||!source.trim()||!Array.isArray(entries)||!Object.hasOwn(db.exams,eid))throw Error('Plantilla inválida.');
 const out=structuredClone(db),ids=out.exams[eid].question_ids;
 const key=q=>JSON.stringify([q.section,q.reserve,q.number]);
 const index=new Map(ids.map(id=>[key(out.questions[id]),id]));
 const seen=new Set();
 for(const entry of entries){
  const k=key(entry),id=index.get(k);
  if(!id||seen.has(k))throw Error('Plantilla ajena o duplicada.');
  seen.add(k);
  const q=out.questions[id],a=entry.answer;
  if(a!==null&&!Object.hasOwn(q.options,a))throw Error('Respuesta inválida.');
  const old=q.answer_history.at(-1),next={status:a===null?'annulled':version,answer:a,source,version};
  if(JSON.stringify(old)===JSON.stringify(next))continue;
  if(['definitive','annulled'].includes(old.version??old.status)&&version==='provisional')throw Error('No degradar definitiva.');
  q.answer_history.push(next);q.answer_status=next.status;q.answer=a;
 }
 if(seen.size!==index.size)throw Error('Plantilla incompleta.');
 out.warnings=advertencias(out.questions,out.groups);
 return out;
}

export function vincularExamenConvocatoria(db,eid,callId,modelo){
 if(!Object.hasOwn(db.exams,eid)||typeof callId!=='string'||!callId)throw Error('Identidad inválida.');
 const matches=modelo.calls.filter(c=>c.id===callId);
 if(matches.length!==1)throw Error('Convocatoria inexistente o ambigua.');
 const actual=db.exams[eid].convocatoria;
 if(actual!==null&&actual!==callId)throw Error('Examen ya vinculado a otra convocatoria.');
 const out=structuredClone(db);out.exams[eid].convocatoria=callId;return out;
}
