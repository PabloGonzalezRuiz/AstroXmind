import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {join} from 'node:path';
import {structuralMarker,deriveCells,allocateIdentity,boundRequest,verifyBinding,digest} from './native-contract.mjs';
import {exportSemanticTreeTable} from '../../../src/lib/semantic-lab-xmind.mjs';
import {semanticLabRows} from '../../../src/lib/semantic-lab.mjs';
import {treeReadingSegments} from '../../../examples/astro-component-lab/src/components/tree-table-model.ts';
const dir=process.env.XMIND_MD_TS_CHECKOUT;
assert.ok(dir&&process.env.AX_CREATOR);
const core={...await import(pathToFileURL(join(dir,'dist/src/core-api.js'))),...await import(pathToFileURL(join(dir,'node_modules/fflate/esm/index.mjs')))};
const candidate=await import(pathToFileURL(process.env.AX_CREATOR));
const cases=JSON.parse(readFileSync(new URL('scope-cases.json',import.meta.url)));
const pmd=cases[0].positive;
const ordinal=mark=>'- **Prueba — DESARROLLO** [role=heading; readable=true; numbering=none]\n  - '+mark+' [numberingOrigin=original; numbering=none]\n    - Texto. [numbering=none]';
for(const mark of ['1.º','1.ª','12.º','12.ª'])test('XM-ORDINAL-01 '+mark,()=>{
 assert.ok(structuralMarker(mark));
 const p=ordinal(mark),cells=deriveCells(p);
 assert.equal(cells[1].title,mark);
 assert.equal(cells[1].numbering,'original-structural');
 assert.equal(treeReadingSegments(semanticLabRows(p)).slice(1).map(s=>s.text).join(' '),mark+' Texto.');
 const req=boundRequest('ordinal',p,allocateIdentity('ordinal',p));
 assert.throws(()=>candidate.createNativeTreeTable(req),/NATIVE_CREATE_NUMBER/);
 const bytes=exportSemanticTreeTable(core,p,'Prueba','public-contract',new Map(),digest(p));
 const [sheet]=JSON.parse(core.strFromU8(core.unzipSync(bytes)['content.json']));
 const [topic]=sheet.rootTopic.children.attached;
 assert.equal(topic.title,mark);
 assert.equal(topic.extensions[0].content.origin,'original');
 assert.equal(topic.children.attached[0].title,'Texto.');
});
test('XM-ORDINAL-01 malformed markers rejected',()=>{
 for(const s of ['0.º','1º','1.°','1.º texto','1.ª.','01.º','1 .º'])assert.equal(structuralMarker(s),false,s);
});
test('XM-ORDINAL-01 legacy markers retained',()=>{
 for(const s of ['1.','a)','IV.','2.3.'])assert.ok(structuralMarker(s));
});
for(const c of cases)test('XM-BINDING-01 '+c.id,()=>{
 const p=c.positive,m=allocateIdentity(c.id,p),req=boundRequest(c.id,p,m);
 const binding=verifyBinding(c.id,p,m,req);
 assert.equal(binding.pmdSha256,digest(p));
 const b=candidate.createNativeTreeTable(req),d=core.readNativeXMind(b);
 assert.equal(d.metadata.pmdSha256,binding.pmdSha256);
 assert.deepEqual(d.sheets[0].topics.map(n=>n.id),req.cells.map(n=>n.id));
});
for(const key of ['title','parentId','numbering','descriptive','id'])test('XM-BINDING-01 reject mutation '+key,()=>{
 const m=allocateIdentity('d',pmd),r=boundRequest('d',pmd,m);
 r.cells[2][key]=key==='descriptive'?!r.cells[2][key]:'changed';
 assert.throws(()=>verifyBinding('d',pmd,m,r),/BIND_MISMATCH/);
});
test('XM-BINDING-01 rejects reordered cells and stale source',()=>{
 const m=allocateIdentity('d',pmd),r=boundRequest('d',pmd,m);
 [r.cells[1],r.cells[2]]=[r.cells[2],r.cells[1]];
 assert.throws(()=>verifyBinding('d',pmd,m,r),/BIND_MISMATCH/);
 assert.throws(()=>verifyBinding('d',pmd+' ',m,r),/IDENTITY_RECONCILE_REQUIRED/);
});
test('XM-IDENTITY-01 persisted map survives independent creations',()=>{
 const m=allocateIdentity('d',pmd);
 const restored=JSON.parse(JSON.stringify(m));
 const r1=boundRequest('d',pmd,m),r2=boundRequest('d',pmd,restored);
 const a=core.readNativeXMind(candidate.createNativeTreeTable(r1)),b=core.readNativeXMind(candidate.createNativeTreeTable(r2));
 assert.equal(a.sheets[0].id,b.sheets[0].id);
 assert.deepEqual(a.sheets[0].topics.map(t=>t.id),b.sheets[0].topics.map(t=>t.id));
});
test('XM-IDENTITY-01 new map is not same identity',()=>{
 const a=allocateIdentity('d',pmd),b=allocateIdentity('d',pmd);
 assert.notEqual(a.sheetId,b.sheetId);
 assert.ok(a.nodes.every((n,i)=>n.id!==b.nodes[i].id));
});
test('XM-IDENTITY-01 rejects changed source and document',()=>{
 const m=allocateIdentity('d',pmd);
 assert.throws(()=>allocateIdentity('other',pmd,m),/IDENTITY_RECONCILE_REQUIRED/);
 assert.throws(()=>allocateIdentity('d',cases[0].negative,m),/IDENTITY_RECONCILE_REQUIRED/);
});
test('XM-IDENTITY-01 rejects duplicate IDs and invalid keys',()=>{
 const m=allocateIdentity('d',pmd),a=structuredClone(m),b=structuredClone(m);
 a.nodes[1].id=a.nodes[0].id;b.nodes[1].key='missing';
 assert.throws(()=>allocateIdentity('d',pmd,a),/IDENTITY_MAP/);
 assert.throws(()=>allocateIdentity('d',pmd,b),/IDENTITY_MAP/);
});
