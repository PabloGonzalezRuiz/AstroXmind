import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {webcrypto} from 'node:crypto';
import {JSDOM} from 'jsdom';
import {createOpenAiLabService,makeObjective,estimateUsageNano,estimateGeminiUsageNano,LEDGER_KEY,CACHE_PREFIX,BASE_NANO} from '../src/lib/openai-lab-service.mjs';
import {installOpenAiLab} from '../src/lib/openai-lab-controller.mjs';
import {installJson05Lab} from '../src/lib/json05-lab.mjs';
import {buildLegalArticleCatalog} from '../src/lib/legal-article-catalog.mjs';
const read=p=>readFileSync(new URL('../experiments/json05/'+p,import.meta.url),'utf8');
const prompt=read('semantic-json-unified-02.txt'),schemaDoc=read('documents/03-Esquema.txt'),schema=JSON.parse(schemaDoc.slice(schemaDoc.indexOf('\n')+1));
const source=read('documents/07-159.txt'),[,title,...body]=source.trim().split('\n'),literal=body.join('\n').trim();
const raw=read('certification/results/159-UNIFIED-02.json');
const usage={input_tokens:3541,input_tokens_details:{cached_tokens:3272,cache_write_tokens:0},output_tokens:1663};
const response={status:'completed',id:'resp_mock',usage,output:[{content:[{type:'output_text',text:raw}]}]};
const store=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),dump:()=>[...m.entries()]};};
const locks={request:async(n,o,fn)=>fn({name:n})};
function setup(extra={}){
 const storage=extra.storage??store(),calls=[];
 const fetchFn=extra.fetchFn??(async(url,opts)=>{calls.push({url,opts});return {ok:true,json:async()=>response};});
 const deps={storage,locks,crypto:webcrypto,fetchFn,prompt,schema,enabled:true,...extra};
 return {service:createOpenAiLabService(deps),storage,calls,deps};
}
test('real request contract, no credential persisted, estimated cost, free validated cache',async()=>{
 const {service,storage,calls}=setup();
 assert.equal(service.budget().estimatedTotalNano,BASE_NANO);
 assert.equal(makeObjective(title,literal),source.trim()+'\n');
 assert.equal(await service.lookup(title,literal),null);
 const r=await service.generate({title,source:literal,key:'sk-test-fixture-not-real'});
 assert.equal(r.kind,'generated');assert.equal(r.usage.costNano,estimateUsageNano(usage).costNano);
 assert.equal(calls.length,1);const call=calls[0];
 assert.equal(call.url,'https://api.openai.com/v1/responses');assert.equal(call.opts.redirect,'error');assert.equal(call.opts.headers.Authorization,'Bearer sk-test-fixture-not-real');
 const sent=JSON.parse(call.opts.body);assert.equal(sent.model,'gpt-6.1-terra');assert.equal(sent.input[0].content[0].text,prompt);assert.equal(sent.input[1].content[0].text,source.trim()+'\n');assert.equal(sent.store,false);
 assert.equal(service.budget().spentNano,r.usage.costNano);assert.equal(service.budget().heldNano,0);
 assert.ok(!JSON.stringify(storage.dump()).includes('sk-test-fixture-not-real'));
 assert.equal((await service.generate({title,source:literal,key:''})).kind,'cache');assert.equal(calls.length,1);
 assert.equal(await service.lookup(title,literal+' cambio'),null);
});
test('archive reused without key or enabled transport; disabled misses send nothing',async()=>{
 const {service,calls}=setup({enabled:false,archives:[{source,version:'UNIFIED-02',json:raw}]});
 assert.equal((await service.lookup(title,literal)).kind,'cache');
 assert.equal((await service.generate({title,source:literal,key:''})).kind,'cache');
 await assert.rejects(service.generate({title,source:literal+' cambio',key:'sk-test'}),/desactivado/);
 assert.equal(calls.length,0);
});
test('unknown outcome keeps reservation and blocks another paid request',async()=>{
 let n=0;const {service,storage}=setup({fetchFn:async()=>{n++;throw Error('network');}});
 await assert.rejects(service.generate({title,source:literal,key:'sk-test'}),/Reserva retenida/);
 assert.ok(service.budget().heldNano>0);assert.equal(JSON.parse(storage.getItem(LEDGER_KEY)).entries[0].state,'unknown');
 await assert.rejects(service.generate({title,source:literal,key:'sk-test'}),/Presupuesto local insuficiente/);assert.equal(n,1);
});
test('invalid response is charged but not cached; no key, admin key, lock and nonnumbered source blocked',async()=>{
 const {service,storage}=setup({fetchFn:async()=>({ok:true,json:async()=>({...response,status:'incomplete',output:[]})})});
 assert.equal((await service.generate({title,source:literal,key:'sk-test'})).kind,'invalid');
 assert.ok(service.budget().spentNano>0);assert.equal(service.budget().heldNano,0);
 assert.ok(!storage.dump().some(([k])=>k.startsWith(CACHE_PREFIX)));
 const other=setup({locks:{request:async(n,o,fn)=>fn(null)}});
 await assert.rejects(other.service.generate({title,source:literal,key:''}),/clave/);
 await assert.rejects(other.service.generate({title,source:literal,key:'sk-admin-test'}),/clave/);
 await assert.rejects(other.service.generate({title,source:literal,key:'sk-test'}),/otra petición/);
 await assert.rejects(other.service.generate({title,source:'Una frase sin número.',key:'sk-test'}),/apartados/);
 assert.equal(other.calls.length,0);
});
test('catalog loads original text only, all canonical titles available',()=>{
 const dir=new URL('../src/content/docs/fuentes/legislacion/000_constitucion-1978/',import.meta.url);
 const entries=Object.fromEntries(readdirSync(dir).filter(n=>/-articulo-\d+\.mdx?$/.test(n)).map(n=>[n,readFileSync(new URL(n,dir),'utf8')]));
 const catalog=buildLegalArticleCatalog(entries);
 assert.equal(Object.keys(catalog).length,169);
 assert.ok(catalog['article-159'].source.includes('El Tribunal Constitucional se compone de 12 miembros'));
 assert.ok(!catalog['article-159'].source.includes('TreeTable'));
 assert.ok(!catalog['article-159'].source.includes('Elaboración de estudio'));
});
test('controller requires consent and ephemeral key, validated JSON reaches actual converter and provenance',async()=>{
 const {window}=new JSDOM('<main><select data-lab-json-article><option value=""></option></select><button data-lab-json-load></button><button data-lab-json-convert></button><textarea data-lab-json></textarea><p data-lab-json-status></p><input data-lab-title><textarea data-lab-source></textarea><textarea data-lab-pmd></textarea><select data-lab-pmd-version><option value=""></option><option value="JSON-05">JSON-05</option><option value="UNIFIED-02">UNIFIED-02</option></select><input data-lab-openai-key type="password"><input data-lab-openai-consent type="checkbox"><button data-lab-openai-generate></button><button data-lab-openai-cache></button><p data-lab-openai-status></p><p data-lab-openai-budget></p><p data-lab-openai-last></p><p data-lab-openai-mode></p></main>',{url:'https://example.test'});
 const root=window.document.querySelector('main'),q=x=>root.querySelector('[data-lab-'+x+']'),fire=(x,e)=>q(x).dispatchEvent(new window.Event(e));
 q('title').value=title;q('source').value=literal;
 const jsonApi=installJson05Lab(root,{}),{deps,storage,calls}=setup();
 installOpenAiLab(root,jsonApi,{prompt,schema,fixtures:{'159':{source,label:'Artículo 159'}},enabled:true,dependencies:deps});
 assert.ok(q('openai-generate').disabled);
 q('openai-consent').checked=true;fire('openai-consent','change');
 q('openai-key').value='sk-test-ui-not-real';fire('openai-key','input');assert.equal(q('openai-generate').disabled,false);
 q('openai-generate').click();assert.equal(q('openai-key').value,'');
 for(let i=0;i<100&&!q('json').value;i++)await new Promise(r=>setTimeout(r,10));
 assert.ok(q('json').value);assert.equal(calls.length,1);assert.equal(q('openai-key').value,'');
 q('json-convert').click();assert.equal(q('pmd-version').value,'UNIFIED-02');assert.match(q('json-status').textContent,/Literal verificado/);
 assert.ok(!JSON.stringify(storage.dump()).includes('sk-test-ui-not-real'));
 q('source').value+=' cambio';fire('source','input');assert.equal(q('json').value,'');assert.equal(q('pmd').value,'');
 window.close();
});

test('Gemini sends identical frozen instructions and objective with separate cache, no credential persistence',async()=>{
 const storage=store(),calls=[];
 const {service:openai}=setup({storage,archives:[{source,version:'UNIFIED-02',json:raw}]});
 const usageMetadata={promptTokenCount:3541,cachedContentTokenCount:3272,candidatesTokenCount:1500,thoughtsTokenCount:200};
 const {service}=setup({storage,provider:'gemini',archives:[{source,version:'UNIFIED-02',json:raw}],fetchFn:async(url,opts)=>{
  calls.push({url,opts});return {ok:true,json:async()=>({usageMetadata,candidates:[{finishReason:'STOP',content:{parts:[{thought:true,text:'not part of JSON'},{text:raw}]}}]})};
 }});
 assert.equal((await openai.lookup(title,literal)).kind,'cache');
 assert.equal(await service.lookup(title,literal),null);
 assert.notEqual((await service.prepare(title,literal)).hash,(await openai.prepare(title,literal)).hash);
 const r=await service.generate({title,source:literal,key:'gemini-fixture-not-real'});
 assert.equal(r.kind,'generated');assert.equal(r.provider,'gemini');assert.equal(r.usage.costNano,estimateGeminiUsageNano(usageMetadata).costNano);
 assert.equal(calls.length,1);const call=calls[0],sent=JSON.parse(call.opts.body);
 assert.match(call.url,/generativelanguage\.googleapis\.com\/v1beta\/models\/gemini-helium:generateContent$/);
 assert.equal(call.opts.headers['x-goog-api-key'],'gemini-fixture-not-real');assert.equal(call.opts.headers.Authorization,undefined);
 assert.equal(sent.systemInstruction.parts[0].text,prompt);assert.equal(sent.contents[0].parts[0].text,source.trim()+'\n');assert.deepEqual(sent.generationConfig.responseJsonSchema,schema);
 assert.equal((await service.generate({title,source:literal,key:''})).kind,'cache');
 assert.equal(calls.length,1);assert.ok(!JSON.stringify(storage.dump()).includes('gemini-fixture-not-real'));
});
test('Gemini truncated or semantically invalid result cannot enter the cache',async()=>{
 const {service,storage}=setup({provider:'gemini',fetchFn:async()=>({ok:true,json:async()=>({usageMetadata:{promptTokenCount:3541,candidatesTokenCount:20},candidates:[{finishReason:'MAX_TOKENS',content:{parts:[{text:raw}]}}]})})});
 assert.equal((await service.generate({title,source:literal,key:'gemini-fixture-not-real'})).kind,'invalid');
 assert.equal(await service.lookup(title,literal),null);assert.ok(service.budget().spentNano>0);
});

test('an explicitly requested fresh response bypasses archive only after key and budget checks',async()=>{
 const {service,calls}=setup({archives:[{source,version:'UNIFIED-02',json:raw}]});
 assert.equal((await service.generate({title,source:literal,key:''})).kind,'cache');
 await assert.rejects(service.generate({title,source:literal,key:'',force:true}),/clave/);
 assert.equal(calls.length,0);
 assert.equal((await service.generate({title,source:literal,key:'sk-test-fixture-not-real',force:true})).kind,'generated');
 assert.equal(calls.length,1);
});
