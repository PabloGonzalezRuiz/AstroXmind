import {readFileSync,writeFileSync} from 'node:fs'
import {pilotGroq,groqFailure} from './groq.mjs'
const [id,...flags]=process.argv.slice(2)
if(!['040','099','159'].includes(id)||flags.some(f=>!['--strict','--send'].includes(f))) throw Error('040 | 099 | 159 [--strict] [--send]')
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8')
const live=flags.includes('--send')
const result=await pilotGroq({objective:read('documents/07-'+id+'.txt'),strict:flags.includes('--strict'),send:async body=>{
  console.error(live?'GROQ API':'SIMULACIÓN LOCAL',body.model,body.response_format.type,body.messages[1].content.length)
  if(!live) return {choices:[{finish_reason:'stop',message:{content:read('resultados/'+id+'-JSON-05.json')}}]}
  const key=process.env.GROQ_API_KEY
  if(!key) throw Error('missing GROQ_API_KEY')
  const response=await fetch('https://api.groq.com/openai/v1/chat/completions',{
    method:'POST',redirect:'error',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
    body:JSON.stringify(body),signal:AbortSignal.timeout(240000)
  })
  if(!response.ok){
    const data=await response.json().catch(()=>({}))
    const diagnostic=groqFailure(response.status,data,key)
    const filename='groq-'+id+'-'+Date.now()+'.error.json'
    writeFileSync(filename,diagnostic,{mode:0o600,flag:'wx'})
    throw Error('Groq HTTP '+response.status+' · '+filename)
  }
  const reply=await response.json()
  const reason=reply.choices?.[0]?.finish_reason
  const usage=reply.usage
  console.error(JSON.stringify({http:response.status,finish_reason:["length","stop","content_filter","tool_calls"].includes(reason)?reason:"other",input:usage?.prompt_tokens,output:usage?.completion_tokens,reasoning:usage?.completion_tokens_details?.reasoning_tokens}))
  return reply
}})
process.stdout.write(result.pmd)
