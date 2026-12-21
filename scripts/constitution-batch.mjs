import {readFileSync as read, writeFileSync as write, readdirSync, mkdirSync, existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {buildLegalArticleCatalog} from '../src/lib/legal-article-catalog.mjs';
import {renderLab} from '../src/lib/semantic-lab.mjs';
import {json05ToPmd} from '../src/lib/json05-to-pmd.mjs';
import {buildUnifiedJsonRequest,assertNoIsolatedFunctionWords} from '../src/lib/unified-json-request.mjs';
const root='src/content/docs/fuentes/legislacion/000_constitucion-1978/';
const out='constitution-batch-output';
const hash=s=>createHash('sha256').update(s).digest('hex');
const norm=s=>s.trim().replace(/\s+/gu,' ');
const prompt=read('experiments/json05/semantic-json-unified-02.txt','utf8');
if(hash(prompt)!=='409db4736a154b6ed4f738ade4984755d52b2219725a2ebe2bea48cc50375a1f')throw Error('Frozen prompt mismatch');
const schema=JSON.parse(read('experiments/json05/documents/03-Esquema.txt','utf8').split('\n').slice(1).join('\n'));
const entries=Object.fromEntries(readdirSync(root).filter(p=>/-articulo-\d+\.mdx?$/.test(p)).map(p=>[p,read(root+p,'utf8')]));
const catalog=buildLegalArticleCatalog(entries);
if(Object.keys(catalog).length!==169||Object.keys(entries).length!==169)throw Error('Unexpected Constitution inventory');
const archives={40:['documents/07-040.txt','resultados/040-UNIFIED-02-OpenAI.json'],99:['documents/07-099.txt','resultados/099-UNIFIED-02-OpenAI.json'],103:['certification/07-103.txt','certification/results/103-UNIFIED-02.json'],159:['documents/07-159.txt','certification/results/159-UNIFIED-02.json']};
function validated(raw,objective){
 const data=JSON.parse(raw); assertNoIsolatedFunctionWords(data);
 const [,title,...body]=objective.trim().split('\n');
 const pmd=json05ToPmd(data,objective).pmd;
 if(!renderLab(pmd,body.join('\n').trim(),title).faithful)throw Error('TreeTable literal mismatch');
 return pmd;
}
mkdirSync(out,{recursive:true});
const rows=[],requests=[];
for(const [id,{source:objective,label:title}] of Object.entries(catalog)){
 const n=Number(id.slice(8)), path=Object.keys(entries).find(p=>Number(p.match(/-articulo-(\d+)\.mdx?$/)[1])===n), text=entries[path];
 const literal=objective.trim().split('\n').slice(2).join('\n').trim();
 const table=[...text.matchAll(/<TreeTable\b[^>]*>([\s\S]*?)<\/TreeTable>/g)];
 let reason;
 if(text.includes('ax-semantic:')){rows.push({n,status:'protected'});continue;}
 if(text.includes('Sin elaboración detectada')||!table.length)reason='missing';
 else if(table.length!==1)reason='multiple-tables';
 else {try{if(!renderLab(table[0][1].trim(),literal,title).faithful)reason='literal-mismatch';}catch{reason='invalid-table';}}
 if(!reason){rows.push({n,status:'faithful'});continue;}
 const archive=archives[n];
 if(archive){try{
  const [src,json]=archive.map(p=>read('experiments/json05/'+p,'utf8'));
  const [,archiveTitle,...archiveBody]=src.trim().split('\n');
  if(/^Artículo \d+$/u.test(archiveTitle)&&Number(archiveTitle.split(' ')[1])===n&&norm(archiveBody.join('\n'))===norm(literal)){
   const data=JSON.parse(json);if(data.titulo!==archiveTitle)throw Error('Archive title mismatch');
   data.titulo=title;const normalized=JSON.stringify(data,null,2);const pmd=validated(normalized,objective);write(out+'/'+id+'.pmd',pmd);write(out+'/'+id+'.json',normalized);rows.push({n,status:'reuse',reason});continue;}
 }catch(e){console.log('Archive not reusable '+n+': '+e.message);}}
 const body=buildUnifiedJsonRequest(prompt,schema,objective);
 // Implicit caching: only the changing article follows the frozen prefix.
 delete body.prompt_cache_options;
 delete body.input[0].content[0].prompt_cache_breakpoint;
 // Conservative reservation: UTF-8 bytes + framing margin; no cache savings assumed.
 const inputBound=Buffer.byteLength(JSON.stringify(body),'utf8')+1024;
 const reserveMicros=Math.ceil(inputBound*0.5+body.max_output_tokens*2.5);
 const shape=/^1\. /u.test(literal)?(/^\s*[a-z]\)\s/m.test(literal)?'nested-markers':'numbered'):'unnumbered';
 rows.push({n,path,status:'candidate',reason,shape,reserveMicros,sourceHash:hash(objective)});
 if(requests.length<3)console.log('AUDIT SAMPLE '+n+' '+JSON.stringify({literal,table:table[0]?.[1]}));
 requests.push({custom_id:id,method:'POST',url:'/v1/responses',body});
}
const jsonl=requests.map(r=>JSON.stringify(r)).join('\n')+(requests.length?'\n':'');
const reserveMicros=rows.reduce((s,r)=>s+(r.reserveMicros||0),0);
const previousMicros=153354; const browserReserveMicros=100000; const capMicros=2500000;
const plan={model:'gpt-6.1-terra',promptHash:hash(prompt),inputHash:hash(jsonl),rows,reserveMicros,previousMicros,browserReserveMicros,capMicros,eligible:requests.length,withinBudget:reserveMicros+previousMicros+browserReserveMicros<=capMicros};
write(out+'/plan.json',JSON.stringify(plan,null,2));write(out+'/requests.jsonl',jsonl);
console.log(JSON.stringify(plan));
if(process.argv[2]==='submit'){
 if(existsSync('experiments/json05/constitution-batch-receipt.json'))throw Error('Historical batch already submitted; new reservation required');
 const approved=JSON.parse(read('experiments/json05/constitution-batch-reservation.json','utf8'));
 if(approved.inputHash!==plan.inputHash||approved.reserveMicros!==plan.reserveMicros||!plan.withinBudget||!requests.length)throw Error('Reservation mismatch or budget exceeded');
 const key=process.env.OPENAI_API_KEY;if(!key)throw Error('Missing configured secret');
 const api=async(path,options={})=>{
  const res=await fetch('https://api.openai.com/v1'+path,{...options,headers:{Authorization:'Bearer '+key,...options.headers},signal:AbortSignal.timeout(120000)});
  const data=await res.json(); if(!res.ok)throw Error('OpenAI HTTP '+res.status+' '+JSON.stringify(data.error));return data;
 };
 // Refuse to submit another identical batch, even if an earlier run lost its receipt.
 const listing=await api('/batches?limit=100');
 if(listing.data.some(b=>b.metadata?.input_hash===plan.inputHash)||listing.has_more)throw Error('Duplicate or incomplete batch listing; inspect manually');
 const form=new FormData();form.append('purpose','batch');form.append('file',new Blob([jsonl],{type:'application/jsonl'}),'constitution.jsonl');
 const input=await api('/files',{method:'POST',body:form});
 write(out+'/upload.json',JSON.stringify({id:input.id},null,2));
 const batch=await api('/batches',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({input_file_id:input.id,endpoint:'/v1/responses',completion_window:'24h',metadata:{input_hash:plan.inputHash,project:'AstroXmind-Constitution'}})});
 write(out+'/receipt.json',JSON.stringify(batch,null,2));console.log('BATCH RECEIPT '+JSON.stringify(batch));
}
