import {createHash} from 'node:crypto';
import {buildSemanticPrompt} from './semantic-prompt.mjs';
import {inspectProposal} from './semantic-batch-review.mjs';
export async function generateSemantic({rules,item,model,provider,request}){
 const prompt=buildSemanticPrompt(rules,item), start=Date.now();
 const evidence={schema:1,provider,model,provenance:item.provenance,prompt,promptHash:createHash('sha256').update(prompt).digest('hex'),rulesHash:createHash('sha256').update(rules).digest('hex'),status:'error'};
 try{
  const result=await request({prompt,model});
  evidence.response=result.text; evidence.actualModel=result.model??null; evidence.usage=result.usage??null;
  if(typeof result.text!=='string')throw new Error('invalid-response');
  const match=/^\s*```(?:markdown|md|pmd)?\s*\n([\s\S]+?)\n```\s*$/i.exec(result.text);
  if(!match)throw new Error('invalid-envelope');
  evidence.pmd=match[1];
  evidence.validation=await inspectProposal(item.source,evidence.pmd,item.provenance);
  evidence.status=['structure','faithful','numbering','header'].every(k=>evidence.validation[k]===true)?'review-pending':'rejected';
 }catch(e){evidence.error=['invalid-response','invalid-envelope'].includes(e.message)?e.message:'generation-or-validation-failed';}
 evidence.latencyMs=Date.now()-start;
 return evidence;
}
export function githubModelsRequest(token,fetcher=fetch){
 if(!token)throw new Error('missing-token');
 return async({prompt,model})=>{
  const response=await fetcher('https://models.github.ai/inference/chat/completions',{method:'POST',redirect:'error',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({model,messages:[{role:'user',content:prompt}]}),signal:AbortSignal.timeout(120000)});
  if(!response.ok)throw new Error('provider-http-error');
  const data=await response.json();
  return {text:data.choices?.[0]?.message?.content,model:data.model,usage:data.usage};
 };
}
