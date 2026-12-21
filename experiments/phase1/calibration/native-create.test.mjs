import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {join} from 'node:path';
import {parse} from 'node-html-parser';
import {semanticLabRows} from '../../../src/lib/semantic-lab.mjs';
import {exportSemanticTreeTable} from '../../../src/lib/semantic-lab-xmind.mjs';
import {xmindCellStyles} from '../../../src/lib/xmind-appearance.mjs';
import {treeReadingSegments} from '../../../examples/astro-component-lab/src/components/tree-table-model.ts';
import {literalMetrics} from './rubric.mjs';
assert.ok(process.env.XMIND_MD_TS_CHECKOUT&&process.env.AX_CREATOR);
const dir=process.env.XMIND_MD_TS_CHECKOUT;
const core={...await import(pathToFileURL(join(dir,'dist/src/core-api.js'))),...await import(pathToFileURL(join(dir,'node_modules/fflate/esm/index.mjs')))};
const candidate=await import(pathToFileURL(process.env.AX_CREATOR));
const cases=JSON.parse(readFileSync(new URL('scope-cases.json',import.meta.url)));
const digest=s=>createHash('sha256').update(s).digest('hex');
function request(pmd){
 const rows=semanticLabRows(pmd).flat().sort((a,b)=>Number(a.key)-Number(b.key));
 const styles=xmindCellStyles(rows);
 const cells=rows.map(c=>{
  const html=c.originalLabelHtml??c.labelHtml;
  const title=html.split(/<br\s*\/?>\r?\n?/gi).map(x=>parse(x).text).join('\n');
  return {id:'node-'+c.key,parentId:c.parent===''?null:'node-'+c.parent,title,
   numbering:c.numberingOrigin==='original'?'original-structural':c.numberLabel?'editorial-arabic':'none',
   descriptive:c.role==='descriptor'||!c.readable,
   style:{id:'style-'+c.key,properties:styles.get(c.key)}};
 });
 return {sheetId:'sheet-test',title:'Prueba',pmd,promptVersion:'public-fixture',mapStyle:{id:'map-test',properties:{'svg:fill':'#000000'}},cells};
}
function shape(api,bytes){
 const doc=api.readNativeXMind(bytes),s=doc.sheets[0];
 const p=api.projectNativeEnumerationTreeTable(bytes,s.id,s.topics[0].id);
 return {doc,s,p,shape:s.topics.map((n,i)=>({parent:n.parentIndex,title:n.title,original:p.topics[i].original,descriptive:p.topics[i].descriptive,numbering:p.topics[i].numbering??null,style:n.raw.style?.properties??null}))};
}
for(const c of cases)for(const variant of ['positive','negative'])test(c.id+' '+variant+' native creation',()=>{
 const pmd=c[variant],req=request(pmd);
 const base=shape(core,exportSemanticTreeTable(core,pmd,'Prueba','public-fixture',new Map(),digest(pmd)));
 const bytes=candidate.createNativeTreeTable(req),actual=shape(core,bytes);
 assert.deepEqual(actual.shape,base.shape);
 assert.deepEqual(actual.s.topics.map(n=>n.id),req.cells.map(n=>n.id));
 assert.equal(actual.doc.metadata.pmdSha256,digest(pmd));
 assert.equal(actual.doc.metadata.promptVersion,'public-fixture');
 assert.equal(actual.s.raw.theme.map.properties['svg:fill'],'#000000');
 assert.equal(new Set(actual.s.topics.map(n=>n.id)).size,req.cells.length);
 const bound=core.exportNativeTreeTablePmd(bytes,actual.s.id,actual.s.topics[0].id);
 assert.deepEqual(core.restoreNativeTreeTablePmd(bytes,bound.pmd),bytes);
 const rows=semanticLabRows(bound.markdown);
 const reading=treeReadingSegments(rows).slice(1).map(s=>s.text);
 assert.equal(literalMetrics(c.source,reading).normalized,true);
 // Native projection need not preserve authored emphasis or explicit local default attributes.
});
test('candidate rejects duplicate node ID',()=>{
 const r=request(cases[0].positive);r.cells[2].id=r.cells[1].id;
 assert.throws(()=>candidate.createNativeTreeTable(r),/NATIVE_CREATE_ID/);
});
test('candidate rejects missing parent',()=>{
 const r=request(cases[0].positive);r.cells[2].parentId='missing';
 assert.throws(()=>candidate.createNativeTreeTable(r),/NATIVE_CREATE_TOPOLOGY/);
});
test('candidate rejects ordinal structural marker unsupported by current regex',()=>{
 const r=request(cases[0].positive);r.cells[1].title='1.º';r.cells[1].numbering='original-structural';
 assert.throws(()=>candidate.createNativeTreeTable(r),/NATIVE_CREATE_NUMBER/);
});
test('candidate does not claim verification of caller PMD-to-cell association',()=>{
 const r=request(cases[0].positive);r.cells[2].title='Texto distinto.';
 const b=candidate.createNativeTreeTable(r),d=core.readNativeXMind(b);
 assert.equal(d.metadata.pmdSha256,digest(r.pmd));
 assert.equal(d.sheets[0].topics[2].title,'Texto distinto.');
});

