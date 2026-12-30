import {createServer} from 'node:http'
import {randomBytes} from 'node:crypto'
import {previewGemini} from './gemini.mjs'

// Servicio efímero para una prueba privada. Solo interfaz de bucle local.
export async function startPilot({model,request,enabled=false}){
  const token=randomBytes(32).toString('hex')
  let used=false
  const server=createServer(async(req,res)=>{
    const send=(code,data)=>{
      res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store'})
      res.end(JSON.stringify(data))
    }
    if(req.headers.authorization!=='Bearer '+token) return send(401,{error:'unauthorized'})
    if(req.method!=='POST'||req.url!=='/api/generar-pmd') return send(404,{error:'route'})
    if(!enabled) return send(503,{error:'disabled'})
    if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||'')) return send(415,{error:'json'})
    let input
    try{
      const chunks=[]
      let size=0
      for await(const chunk of req){
        size+=chunk.length
        if(size>65536) return send(413,{error:'size'})
        chunks.push(chunk)
      }
      input=JSON.parse(Buffer.concat(chunks).toString())
    }catch{return send(400,{error:'json'})}
    const {titulo,cuerpo}=input??{}
    if(typeof titulo!=='string'||!titulo.trim()||/[\r\n]/.test(titulo)||
       typeof cuerpo!=='string'||!cuerpo.trim()) return send(400,{error:'article'})
    if(used) return send(409,{error:'pilot-used'})
    used=true
    const objective='=== 07 · Objetivo ===\n'+titulo.trim()+'\n\n'+cuerpo.trim()+'\n'
    let received=false
    try{
      const proposal=await previewGemini({model,objective,enabled,request:async args=>{
        const reply=await request(args)
        received=true
        return reply
      }})
      send(200,{status:proposal.status,pmd:proposal.pmd})
    }catch(e){
      if(received) return send(422,{error:'review-required'})
      send(502,{error:'provider',http:e.status??null,reason:e.name})
    }
  })
  await new Promise((resolve,reject)=>server.once('error',reject).listen(0,'127.0.0.1',resolve))
  return {url:'http://127.0.0.1:'+server.address().port+'/api/generar-pmd',token,
    close:()=>new Promise(resolve=>server.close(resolve))}
}
