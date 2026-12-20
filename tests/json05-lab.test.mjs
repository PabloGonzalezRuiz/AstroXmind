import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';
import {installJson05Lab} from '../src/lib/json05-lab.mjs';
import {renderLab} from '../src/lib/semantic-lab.mjs';
const read=p=>readFileSync(new URL('../experiments/json05/'+p,import.meta.url),'utf8');
test('JSON pilot 159 through existing lab, invalidation and literal guard',()=>{
 const {window}=new JSDOM('<main><select data-lab-json-article><option value=""></option><option value="159">159</option></select><button data-lab-json-load></button><button data-lab-json-convert></button><textarea data-lab-json></textarea><p data-lab-json-status></p><input data-lab-title><textarea data-lab-source></textarea><textarea data-lab-pmd></textarea><select data-lab-pmd-version><option value=""></option><option value="JSON-05">JSON-05</option></select></main>');
 const root=window.document.querySelector('main'),q=x=>root.querySelector('[data-lab-'+x+']'),fire=(x,e)=>q(x).dispatchEvent(new window.Event(e));
 const fixture={source:read('documents/07-159.txt'),json:read('resultados/159-OpenAI-Terra-JSON-05.json'),label:'OpenAI'};
 installJson05Lab(root,{'159':fixture});
 assert.ok(q('json-convert').disabled);
 q('json-article').value='159';fire('json-article','change');assert.equal(q('title').value,'Artículo 159');assert.equal(q('json-article').value,'159');assert.equal(q('json-load').disabled,false);
 q('json-load').click();assert.equal(q('json-convert').disabled,false);
 q('json-convert').click();assert.match(q('json-status').textContent,/Literal verificado/);assert.equal(q('pmd-version').value,'JSON-05');
 assert.ok(renderLab(q('pmd').value,q('source').value,q('title').value).faithful);
 q('source').value+=' cambio';fire('source','input');assert.equal(q('pmd').value,'');assert.equal(q('json').value,'');assert.ok(q('json-convert').disabled);assert.match(q('json-status').textContent,/descartado/);
 q('json').value=fixture.json;fire('json','input');q('json-convert').click();assert.match(q('json-status').textContent,/bloqueada/);assert.equal(q('pmd').value,'');
 window.close();
});

import {json05ToPmd} from '../experiments/json05/json05-to-pmd.mjs';
for(const id of ['040','099']){
 test('OpenAI cached '+id+' and archived reference both render faithful TreeTables',()=>{
  const objective=read('documents/07-'+id+'.txt'),[,title,...body]=objective.trim().split(/\r?\n/),source=body.join('\n');
  for(const name of [id+'-OpenAI-Terra-cache-JSON-05',id+'-JSON-05',id+'-UNIFIED-02-OpenAI']){
   const r=json05ToPmd(read('resultados/'+name+'.json'),objective);
   assert.ok(r.sourceVerified);
   assert.equal(r.pmd,read('resultados/'+name+'.md'));
   assert.ok(renderLab(r.pmd,source,title).faithful);
  }
 });
}

for(const [id,version] of [['159','UNIFIED-02'],['103','UNIFIED-02'],['103','JSON-05'],['S01','UNIFIED-02'],['S01','JSON-05']]){
 test('qualification '+id+' '+version+' deterministic and faithful',()=>{
  const objective=read(id==='159'?'documents/07-159.txt':'certification/07-'+id+'.txt'),[,title,...body]=objective.trim().split(/\r?\n/),source=body.join('\n');
  const path='certification/results/'+id+'-'+version;
  const r=json05ToPmd(read(path+'.json'),objective);
  assert.ok(r.sourceVerified);
  assert.equal(r.pmd,read(path+'.md'));
  assert.ok(renderLab(r.pmd,source,title).faithful);
 });
}
