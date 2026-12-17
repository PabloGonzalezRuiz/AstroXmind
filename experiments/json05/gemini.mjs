import {renderLab} from '../../src/lib/semantic-lab.mjs'
import {readFileSync} from 'node:fs'
import {convert} from './convert.mjs'

const common = ['01-Protocolo','02-Contrato','03-Esquema','04-Semantica','05-Ejemplos','06-Comprobacion']
  .map(name => readFileSync(new URL('./documents/'+name+'.txt',import.meta.url),'utf8'))

// Solo servidor. La aplicación no proporciona transporte ni credenciales por defecto.
export async function previewGemini({objective,model,enabled=false,request}){
  if(enabled!==true) throw Error('gemini-disabled')
  if(typeof request!=='function'||!/^gemini-[a-zA-Z0-9._-]+$/.test(model)) throw Error('invalid-config')
  const [header,title,...lines]=objective.trim().split(/\r?\n/)
  const source=lines.join('\n').trim()
  if(header!=='=== 07 · Objetivo ==='||!title?.trim()||!source) throw Error('invalid-objective')
  // El esquema recursivo viaja íntegro en 03. Validación local obligatoria.
  const body={
    contents:[{role:'user',parts:[...common,objective].map(text=>({text}))}],
    generationConfig:{responseMimeType:'application/json',candidateCount:1}
  }
  const reply=await request({model,body})
  const candidate=reply?.candidates?.[0]
  const parts=candidate?.content?.parts
  if(reply?.candidates?.length!==1||candidate?.finishReason!=='STOP'||!Array.isArray(parts)||!parts.length||
     parts.some(p=>typeof p?.text!=='string'||p.thought||p.functionCall)) throw Error('invalid-response')
  const data=JSON.parse(parts.map(p=>p.text).join(''))
  if(data?.estado==='REQUIERE REVISION') throw Error('review-required')
  const pmd=convert(data,[title,source].join('\n'))+'\n'
  const preview=renderLab(pmd,source,title)
  if(preview?.faithful!==true) throw Error('reading-mismatch')
  return {status:'review-pending',pmd,html:preview.html}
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
