import test from 'node:test';
import assert from 'node:assert/strict';
import {generateSemantic,githubModelsRequest} from '../src/lib/semantic-agent.mjs';
const item={source:'1. Texto.',provenance:{document:'fixture',title:'Artículo 1'}};
const pmd='- **Artículo 1** [role=heading; readable=true; numbering=none]\n  - **TEMA** [role=descriptor; readable=false; numbering=none]\n- 1\\. [numberingOrigin=original; numbering=none]\n  - Texto. [numbering=none]';
test('agent single request and deterministic validation',async()=>{
 let calls=0;
 const e=await generateSemantic({rules:'rules',item,model:'fixture',provider:'mock',request:async({prompt})=>{calls++;assert.ok(prompt.endsWith(item.source));return {text:'```markdown\n'+pmd+'\n```',usage:{total_tokens:12}};}});
 assert.equal(calls,1);assert.equal(e.status,'review-pending');assert.equal(e.pmd,pmd);assert.equal(e.usage.total_tokens,12);assert.equal(e.promptHash.length,64);
});
test('agent rejects malformed or changed literal and hides transport errors',async()=>{
 for(const [text,status] of [['bad','error'],['```markdown\n'+pmd.replace('Texto.','Otro.')+'\n```','rejected']]){
 const e=await generateSemantic({rules:'rules',item,model:'fixture',provider:'mock',request:async()=>({text})});assert.equal(e.status,status);
 }
 const e=await generateSemantic({rules:'rules',item,model:'fixture',provider:'mock',request:async()=>{throw Error('secret-token')}});assert.ok(!JSON.stringify(e).includes('secret-token'));
});
test('provider sends isolated user message and rejects redirects',async()=>{
 const request=githubModelsRequest('fake',async(url,options)=>{assert.equal(url,'https://models.github.ai/inference/chat/completions');assert.equal(options.redirect,'error');assert.deepEqual(JSON.parse(options.body).messages,[{role:'user',content:'prompt'}]);return {ok:true,json:async()=>({choices:[{message:{content:'answer'}}]})};});
 assert.equal((await request({prompt:'prompt',model:'fixture'})).text,'answer');
});

test('agent records safe HTTP status without response body or credentials',async()=>{
 const request=githubModelsRequest('secret',async()=>({ok:false,status:403,json:async()=>{throw Error('must not read body')}}));
 const e=await generateSemantic({rules:'rules',item,model:'fixture',provider:'github-models',request});
 assert.equal(e.error,'provider-http-error');assert.equal(e.httpStatus,403);assert.ok(!JSON.stringify(e).includes('secret'));
});

test('blind manual trial uses only executable rules and literal, freezes evidence before reference',async()=>{
 const {readFile}=await import('node:fs/promises');
 const {buildSemanticPrompt}=await import('../src/lib/semantic-prompt.mjs');
 const rules=await readFile(new URL('../docs/semantic-prompt.md',import.meta.url),'utf8');
 const training=await readFile(new URL('../docs/semantic-training/articulo-076.md',import.meta.url),'utf8');
 assert.ok(training.includes('## Ejemplo aceptado: artículo 76'));
 assert.ok(!rules.includes('Comisiones de investigación'));
 assert.ok(!rules.includes('SEM-BLIND-01'));
 const prompt=buildSemanticPrompt(rules,{...item,expected:'PRIVATE_EXPECTED_SENTINEL'});
 assert.ok(!prompt.includes('PRIVATE_EXPECTED_SENTINEL'));
 assert.ok(prompt.endsWith(item.source));
 const evidence=await generateSemantic({rules,item,model:'unverified',provider:'chatgpt-manual',request:async()=>({text:'```markdown\n'+pmd+'\n```'})});
 assert.equal(evidence.status,'review-pending');
 assert.equal(evidence.validation.faithful,true);
 assert.equal(evidence.validation.bodyHash.length,64);
 assert.equal(evidence.rulesHash.length,64);
});
