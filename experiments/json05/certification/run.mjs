import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {buildUnifiedJsonRequest,assertNoIsolatedFunctionWords} from '../openai-unified-01.mjs';
import {buildCachedJson05Request} from '../openai-json05-cache.mjs';
import {json05ToPmd} from '../json05-to-pmd.mjs';
import {renderLab} from '../../../src/lib/semantic-lab.mjs';
const read=p=>readFile(new URL(p,import.meta.url),'utf8');
const sha=x=>createHash('sha256').update(x).digest('hex');
const reserve=JSON.parse(await read('reservation.json'));
if(reserve.state!=='reserved'||reserve.cases.length!==reserve.maxCalls||reserve.maxCalls!==5||reserve.maxPerCallUsd*reserve.maxCalls>reserve.reservedUsd+1e-10||reserve.previousEstimatedUsd+reserve.reservedUsd>reserve.globalLimitUsd)throw Error('Invalid reservation');
const prompt=await read('../semantic-json-unified-02.txt');
if(sha(prompt)!==reserve.promptHash)throw Error('Candidate drift');
const manifest=(await read('../SHA256SUMS.txt')).split(/\r?\n/);
async function frozen(path){
 const v=await read('../'+path);
 if(!manifest.includes(sha(v)+'  '+path))throw Error('Frozen reference drift '+path);
 return v;
}
const common=await Promise.all(['01-Protocolo','02-Contrato','03-Esquema','04-Semantica','05-Ejemplos','06-Comprobacion'].map(n=>frozen('documents/'+n+'.txt')));
const schema=JSON.parse(common[2].slice(common[2].indexOf('\n')+1));
const stats=j=>{let count=0,depth=0,types={},highlight=[];function walk(nodes,d){for(const n of nodes){count++;depth=Math.max(depth,d);types[n.tipo]=(types[n.tipo]??0)+1;if(n.destacado)highlight.push(n.texto);walk(n.hijos,d+1);}}walk(j.nodos,1);return {count,depth,types,highlight};};
const cases=[];
for(const [version,id] of reserve.cases){
 const path=id==='159'?'../documents/07-159.txt':'07-'+id+'.txt';
 const source=await read(path);
 if(sha(source)!==reserve.sourceHashes[id])throw Error('Source drift '+id);
 const [,title,...bodyLines]=source.trim().split(/\r?\n/),literal=bodyLines.join('\n').trim();
 const body=version==='UNIFIED-02'?buildUnifiedJsonRequest(prompt,schema,source,{model:reserve.model,maxOutputTokens:3800}):buildCachedJson05Request([...common,source],{model:reserve.model,maxOutputTokens:3800});
 const upper=(Buffer.byteLength(JSON.stringify(body))+1000)*2.25/1e6+body.max_output_tokens*5/1e6;
 if(upper>reserve.maxPerCallUsd)throw Error('Insufficient reserve '+id+' '+upper);
 cases.push({version,id,source,title,literal,body,upper});
}
for(const v of ['UNIFIED-02','JSON-05']){
 const group=cases.filter(x=>x.version===v);
 if(group.some(x=>JSON.stringify(x.body.input[0])!==JSON.stringify(group[0].body.input[0])))throw Error('Cache prefix drift '+v);
}
console.log('PREFLIGHT '+JSON.stringify(cases.map(({version,id,upper})=>({version,id,upper}))));
if(process.argv.length===2)process.exit(0);
if(process.argv.length!==3||process.argv[2]!=='--live')throw Error('Usage: [--live]');
const key=process.env.OPENAI_API_KEY;if(!key)throw Error('Missing API key');
const dir='unified-02-qualification-output';await mkdir(dir);
let spent=0,failed=false;
for(const {id,version,source,title,literal,body,upper} of cases){
 const label=id+'-'+version,receipt={id,version,state:'reserved',upper,model:body.model};
 const save=()=>writeFile(dir+'/'+label+'-receipt.json',JSON.stringify(receipt,null,2));
 await save();
 const response=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(180000),redirect:'error'});
 const data=await response.json();
 if(!response.ok){Object.assign(receipt,{state:'http-error',httpStatus:response.status,errorCode:data.error?.code??null});await save();throw Error('Provider HTTP '+response.status+' '+(data.error?.code??''));}
 const u=data.usage;if(!u||!Number.isFinite(u.input_tokens)||!Number.isFinite(u.output_tokens))throw Error('Missing usage');
 const details=u.input_tokens_details??{},cached=details.cached_tokens??0,w=details.cache_write_tokens_details??{},w30=w.ttl_30m_tokens??details.cache_write_tokens??0,w12=w.ttl_12h_tokens??0;
 if(cached+w30+w12>u.input_tokens)throw Error('Inconsistent usage');
 const estimatedUsd=(u.input_tokens-cached-w30-w12+cached*.05+w30*1.25+w12*2.50+u.output_tokens*5)/1e6;
 spent+=estimatedUsd;Object.assign(receipt,{state:data.status,responseId:data.id,requestId:response.headers.get('x-request-id'),usage:u,estimatedUsd,cached,w30,w12});await save();
 await writeFile(dir+'/'+label+'-response.json',JSON.stringify(data,null,2));
 if(estimatedUsd>reserve.maxPerCallUsd||spent>reserve.reservedUsd)throw Error('Cost limit exceeded');
 try{
  const output=(data.output??[]).flatMap(x=>x.content??[]).filter(x=>x.type==='output_text').map(x=>x.text).join('');
  await writeFile(dir+'/'+label+'-raw.txt',output);
  if(data.status!=='completed'||!output)throw Error('Incomplete output');
  const parsed=JSON.parse(output);
  await writeFile(dir+'/'+label+'.json',JSON.stringify(parsed,null,2)+'\n');
  console.log('RESULT_JSON_'+label+' '+JSON.stringify(parsed));
  const result=json05ToPmd(parsed,source);
  await writeFile(dir+'/'+label+'.md',result.pmd);
  if(!renderLab(result.pmd,literal,title).faithful)throw Error('TreeTable literal mismatch');
  Object.assign(receipt,{sourceVerified:result.sourceVerified,generated:stats(parsed)});
  assertNoIsolatedFunctionWords(parsed);
  receipt.validation='pass';
 }catch(e){receipt.validation='fail';receipt.validationError=e.message;failed=true;}
 await save();console.log('RECEIPT '+JSON.stringify(receipt));
}
console.log('TOTAL '+JSON.stringify({spent,cumulative:reserve.previousEstimatedUsd+spent,remaining:reserve.globalLimitUsd-reserve.previousEstimatedUsd-spent}));
if(failed)process.exitCode=1;
