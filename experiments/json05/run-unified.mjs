// Offline, reproducible entry point: no network or credentials.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {json05ToPmd} from './json05-to-pmd.mjs';
import {assertNoIsolatedFunctionWords,buildUnifiedJsonRequest} from './openai-unified-01.mjs';
import {buildGeminiRequest} from '../../src/lib/openai-lab-service.mjs';
import {renderLab} from '../../src/lib/semantic-lab.mjs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const digest=s=>createHash('sha256').update(s).digest('hex');
const prompt=read('semantic-json-unified-02.txt');
if(digest(prompt)!=='409db4736a154b6ed4f738ade4984755d52b2219725a2ebe2bea48cc50375a1f')throw Error('Prompt hash mismatch');
const schema=JSON.parse(read('documents/03-Esquema.txt').split('\n').slice(1).join('\n'));
function checked(raw,source){
 const [header,title,...body]=source.trim().replace(/\r\n/g,'\n').split('\n');
 if(header!=='=== 07 · Objetivo ===')throw Error('Invalid objective header');
 const data=JSON.parse(raw);
 assertNoIsolatedFunctionWords(data);
 const result=json05ToPmd(data,source);
 if(!result.sourceVerified||!renderLab(result.pmd,body.join('\n').trim(),title).faithful)throw Error('Literal mismatch');
 if(result.pmd!==json05ToPmd(data,source).pmd)throw Error('Non-deterministic conversion');
 return result.pmd;
}
const [command='verify',a,b]=process.argv.slice(2);
if(command==='verify'){
 const rows=[['040','documents/07-040.txt','resultados/040-UNIFIED-02-OpenAI.json'],['099','documents/07-099.txt','resultados/099-UNIFIED-02-OpenAI.json'],['159','documents/07-159.txt','certification/results/159-UNIFIED-02.json'],['103','certification/07-103.txt','certification/results/103-UNIFIED-02.json'],['S01','certification/07-S01.txt','certification/results/S01-UNIFIED-02.json']];
 for(const [id,src,json] of rows){const pmd=checked(read(json),read(src));console.log(id+' PASS '+digest(pmd));}
 console.log('5/5 archived real OpenAI responses verified; no network, no cost.');
}else if(command==='convert'&&a&&b){
 process.stdout.write(checked(readFileSync(a,'utf8'),readFileSync(b,'utf8')));
}else if(command==='prepare'&&['openai','gemini'].includes(a)&&b){
 const objective=readFileSync(b,'utf8');
 if(!objective.startsWith('=== 07 · Objetivo ===\n'))throw Error('Invalid objective header');
 console.log(JSON.stringify(a==='openai'?buildUnifiedJsonRequest(prompt,schema,objective):buildGeminiRequest(prompt,schema,objective),null,2));
}else throw Error('Usage: run-unified.mjs verify | convert JSON OBJETIVO | prepare openai|gemini OBJETIVO');
