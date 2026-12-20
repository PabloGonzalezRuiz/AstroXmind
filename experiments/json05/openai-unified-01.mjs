// Pure transport contract. No credentials, storage, network or provider calls.
// Reuse this request builder in Actions or an authorized interactive adapter.
export function buildUnifiedJsonRequest(prompt,schema,objective,{model='gpt-6.1-terra',ttl='30m',maxOutputTokens=3800}={}){
 if(typeof prompt!=='string'||!prompt.startsWith('# AstroXmind — SEM-JSON-UNIFIED-01')||!schema||typeof schema!=='object')throw Error('Invalid unified prompt/schema');
 if(typeof objective!=='string'||!objective.startsWith('=== 07 · Objetivo ===\n'))throw Error('Invalid objective');
 if(!['30m','12h'].includes(ttl)||!Number.isInteger(maxOutputTokens)||maxOutputTokens<1)throw Error('Invalid request settings');
 return {model,prompt_cache_options:{mode:'explicit',ttl},
 input:[{role:'developer',content:[{type:'input_text',text:prompt,prompt_cache_breakpoint:{mode:'explicit'}}]},{role:'user',content:[{type:'input_text',text:objective}]}],
 text:{format:{type:'json_schema',name:'astroxmind_json05',strict:true,schema}},
 max_output_tokens:maxOutputTokens,store:false};
}
