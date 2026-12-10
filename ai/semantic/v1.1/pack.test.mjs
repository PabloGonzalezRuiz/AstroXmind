import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {buildPackage} from './pack.mjs';
import {renderLab} from '../../../src/lib/semantic-lab.mjs';
const a='Artículo 901\n\nLa sala abrirá mañana.',b='Artículo 902\n\nEl equipo actuará de vez en cuando.';
test('knowledge and instruction independent of source, hashes reproducible',async()=>{
 const x=await buildPackage(a),y=await buildPackage(b);
 assert.deepEqual(x,await buildPackage(a));assert.equal(x['knowledge.md'],y['knowledge.md']);assert.equal(x['instruction.txt'],y['instruction.txt']);
 assert.ok(!x['knowledge.md'].includes('Artículo 13'));assert.ok(!x['knowledge.md'].includes('Artículo 159'));assert.ok(!x['knowledge.md'].includes(a));
 assert.equal(x['source.txt'],a);
 for(const [name,hash] of Object.entries(JSON.parse(x['hashes.json']).files))assert.equal(createHash('sha256').update(x[name]).digest('hex'),hash);
 await assert.rejects(buildPackage('Sin cabecera'));
});
const examples=await readFile(new URL('./examples.md',import.meta.url),'utf8');
const cases=[...examples.matchAll(/Literal: ([^\n]+)\n\x60\x60\x60markdown\n([\s\S]+?)\n\x60\x60\x60/g)];
test('all five positive synthetic examples preserve literal in production motor',()=>{
 assert.equal(cases.length,5);
 for(const [,source,pmd] of cases){
 const result=renderLab(pmd,source);assert.equal(result.faithful,true,source);
 }
});
test('structural expectations on synthetic examples',()=>{
 const p=cases.map(x=>x[2]);
 assert.equal((p[0].match(/numberingOrigin=editorial/g)||[]).length,2);
 assert.equal((p[1].match(/numberingOrigin=editorial/g)||[]).length,2);
 assert.ok(p[2].split('\n').every(l=>l.startsWith('- ')));
 assert.equal((p[3].match(/<br \/>/g)||[]).length,2);
 assert.ok(p[4].split('\n').at(-1).startsWith('- Todos'));
});
