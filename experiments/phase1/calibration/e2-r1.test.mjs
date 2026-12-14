import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {buildSemanticPrompt} from '../../../src/lib/semantic-prompt.mjs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8'),hash=s=>createHash('sha256').update(s).digest('hex');
const rules=read('../../../docs/semantic-prompt-05.md'),e1=read('../candidate-v1.md'),e2=read('candidate-E2.md'),r1=read('candidate-E2-R1.md'),locked=JSON.parse(read('../inputs.json'));
test('R1 preserves frozen 05, E1 and E2',()=>{
 assert.equal(hash(rules),locked.rulesHash);
 assert.equal(hash(e1),locked.annexHash);
 assert.equal(hash(e2),'6bc3a410081f46fbe1659bbc1b0e78fb5d7b1d481fe5ee31a2a927e71f48dd88');
 assert.notEqual(hash(r1),hash(e2));assert.notEqual(hash(r1),hash(e1));
});
test('R1 assembly is base plus only one annex and one target',()=>{
 const item={source:'El recipiente se revisará.',provenance:{title:'Prueba'}};
 const base=buildSemanticPrompt(rules,item,{explicitHeading:false});
 const packet=buildSemanticPrompt(rules+'\n'+r1,item,{explicitHeading:false});
 assert.equal(packet,rules+'\n'+r1+base.slice(rules.length));
 assert.equal(packet.split(item.source).length,2);
 assert.ok(!r1.includes('## OBJETIVO'));
 assert.ok(!packet.includes(e1)&&!packet.includes(e2));
});
