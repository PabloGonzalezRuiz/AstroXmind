import test from 'node:test';
import assert from 'node:assert/strict';
import {nuevoSeguimiento,registrarEvento,registrarPreguntaOficial,vincular,construirGuia} from '../src/lib/control-estudio.mjs';
const h={registros:[{id:'hist:2018:1',codigo:'X',titulo:'Tema',bloque:1,ruta:['Tema'],estudio1:0,estudio2:null,preguntas:[{id:'Q1',literal:'q1'},{id:'Q1',literal:'q1'}]}]};
const doc={id:'doc-1',titulo:'Tema actual',pertenencias:[{codigo:'B1'}]};
test('conserva estudio antiguo y deduplica preguntas sin declararlas verificadas',()=>{const [r]=construirGuia(h,nuevoSeguimiento());assert.equal(r.frecuencia,1);assert.equal(r.oficiales,0);assert.equal(r.repasos,0);assert.equal(r.historial[0].estudio1,0);assert.equal(r.historial[0].estudio2,null);});
test('vínculo explícito conserva historial y agrega estadísticas por identidad estable',()=>{let s=registrarEvento(nuevoSeguimiento(),{id:'e1',tipo:'repaso',nodoId:'hist:2018:1',fecha:'2026-11-30T12:00:00Z'});s=vincular(s,'hist:2018:1','doc-1',['doc-1']);s=registrarPreguntaOficial(s,{id:'Q1',nodoId:'doc-1',anio:2025});s=registrarEvento(s,{id:'e2',tipo:'test',nodoId:'doc-1',preguntaId:'Q1',acierto:false,fecha:'2026-11-30T12:00:00Z'});const [r]=construirGuia(h,s,[doc]);assert.equal(r.id,'doc-1');assert.equal(r.repasos,1);assert.equal(r.frecuencia,1);assert.equal(r.oficiales,1);assert.equal(r.fallos,1);assert.equal(r.exito,0);assert.throws(()=>registrarEvento(s,s.eventos[0]));});
test('no se mezclan dos filas con igual código sin decisión',()=>{const h2={registros:[h.registros[0],{...h.registros[0],id:'hist:2018:2'}]};assert.equal(construirGuia(h2,nuevoSeguimiento()).length,2);});

import {importarBancoExamenes,aplicarPlantilla,vincularExamenConvocatoria} from '../src/lib/examenes-banco.mjs';
test('DEV-03 conserva ocurrencias y agrupa opciones reordenadas sin fusionar respuestas',async()=>{
 const q={section:'teoria',number:1,reserve:false,stem:'Pregunta ficticia',options:{a:'Uno',b:'Dos',c:'Tres',d:'Cuatro'},answer:'a',answer_status:'definitive'};
 const b={exams:[{id:'2026-libre-A',questions:[q]},{id:'2026-libre-B',questions:[{...q,options:{a:'Dos',b:'Uno',c:'Tres',d:'Cuatro'},answer:'b'}]}]};
 const before=structuredClone(b),a=await importarBancoExamenes(b);
 assert.equal(Object.keys(a.questions).length,2);
 assert.equal(Object.keys(a.groups).length,1);
 assert.deepEqual(Object.values(a.questions).map(x=>x.answer),['a','b']);
 const reversed=await importarBancoExamenes({exams:[...b.exams].reverse()});
 assert.deepEqual(Object.keys(a.questions).sort(),Object.keys(reversed.questions).sort());
 assert.deepEqual(b,before);
 await assert.rejects(importarBancoExamenes({exams:[{id:'2026-libre-A',questions:[q,q]}]}),/Ocurrencia duplicada/);
});

test('DEV-03 plantilla completa conserva historial y no degrada definitiva',async()=>{
 const q={section:'teoria',number:1,reserve:false,stem:'Ficticia',options:{a:'A',b:'B',c:'C',d:'D'},answer:'a',answer_status:'provisional'};
 const db=await importarBancoExamenes({exams:[{exam_id:'2026-libre-A',questions:[q],answer_source:'provisional.pdf'}]});
 const e={section:q.section,number:1,reserve:false,answer:'b'};
 const next=aplicarPlantilla(db,'2026-libre-A',[e],'definitiva.pdf','definitive');
 assert.equal(Object.values(next.questions)[0].answer_history.length,2);
 assert.equal(Object.values(db.questions)[0].answer,'a');
 assert.throws(()=>aplicarPlantilla(next,'2026-libre-A',[e],'otra.pdf','provisional'),/degradar/);
 assert.throws(()=>aplicarPlantilla(db,'2026-libre-A',[],'otra.pdf','definitive'),/incompleta/);
});

test('vinculación explícita conserva banco y rechaza reasignaciones y convocatorias desconocidas',async()=>{
 const q={section:'teoria',number:1,reserve:false,stem:'Ficticia',options:{a:'A',b:'B',c:'C',d:'D'},answer:'a',answer_status:'definitive'};
 const eid='2026-libre-A',db=await importarBancoExamenes({exams:[{exam_id:eid,questions:[q]}]});
 const modelo={calls:[{id:'call-a'},{id:'call-b'}]};
 const next=vincularExamenConvocatoria(db,eid,'call-a',modelo);
 assert.equal(next.exams[eid].convocatoria,'call-a');
 assert.equal(db.exams[eid].convocatoria,null);
 assert.deepEqual(next.questions,structuredClone(db.questions));
 assert.throws(()=>vincularExamenConvocatoria(next,eid,'call-b',modelo),/otra convocatoria/);
 assert.throws(()=>vincularExamenConvocatoria(db,eid,'missing',modelo),/inexistente/);
});

import {clasificarBanco} from '../src/lib/examenes-clasificacion.mjs';
test('DEV-04 clasifica ocurrencias sin alterar banco ni inventar cobertura',()=>{
 const bank={questions:{q:{stem:'Según la Ley 39/2015, artículo 14.',content_hash:'h'}},groups:{g:['q']}};
 const syllabus={blocks:[{topics:[{id:'I.8',references:['16']}]}]};
 const inventory={documents:[{id:'16'}],units:[{key:'16:a14',document:'16',kind:'article',title:'Artículo 14. Derecho'}]};
 const rules={rules:{'I.8':'ley 39/2015'},laws:{'16':'ley 39/2015'}};
 const before=structuredClone(bank),rows=clasificarBanco(bank,syllabus,inventory,rules);
 assert.deepEqual(rows.q.topics,['I.8']);assert.deepEqual(rows.q.articles,['16:a14']);
 assert.equal(rows.q.status,'candidate');assert.equal(rows.q.content_hash,'h');assert.deepEqual(bank,before);
 assert.throws(()=>clasificarBanco({...bank,groups:{g:['q','q']}},syllabus,inventory,rules),/Partición/);
});

import {corregirClasificacion,ejecutarClasificacion} from '../src/lib/examenes-clasificacion.mjs';
test('DEV-04 correcciones por hash y frecuencia por grupo elegible',()=>{
 const q={stem:'SQL',content_hash:'h',reserve:false,answer_status:'definitive'};
 const bank={questions:{a:q,b:{...q},c:{...q,reserve:true},d:{...q,answer_status:'provisional'}},groups:{g:['a','b'],r:['c'],p:['d']}};
 const syllabus={blocks:[{topics:[{id:'III.3',references:[]},{id:'III.2',references:[]}]}]},inventory={documents:[],units:[]},rules={rules:{'III.3':'sql'},laws:{}};
 const base=ejecutarClasificacion(bank,syllabus,inventory,rules);
 assert.deepEqual(base.statistics.group_states,{classified:1,excluded:2});
 assert.deepEqual(base.statistics.topic_frequency,{'III.3':1});
 const correction={topics:['III.2'],laws:[],articles:[],reason:'Revisión',content_hash:'h'};
 const overrides=corregirClasificacion(bank,syllabus,inventory,{},'a',correction);
 const result=ejecutarClasificacion(bank,syllabus,inventory,rules,overrides);
 assert.equal(result.rows.a.status,'manual');assert.equal(result.statistics.group_states.unresolved,1);
 assert.throws(()=>corregirClasificacion(bank,syllabus,inventory,{},'a',{...correction,content_hash:'old'}),/obsoleta/);
 assert.throws(()=>ejecutarClasificacion(bank,syllabus,inventory,rules,{a:{...correction,articles:['unknown']}}),/inválida/);
});

import {prepararSimulacro,crearSesion,vistaSesion,responderSesion,finalizarSesion} from '../src/lib/examenes-test.mjs';
test('DEV-05 reserva definitiva, plazo y puntuación sin revelar plantilla',()=>{
 const q={section:'primera parte',number:1,reserve:false,answer_status:'definitive',answer:'a',stem:'Ficticia',options:{a:'A',b:'B',c:'C',d:'D'}};
 const bank={questions:{a:{...q,uid:'a',answer_status:'annulled',answer:null},r:{...q,uid:'r',reserve:true},p:{...q,uid:'p',section:'supuesto i'}},exams:{e:{question_ids:['a','r','p']}}};
 const ids=prepararSimulacro(bank,'e','supuesto i');assert.deepEqual(ids,['r','p']);
 const s=crearSesion(bank,ids,{id:'s',start:100,durationMs:1000});
 assert.equal(Object.hasOwn(vistaSesion(s,100).questions[0],'answer'),false);
 const next=responderSesion(responderSesion(s,'r','a',200),'p','b',300);
 assert.deepEqual(s.answers,{});
 assert.throws(()=>responderSesion(next,'p','a',1100),/cerrada/);
 const done=finalizarSesion(next,1200);assert.equal(done.finished,1100);assert.equal(done.result.correct,1);assert.equal(done.result.wrong,1);assert.equal(done.result.score,1-1/3);
});

import {guardarSesionTest,recuperarSesionTest} from '../src/lib/control-estudio.mjs';
test('sesión recuperable con revisión y protección del contrato',()=>{
 const s=nuevoSeguimiento(),q={id:'s',start:1,deadline:100,penalty:1/3,questions:[],answers:{},finished:null};
 const next=guardarSesionTest(s,q);
 assert.equal(recuperarSesionTest(next,'s').revision,1);
 assert.equal(recuperarSesionTest(s,'s'),null);
 assert.throws(()=>guardarSesionTest(next,q,0),/Conflicto/);
 assert.throws(()=>guardarSesionTest(next,{...q,deadline:200},1),/alterado/);
});

import {calcularProgresoTest} from '../src/lib/control-estudio.mjs';
test('DEV-06 deduplica intentos definitivos tras recuperar estado serializado',()=>{
 const q={uid:'q',candidate_group:'g',answer_status:'definitive',answer:'a',options:{a:'A',b:'B'}};
 const a=crearSesion({questions:{q}},['q'],{id:'a',start:1,durationMs:100});
 const first=finalizarSesion(responderSesion(a,'q','b',2),3);
 let s=guardarSesionTest(nuevoSeguimiento(),first);
 s=JSON.parse(JSON.stringify(s));
 assert.equal(recuperarSesionTest(s,'a').sesion.result.wrong,1);
 assert.equal(calcularProgresoTest(s).pending[0].priority,2);
 const b=crearSesion({questions:{q}},['q'],{id:'b',start:4,durationMs:100});
 s=guardarSesionTest(s,finalizarSesion(responderSesion(b,'q','a',5),6));
 const p=calcularProgresoTest(s);
 assert.equal(p.unique,1);assert.equal(p.repetitions,1);assert.equal(p.correct,1);assert.equal(p.wrong,1);assert.equal(p.pending.length,0);
});

import {preguntasPendientesTest} from '../src/lib/control-estudio.mjs';
test('repaso selecciona una ocurrencia definitiva ordinaria por grupo pendiente',()=>{
 const q={uid:'q',candidate_group:'g',answer_status:'definitive',answer:'a',options:{a:'A',b:'B'}};
 const s=guardarSesionTest(nuevoSeguimiento(),finalizarSesion(crearSesion({questions:{q}},['q'],{id:'s',start:1,durationMs:100}),2));
 const bank={groups:{g:['r','p','q','copy']},questions:{r:{...q,reserve:true},p:{...q,answer_status:'provisional'},q,copy:{...q,uid:'copy'}}};
 assert.deepEqual(preguntasPendientesTest(s,bank),['q']);
 assert.deepEqual(preguntasPendientesTest(s,{groups:{},questions:{}}),[]);
});

import {registrarFicha,valorarFicha,fichasPendientes} from '../src/lib/control-estudio.mjs';
test('DEV-07 conserva historial y reinicia plazo al cambiar contenido',()=>{
 const card={id:'q:g',content_hash:'h1',front:'Pregunta',back:'Respuesta'};
 const s=registrarFicha(nuevoSeguimiento(),card,1000);
 assert.equal(fichasPendientes(s,1000).length,1);
 const a=valorarFicha(s,card.id,'again',1000);
 assert.equal(a.fichas[card.id].due,601000);
 assert.equal(fichasPendientes(a,1000).length,0);
 const b=valorarFicha(a,card.id,'good',601000);
 assert.equal(b.fichas[card.id].intervalDays,3);
 const c=registrarFicha(b,{...card,content_hash:'h2'},700000);
 assert.equal(c.fichas[card.id].history.length,2);
 assert.equal(c.fichas[card.id].intervalDays,0);
 assert.equal(fichasPendientes(c,700000).length,1);
});

import {generarFichasArticulos,generarFichasPreguntas} from '../src/lib/control-estudio.mjs';
test('fichas de artículos conservan literal e identidad y rechazan duplicados',()=>{
 const a={id:'a1',title:'Artículo 1',literal:'Texto íntegro.\nSegundo párrafo.',sha256:'a'.repeat(64)};
 const s=generarFichasArticulos(nuevoSeguimiento(),[a],1000);
 assert.equal(s.fichas['article:a1'].card.back,a.literal);
 assert.equal(generarFichasArticulos(s,[a],2000),s);
 assert.throws(()=>generarFichasArticulos(s,[a,a],2000));
 const restored=JSON.parse(JSON.stringify(s));
 assert.equal(fichasPendientes(restored,1000)[0].card.id,'article:a1');
});
test('fichas de preguntas excluyen reservas y respuestas provisionales',()=>{
 const q={uid:'q',stem:'Pregunta',options:{a:'Respuesta'},answer:'a',answer_status:'definitive',content_hash:'h'};
 const bank={groups:{g:['r','p','q'],h:['p']},questions:{q,r:{...q,reserve:true},p:{...q,answer_status:'provisional'}}};
 const s=generarFichasPreguntas(nuevoSeguimiento(),bank,1000);
 assert.deepEqual(Object.keys(s.fichas),['question:g']);
});

test('INT-09 circuito sintético: sesión, recuperación, error, repaso y ficha',()=>{
 const q={uid:'q',candidate_group:'g',content_hash:'h',stem:'SQL',section:'primera parte',number:1,reserve:false,answer_status:'definitive',answer:'a',options:{a:'A',b:'B',c:'C',d:'D'}};
 const bank={questions:{q},groups:{g:['q']}};
 let state=nuevoSeguimiento();
 state=guardarSesionTest(state,crearSesion(bank,['q'],{id:'first',start:100,durationMs:1000}));
 state=JSON.parse(JSON.stringify(state));
 const recovered=recuperarSesionTest(state,'first');
 state=guardarSesionTest(state,finalizarSesion(responderSesion(recovered.sesion,'q','b',200),300),recovered.revision);
 assert.deepEqual(preguntasPendientesTest(state,bank),['q']);
 const second=crearSesion(bank,preguntasPendientesTest(state,bank),{id:'review',start:400,durationMs:1000});
 state=guardarSesionTest(state,finalizarSesion(responderSesion(second,'q','a',500),600));
 assert.equal(calcularProgresoTest(state).pending.length,0);
 assert.equal(calcularProgresoTest(state).unique,1);
 state=generarFichasPreguntas(state,bank,700);
 const card=fichasPendientes(state,700)[0];
 assert.equal(card.card.back,'A');
 state=valorarFicha(state,card.card.id,'good',800);
 state=JSON.parse(JSON.stringify(state));
 assert.equal(fichasPendientes(state,800).length,0);
 assert.equal(state.fichas[card.card.id].history.length,1);
});

test('ENERO-P06: tres respuestas consecutivas sobreviven a cada recuperación',()=>{
 const questions=Object.fromEntries(['a','b','c'].map(uid=>[uid,{uid,answer:'a',answer_status:'definitive',options:{a:'A',b:'B'}}]));
 let state=guardarSesionTest(nuevoSeguimiento(),crearSesion({questions},['a','b','c'],{id:'p06',start:100,durationMs:1000}));
 for(const [i,uid] of ['a','b','c'].entries()){
   const entry=recuperarSesionTest(state,'p06');
   const next=responderSesion(entry.sesion,uid,'a',200+i);
   state=guardarSesionTest(state,next,entry.revision);
   state=JSON.parse(JSON.stringify(state));
   assert.equal(Object.keys(recuperarSesionTest(state,'p06').sesion.answers).length,i+1);
   assert.throws(()=>guardarSesionTest(state,next,entry.revision),/Conflicto/);
 }
 const entry=recuperarSesionTest(state,'p06');
 assert.deepEqual(entry.sesion.answers,{a:'a',b:'a',c:'a'});
 const done=finalizarSesion(entry.sesion,1200);
 assert.equal(done.result.correct,3);
 assert.equal(done.finished,1100);
 assert.deepEqual(finalizarSesion(done,1300),done);
});

import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';
test('ENERO-P06: bloqueo síncrono de controles durante guardado lento',async()=>{
 const source=readFileSync(new URL('../src/pages/control-estudio.astro',import.meta.url),'utf8');
 const match=source.match(/  async function run\(work: \(g:number\)=>Promise<void>\)\{([^\n]+)\}/);
 assert.ok(match,'Debe existir el controlador real de operaciones');
 const body=match[1].replace('querySelectorAll<HTMLInputElement|HTMLButtonElement|HTMLSelectElement>','querySelectorAll');
 const {window}=new JSDOM('<div id="panel"><input type="radio"><button>Finalizar</button><select></select></div><button id="load"></button><p id="status"></p>');
 const panel=window.document.getElementById('panel'),load=window.document.getElementById('load'),status=window.document.getElementById('status');
 const run=new Function('window','panel','load','status','reportFailure','say','render','let busy=false,generation=0,session={};return async function(work){'+body+'}')(window,panel,load,status,()=>{},s=>{status.textContent=s},()=>{});
 let release,calls=0;
 try{
 const pending=run(async()=>{calls++;await new Promise(resolve=>{release=resolve})});
 assert.ok([...panel.querySelectorAll('input,button,select')].every(c=>c.disabled));
 await run(async()=>{calls++});
 assert.equal(calls,1);
 release();await pending;
 assert.ok([...panel.querySelectorAll('input,button,select')].every(c=>!c.disabled));
 await run(async()=>{throw Error('Fallo simulado')});
 assert.match(status.textContent,/no confirmada/i);
 assert.ok(!load.disabled);
 }finally{window.close()}
});

test('CL-03 recupera archivos mediante el importador real y no aplica resultados de sesión revocada',async()=>{
 const source=readFileSync(new URL('../src/pages/control-estudio.astro',import.meta.url),'utf8');
 const match=source.match(/  async function restoreFiles\(g:number\)\{([^\n]+)\}/);
 assert.ok(match);
 const files=new Map([['bank',JSON.stringify({exams:[{id:'Libre-2024-test',questions:[{section:'primera parte',number:1,reserve:false,stem:'Ficticia',options:{a:'A',b:'B',c:'C',d:'D'},answer:'a',answer_status:'definitive'}]}]})],['topics',JSON.stringify({syllabus:{blocks:[]},classification:{rows:{}}})]]);
 let bank=null,topics=null,message='';
 const restore=new Function('cachedFile','importarBancoExamenes','showBank','showTopics','say','generation','return async function(g){'+match[1]+'}')(async k=>files.get(k),importarBancoExamenes,b=>{bank=b},t=>{topics=t},s=>{message=s},1);
 await restore(1);assert.equal(Object.keys(bank.questions).length,1);assert.ok(topics);assert.match(message,/recuperados/);
 bank=null;topics=null;await restore(0);assert.equal(bank,null);assert.equal(topics,null);
 files.set('bank','invalid');await restore(1);assert.match(message,/manualmente/);
 files.clear();await restore(1);assert.match(message,/falten/);
});

test('CL-04: seis modos exclusivos y conservación de controles compartidos',()=>{
 const source=readFileSync(new URL('../src/pages/control-estudio.astro',import.meta.url),'utf8');
 const markup=source.slice(source.indexOf('<div id="ce-panel"'),source.indexOf('</StarlightPage>'));
 const {window}=new JSDOM(markup);
 try{
 const panel=window.document.getElementById('ce-panel');
 panel.hidden=false;
 const match=source.match(/  function selectMode\(mode:string\)\{([^\n]+)\}/);
 assert.ok(match);
 const select=new Function('panel','mode',match[1].replace(/querySelectorAll<(?:HTMLElement|HTMLButtonElement)>/g,'querySelectorAll').replace('dataset.ceModes!','dataset.ceModes'));
 const modes=['topic','exam','errors','cards','stats','resume'];
 const buttons=[...panel.querySelectorAll('[data-ce-mode]')];
 assert.deepEqual(buttons.map(b=>b.dataset.ceMode),modes);
 for(const mode of modes){
   select(panel,mode);
   assert.deepEqual(buttons.filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.dataset.ceMode),[mode]);
   for(const node of panel.querySelectorAll('[data-ce-modes]'))assert.equal(node.hidden,!node.dataset.ceModes.split(' ').includes(mode));
   assert.equal(Boolean(panel.querySelector('#ce-quiz').closest('[hidden]')),['cards','stats'].includes(mode));
 }
 const ids=[...panel.querySelectorAll('[id]')].map(n=>n.id);
 assert.equal(new Set(ids).size,ids.length);
 }finally{window.close()}
});
