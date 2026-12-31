const assert = (ok, msg) => { if (!ok) throw Error(msg); };
export const nuevoSeguimiento = () => ({schemaVersion:1, eventos:[], vinculos:{}, prioridades:{}, preguntasOficiales:[]});
export function validarSeguimiento(s) {
  assert(s?.schemaVersion===1 && Array.isArray(s.eventos) && Array.isArray(s.preguntasOficiales) && s.vinculos && s.prioridades,'Seguimiento inválido.');
  assert(new Set(s.eventos.map(e=>e.id)).size===s.eventos.length,'Eventos duplicados.');
  for(const e of s.eventos) assert(typeof e.id==='string' && typeof e.nodoId==='string' && Number.isFinite(Date.parse(e.fecha)) && (e.tipo==='repaso'||(e.tipo==='test'&&typeof e.preguntaId==='string'&&typeof e.acierto==='boolean')),'Evento inválido.');
  return s;
}
export function destino(id,s){return Object.hasOwn(s.vinculos,id)?s.vinculos[id]:id;}
export function registrarEvento(s,e){
  validarSeguimiento(s); const next=structuredClone(s);
  if(next.eventos.some(x=>x.id===e.id)) throw Error('Evento ya registrado.');
  next.eventos.push(e);return validarSeguimiento(next);
}
export function vincular(s,historico,doc,idsCatalogo){
  assert(historico.startsWith('hist:')&&idsCatalogo.includes(doc),'Vínculo inválido.');
  assert(!Object.hasOwn(s.vinculos,historico)||s.vinculos[historico]===doc,'El registro ya tiene un destino distinto.');
  return {...s,vinculos:{...s.vinculos,[historico]:doc}};
}
export function registrarPreguntaOficial(s,p){
  assert(p&&typeof p.id==='string'&&p.id.trim()&&typeof p.nodoId==='string'&&Number.isInteger(p.anio),'Pregunta oficial inválida.');
  if(s.preguntasOficiales.some(x=>x.id===p.id&&x.nodoId===p.nodoId))return s;
  return {...s,preguntasOficiales:[...s.preguntasOficiales,p]};
}
/** @param {any} historico @param {any} s @param {any[]} documentos */
export function construirGuia(historico,s,documentos=[]){
  validarSeguimiento(s);const grupos=new Map();
  const group=(id)=>{if(!grupos.has(id))grupos.set(id,{id,titulo:id,codigo:'',bloque:null,ruta:[],historial:[],preguntas:new Map(),eventos:[],estadoEditorial:'sin confirmar'});return grupos.get(id);};
  for(const d of documentos){const g=group(d.id);g.titulo=d.titulo;g.codigo=d.pertenencias?.map(p=>p.codigo).filter(Boolean).join(' · ')||'';g.estadoEditorial='catalogado';}
  for(const r of historico.registros){const g=group(destino(r.id,s));if(g.estadoEditorial!=='catalogado'){g.titulo=r.titulo;g.codigo=r.codigo;g.bloque=r.bloque;g.ruta=r.ruta;}
    g.historial.push(r);for(const p of r.preguntas){const key=p.id||p.literal.toLowerCase();g.preguntas.set(key,{id:key,historica:true,validada:false});}}
  for(const p of s.preguntasOficiales){const g=group(destino(p.nodoId,s));g.preguntas.set(p.id,{id:p.id,historica:false,validada:true,anio:p.anio});}
  for(const e of s.eventos)group(destino(e.nodoId,s)).eventos.push(e);
  return [...grupos.values()].map(g=>{
    const tests=g.eventos.filter(e=>e.tipo==='test'),repasos=g.eventos.filter(e=>e.tipo==='repaso'),aciertos=tests.filter(e=>e.acierto).length;
    const preguntas=[...g.preguntas.values()];const frecuencia=preguntas.length;
    const importancia=s.prioridades[g.id]??(frecuencia>=3?'ALTA':frecuencia?'MEDIA':'BAJA');
    const ultimo=repasos.map(e=>e.fecha).sort().at(-1)??null;
    return {...g,preguntas,frecuencia,oficiales:preguntas.filter(p=>p.validada).length,repasos:repasos.length,ultimo,tests:tests.length,aciertos,fallos:tests.length-aciertos,exito:tests.length?Math.round(aciertos/tests.length*100):null,importancia,estado:repasos.length===0?'Sin repasos registrados':tests.length>=3&&aciertos/tests.length>=.8?'Consolidado':'En estudio'};
  }).sort((a,b)=>b.frecuencia-a.frecuencia||a.repasos-b.repasos||a.titulo.localeCompare(b.titulo,'es'));
}

/** Session snapshots share the existing study state; callers persist through its existing adapter. */
export function guardarSesionTest(s,sesion,revisionEsperada=0){
 validarSeguimiento(s);
 assert(sesion&&typeof sesion.id==='string'&&sesion.id&&Array.isArray(sesion.questions)&&Number.isFinite(sesion.deadline)&&sesion.answers,'Sesión inválida.');
 const sesiones=s.sesionesTest??{},prev=Object.hasOwn(sesiones,sesion.id)?sesiones[sesion.id]:null;
 assert((prev?.revision??0)===revisionEsperada,'Conflicto de revisión de sesión.');
 assert(!prev||prev.sesion.finished===null,'Sesión finalizada.');
 assert(!prev||JSON.stringify(prev.sesion.questions)===JSON.stringify(sesion.questions)&&prev.sesion.deadline===sesion.deadline&&prev.sesion.start===sesion.start&&prev.sesion.penalty===sesion.penalty,'Contrato de sesión alterado.');
 return {...s,sesionesTest:{...sesiones,[sesion.id]:{revision:revisionEsperada+1,sesion:structuredClone(sesion)}}};
}
export function recuperarSesionTest(s,id){
 validarSeguimiento(s);return Object.hasOwn(s.sesionesTest??{},id)?structuredClone(s.sesionesTest[id]):null;
}

/** DEV-06: derive progress from finalized snapshots, not mutable counters. */
export function calcularProgresoTest(s){
 validarSeguimiento(s);
 const sessions=Object.values(s.sesionesTest??{}).map(e=>e.sesion).filter(q=>q.finished!==null).sort((a,b)=>a.finished-b.finished||a.id.localeCompare(b.id));
 const groups=new Map();let correct=0,wrong=0,blank=0,attempts=0;
 for(const session of sessions)for(const q of session.questions){
  if(q.answer_status!=='definitive')continue;
  const id=q.candidate_group??q.uid,a=session.answers[q.uid],outcome=a==null?'blank':a===q.answer?'correct':'wrong';
  const g=groups.get(id)??{id,correct:0,wrong:0,blank:0,attempts:0,last:null};
  g[outcome]++;g.attempts++;g.last=outcome;g.lastAt=session.finished;groups.set(id,g);
  attempts++;if(outcome==='correct')correct++;else if(outcome==='wrong')wrong++;else blank++;
 }
 const pending=[...groups.values()].filter(g=>g.last!=='correct').map(g=>({...g,priority:2*g.wrong+g.blank})).sort((a,b)=>b.priority-a.priority||a.lastAt-b.lastAt||a.id.localeCompare(b.id));
 return {sessions:sessions.length,attempts,unique:groups.size,repetitions:attempts-groups.size,correct,wrong,blank,pending};
}

export function preguntasPendientesTest(s,bank){
 return calcularProgresoTest(s).pending.flatMap(g=>{
 const id=(bank.groups[g.id]??[]).find(uid=>bank.questions[uid]?.answer_status==='definitive'&&!bank.questions[uid].reserve);
 return id?[id]:[];
 });
}

/** DEV-07 scheduling profile; card identity is independent of content revision. */
export function registrarFicha(s,card,now){
 validarSeguimiento(s);assert(card&&typeof card.id==='string'&&card.id&&typeof card.content_hash==='string'&&card.content_hash&&typeof card.front==='string'&&typeof card.back==='string'&&Number.isSafeInteger(now),'Ficha inválida.');
 const old=Object.hasOwn(s.fichas??{},card.id)?s.fichas[card.id]:null;
 if(old?.card.content_hash===card.content_hash)return s;
 return {...s,fichas:{...s.fichas,[card.id]:{card:structuredClone(card),due:now,intervalDays:0,history:old?.history??[]}}};
}
export function valorarFicha(s,id,rating,now){
 validarSeguimiento(s);const f=Object.hasOwn(s.fichas??{},id)?s.fichas[id]:null;
 assert(f&&['again','hard','good','easy'].includes(rating)&&Number.isSafeInteger(now)&&now>=(f.history.at(-1)?.at??0),'Valoración inválida.');
 const days=rating==='again'?0:Math.min(365,rating==='hard'?Math.max(1,f.intervalDays*1.2):rating==='good'?Math.max(3,f.intervalDays*2):Math.max(4,f.intervalDays*3));
 const due=now+(rating==='again'?600000:Math.round(days*86400000));
 return {...s,fichas:{...s.fichas,[id]:{...f,due,intervalDays:days,history:[...f.history,{at:now,rating,content_hash:f.card.content_hash,due}]}}};
}
export function fichasPendientes(s,now){
 validarSeguimiento(s);return Object.values(s.fichas??{}).filter(f=>f.due<=now).sort((a,b)=>a.due-b.due||a.card.id.localeCompare(b.card.id));
}
export function generarFichasPreguntas(s,bank,now){
 for(const [group,ids] of Object.entries(bank.groups)){
 const q=ids.map(id=>bank.questions[id]).find(q=>q?.answer_status==='definitive'&&!q.reserve);
 if(q)s=registrarFicha(s,{id:'question:'+group,content_hash:q.content_hash+':'+q.answer,front:q.stem,back:q.options[q.answer],source:q.uid},now);
 }
 return s;
}

/** Article cards require explicit identity and validated literal supplied by the catalog. */
export function generarFichasArticulos(s,articles,now){
 assert(Array.isArray(articles),'Catálogo de artículos inválido.');
 const seen=new Set();
 for(const a of articles){
 assert(a&&typeof a.id==='string'&&a.id&&typeof a.title==='string'&&a.title&&typeof a.literal==='string'&&a.literal.trim()&&typeof a.sha256==='string'&&/^[a-f0-9]{64}$/.test(a.sha256)&&!seen.has(a.id),'Artículo inválido o duplicado.');
 seen.add(a.id);
 s=registrarFicha(s,{id:'article:'+a.id,content_hash:a.sha256,front:a.title,back:a.literal,source:a.id},now);
 }
 return s;
}
