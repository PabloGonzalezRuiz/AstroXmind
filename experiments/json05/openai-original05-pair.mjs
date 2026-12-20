import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {buildSemanticPrompt} from '../../src/lib/semantic-prompt.mjs';
import {renderLab} from '../../src/lib/semantic-lab.mjs';
import {json05ToPmd} from './json05-to-pmd.mjs';
const read=p=>readFile(new URL(p,import.meta.url),'utf8');
const sha=v=>createHash('sha256').update(v).digest('hex');
const retry=process.argv.includes('--retry-json')||process.argv.includes('--dry-retry-json');
const reserve=JSON.parse(await read(retry?'resultados/original05-159-json-completion-reservation.json':'resultados/original05-159-reservation.json'));
if(reserve.state!=='reserved'||reserve.maxCalls!==(retry?1:2)||reserve.previousEstimatedUsd+reserve.reservedUsd>reserve.globalLimitUsd||reserve.maxCalls*reserve.maxPerCallUsd>reserve.reservedUsd)throw Error('Invalid reservation');
const rules=await read('../../docs/semantic-prompt-05.md');
const objective=await read('documents/07-159.txt');
const [,title,...bodyLines]=objective.trim().split(/\r?\n/), source=bodyLines.join('\n').trim();
const packet=buildSemanticPrompt(rules,{source,provenance:{title}},{explicitHeading:false});
if(sha(rules)!==reserve.promptSha256||sha(packet)!==reserve.packetSha256||sha(source)!=='9e5351fed6245faca9f44958a87cec87653579c247f96623a4d19361649016f8')throw Error('Original prompt or packet drift');
const schemaDoc=await read('documents/03-Esquema.txt');
const schema=JSON.parse(schemaDoc.slice(schemaDoc.indexOf('\n')+1));
const adapter='Aplica exactamente las reglas semánticas y los ejemplos del prompt siguiente. Solo sustituye el formato de salida PMD por el esquema JSON estructurado adjunto; no cambies el análisis. La raíz es titulo exacto y tema editorial en mayúsculas; nodos son sus hijos directos. Marcadores originales literales sin escapes: tipo original; miembros con numbering=arabic y numberingOrigin=editorial: tipo editorial; descriptor: tipo descriptor, texto mayúsculo sin negrita; demás nodos: tipo texto. Los énfasis de cantidades pasan a destacado true. No incluyas metadatos PMD, negritas, escapes ni saltos visuales; conserva palabras y puntuación. El conversor aplica presentación. Si requiere revisión: estado REQUIERE REVISION, motivo concreto, titulo y tema vacíos, nodos vacíos. Si correcto: estado OK, motivo vacío. Devuelve únicamente JSON conforme al esquema.';
const common={model:'gpt-6.1-terra',max_output_tokens:2500,store:false};
let cases=[
 {mode:'pmd-original',body:{...common,input:packet}},
 {mode:'json-original-adapter',body:{...common,prompt_cache_options:{mode:'explicit',ttl:'30m'},input:[{role:'developer',content:[{type:'input_text',text:adapter},{type:'input_text',text:rules,prompt_cache_breakpoint:{mode:'explicit'}}]},{role:'user',content:[{type:'input_text',text:packet.slice(rules.length)}]}],text:{format:{type:'json_schema',name:'astroxmind_json05',strict:true,schema}}}}
];
cases[1].body.max_output_tokens=retry?4000:2300;
if(cases[1].body.input[0].content[1].text+cases[1].body.input[1].content[0].text!==packet)throw Error('Cached prompt reconstruction differs');
if(retry)cases=cases.slice(1);
for(const c of cases){c.upper=(Buffer.byteLength(JSON.stringify(c.body))+1000)*2.25/1e6+c.body.max_output_tokens*5/1e6;if(c.upper>reserve.maxPerCallUsd)throw Error('Insufficient reserve '+c.mode+' '+c.upper);}
const countPmd=pmd=>{const lines=pmd.trim().split('\n');return {nodes:lines.length-1,depth:Math.max(...lines.map(l=>(l.match(/^ */)[0].length/2))),editorial:lines.filter(l=>l.includes('numberingOrigin=editorial')).length};};
const baseline=await read('resultados/159-OpenAI-Terra-JSON-05.md');
if(!renderLab(baseline,source,title).faithful)throw Error('Baseline renderer failed');
console.log('PREFLIGHT '+JSON.stringify({prompt:sha(rules),packet:sha(packet),baseline:countPmd(baseline),limits:cases.map(c=>[c.mode,c.upper])}));
if(process.argv.length===2||process.argv[2]==='--dry-retry-json')process.exit(0);
if(process.argv.length!==3||!['--live','--retry-json'].includes(process.argv[2]))throw Error('Usage: [--live]');
const key=process.env.OPENAI_API_KEY;if(!key)throw Error('Missing API key');
const dir=retry?'original05-159-json-completion-output':'original05-159-output';await mkdir(dir);
let spent=0, failed=false;
for(const c of cases){
 const receipt={mode:c.mode,state:'reserved',upper:c.upper,model:c.body.model};
 const save=()=>writeFile(dir+'/'+c.mode+'-receipt.json',JSON.stringify(receipt,null,2));
 await save();
 const response=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify(c.body),signal:AbortSignal.timeout(180000),redirect:'error'});
 const data=await response.json();
 if(!response.ok){Object.assign(receipt,{state:'http-error',httpStatus:response.status,errorCode:data.error?.code??null});await save();throw Error('Provider HTTP '+response.status+' '+(data.error?.code??''));}
 const u=data.usage;if(!u||!Number.isFinite(u.input_tokens)||!Number.isFinite(u.output_tokens))throw Error('Missing usage');
 const details=u.input_tokens_details??{}, cached=details.cached_tokens??0,w=details.cache_write_tokens_details??{},w30=w.ttl_30m_tokens??details.cache_write_tokens??0,w12=w.ttl_12h_tokens??0;
 if(cached+w30+w12>u.input_tokens)throw Error('Inconsistent usage');
 const estimatedUsd=(u.input_tokens-cached-w30-w12+cached*.05+w30*1.25+w12*2.50+u.output_tokens*5)/1e6;
 spent+=estimatedUsd;Object.assign(receipt,{state:data.status,responseId:data.id,requestId:response.headers.get('x-request-id'),usage:u,estimatedUsd});await save();
 await writeFile(dir+'/'+c.mode+'-response.json',JSON.stringify(data,null,2));
 if(estimatedUsd>reserve.maxPerCallUsd||spent>reserve.reservedUsd)throw Error('Cost limit exceeded');
 try{
  const output=(data.output??[]).flatMap(x=>x.content??[]).filter(x=>x.type==='output_text').map(x=>x.text).join('');
  await writeFile(dir+'/'+c.mode+'-raw.txt',output);
  console.log('RAW_'+c.mode+' '+JSON.stringify(output));
  if(data.status!=='completed'||!output)throw Error('Incomplete output');
  let pmd;
  if(c.mode==='pmd-original'){
   const match=output.trim().match(/^\x60\x60\x60(?:markdown|md)?\r?\n([\s\S]+?)\r?\n\x60\x60\x60$/u);
   if(!match)throw Error('Original PMD envelope invalid');
   pmd=match[1]+'\n';
  }else{
   const json=JSON.parse(output);
   await writeFile(dir+'/'+c.mode+'.json',JSON.stringify(json,null,2)+'\n');
   pmd=json05ToPmd(json,objective).pmd;
  }
  await writeFile(dir+'/'+c.mode+'.md',pmd);
  if(!renderLab(pmd,source,title).faithful)throw Error('TreeTable literal mismatch');
  Object.assign(receipt,{validation:'pass',stats:countPmd(pmd)});
  console.log('PMD_'+c.mode+' '+JSON.stringify(pmd));
 }catch(e){receipt.validation='fail';receipt.validationError=e.message;failed=true;}
 await save();console.log('RECEIPT '+JSON.stringify(receipt));
}
console.log('TOTAL '+JSON.stringify({spent,cumulative:reserve.previousEstimatedUsd+spent,remaining:reserve.globalLimitUsd-reserve.previousEstimatedUsd-spent}));
if(failed)process.exitCode=1;
