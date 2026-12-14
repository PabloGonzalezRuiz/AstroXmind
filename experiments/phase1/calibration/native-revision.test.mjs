import test from 'node:test';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {join} from 'node:path';
import {allocateIdentity,boundRequest,deriveCells,digest,verifyBinding} from './native-contract.mjs';
import {reconcile} from './identity-reconcile.mjs';
import {semanticLabRows} from '../../../src/lib/semantic-lab.mjs';
import {treeReadingSegments} from '../../../examples/astro-component-lab/src/components/tree-table-model.ts';
const core=await import(pathToFileURL(join(process.env.XMIND_MD_TS_CHECKOUT,'dist/src/core-api.js')));
const creator=await import(pathToFileURL(process.env.AX_CREATOR));
const heading='- **Prueba — DESARROLLO** [role=heading; readable=true; numbering=none]';
const pmd=lines=>[heading,...lines].join('\n');
const ordinal=m=>pmd(['  - '+m.replace(/^(\d+)\.$/,'$1\\.')+' [numberingOrigin=original; numbering=none]','    - Texto. [numbering=none]']);
for(const mark of ['1.º','1.ª','12.º','12.ª','1.','IV.'])test('XM-ORDINAL-02 round-trip '+mark,()=>{
 const p=ordinal(mark),m=allocateIdentity('ord',p),r=boundRequest('ord',p,m),b=creator.createNativeTreeTable(r);
 const sheet=core.readNativeXMind(b).sheets[0],root=sheet.topics[0].id;
 const projection=core.projectNativeEnumerationTreeTable(b,sheet.id,root);
 assert.equal(projection.topics[1].title,mark);assert.equal(projection.topics[1].original,true);
 assert.deepEqual(projection.diagnostics,[]);
 assert.equal(treeReadingSegments(semanticLabRows(projection.markdown)).slice(1).map(s=>s.text).join(' '),mark+' Texto.');
 const bound=core.exportNativeTreeTablePmd(b,sheet.id,root);
 assert.deepEqual(core.restoreNativeTreeTablePmd(b,bound.pmd),b);
 const off=core.restoreNativeTreeTablePmd(b,core.editNativeTreeTablePmd(bound.pmd,[{id:r.cells[1].id,original:false}]));
 const po=core.exportNativeTreeTablePmd(off,sheet.id,root);
 const on=core.restoreNativeTreeTablePmd(off,core.editNativeTreeTablePmd(po.pmd,[{id:r.cells[1].id,original:true}]));
 const reread=core.projectNativeEnumerationTreeTable(on,sheet.id,root);
 assert.equal(reread.topics[1].original,true);assert.equal(reread.topics[1].title,mark);assert.deepEqual(reread.diagnostics,[]);
 assert.deepEqual(core.readNativeXMind(on).sheets[0].topics.map(t=>t.id),sheet.topics.map(t=>t.id));
});
test('XM-ORDINAL-02 malformed native markers rejected',()=>{
 for(const mark of ['0.º','01.º','1º','1.°','1.º texto','1.ª.']){
  const p=ordinal('1.º'),r=boundRequest('ord',p,allocateIdentity('ord',p));r.cells[1].title=mark;
  assert.throws(()=>creator.createNativeTreeTable(r),/NATIVE_CREATE_NUMBER/);
 }
});
const before=pmd(['  - Alfa. [numbering=none]','    - Hijo. [numbering=none]','  - Beta. [numbering=none]']);
const after=pmd(['  - Beta renombrada. [numbering=none]','    - Hijo. [numbering=none]','  - Copia de Alfa. [numbering=none]','  - Nueva. [numbering=none]']);
const old=allocateIdentity('d',before),ids=old.nodes.map(n=>n.id),keys=deriveCells(after).map(n=>n.key);
const plan={documentId:'d',before:digest(before),after:digest(after),entries:[{key:keys[0],kind:'retain',id:ids[0]},{key:keys[1],kind:'retain',id:ids[3]},{key:keys[2],kind:'retain',id:ids[2]},{key:keys[3],kind:'copy',from:ids[1]},{key:keys[4],kind:'add'}],deleted:[ids[1]]};
test('XM-IDENTITY-02 rename move copy add delete explicit plan',()=>{
 const next=reconcile('d',before,after,old,plan);
 assert.equal(next.sheetId,old.sheetId);assert.deepEqual(next.nodes.slice(0,3).map(n=>n.id),[ids[0],ids[3],ids[2]]);
 assert.ok(next.nodes.slice(3).every(n=>!ids.includes(n.id)));
 const restored=JSON.parse(JSON.stringify(next)),r=boundRequest('d',after,restored);
 verifyBinding('d',after,restored,r);
 const b=creator.createNativeTreeTable(r),s=core.readNativeXMind(b).sheets[0];
 assert.deepEqual(s.topics.map(n=>n.id),next.nodes.map(n=>n.id));
 assert.deepEqual(s.topics.map(n=>n.parentIndex),[null,0,1,0,0]);
 const bound=core.exportNativeTreeTablePmd(b,s.id,s.topics[0].id);
 assert.deepEqual(core.restoreNativeTreeTablePmd(b,bound.pmd),b);
});
for(const [name,mutate] of [
 ['stale',p=>p.before='bad'],['duplicate source',p=>p.entries[2].id=p.entries[1].id],
 ['duplicate target',p=>p.entries[2].key=p.entries[1].key],['missing target',p=>p.entries.pop()],
 ['missing deletion',p=>p.deleted=[]],['unknown copy',p=>p.entries[3].from='unknown'],
 ['retained deletion',p=>p.deleted.push(ids[3])],['root replacement',p=>{p.entries[0]={key:keys[0],kind:'add'};p.deleted.push(ids[0])}]
])test('XM-IDENTITY-02 rejects '+name,()=>{const p=structuredClone(plan);mutate(p);assert.throws(()=>reconcile('d',before,after,old,p),/REVISION_/);});
