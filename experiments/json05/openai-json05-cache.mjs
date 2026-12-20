// Experimental variant; original JSON-05 documents remain unchanged.
// Cache only the six reusable documents, never the varying article.
export function buildCachedJson05Request(documents, {model='gpt-6.1-terra',ttl='30m',maxOutputTokens=8000}={}) {
  if (!Array.isArray(documents)||documents.length!==7 || documents.some((d,i)=>typeof d!=='string'||!d.startsWith('=== 0'+(i+1)+' ·'))) throw Error('Expected the seven ordered JSON-05 documents');
  if (!['30m','12h'].includes(ttl)) throw Error('Invalid cache TTL');
  const schema=JSON.parse(documents[2].slice(documents[2].indexOf('\n')+1));
  const common=documents.slice(0,6).map(text=>({type:'input_text',text}));
  common[5].prompt_cache_breakpoint={mode:'explicit'};
  return {
    model,
    prompt_cache_options:{mode:'explicit',ttl},
    input:[{role:'developer',content:common},{role:'user',content:[{type:'input_text',text:documents[6]}]}],
    text:{format:{type:'json_schema',name:'astroxmind_json05',strict:true,schema}},
    max_output_tokens:maxOutputTokens,
    store:false
  };
}
