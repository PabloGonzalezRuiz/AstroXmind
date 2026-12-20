// Read-only retrieval; never creates a paid request or modifies the wiki.
import {readFileSync as read, writeFileSync as write, mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {json05ToPmd} from '../src/lib/json05-to-pmd.mjs';
import {assertNoIsolatedFunctionWords} from '../src/lib/unified-json-request.mjs';
import {renderLab} from '../src/lib/semantic-lab.mjs';
const dir='constitution-batch-output', dest=dir+'/validated';
const receipt=JSON.parse(read('experiments/json05/constitution-batch-receipt.json','utf8'));
const plan=JSON.parse(read('experiments/json05/constitution-batch-reservation.json','utf8'));
const jsonl=read(dir+'/requests.jsonl','utf8');
if(createHash('sha256').update(jsonl).digest('hex')!==plan.inputHash||receipt.metadata.input_hash!==plan.inputHash)throw Error('Batch input hash mismatch');
const requests=new Map(jsonl.trim().split('\n').map(l=>{const r=JSON.parse(l);return [r.custom_id,r]}));
const key=process.env.OPENAI_API_KEY;if(!key)throw Error('Missing secret');
async function get(path,raw=false){
 const r=await fetch('https://api.openai.com/v1'+path,{headers:{Authorization:'Bearer '+key},signal:AbortSignal.timeout(120000)});
 if(!r.ok)throw Error('OpenAI GET HTTP '+r.status);return raw?await r.text():await r.json();
}
const batch=await get('/batches/'+encodeURIComponent(receipt.id));
if(batch.id!==receipt.id||batch.metadata.input_hash!==plan.inputHash)throw Error('Receipt mismatch');
write(dir+'/current-status.json',JSON.stringify(batch,null,2));console.log('BATCH STATUS '+JSON.stringify(batch));
if(!['completed','expired','cancelled','failed'].includes(batch.status))process.exit(0);
mkdirSync(dest,{recursive:true});
const rows=[],seen=new Set();
for(const [kind,id] of [['output',batch.output_file_id],['error',batch.error_file_id]]){
 if(!id)continue;
 const contents=await get('/files/'+encodeURIComponent(id)+'/content',true);write(dir+'/'+kind+'.jsonl',contents);
 for(const line of contents.split('\n').filter(Boolean)){
  const r=JSON.parse(line), cid=r.custom_id, request=requests.get(cid);
  if(!request||seen.has(cid))throw Error('Unknown or duplicate result '+cid);seen.add(cid);
  try{
   if(r.error||r.response?.status_code!==200||r.response?.body?.status!=='completed')throw Error('API error or incomplete response');
   const body=r.response.body;
   const content=body.output.flatMap(o=>o.type==='message'?o.content:[]).filter(c=>c.type==='output_text');
   if(content.length!==1)throw Error('Expected exactly one output text');
   const data=JSON.parse(content[0].text);assertNoIsolatedFunctionWords(data);
   const objective=request.body.input[1].content[0].text;
   const [,title,...literal]=objective.trim().split('\n');
   const result=json05ToPmd(data,objective);
   if(!result.sourceVerified||!renderLab(result.pmd,literal.join('\n').trim(),title).faithful)throw Error('Literal mismatch');
   write(dest+'/'+cid+'.json',JSON.stringify(data,null,2));write(dest+'/'+cid+'.pmd',result.pmd);
   rows.push({id:cid,status:'pass',usage:body.usage});
  }catch(e){rows.push({id:cid,status:'review',reason:e.message});}
 }
}
for(const id of requests.keys())if(!seen.has(id))rows.push({id,status:'missing'});
const report={batchId:batch.id,status:batch.status,usage:batch.usage,rows,passed:rows.filter(r=>r.status==='pass').length,requiresReview:rows.filter(r=>r.status!=='pass').length};
write(dir+'/validation-report.json',JSON.stringify(report,null,2));console.log('VALIDATION REPORT '+JSON.stringify(report));
