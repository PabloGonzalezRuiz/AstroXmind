async function hash(value){const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value));return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');}
import {buildSemanticPrompt} from './semantic-prompt.mjs';
import {inspectProposal} from './semantic-batch-review.mjs';
export async function generateSemantic({rules,item,model,provider,request}){
 const prompt=buildSemanticPrompt(rules,item), start=Date.now();
 const evidence={schema:1,provider,model,provenance:item.provenance,prompt,promptHash:await hash(prompt),rulesHash:await hash(rules),status:'error'};
 try{
  const result=await request({prompt,model});
  evidence.response=result.text; evidence.actualModel=result.model??null; evidence.usage=result.usage??null;
  if(typeof result.text!=='string')throw new Error('invalid-response');
  const match=/^\s*```(?:markdown|md|pmd)?\s*\n([\s\S]+?)\n```\s*$/i.exec(result.text);
  if(!match)throw new Error('invalid-envelope');
  evidence.pmd=match[1];
  evidence.validation=await inspectProposal(item.source,evidence.pmd,item.provenance);
  evidence.status=['structure','faithful','numbering','header'].every(k=>evidence.validation[k]===true)?'review-pending':'rejected';
 }catch(e){evidence.error=['invalid-response','invalid-envelope','provider-http-error','provider-network-error'].includes(e.message)?e.message:'generation-or-validation-failed'; if(e.message==='provider-http-error'&&Number.isInteger(e.status))evidence.httpStatus=e.status;}
 evidence.latencyMs=Date.now()-start;
 return evidence;
}
export function githubModelsRequest(token,fetcher=fetch,signal){
 if(!token)throw new Error('missing-token');
 return async({prompt,model})=>{
  let response; try{response=await fetcher('https://models.github.ai/inference/chat/completions',{method:'POST',redirect:'error',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({model,messages:[{role:'user',content:prompt}]}),signal:signal?AbortSignal.any([signal,AbortSignal.timeout(120000)]):AbortSignal.timeout(120000)});}catch{throw new Error('provider-network-error');}
  if(!response.ok){const e=new Error('provider-http-error');e.status=response.status;throw e;}
  const data=await response.json();
  return {text:data.choices?.[0]?.message?.content,model:data.model,usage:data.usage};
 };
}
