import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {renderLab} from '../../src/lib/semantic-lab.mjs';
import {json05ToPmd} from './json05-to-pmd.mjs';
const read=p=>readFile(new URL(p,import.meta.url),'utf8');
const manifest=(await read('SHA256SUMS.txt')).split(/\r?\n/);
async function frozen(path){
 const v=await read(path);
 if(!manifest.includes(createHash('sha256').update(v).digest('hex')+'  '+path)) throw Error('Frozen mismatch '+path);
 return v;
}
const reserve=JSON.parse(await read('resultados/unified-01-reservation.json'));
if(reserve.state!=='reserved'||reserve.maxCalls!==2||reserve.previousEstimatedUsd+reserve.reservedUsd>reserve.globalLimitUsd||reserve.maxPerArticleUsd*2>reserve.reservedUsd)throw Error('Invalid reservation');
const prompt=await read('semantic-json-unified-01.txt');
if(createHash('sha256').update(prompt).digest('hex')!==reserve.promptHash)throw Error('Unified prompt hash mismatch');
const schemaDoc=await frozen('documents/03-Esquema.txt');
const schema=JSON.parse(schemaDoc.slice(schemaDoc.indexOf('\n')+1));
const stats=j=>{let count=0,depth=0,types={};function walk(nodes,d){for(const n of nodes){count++;depth=Math.max(depth,d);types[n.tipo]=(types[n.tipo]??0)+1;walk(n.hijos,d+1);}}walk(j.nodos,1);return {count,depth,types};};
const cases=[];
for(const id of ['040','099']){
 const source=await frozen('documents/07-'+id+'.txt'), reference=JSON.parse(await frozen('resultados/'+id+'-JSON-05.json'));
 const body={model:'gpt-6.1-terra',prompt_cache_options:{mode:'explicit',ttl:'30m'},input:[{role:'developer',content:[{type:'input_text',text:prompt,prompt_cache_breakpoint:{mode:'explicit'}}]},{role:'user',content:[{type:'input_text',text:source}]}],text:{format:{type:'json_schema',name:'astroxmind_json05',strict:true,schema}},max_output_tokens:3800,store:false};
 const upper=(Buffer.byteLength(JSON.stringify(body))+1000)*2.25/1e6+body.max_output_tokens*5/1e6;
 if(upper>reserve.maxPerArticleUsd)throw Error('Insufficient reserve '+id+' '+upper);
 if(json05ToPmd(reference,source).pmd!==await frozen('resultados/'+id+'-JSON-05.md'))throw Error('Reference regression '+id);
 cases.push({id,source,body,reference,upper});
}
if(JSON.stringify(cases[0].body.input[0])!==JSON.stringify(cases[1].body.input[0]))throw Error('Prefix mismatch');
if(process.argv.length===2){console.log('DRY_RUN '+JSON.stringify(cases.map(c=>({id:c.id,upper:c.upper,reference:stats(c.reference)}))));}
else if(process.argv.length===3&&process.argv[2]==='--live'){
 const key=process.env.OPENAI_API_KEY;if(!key)throw Error('Missing API key');
 const dir='openai-unified-01-output';await mkdir(dir);
 let spent=0;let failed=false;
 for(const {id,source,body,reference,upper} of cases){
  const receipt={id,state:'reserved',upper,model:body.model};
  const save=()=>writeFile(dir+'/'+id+'-receipt.json',JSON.stringify(receipt,null,2));
  await save();
  const response=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(180000),redirect:'error'});
  const data=await response.json();
  if(!response.ok){Object.assign(receipt,{state:'http-error',httpStatus:response.status,errorCode:data.error?.code??null});await save();throw Error('Provider HTTP '+response.status+' '+(data.error?.code??''));}
  const u=data.usage;if(!u||!Number.isFinite(u.input_tokens)||!Number.isFinite(u.output_tokens))throw Error('Missing usage');
  const details=u.input_tokens_details??{}, cached=details.cached_tokens??0, w=details.cache_write_tokens_details??{}, w30=w.ttl_30m_tokens??details.cache_write_tokens??0,w12=w.ttl_12h_tokens??0;
  if(cached+w30+w12>u.input_tokens)throw Error('Inconsistent usage');
  const estimatedUsd=(u.input_tokens-cached-w30-w12+cached*.05+w30*1.25+w12*2.50+u.output_tokens*5)/1e6;
  spent+=estimatedUsd;
  Object.assign(receipt,{state:data.status,responseId:data.id,requestId:response.headers.get('x-request-id'),usage:u,estimatedUsd,cached,w30,w12,reference:stats(reference)});
  await save();await writeFile(dir+'/'+id+'-response.json',JSON.stringify(data,null,2));
  if(estimatedUsd>reserve.maxPerArticleUsd||spent>reserve.reservedUsd)throw Error('Cost limit exceeded');
  try{
   const output=(data.output??[]).flatMap(x=>x.content??[]).filter(x=>x.type==='output_text').map(x=>x.text).join('');
   if(data.status!=='completed'||!output)throw Error('Incomplete output');
   const parsed=JSON.parse(output);
   await writeFile(dir+'/'+id+'.json',JSON.stringify(parsed,null,2)+'\n');
   const result=json05ToPmd(parsed,source);
   const [,title,...literal]=source.trim().split(/\r?\n/);if(!renderLab(result.pmd,literal.join('\n').trim(),title).faithful)throw Error('TreeTable literal mismatch');
   await writeFile(dir+'/'+id+'.md',result.pmd);
   Object.assign(receipt,{validation:'pass',sourceVerified:result.sourceVerified,generated:stats(parsed),sameJson:JSON.stringify(parsed)===JSON.stringify(reference)});
   console.log('RESULT_JSON_'+id+' '+JSON.stringify(parsed));
  }catch(e){receipt.validation='fail';receipt.validationError=e.message;failed=true;}
  await save();console.log('RECEIPT '+JSON.stringify(receipt));
 }
 console.log('TOTAL '+JSON.stringify({spent,previous:reserve.previousEstimatedUsd,remaining:reserve.globalLimitUsd-reserve.previousEstimatedUsd-spent}));
 if(failed)process.exitCode=1;
}else throw Error('Usage: node openai-unified-01-pair.mjs [--live]');
