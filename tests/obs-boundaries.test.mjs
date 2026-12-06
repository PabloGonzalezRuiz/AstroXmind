import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {matrixGrid} from '../src/lib/matrix-view.mjs';
import {validateReadingCues} from '../src/lib/reading-sync.mjs';
import {installReferenceNavigation} from '../src/lib/navigation/reference-client.mjs';
import {githubRequest,api} from '../src/lib/github-connection.mjs';
import {diagnosticsFor,diagnosticCode,sanitizeDiagnosticReport} from '../src/lib/diagnostics.mjs';

test('Matrix: rechaza duplicidad, ausencia de cabecera y orden incorrecto con código fijo',()=>{
 const a={key:'a',kind:'leading-column',label:'A'},b={key:'b',kind:'column',label:'B'};
 const matrix={root:{id:'r',title:'R'},columns:[a,b],visualColumns:[a,b],rows:[]};
 assert.equal(matrixGrid(matrix).columns.length,2);
 for(const [bad,code] of [[{...matrix,columns:[a,a]},'MATRIX_DUPLICATE_COLUMN'],[{...matrix,columns:[b]},'MATRIX_LEADING_COLUMN'],[{...matrix,visualColumns:[b,a]},'MATRIX_VISUAL_ORDER']]){
  assert.throws(()=>matrixGrid(bad),error=>diagnosticCode(error)===code);
 }
});
test('TTS: marcas inválidas, superpuestas y texto distinto se rechazan antes de sincronizar',()=>{
 const good=[{text:'A',start:0,end:1},{text:'B',start:1,end:2}];assert.equal(validateReadingCues(good,[{text:'A'},{text:'B'}]),good);
 for(const bad of [[],[null],[{text:'A',start:1,end:0}],[good[0],{...good[1],start:.5}],[good[0],{...good[1],text:'SECRET'}]])assert.throws(()=>validateReadingCues(bad,[{text:'A'},{text:'B'}]),e=>diagnosticCode(e)==='TTS_CUES_INVALID');
});
test('Navegación real: destino inexistente, hash inválido y fallo de scroll se diagnostican',async()=>{
 const dom=new JSDOM('<p id="ref-ok">A</p>',{url:'https://example.test/'});const w=dom.window;
 const tick=()=>new Promise(resolve=>setTimeout(resolve,25));
 try{installReferenceNavigation(w.document,{skipInitial:true});
 w.location.hash='#ref%broken';await tick();w.location.hash='#ref-missing';await tick();
 w.HTMLElement.prototype.scrollIntoView=()=>{throw Error('SECRET');};w.location.hash='#ref-ok';await tick();
 const report=diagnosticsFor(w).report();assert.deepEqual(report.events.map(e=>e.code),['REFERENCE_HASH_INVALID','REFERENCE_TARGET_MISSING','REFERENCE_SCROLL_FAILED']);assert.doesNotMatch(JSON.stringify(report),/SECRET|ref-ok|ref-missing/);
 }finally{w.close();}
});
test('GitHub: respuestas 401/403/409/422/500 y red fallida conservan comportamiento y diagnóstico saneado',async()=>{
 const dom=new JSDOM('',{url:'https://example.test/'});const w=dom.window;
 try{for(const status of [401,403,409,422,500]){w.fetch=async()=>({ok:false,status});assert.equal((await githubRequest(w,'SECRET',api+'/contents/private')).status,status);}
 w.fetch=async()=>{throw Error('SECRET');};await assert.rejects(githubRequest(w,'SECRET',api+'/contents/private'));
 const r=diagnosticsFor(w).report();assert.deepEqual(r.events.map(e=>e.code),['GITHUB_AUTH_INVALID','GITHUB_PERMISSION_DENIED','GITHUB_CONFLICT','GITHUB_CONFLICT','GITHUB_RESPONSE_FAILED','GITHUB_NETWORK_FAILED']);assert.deepEqual(sanitizeDiagnosticReport(r),r);assert.doesNotMatch(JSON.stringify(r),/SECRET|contents|private/);
 }finally{w.close();}
});
