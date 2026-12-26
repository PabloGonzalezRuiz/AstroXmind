// DEV-05 selection: stable seeded ordering, explicit filters, no answer propagation.
/** @param {any} syllabus @param {any} bank @param {any} classification @param {{count:number,seed?:number,conv?:string|null,block?:string|null,topic?:string|null,law?:string|null,provisional?:boolean}} options */
export function seleccionarPreguntas(syllabus,bank,classification,{count,seed=0,conv=null,block=null,topic=null,law=null,provisional=false}){
 const topics=new Set(syllabus.blocks.flatMap(b=>b.topics.map(t=>t.id))),blocks=new Set(syllabus.blocks.map(b=>b.id));
 if(!Number.isInteger(count)||count<1||!Number.isSafeInteger(seed)||conv!==null&&conv!==syllabus.id||block!==null&&!blocks.has(block)||topic!==null&&!topics.has(topic)||law!==null&&!Object.hasOwn(syllabus.catalog,law))throw Error('Configuración o filtro inválido.');
 const rows=classification.rows,ids=Object.keys(bank.questions).sort();
 if(Object.keys(rows).length!==ids.length||ids.some(i=>!Object.hasOwn(rows,i)||rows[i].content_hash!==bank.questions[i].content_hash))throw Error('Clasificación incompatible.');
 const eligible=ids.filter(i=>{const q=bank.questions[i],c=rows[i];return !q.reserve&&q.section==='primera parte'&&(q.answer_status==='definitive'||provisional&&q.answer_status==='provisional')&&(!conv||bank.exams[q.exam_id].convocatoria===conv)&&(!block||c.blocks.includes(block))&&(!topic||c.topics.includes(topic))&&(!law||c.laws.includes(law));});
 let state=seed>>>0;for(let i=eligible.length-1;i>0;i--){state=(Math.imul(state,1664525)+1013904223)>>>0;const j=state%(i+1);[eligible[i],eligible[j]]=[eligible[j],eligible[i]];}
 const seen=new Set(),out=[];for(const i of eligible){const g=bank.questions[i].candidate_group;if(!seen.has(g)){seen.add(g);out.push(i);}}
 if(out.length<count)throw Error('Preguntas elegibles insuficientes.');
 return out.slice(0,count);
}
export function seleccionarSimulacro(bank,exam,practical){
 if(!['supuesto i','supuesto ii'].includes(practical)||!Object.hasOwn(bank.exams,exam))throw Error('Modelo o supuesto inválido.');
 const ids=bank.exams[exam].question_ids.filter(i=>['primera parte',practical].includes(bank.questions[i].section));
 if(!ids.length)throw Error('Modelo vacío.');return ids;
}

export function prepararSimulacro(bank,exam,practical){
 const ids=seleccionarSimulacro(bank,exam,practical),out=[];
 for(const section of ['primera parte',practical]){
  const qs=ids.filter(id=>bank.questions[id].section===section).sort((a,b)=>bank.questions[a].number-bank.questions[b].number);
  if(!qs.some(id=>!bank.questions[id].reserve))throw Error('Sección obligatoria ausente.');
  const reserves=qs.filter(id=>bank.questions[id].reserve&&bank.questions[id].answer_status==='definitive');
  for(const id of qs.filter(id=>!bank.questions[id].reserve)){
   const q=bank.questions[id];
   if(q.answer_status==='annulled'){if(!reserves.length)throw Error('Reservas insuficientes.');out.push(reserves.shift());}
   else if(q.answer_status==='definitive')out.push(id);
   else throw Error('Plantilla definitiva incompleta.');
  }
 }
 return out;
}
export function crearSesion(bank,ids,{id,start,durationMs,penalty=1/3}){
 if(typeof id!=='string'||!id||!Number.isSafeInteger(start)||!Number.isSafeInteger(durationMs)||durationMs<=0||!Number.isSafeInteger(start+durationMs)||!Number.isFinite(penalty)||penalty<0||!ids.length||new Set(ids).size!==ids.length)throw Error('Sesión inválida.');
 const questions=ids.map(uid=>{const q=bank.questions[uid];if(!q||!['definitive','provisional'].includes(q.answer_status)||!Object.hasOwn(q.options,q.answer))throw Error('Pregunta no evaluable.');return structuredClone(q);});
 return {id,start,deadline:start+durationMs,penalty,questions,answers:{},finished:null};
}
export function vistaSesion(s,now){
 return {id:s.id,remainingMs:Math.max(0,s.deadline-now),finished:s.finished!==null||now>=s.deadline,questions:s.questions.map(q=>({uid:q.uid,stem:q.stem,context:q.context??[],options:structuredClone(q.options)})),answers:structuredClone(s.answers)};
}
export function responderSesion(s,uid,answer,now){
 if(!Number.isFinite(now)||now<s.start||now>=s.deadline||s.finished!==null)throw Error('Sesión cerrada.');
 const q=s.questions.find(q=>q.uid===uid);if(!q||answer!==null&&!Object.hasOwn(q.options,answer))throw Error('Respuesta inválida.');
 return {...s,answers:{...s.answers,[uid]:answer}};
}
export function finalizarSesion(s,now){
 if(!Number.isFinite(now)||now<s.start)throw Error('Fecha inválida.');
 if(s.finished!==null)return s;
 let correct=0,wrong=0,blank=0;
 for(const q of s.questions){const a=s.answers[q.uid];if(a==null)blank++;else if(a===q.answer)correct++;else wrong++;}
 return {...s,finished:Math.min(now,s.deadline),result:{correct,wrong,blank,score:correct-wrong*s.penalty}};
}
