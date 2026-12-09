import {readToken} from './github-connection.mjs';
import {generateSemantic,githubModelsRequest} from './semantic-agent.mjs';
export function installInteractiveAgent(root,items){
 const q=s=>root.querySelector(s),win=root.ownerDocument.defaultView;
 const select=q('[data-review-source]'),pmd=q('[data-lab-pmd]'),model=q('[data-agent-model]'),generate=q('[data-agent-generate]'),cancel=q('[data-agent-cancel]'),status=q('[data-agent-status]');
 let active=null;
 cancel.addEventListener('click',()=>{active?.abort();status.textContent='Cancelando…';});
 generate.addEventListener('click',async()=>{
  if(active)return;
  const item=items.find(x=>x.provenance.document===select.value);
  if(!item)return;
  let token;try{token=readToken(win);}catch{status.textContent='No se puede acceder al almacenamiento local.';return;}
  if(!token){status.textContent='Configura primero el token en la conexión GitHub de AstroXmind.';return;}
  if(!model.value.trim()){status.textContent='Introduce un modelo.';return;}
  if(pmd.value.trim()&&!win.confirm('¿Sustituir la propuesta actual si se obtiene otra?'))return;
  const controller=new AbortController();active=controller;
  generate.disabled=select.disabled=model.disabled=pmd.disabled=true;cancel.disabled=false;
  status.textContent='Generando con GitHub Models…';
  try{
   const result=await generateSemantic({rules:root.dataset.promptTemplate,item,model:model.value.trim(),provider:'github-models',request:githubModelsRequest(token,win.fetch.bind(win),controller.signal)});
   if(controller.signal.aborted){status.textContent='Generación cancelada.';return;}
   if(result.pmd){pmd.value=result.pmd;pmd.dispatchEvent(new win.Event('input'));}
   status.textContent=result.status+' · '+result.latencyMs+' ms'+(result.httpStatus?' · HTTP '+result.httpStatus:'')+(result.error?' · '+result.error:'')+(result.usage?' · tokens: '+(result.usage.total_tokens??'no disponible'):'');
  }catch{status.textContent='No se pudo completar la generación.';}
  finally{active=null;generate.disabled=select.disabled=model.disabled=pmd.disabled=false;cancel.disabled=true;}
 });
}
