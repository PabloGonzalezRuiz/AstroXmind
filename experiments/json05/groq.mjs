import {documents,parseObjective,validateProposal} from './proposal.mjs'
export function groqBody(parts,strict=false){
  if(parts.length!==7||parts.some(({text},i)=>!text.startsWith('=== 0'+(i+1)+' ·'))) throw Error('documents')
  const schema=JSON.parse(parts[2].text.split('\n').slice(1).join('\n'))
  return {
    model:'openai/gpt-oss-120b',
    max_completion_tokens:8192,reasoning_effort:'low',temperature:0.1,
    messages:[
      {role:'system',content:'Procesa los siete bloques en orden según el protocolo 01. Devuelve únicamente el objeto JSON de 02 y 03.'},
      {role:'user',content:parts.map(({text})=>({type:'text',text}))}
    ],
    response_format:strict?{type:'json_schema',json_schema:{name:'astro_json05',strict:true,schema}}:{type:'json_object'}
  }
}

export async function pilotGroq({objective,strict=false,send}){
  const target=parseObjective(objective)
  const reply=await send(groqBody(documents(objective),strict))
  const choice=reply?.choices?.[0]
  if(reply?.choices?.length!==1||choice?.finish_reason!=='stop'||choice.message?.refusal||
     typeof choice.message?.content!=='string') throw Error('groq-incomplete')
  return validateProposal(choice.message.content,target)
}

export function groqFailure(http,data,key){
  const {type,code,message,failed_generation}=data?.error??{}
  const json=JSON.stringify({http,type,code,message,failed_generation},null,2)
  return (key?json.replaceAll(key,'[redacted]'):json).replace(/gsk_[\w-]+/g,'[redacted]')
}
