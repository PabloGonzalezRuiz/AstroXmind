import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {createDiagnostics,installDiagnostics,diagnosticsFor,reportFailure,diagnosticPhases,sanitizeDiagnosticReport} from '../src/lib/diagnostics.mjs';
import {ciReport} from '../scripts/diagnostics-ci.mjs';
import {aggregateReports} from '../scripts/analyze-diagnostics.mjs';
import {runDiagnosticCommand} from '../scripts/run-with-diagnostics.mjs';

test('diagnóstico estructurado: solo almacena campos y códigos autorizados',()=>{
  let time=1000;
  const d=createDiagnostics({release:'abcdef123456',now:()=>time});
  d.record('xmind.export','start');time+=125;
  d.record('xmind.export','error',Error('TT05_ASTRO_IDENTITY: documento secreto, github_pat_SECRETO, https://privado.test/ref-xm-123'));
  d.record('xmind.export','error',new TypeError('github_pat_SECRETO'));
  d.record('ruta privada','error',Error('SECRET'));
  d.record('xmind.export','secret',Error('SECRET'));
  const report=d.report();
  assert.deepEqual(report.events,[{phase:'xmind.export',outcome:'start',elapsedMs:0},{phase:'xmind.export',outcome:'error',elapsedMs:100,code:'TT05_ASTRO_IDENTITY',type:'Error'},{phase:'xmind.export',outcome:'error',elapsedMs:100,code:'UNKNOWN',type:'TypeError'}]);
  assert.equal(report.revision,'abcdef123456');
  assert.doesNotMatch(JSON.stringify(report),/SECRETO|privado|http|ref-xm|documento|SECRET/);
  report.events[0].phase='SECRET';assert.equal(d.report().events[0].phase,'xmind.export');
});

test('registro acotado y borrado, sin almacenamiento persistente',()=>{
  const d=createDiagnostics({release:'https://private.test'});
  for(let i=0;i<120;i++)d.record('runtime.script','error',Error('test'));
  assert.equal(d.report().events.length,100);assert.equal(d.report().dropped,20);assert.equal(d.report().revision,'local');
  d.clear();assert.deepEqual(d.report().events,[]);assert.equal(d.report().dropped,0);
});

test('captura errores de navegador y rechazos sin copiar contenido, URLs o stack',()=>{
  const {window}=new JSDOM('<meta name="ax-diagnostics-release" content="abcdef123456"><img>',{url:'https://example.test/private?token=SECRET'});
  const d=installDiagnostics(window);assert.equal(installDiagnostics(window),d);assert.equal(diagnosticsFor(window),d);
  window.dispatchEvent(new window.ErrorEvent('error',{message:'SECRET',filename:'https://private.test/SECRET',error:Error('SECRET')}));
  window.document.querySelector('img').dispatchEvent(new window.Event('error'));
  window.dispatchEvent(new window.Event('unhandledrejection'));
  reportFailure(window,'programa.editor',Error('SECRET'));
  window.dispatchEvent(new window.CustomEvent('astroxmind:component-diagnostic',{detail:{phase:'treetable.geometry',code:'FLOAT_POTENTIAL_OVERLAP',message:'SECRET'}}));
  window.dispatchEvent(new window.CustomEvent('astroxmind:component-diagnostic',{detail:{phase:'treetable.geometry',code:'SECRET'}}));
  assert.deepEqual(d.report().events.map(e=>e.phase),['runtime.script','runtime.resource','runtime.promise','programa.editor','treetable.geometry']);
  assert.equal(d.report().revision,'abcdef123456');assert.doesNotMatch(JSON.stringify(d.report()),/SECRET|https/);
  assert.equal(window.localStorage.length,0);assert.equal(window.sessionStorage.length,0);
  window.close();
});

test('errores desconocidos y objetos con getters no interrumpen la operación',()=>{
  const d=createDiagnostics();
  d.record('xmind.read','error',{get message(){throw Error('SECRET');},get name(){throw Error('SECRET');}});
  assert.equal(d.report().events[0].code,'UNKNOWN');
  assert.equal(new Set(diagnosticPhases).size,diagnosticPhases.length);
  d.record('xmind.read','error',{name:'NativeReadError',code:'XMIND_ZIP_INVALID',message:'SECRET'});
  assert.equal(d.report().events.at(-1).code,'XMIND_ZIP_INVALID');
  assert.doesNotMatch(JSON.stringify(d.report()),/SECRET/);
});

test('correlación efímera y fases de CI saneadas',()=>{
  const d=createDiagnostics();const a=d.begin(),b=d.begin();
  a.record('xmind.open','start');b.record('xmind.export','start');a.record('xmind.read','ok');
  assert.deepEqual(d.report().events.map(e=>e.operation),[1,2,1]);
  assert.deepEqual(ciReport({GITHUB_SHA:'a'.repeat(40),AX_BUILD:'failure',AX_INSTALL:'success',AX_CHECK:'https://SECRET',TOKEN:'SECRET'}),{schemaVersion:1,revision:'a'.repeat(40),phases:[{phase:'install',outcome:'success'},{phase:'build',outcome:'failure'}]});
});

test('analiza reportes voluntarios deduplicados sin conservar campos arbitrarios',()=>{
  const d=createDiagnostics({release:'abcdef123456',surface:'xmind',browser:'safari',platform:'ios'});
  d.record('xmind.export','error','TT05_ASTRO_IDENTITY: SECRET');d.record('xmind.export','error','TT05_ASTRO_IDENTITY: SECRET');
  const report=d.report(),dirty={...report,token:'SECRET',events:report.events.map(e=>({...e,message:'SECRET'}))};
  assert.deepEqual(sanitizeDiagnosticReport(dirty),report);
  const result=aggregateReports([report,dirty,{...report,revision:['abcdef123456']},{...report,revision:'abcdef123457'}]);
  assert.equal(result.accepted,2);assert.equal(result.rejected,1);assert.equal(result.duplicates,1);
  assert.equal(result.groups.length,2);assert.equal(result.groups[0].reports,1);assert.equal(result.groups[0].events,2);
  assert.doesNotMatch(JSON.stringify(result),/SECRET/);
});

test('diagnóstico CLI conserva resultado y no copia comando, argumentos ni salida',()=>{
  let time=0;
  const report=runDiagnosticCommand('python.convert','python',['SECRET'],{now:()=>{time+=100;return time;},spawn:(command,args,options)=>{
    assert.equal(command,'python');assert.deepEqual(args,['SECRET']);assert.equal(options.shell,false);return {status:2,stdout:'SECRET',stderr:'SECRET'};
  }});
  assert.equal(report.phase,'python.convert');assert.equal(report.exitCode,2);assert.equal(report.code,'NONZERO_EXIT');
  assert.doesNotMatch(JSON.stringify(report),/SECRET/);assert.throws(()=>runDiagnosticCommand('private/SECRET','python',[]),/no registrada/);
});


test('OBS-01.2: duración correlacionada, rechazo esperado y cancelación sin datos libres',()=>{
  let t=0;const d=createDiagnostics({now:()=>t,viewport:()=> 'compact'});const a=d.begin(),b=d.begin();
  a.record('xmind.export','start');t=100;b.record('xmind.export','start');t=300;
  a.record('xmind.export','error',Error('TT05_ASTRO_IDENTITY: SECRET'),'expected');
  b.record('xmind.export','cancelled','USER_CANCELLED');
  const r=d.report();assert.equal(r.viewport,'compact');assert.equal(r.events[2].durationMs,300);assert.equal(r.events[3].durationMs,200);assert.equal(r.events[2].kind,'expected');assert.equal(r.events[3].outcome,'cancelled');
  assert.deepEqual(sanitizeDiagnosticReport(r),r);assert.doesNotMatch(JSON.stringify(r),/SECRET/);
  const legacy={...r,events:r.events.slice(0,2)};delete legacy.viewport;assert.deepEqual(sanitizeDiagnosticReport(legacy),legacy);
});
test('OBS-01.2: saneamiento de campos opcionales y viewport',()=>{
 const d=createDiagnostics({viewport:()=> 'SECRET'});const op=d.begin();op.record('matrix.render','error','SECRET','SECRET');
 const r=d.report();assert.equal(r.viewport,'unknown');assert.equal(r.events[0].code,'UNKNOWN');
 const dirty={...r,viewport:'SECRET',events:[{...r.events[0],kind:'SECRET',durationMs:-1}]};
 assert.doesNotMatch(JSON.stringify(sanitizeDiagnosticReport(dirty)),/SECRET|durationMs|kind/);
});


test('OBS-01.4: fallos runtime inducidos se clasifican y no incluyen datos privados',()=>{
 const {window}=new JSDOM('<img>',{url:'https://example.test/SECRET'});
 try{
 const d=installDiagnostics(window);
 window.dispatchEvent(new window.ErrorEvent('error',{message:'SECRET'}));
 window.document.querySelector('img').dispatchEvent(new window.Event('error'));
 window.dispatchEvent(new window.Event('unhandledrejection'));
 const r=d.report();
 assert.deepEqual(r.events.map(e=>[e.code,e.kind]),[['RUNTIME_ERROR','unexpected'],['RESOURCE_ERROR','unexpected'],['UNHANDLED_REJECTION','unexpected']]);
 assert.deepEqual(sanitizeDiagnosticReport(r),r);assert.doesNotMatch(JSON.stringify(r),/SECRET/);
 }finally{window.close();}
});
test('OBS-01.4: fronteras gestionadas y geometría, informe válido sin texto libre',()=>{
 const {window}=new JSDOM('');
 try{const d=installDiagnostics(window);
 for(const phase of ['editor.github','editor.preview','programa.editor','temario.editor','lectura.audio','navigation.reference','convocatoria.save'])reportFailure(window,phase,Error('RESOURCE_ERROR: SECRET'));
 window.dispatchEvent(new window.CustomEvent('astroxmind:component-diagnostic',{detail:{phase:'treetable.geometry',code:'FLOAT_INVALID_GEOMETRY',message:'SECRET'}}));
 const r=d.report();assert.equal(r.events.length,8);assert.ok(r.events.slice(0,7).every(e=>e.kind==='unexpected'&&e.code==='RESOURCE_ERROR'));assert.equal(r.events.at(-1).code,'FLOAT_INVALID_GEOMETRY');
 assert.deepEqual(sanitizeDiagnosticReport(r),r);assert.doesNotMatch(JSON.stringify(r),/SECRET/);
 }finally{window.close();}
});
test('OBS-01.4: informes alterados se rechazan y cancelaciones no se cuentan como fallos',()=>{
 const d=createDiagnostics();const op=d.begin();op.record('xmind.open','cancelled','USER_CANCELLED');op.record('xmind.open','error','SIZE_LIMIT','expected');
 const r=d.report();assert.equal(aggregateReports([r]).groups.length,1);
 for(const event of [{...r.events[1],code:'SECRET'},{...r.events[1],phase:'private'},{...r.events[1],elapsedMs:-1}])assert.equal(sanitizeDiagnosticReport({...r,events:[event]}),null);
 assert.equal(sanitizeDiagnosticReport({...r,events:Array(101).fill(r.events[1])}),null);
});
