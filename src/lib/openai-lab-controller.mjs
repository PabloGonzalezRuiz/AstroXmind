import {createOpenAiLabService,makeObjective} from './openai-lab-service.mjs';
export function installOpenAiLab(root,jsonApi,{prompt,schema,fixtures,enabled,dependencies=undefined}){
 const q=s=>root.querySelector('[data-lab-'+s+']'),win=root.ownerDocument.defaultView;
 const title=q('title'),source=q('source'),key=q('openai-key'),consent=q('openai-consent'),generate=q('openai-generate'),cached=q('openai-cache'),status=q('openai-status'),budget=q('openai-budget'),last=q('openai-last'),mode=q('openai-mode');
 const provider=q('openai-provider'),force=q('openai-force');
 const providerName=()=>provider?.value==='gemini'?'Gemini':'OpenAI';
 const usd=n=>(n/1e9).toFixed(4)+' USD';
 let busy=false,service;
 function configure(){
 try{
  service=createOpenAiLabService({... (dependencies??{storage:win.localStorage,locks:win.navigator.locks,crypto:win.crypto,fetchFn:win.fetch.bind(win),prompt,schema,enabled,archives:Object.values(fixtures)}),provider:provider?.value==='gemini'?'gemini':'openai'});
 }catch{service=undefined;status.textContent='Almacenamiento o transporte no disponible.';}}
 configure();
 const refresh=()=>{
  let supported=false,canonical=false,reserve=0;
  try{const objective=makeObjective(title.value,source.value);supported=true;canonical=Object.values(fixtures).some(f=>f.source.trim()===objective.trim());reserve=service.quote(title.value,source.value).reserveNano;}catch{}
  let available=false;
  try{const b=service.budget();available=reserve>0&&b.availableNano>=reserve;budget.textContent='Gasto acumulado estimado: '+usd(b.estimatedTotalNano)+' · Reservado/pendiente: '+usd(b.heldNano)+' · Disponible para este piloto local: '+usd(b.availableNano)+(reserve?' · Reserva preventiva próxima llamada: '+usd(reserve):'');}
  catch{budget.textContent='Registro local no disponible o inválido. Llamadas bloqueadas.';}
  cached.disabled=busy||!supported||!service;
  generate.disabled=busy||!supported||!service||!enabled||!canonical||!consent.checked||!key.value.trim()||!available;
  key.disabled=!enabled||busy;consent.disabled=!enabled||busy;if(provider)provider.disabled=busy;if(force)force.disabled=busy||!enabled;generate.textContent='Generar JSON con '+providerName();
  mode.textContent=enabled?'Modo directo experimental habilitado.':'Modo directo desactivado; caché y conversiones locales disponibles.';
  if(!supported&&!busy)status.textContent='La generación actual admite artículos con apartados consecutivos 1., 2., etc.';
  else if(!canonical&&!busy)status.textContent='Selecciona un literal completo del catálogo para una llamada de pago. La entrada manual sigue disponible para conversiones locales.';
 };
 const clearKey=()=>{key.value='';};
 const same=(t,s)=>title.value===t&&source.value===s;
 const show=(r,t,s)=>{
  if(r.kind==='cache')last.textContent='JSON recuperado sin llamada · coste nuevo 0 USD.';
  else if(r.usage)last.textContent='Última llamada: '+usd(r.usage.costNano)+' · entrada '+r.usage.input+' · caché leída '+r.usage.cached+' · salida '+r.usage.output+'.';
  if(!same(t,s)){status.textContent='La entrada cambió durante la operación. No se aplica la respuesta al artículo actual.';return;}
  if(r.kind==='invalid'){jsonApi.setGenerated(r.raw,false);status.textContent=r.reason;return;}
  jsonApi.setGenerated(r.raw,true);
  status.textContent=r.kind==='cache'?'JSON validado recuperado sin coste.':'JSON de '+providerName()+' recibido y validado.';
 };
 cached.addEventListener('click',async()=>{
  if(busy||!service)return;busy=true;refresh();const t=title.value,s=source.value;
  try{const r=await service.lookup(t,s);if(r)show(r,t,s);else status.textContent='No hay JSON validado para esta entrada y versión.';}
  catch(e){status.textContent=e.message;}finally{busy=false;refresh();}
 });
 generate.addEventListener('click',async()=>{
  if(busy||generate.disabled||!service)return;
  const t=title.value,s=source.value,token=key.value;clearKey();busy=true;refresh();
  status.textContent='Consultando '+providerName()+'… No cierres la página.';
  try{const r=await service.generate({title:t,source:s,key:token,force:force?.checked===true});show(r,t,s);}
  catch(e){status.textContent=e.message;}
  finally{clearKey();if(force)force.checked=false;busy=false;refresh();}
 });
 for(const field of [title,source])field.addEventListener('input',()=>{clearKey();last.textContent='';status.textContent='';refresh();});
 provider?.addEventListener('change',()=>{clearKey();consent.checked=false;if(force)force.checked=false;last.textContent='';status.textContent='';configure();refresh();});
 key.addEventListener('input',refresh);consent.addEventListener('change',()=>{if(!consent.checked)clearKey();refresh();});
 win.addEventListener('pagehide',clearKey);win.addEventListener('storage',e=>{if(e.key?.startsWith('astroxmind:openai-lab:'))refresh();});
 refresh();
}
