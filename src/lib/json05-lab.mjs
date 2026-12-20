import {json05ToPmd} from '../../experiments/json05/json05-to-pmd.mjs';
import {assertNoIsolatedFunctionWords} from '../../experiments/json05/openai-unified-01.mjs';
import {renderLab} from './semantic-lab.mjs';
export function installJson05Lab(root,fixtures){
 const q=s=>root.querySelector('[data-lab-'+s+']');
 const win=root.ownerDocument.defaultView;
 const select=q('json-article'),json=q('json'),load=q('json-load'),button=q('json-convert'),status=q('json-status'),source=q('source'),title=q('title'),pmd=q('pmd'),version=q('pmd-version');
 let settingFixture=false, generated=null,blocked=false;
 const fire=(el,event='input')=>el.dispatchEvent(new win.Event(event,{bubbles:true}));
 const clearPmd=()=>{pmd.value='';version.value='';fire(version,'change');fire(pmd);};
 const ready=()=>{button.disabled=blocked||!(title.value.trim()&&source.value.trim()&&json.value.trim());};
 const invalidate=()=>{if(select.value||json.value||['JSON-05','UNIFIED-02'].includes(version.value)){clearPmd();status.textContent='Valida el JSON para esta entrada.';}ready();};
 select.addEventListener('change',()=>{
  const f=fixtures[select.value];
  generated=null;blocked=false;json.value='';clearPmd();load.disabled=!f?.json;
  if(f){
   const [header,t,...body]=f.source.replace(/\r\n/g,'\n').trim().split('\n');
   if(header!=='=== 07 · Objetivo ===')throw Error('Invalid fixture header');
   settingFixture=true;
   try{title.value=t;source.value=body.join('\n').trim();fire(title);fire(source);}finally{settingFixture=false;}
  }
  status.textContent=f?'Literal cargado. Puedes generar, recuperar o pegar el JSON.':'';ready();
 });
 load.addEventListener('click',()=>{
  const f=fixtures[select.value];if(!f?.json)return;
  generated=null;blocked=false;json.value=f.json;invalidate();status.textContent=f.label+' · pendiente de validación.';
 });
 json.addEventListener('input',()=>{generated=null;blocked=false;invalidate();});
 for(const field of [source,title])field.addEventListener('input',()=>{
  if(settingFixture)return;
  const hadJson=Boolean(json.value||generated||blocked||['JSON-05','UNIFIED-02'].includes(version.value));
  generated=null;blocked=false;json.value='';
  if(select.value){select.value='';load.disabled=true;}
  if(hadJson){clearPmd();status.textContent='Entrada modificada: JSON anterior descartado.';}
  ready();
 });
 button.addEventListener('click',()=>{
  if(blocked)return;
  clearPmd();
  try{
   const r=json05ToPmd(json.value,title.value.trim()+'\n'+source.value.trim());
   if(!r.sourceVerified||!renderLab(r.pmd,source.value,title.value.trim()).faithful)throw Error('El literal de TreeTable no coincide');
   const fixture=fixtures[select.value];
   const provenance=generated?.raw===json.value?'UNIFIED-02':fixture?.json===json.value?(fixture.version??'JSON-05'):'JSON-05';
   if(provenance==='UNIFIED-02')assertNoIsolatedFunctionWords(JSON.parse(json.value));
   pmd.value=r.pmd;version.value=provenance;fire(version,'change');fire(pmd);
   status.textContent='JSON validado y PMD convertido sin IA. Literal verificado.';
  }catch(e){status.textContent='Conversión bloqueada: '+e.message;}
  ready();
 });
 ready();
 return {setGenerated(raw,valid=true){json.value=raw;generated=valid?{raw}:null;blocked=!valid;clearPmd();status.textContent=valid?'JSON UNIFIED-02 recibido y verificado. Puedes convertirlo a PMD.':'Respuesta rechazada. JSON conservado para diagnóstico; conversión bloqueada.';ready();}};
}
