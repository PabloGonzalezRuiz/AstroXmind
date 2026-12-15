import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {assemble,cases,verify,hash} from './packets.mjs';
import {inspect,evidence} from './validate.mjs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const registry=JSON.parse(read('requests.json'));
for(const row of registry.packets)test(row.file,()=>{
  const c=cases.find(x=>x.id===row.id);
  const packet=assemble(c,row.variant);
  assert.equal(hash(packet),row.packetHash);
  assert.throws(()=>verify(c,row.variant,packet+'\nreference'));
  assert.throws(()=>verify(c,row.variant,packet+cases.find(x=>x.id!==c.id).source));
  assert.throws(()=>verify(c,row.variant==='05'?'05-E1':'05',packet));
  assert.throws(()=>evidence(row.file,packet+'x','control','test'));
});
const item={title:'Custodia de objetos',source:'1. El depósito custodiará las llaves, los sellos o las etiquetas.'};
const pmd=read('../../../docs/semantic-prompt-05.md').split('```markdown\n')[1].split('\n```')[0];
test('positive fixture unrelated to reserve',()=>{
  const result=inspect(item,pmd);
  for(const k of ['syntax','header','hierarchy','original','editorial','descriptors','exact','normalized','eco','punctuation','conjunctions','consumer'])
    assert.equal(result[k],true,k);
  assert.equal(result.semanticReview,'pending');
});
test('grammar, hierarchy and numbering mutations',()=>{
  for(const [a,b,key] of [['role=heading','role=heading; role=heading','syntax'],
    ['  - 1','      - 1','hierarchy'],['1\\.','3\\.','original'],
    ['arabic','none','editorial'],['role=heading','role=unknown','syntax'],
    ['las llaves','<b>las llaves</b>','syntax']])
    assert.equal(inspect(item,pmd.replace(a,b))[key],false,key);
});
test('Eco, commas, connectors and space normalization',()=>{
  const run=(a,b)=>inspect(item,pmd.replace(a,b));
  assert.equal(run('sellos o','sellos y').conjunctions,false);
  assert.equal(run('llaves,','llaves').punctuation,false);
  assert.equal(run('llaves,','llaves<br />,').misplacedComma,true);
  assert.equal(run('readable=true','readable=false').eco,false);
  const result=inspect({...item,source:item.source.replace('El ','El  ')},pmd);
  assert.equal(result.exact,false);
  assert.equal(result.normalized,true);
});
test('collect visual evidence, detect readable descriptor',()=>{
  const extra='    - **GRUPO** [role=descriptor; readable=true; numbering=none]\n    - El';
  assert.equal(inspect(item,pmd.replace('    - El',extra)).descriptors,false);
  assert.equal(inspect(item,pmd.replace('El depósito','El,<br />depósito')).commaBreaks,1);
  assert.deepEqual(inspect(item,pmd.replace('las etiquetas.','**siete años**')).quantityCandidates,['**siete años**']);
});
