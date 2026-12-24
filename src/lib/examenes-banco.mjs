// DEV-03: preserve occurrences; candidate groups never merge answers.
const norm=s=>s.replace(/\s+/gu,' ').trim();
const digest=async x=>Array.from(new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(x)))),b=>b.toString(16).padStart(2,'0')).join('');
export async function importarBancoExamenes(banco){
 if(!Array.isArray(banco?.exams))throw Error('Banco DEV-03 inválido.');
 const exams=Object.create(null),questions=Object.create(null),groups=Object.create(null);
 for(const e of banco.exams){
  if(typeof e.id!=='string'||!e.id||Object.hasOwn(exams,e.id)||!Array.isArray(e.questions))throw Error('Examen inválido o duplicado.');
  const {questions:originales,...meta}=e;
  const ids=[];
  for(const q of originales){
   const {section,number,reserve,stem,options}=q;
   if(typeof section!=='string'||!section.trim()||!Number.isInteger(number)||number<1||typeof reserve!=='boolean'||typeof stem!=='string'||!stem.trim()||!options||Object.keys(options).sort().join('')!=='abcd'||Object.values(options).some(v=>typeof v!=='string'||!v.trim()))throw Error('Pregunta inválida.');
   const uid='q-'+await digest([e.id,section,reserve,number]);
   if(Object.hasOwn(questions,uid))throw Error('Ocurrencia duplicada.');
   const ctx=q.context??[];
   const group=await digest([e.id.split('-',2),section,norm(Array.isArray(ctx)?ctx.join(' '):String(ctx)),norm(stem),Object.values(options).map(norm).sort()]);
   questions[uid]={...structuredClone(q),uid,exam_id:e.id,candidate_group:group};
   (groups[group]??=[]).push(uid);ids.push(uid);
  }
  exams[e.id]={...structuredClone(meta),question_ids:ids};
 }
 return {schema:1,exams,questions,groups};
}
