import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {buildCachedJson05Request} from './openai-json05-cache.mjs';
const read=n=>readFileSync(new URL('documents/'+n+'.txt',import.meta.url),'utf8');
const common=['01-Protocolo','02-Contrato','03-Esquema','04-Semantica','05-Ejemplos','06-Comprobacion'].map(read);
test('identical prefix, exact documents, variable article outside cache breakpoint',()=>{
 const a=buildCachedJson05Request([...common,read('07-159')]);
 const b=buildCachedJson05Request([...common,read('07-040')]);
 assert.deepEqual(a.input[0],b.input[0]);
 assert.deepEqual(a.text,b.text);
 assert.deepEqual(a.input[0].content.map(x=>x.text),common);
 assert.equal(a.input[1].content[0].text,read('07-159'));
 assert.notDeepEqual(a.input[1],b.input[1]);
 assert.equal(a.input[0].content.filter(x=>x.prompt_cache_breakpoint).length,1);
 assert.equal(a.input[0].content[5].prompt_cache_breakpoint.mode,'explicit');
 assert.equal(a.input[1].content[0].prompt_cache_breakpoint,undefined);
 assert.deepEqual(a.prompt_cache_options,{mode:'explicit',ttl:'30m'});
});
