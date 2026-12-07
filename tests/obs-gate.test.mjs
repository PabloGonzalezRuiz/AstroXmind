import test from 'node:test';
import assert from 'node:assert/strict';
import {validateGate,functional,editorialChange,resolveGateBase} from '../scripts/obs-gate.mjs';
const source='src/lib/example.mjs', evidence='docs/observability/evidence/example.json', regression='tests/example.test.mjs';
const valid={files:[source],phases:['quality.gate'],codes:['OBS_GATE_REJECTED'],tests:[regression],inducedFailure:'Cambio sin evidencia obligatoria',sanitizedResult:'Código fijo sin datos privados',limitations:'No demuestra cobertura semántica'};
const run=(changed,entry=valid)=>validateGate(changed,()=>JSON.stringify(entry),()=>true);
test('OBS-GATE acepta cambio funcional con evidencia y prueba modificada',()=>{assert.deepEqual(run([source,evidence,regression]),{errors:[],tests:[regression]});});
test('OBS-GATE bloquea cambios sin evidencia y pruebas no modificadas',()=>{assert.ok(run([source]).errors.length);assert.ok(run([source,evidence]).errors.length);});
test('OBS-GATE rechaza fases, códigos y rutas de prueba no permitidos',()=>{for(const entry of [{...valid,phases:['fake']},{...valid,codes:['UNKNOWN']},{...valid,tests:['../../private.test.mjs']}])assert.ok(run([source,evidence,regression],entry).errors.length);});
test('OBS-GATE detecta cambios de CI y estilos, excluye documentación y pruebas',()=>{assert.ok(functional('.github/workflows/ci.yml'));assert.ok(functional('src/styles/main.css'));assert.equal(functional('docs/readme.md'),false);assert.equal(functional(regression),false);assert.deepEqual(run(['docs/readme.md']),{errors:[],tests:[]});});

const article='src/content/docs/fuentes/legislacion/000_constitucion-1978/0670-articulo-056.mdx';
const original='---\ntitle: Artículo 56\n---\n\nimport TreeTable from "./TreeTable.astro";\n\n<TreeTable numbering="none">\n\n- Art. 56\n  - Apartado 1\n\n</TreeTable>\n';
const saved=original.replace('---\n','---\n# astroxmind-revision: 954c19cd-40cb-471b-90f0-797a5c3049a8 | previous-blob: 023c4bc312bd595afe57cdc21257fce534f75a88 | saved-at: 2026-12-07T19:28:19.966Z\n').replace('  - Apartado 1','- Apartado 1');
const gate=(after,before=original,path=article)=>validateGate([path],()=>after,()=>true,()=>before);
test('OBS-EDITOR-01 guardado con revisión y cambio de sangría no bloquea publicación',()=>{
 assert.notEqual(saved,original);
 assert.equal(editorialChange(article,original,saved),true);
 assert.deepEqual(gate(saved),{errors:[],tests:[]});
 assert.deepEqual(gate(saved.replace('Apartado 1','Apartado 1 corregido')),{errors:[],tests:[]});
});
test('OBS-EDITOR-01 conserva el rechazo de cambios funcionales o ambiguos',()=>{
 for(const after of [
  saved.replace('./TreeTable.astro','./Otro.astro'),
  saved.replace('numbering="none"','numbering="siblings"'),
  saved.replace('Apartado 1','Apartado {1+1}'),
  saved.replace('Apartado 1','<script>console.log(1)</script>'),
  saved.replace('title: Artículo 56','title: Otro'),
  saved.replace('</TreeTable>',''),
  saved+'\nexport const x = 1;\n',
  saved.replace('Apartado 1','<Otro />')
 ]) {assert.equal(editorialChange(article,original,after),false,after);assert.ok(gate(after).errors.length);}
 assert.ok(gate(saved,null).errors.length);
 assert.ok(gate(saved,original,'examples/otro.mdx').errors.length);
 assert.ok(validateGate([article],()=>saved,()=>false,()=>original).errors.length);
});

test('OBS-EDITOR-01 permits ordinary links but rejects unsupported URL schemes',()=>{
 assert.deepEqual(gate(saved+'\n[Referencia](https://www.boe.es/)\n'),{errors:[],tests:[]});
 assert.ok(gate(saved+'\n[Referencia](javascript:alert%281%29)\n').errors.length);
 assert.ok(gate(saved+'\n[Referencia](data:text/html,example)\n').errors.length);
});
test('OBS-EDITOR-01 rejects moving an expression into another structural context',()=>{
 const before=original+'\n{1+1}\n';
 const after=original+'\n- {1+1}\n';
 assert.equal(editorialChange(article,before,after),false);
});

test('OBS-GATE-MANUAL-01 uses complete branch diff, not last commit',()=>{
 const ancestor='a'.repeat(40),head='b'.repeat(40),calls=[];
 const run=args=>{calls.push(args);return args[0]==='merge-base'?ancestor:head;};
 assert.equal(resolveGateBase({event:'workflow_dispatch',ref:'refs/heads/fix/example'},run),ancestor);
 assert.deepEqual(calls,[['merge-base','HEAD','refs/remotes/origin/main'],['rev-parse','HEAD']]);
});
test('OBS-GATE-MANUAL-01 rejects missing or invalid manual bases',()=>{
 const head='b'.repeat(40),base='a'.repeat(40);
 const run=args=>args[0]==='rev-parse'?head:'';
 assert.throws(()=>resolveGateBase({event:'workflow_dispatch',ref:'refs/heads/main'},run),/OBS_BASE/);
 assert.throws(()=>resolveGateBase({event:'workflow_dispatch',base:'HEAD^'},run),/SHA/);
 assert.throws(()=>resolveGateBase({event:'workflow_dispatch',base:head},run),/coincide/);
 assert.throws(()=>resolveGateBase({event:'workflow_dispatch',base},()=>{throw Error('not ancestor');}),/not ancestor/);
 assert.equal(resolveGateBase({event:'workflow_dispatch',base},run),base);
 assert.equal(resolveGateBase({event:'pull_request',base},run),base);
 assert.equal(resolveGateBase({event:'push',base},run),base);
});
