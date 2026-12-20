import {json05ToPmd} from '../../experiments/json05/json05-to-pmd.mjs';
import {renderLab} from './semantic-lab.mjs';
export function installJson05Lab(root,fixtures){
 const q=s=>root.querySelector('[data-lab-'+s+']');
 const win=root.ownerDocument.defaultView;
 const select=q('json-article'),json=q('json'),load=q('json-load'),button=q('json-convert'),status=q('json-status'),source=q('source'),title=q('title'),pmd=q('pmd'),version=q('pmd-version');
 let settingFixture=false;
 const fire=(el,event='input')=>el.dispatchEvent(new win.Event(event,{bubbles:true}));
 const clearPmd=()=>{pmd.value='';version.value='';fire(version,'change');fire(pmd);};
 const ready=()=>{button.disabled=!(title.value.trim()&&source.value.trim()&&json.value.trim());};
 const invalidate=()=>{if(select.value||json.value||['JSON-05','UNIFIED-02'].includes(version.value)){clearPmd();status.textContent='Valida el JSON para esta entrada.';}ready();};
 select.addEventListener('change',()=>{
  const f=fixtures[select.value];
  json.value='';clearPmd();load.disabled=!f;
  if(f){
   const [header,t,...body]=f.source.replace(/\r\n/g,'\n').trim().split('\n');
   if(header!=='=== 07 · Objetivo ===')throw Error('Invalid fixture header');
   settingFixture=true;
   try{title.value=t;source.value=body.join('\n').trim();fire(title);fire(source);}finally{settingFixture=false;}
  }
  status.textContent=f?'Literal cargado. Puedes cargar o pegar el JSON.':'';ready();
 });
 load.addEventListener('click',()=>{
  const f=fixtures[select.value];if(!f)return;
  json.value=f.json;invalidate();status.textContent=f.label+' · pendiente de validación.';
 });
 json.addEventListener('input',invalidate);
 for(const field of [source,title])field.addEventListener('input',()=>{
  if(settingFixture)return;
  if(select.value){select.value='';load.disabled=true;}
  invalidate();
 });
 button.addEventListener('click',()=>{
  clearPmd();
  try{
   const r=json05ToPmd(json.value,title.value.trim()+'\n'+source.value.trim());
   if(!r.sourceVerified||!renderLab(r.pmd,source.value,title.value.trim()).faithful)throw Error('El literal de TreeTable no coincide');
   const fixture=fixtures[select.value];
   pmd.value=r.pmd;version.value=fixture?.json===json.value?(fixture.version??'JSON-05'):'JSON-05';fire(version,'change');fire(pmd);
   status.textContent='JSON validado y PMD convertido sin IA. Literal verificado.';
  }catch(e){status.textContent='Conversión bloqueada: '+e.message;}
  ready();
 });
 ready();
}
