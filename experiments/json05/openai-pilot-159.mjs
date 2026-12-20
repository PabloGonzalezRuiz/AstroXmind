import {readFile, mkdir, writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {json05ToPmd} from './json05-to-pmd.mjs';
const read = p => readFile(new URL(p,import.meta.url),'utf8');
const names=['01-Protocolo','02-Contrato','03-Esquema','04-Semantica','05-Ejemplos','06-Comprobacion','07-159'];
const manifest=await read('SHA256SUMS.txt');
const docs=await Promise.all(names.map(async n=>{
 const path='documents/'+n+'.txt', value=await read(path);
 const hash=createHash('sha256').update(value).digest('hex');
 if (!manifest.split(/\r?\n/).includes(hash+'  '+path)) throw Error('Frozen document mismatch: '+n);
 return value;
}));
const schema=JSON.parse(docs[2].slice(docs[2].indexOf('\n')+1));
const body={model:'gpt-6.1-terra',input:[{role:'user',content:docs.map(text=>({type:'input_text',text}))}],text:{format:{type:'json_schema',name:'astroxmind_json05',strict:true,schema}},max_output_tokens:8000,store:false};
const maxReservedUsd=0.09;
// Conservative byte proxy + framing margin; no cache discount assumed, includes 30m cache-write uplift.
const upperEstimateUsd=(Buffer.byteLength(JSON.stringify(body))+1000)*2.25/1e6+body.max_output_tokens*5/1e6;
if(upperEstimateUsd>maxReservedUsd) throw Error('Reservation insufficient: '+upperEstimateUsd);
if(process.argv.length===2){
 const fixture=await read('resultados/159-JSON-05.json');
 const result=json05ToPmd(fixture,docs[6]);
 if(result.pmd!==await read('resultados/159-JSON-05.md')) throw Error('PMD fixture mismatch');
 console.log(JSON.stringify({mode:'mock',sourceVerified:result.sourceVerified,documents:docs.length,upperEstimateUsd,maxReservedUsd},null,2));
}else if(process.argv.length===3&&process.argv[2]==='--live'){
 const key=process.env.OPENAI_API_KEY;
 if(!key) throw Error('Missing OPENAI_API_KEY; no request made');
 const dir='openai-pilot-159-output';
 await mkdir(dir,{recursive:true});
 const ledger={state:'reserved',model:body.model,maxReservedUsd,upperEstimateUsd,time:new Date().toISOString()};
 await writeFile(dir+'/receipt.json',JSON.stringify(ledger,null,2),{flag:'wx'});
 const response=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(180000),redirect:'error'});
 const data=await response.json();
 if(!response.ok){
  Object.assign(ledger,{state:'http-error',httpStatus:response.status,errorCode:data.error?.code??null});
  await writeFile(dir+'/receipt.json',JSON.stringify(ledger,null,2));
  throw Error('Provider HTTP '+response.status+' '+(data.error?.code??''));
 }
 const usage=data.usage;
 const cached=usage?.input_tokens_details?.cached_tokens??0;
 const writes=usage?.input_tokens_details?.cache_write_tokens_details;
 const totalWrites=usage?.input_tokens_details?.cache_write_tokens??0;
 const w30=writes?.ttl_30m_tokens??totalWrites;
 const w12=writes?.ttl_12h_tokens??0;
 const estimatedUsd=usage?((usage.input_tokens-cached-w30-w12)*1+cached*.05+w30*1.25+w12*2.50+usage.output_tokens*5)/1e6:null;
 Object.assign(ledger,{state:data.status,responseId:data.id,requestId:response.headers.get('x-request-id'),usage,estimatedUsd});
 await writeFile(dir+'/receipt.json',JSON.stringify(ledger,null,2));
 await writeFile(dir+'/response.json',JSON.stringify(data,null,2));
 console.log(JSON.stringify(ledger,null,2));
 const output=(data.output??[]).flatMap(x=>x.content??[]).filter(x=>x.type==='output_text').map(x=>x.text).join('');
 if(data.status!=='completed'||!output) throw Error('Incomplete or refused output');
 const parsed=JSON.parse(output);
 await writeFile(dir+'/159.json',JSON.stringify(parsed,null,2)+'\n');
 try{
  const result=json05ToPmd(parsed,docs[6]);
  await writeFile(dir+'/159.md',result.pmd);
  Object.assign(ledger,{validation:'pass',sourceVerified:true});
 }catch(error){Object.assign(ledger,{validation:'fail',validationError:error.message});}
 await writeFile(dir+'/receipt.json',JSON.stringify(ledger,null,2));
 console.log(JSON.stringify(ledger,null,2));
 if(ledger.validation!=='pass') process.exitCode=1;
}else throw Error('Usage: node openai-pilot-159.mjs [--live]');
