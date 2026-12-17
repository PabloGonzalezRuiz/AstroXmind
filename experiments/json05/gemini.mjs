import {documents,parseObjective,validateProposal} from './proposal.mjs'
// Solo servidor. La aplicación no proporciona transporte ni credenciales por defecto.
export async function previewGemini({objective,model,enabled=false,request}){
  if(enabled!==true) throw Error('gemini-disabled')
  if(typeof request!=='function'||!/^gemini-[a-zA-Z0-9._-]+$/.test(model)) throw Error('invalid-config')
  const target=parseObjective(objective)
  // El esquema recursivo viaja íntegro en 03. Validación local obligatoria.
  const body={
    contents:[{role:'user',parts:documents(objective)}],
    generationConfig:{responseMimeType:'application/json',candidateCount:1}
  }
  const reply=await request({model,body})
  const candidate=reply?.candidates?.[0]
  const parts=candidate?.content?.parts
  if(reply?.candidates?.length!==1||candidate?.finishReason!=='STOP'||!Array.isArray(parts)||!parts.length||
     parts.some(p=>typeof p?.text!=='string'||p.thought||p.functionCall)) throw Error('invalid-response')
  return validateProposal(parts.map(p=>p.text).join(''),target)
}

// El servidor debe aportar la clave y el transporte. No se leen variables de entorno.
export function geminiTransport({apiKey,fetcher}){
  return async ({model,body})=>{
    if(!apiKey||typeof fetcher!=='function'||!/^gemini-[a-zA-Z0-9._-]+$/.test(model)) throw Error('invalid-config')
    const url='https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent'
    const result=await fetcher(url,{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(120000),
      headers:{'Content-Type':'application/json','x-goog-api-key':apiKey},
      body:JSON.stringify(body)
    })
    if(!result.ok) {
      const error = Error('provider-http-error')
      error.status = result.status
      error.retryAfter = result.headers?.get?.('retry-after')
      throw error
    }
    return result.json()
  }
}
