import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {buildUnifiedJsonRequest,assertNoIsolatedFunctionWords} from './openai-unified-01.mjs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
test('whole prompt is frozen, identical across articles, objective outside breakpoint',()=>{
 const prompt=read('semantic-json-unified-01.txt');
 assert.equal(createHash('sha256').update(prompt).digest('hex'),'c0f30e0b02d35b2d740b26aacb938bd5248b602c1b57196945d7ac575da66078');
 const schemaDoc=read('documents/03-Esquema.txt'), schema=JSON.parse(schemaDoc.slice(schemaDoc.indexOf('\n')+1));
 const sources=['040','099','159'].map(id=>read('documents/07-'+id+'.txt'));
 const requests=sources.map(s=>buildUnifiedJsonRequest(prompt,schema,s));
 for(const [i,r] of requests.entries()){
  assert.deepEqual(r.input[0],requests[0].input[0]);
  assert.deepEqual(r.text,requests[0].text);
  assert.equal(r.input[0].content[0].text,prompt);
  assert.deepEqual(r.input[0].content[0].prompt_cache_breakpoint,{mode:'explicit'});
  assert.equal(r.input[1].content[0].text,sources[i]);
  assert.deepEqual(r.prompt_cache_options,{mode:'explicit',ttl:'30m'});
  assert.equal(r.store,false);
 }
 assert.throws(()=>buildUnifiedJsonRequest(prompt,schema,''));
});

test('unified 02 candidate is frozen and rejects isolated prepositions in actual 01 result',()=>{
 const prompt=read('semantic-json-unified-02.txt');
 assert.equal(createHash('sha256').update(prompt).digest('hex'),'409db4736a154b6ed4f738ade4984755d52b2219725a2ebe2bea48cc50375a1f');
 assert.throws(()=>assertNoIsolatedFunctionWords(JSON.parse(read('resultados/040-UNIFIED-01-OpenAI.json'))),/mediante/);
 assert.doesNotThrow(()=>assertNoIsolatedFunctionWords(JSON.parse(read('resultados/099-UNIFIED-01-OpenAI.json'))));
 assert.doesNotThrow(()=>assertNoIsolatedFunctionWords({nodos:[{tipo:'texto',texto:'Se informará al equipo mediante',hijos:[]}]}));
});
