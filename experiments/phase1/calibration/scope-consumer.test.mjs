import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {semanticLabRows} from '../../../src/lib/semantic-lab.mjs';
import {treeReadingSegments,renderTreeTableHtml} from '../../../examples/astro-component-lab/src/components/tree-table-model.ts';
import {literalMetrics,checkScope} from './rubric.mjs';
import {parseFixture} from './scope-fixtures.mjs';
const cases=JSON.parse(readFileSync(new URL('scope-cases.json',import.meta.url)));
for(const c of cases)for(const variant of ['positive','negative'])test(c.id+' '+variant,()=>{
 const expected=parseFixture(c[variant]);
 const rows=semanticLabRows(c[variant]),cells=rows.flat().sort((a,b)=>Number(a.key)-Number(b.key));
 assert.equal(cells.length,expected.length);
 const byKey=new Map(cells.map((cell,i)=>[cell.key,String(i)]));
 const nodes=cells.map((cell,i)=>({key:String(i),parent:cell.parent===''?'':byKey.get(cell.parent)}));
 assert.deepEqual(nodes,expected.map(({key,parent})=>({key,parent})));
 const segments=treeReadingSegments(rows);
 const text=segments.filter(s=>s.key!==cells[0].key).map(s=>s.text);
 assert.equal(literalMetrics(c.source,text).normalized,true);
 assert.ok(cells.filter(cell=>cell.role==='descriptor').every(cell=>!cell.readable));
 assert.ok(renderTreeTableHtml(rows).includes('data-tree-reading-plan'));
 const checks=[];
 for(const w of c.witness??[]){const r=checkScope(nodes,String(w.governor),w.members.map(String),w.excluded.map(String));checks.push(r.members&&r.excluded)}
 for(const w of c.direct??[])checks.push(nodes[w.row].parent===String(w.parent));
 for(const w of c.numbering??[])checks.push(!cells[w.row].numberLabel);
 if(c.quantity)checks.push(expected.some((n,i)=>n.label===c.quantity&&cells[i].readable&&!cells[i].numberLabel));
 if(checks.length){if(variant==='positive')assert.ok(checks.every(Boolean));else assert.ok(checks.includes(false))}
});
