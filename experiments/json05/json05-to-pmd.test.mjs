import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {json05ToPmd} from './json05-to-pmd.mjs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
for(const id of ['040','099','159']) {
 test(id+' verified and JSON-only conversion',()=>{
  const text=read('resultados/'+id+'-JSON-05.json');
  const source=read('documents/07-'+id+'.txt');
  const pmd=read('resultados/'+id+'-JSON-05.md');
  assert.deepEqual(json05ToPmd(text,source),{pmd,sourceVerified:true});
  assert.deepEqual(json05ToPmd(text),{pmd,sourceVerified:false});
 });
}
test('rejects invalid input and changes to the independent source',()=>{
 const text=read('resultados/159-JSON-05.json'), source=read('documents/07-159.txt');
 assert.throws(()=>json05ToPmd('{',source));
 assert.throws(()=>json05ToPmd({estado:'REQUIERE REVISION'},source));
 assert.throws(()=>json05ToPmd(text,source.replace('12 miembros','13 miembros')),/Diferencia literal/);
 assert.throws(()=>json05ToPmd(text,''));
});
