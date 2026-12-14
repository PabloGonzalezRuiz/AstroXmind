import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {semanticLabRows, renderLab} from '../../src/lib/semantic-lab.mjs';
import {inspectProposal} from '../../src/lib/semantic-batch-review.mjs';
import {treeReadingSegments} from '../../examples/astro-component-lab/src/components/tree-table-model.ts';

const rules=readFileSync(new URL('../../docs/semantic-prompt-05.md',import.meta.url),'utf8');
const example=rules.split('```markdown\n')[1].split('\n```')[0];
const source='1. El depósito custodiará las llaves, los sellos o las etiquetas.';
const title='Custodia de objetos';
const segments=pmd=>treeReadingSegments(semanticLabRows(pmd)).map(s=>s.text);
const literal=pmd=>segments(pmd).slice(1).join(' ');

test('05 example preserves scope, literal, original and editorial counters',()=>{
  const cells=semanticLabRows(example).flat();
  assert.deepEqual(cells.map(c=>c.parent),['','0','1','2','2','2']);
  assert.equal(cells[1].numberingOrigin,'original');
  assert.deepEqual(cells.slice(3).map(c=>c.numberingOrigin),Array(3).fill('editorial'));
  assert.ok(cells.slice(3).every(c=>c.numberLabel));
  assert.equal(literal(example),source);
  const displaced=example.replace('      - las etiquetas','    - las etiquetas');
  assert.equal(literal(displaced),source);
  assert.notEqual(semanticLabRows(displaced).flat().at(-1).parent,'2');
});
test('same 05 input exposes reviewer vs preview discrepancy',async()=>{
  assert.equal(renderLab(example,source,title).faithful,true);
  assert.equal(renderLab(example,source).faithful,false);
  const review=await inspectProposal(source,example,{title});
  assert.equal(review.header,false);
  assert.equal(review.faithful,false);
  assert.equal(review.numbering,true);
});
test('Eco segments include heading once and exclude descriptors and counters',()=>{
  const descriptor='    - **INVENTARIO** [role=descriptor; readable=false; numbering=none]';
  const pmd=example.replace('    - El',descriptor+'\n    - El');
  assert.equal(segments(pmd)[0],title+' — OBJETOS EN CUSTODIA');
  assert.equal(literal(pmd),source);
  assert.notEqual(literal(pmd.replace('readable=false','readable=true')),source);
});
test('visual breaks preserve commas and conjunctions, exact differs from normalized',()=>{
  const pmd=example.replace('El depósito custodiará','El depósito,<br />y su equipo custodiarán');
  const expected=source.replace('El depósito custodiará','El depósito, y su equipo custodiarán');
  assert.equal(literal(pmd),expected);
  const spaced=expected.replace(', y',',  y');
  assert.notEqual(literal(pmd),spaced);
  assert.equal(renderLab(pmd,spaced,title).faithful,true);
  for(const changed of [pmd.replace(',<br />','<br />'),pmd.replace('sellos o','sellos y'),pmd.replace('1\\.','2\\.')])
    assert.equal(renderLab(changed,expected,title).faithful,false);
});
