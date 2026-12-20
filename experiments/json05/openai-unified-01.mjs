// Pure transport contract. No credentials, storage, network or provider calls.
// Reuse this request builder in Actions or an authorized interactive adapter.
export function buildUnifiedJsonRequest(prompt,schema,objective,{model='gpt-6.1-terra',ttl='30m',maxOutputTokens=3800}={}){
 if(typeof prompt!=='string'||!/^# AstroXmind — SEM-JSON-UNIFIED-0[12] /u.test(prompt)||!schema||typeof schema!=='object')throw Error('Invalid unified prompt/schema');
 if(typeof objective!=='string'||!objective.startsWith('=== 07 · Objetivo ===\n'))throw Error('Invalid objective');
 if(!['30m','12h'].includes(ttl)||!Number.isInteger(maxOutputTokens)||maxOutputTokens<1)throw Error('Invalid request settings');
 return {model,prompt_cache_options:{mode:'explicit',ttl},
 input:[{role:'developer',content:[{type:'input_text',text:prompt,prompt_cache_breakpoint:{mode:'explicit'}}]},{role:'user',content:[{type:'input_text',text:objective}]}],
 text:{format:{type:'json_schema',name:'astroxmind_json05',strict:true,schema}},
 max_output_tokens:maxOutputTokens,store:false};
}

const isolated=new Set('a ante bajo cabe con contra de desde durante en entre hacia hasta mediante para por según sin so sobre tras versus vía y e o u ni cada del al'.split(' '));
export function assertNoIsolatedFunctionWords(data){
 function visit(nodes){
  for(const node of nodes){
   const fragment=node.texto.trim().toLocaleLowerCase('es').replace(/^[\p{P}\s]+|[\p{P}\s]+$/gu,'');
   if(node.tipo!=='original'&&isolated.has(fragment))throw Error('Isolated function word: '+node.texto);
   visit(node.hijos);
  }
 }
 visit(data.nodos);
}
