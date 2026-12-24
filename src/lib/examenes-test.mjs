// DEV-05 selection: stable seeded ordering, explicit filters, no answer propagation.
export function seleccionarPreguntas(syllabus,bank,classification,{count,seed=0,conv=null,block=null,topic=null,law=null,provisional=false}={}){
 const topics=new Set(syllabus.blocks.flatMap(b=>b.topics.map(t=>t.id))),blocks=new Set(syllabus.blocks.map(b=>b.id));
 if(!Number.isInteger(count)||count<1||!Number.isSafeInteger(seed)||conv!==null&&conv!==syllabus.id||block!==null&&!blocks.has(block)||topic!==null&&!topics.has(topic)||law!==null&&!Object.hasOwn(syllabus.catalog,law))throw Error('Configuración o filtro inválido.');
 const rows=classification.rows,ids=Object.keys(bank.questions).sort();
 if(Object.keys(rows).length!==ids.length||ids.some(i=>!Object.hasOwn(rows,i)))throw Error('Clasificación incompatible.');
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
