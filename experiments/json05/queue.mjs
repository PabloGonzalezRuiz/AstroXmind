import {createHash,randomUUID} from 'node:crypto'
import {readFileSync,writeFileSync,renameSync,unlinkSync} from 'node:fs'
import {previewGemini} from './gemini.mjs'

const rules=readFileSync(new URL('./SHA256SUMS.txt',import.meta.url),'utf8')
  .split('\n').filter(line=>line.includes('  documents/0')&&!line.includes('  documents/07')).join('\n')
const digest=value=>createHash('sha256').update(value).digest('hex')

function retryDelay(value,now){
  if(!value) return 0
  if(/^\d+$/.test(value)) return Number(value)*1000
  return Math.max(0,(Date.parse(value)||0)-now)
}

// Una sola petición por invocación. El propietario del servidor controla el reloj y el almacenamiento.
export async function step({file,resume=false,items=[],model,request,enabled=false,clock=Date.now,random=Math.random}){
  if(enabled!==true) throw Error('gemini-disabled')
  if(typeof request!=='function'||!/^gemini-[a-zA-Z0-9._-]+$/.test(model)) throw Error('invalid-config')
  const lock=file+'.lock'
  writeFileSync(lock,String(process.pid),{flag:'wx',mode:0o600})
  try{
    let state
    try {state=JSON.parse(readFileSync(file,'utf8'))}
    catch(e){
      if(e.code!=='ENOENT') throw e
      state={model,rules:digest(rules),jobs:{},next:0,failures:0}
    }
    if(state.model!==model||state.rules!==digest(rules)) throw Error('queue-version-mismatch')
    const save=()=>{
      const tmp=file+'.'+randomUUID()
      writeFileSync(tmp,JSON.stringify(state),{flag:'wx',mode:0o600})
      renameSync(tmp,file)
    }
    if(resume===true) delete state.paused
    for(const job of Object.values(state.jobs)){
      if(job.status==='running'){job.status='uncertain';state.paused='check-delivery'}
    }
    for(const objective of items){
      if(typeof objective!=='string') throw Error('invalid-objective')
      const id=digest(JSON.stringify([model,rules,objective]))
      state.jobs[id]??={objective,status:'queued',attempts:0,due:0}
    }
    save()
    const now=clock()
    if(state.paused||state.next>now) return state
    const job=Object.values(state.jobs).filter(j=>j.status==='queued'&&j.due<=now)
      .sort((a,b)=>a.due-b.due)[0]
    if(!job) return state
    job.status='running'
    job.attempts++
    save()
    let received=false
    try{
      const result=await previewGemini({model,objective:job.objective,enabled:true,
        request:async args=>{const reply=await request(args);received=true;return reply}})
      job.status=result.status
      job.pmd=result.pmd
      state.failures=0
    }catch(e){
      const code=e?.status
      job.lastHttp=Number.isInteger(code)?code:null
      if([429,500,502,503,504].includes(code)){
        state.failures++
        const wait=Math.max(retryDelay(e.retryAfter,clock()),
          [30000,120000,600000][Math.min(2,job.attempts-1)]*(1+random()*0.25),
          state.failures>=3?900000:0)
        state.next=job.due=clock()+Math.ceil(wait)
        job.status=job.attempts<4?'queued':'exhausted'
        if(code===429&&!e.retryAfter) state.paused='check-quota'
      }else if(code){
        job.status='rejected'
        if([401,403,404].includes(code)) state.paused='check-config'
      }else{
        job.status=received?'review-required':'uncertain'
        if(!received) state.paused='check-delivery'
      }
    }
    state.next=Math.max(state.next,clock()+10000)
    save()
    return state
  }finally{unlinkSync(lock)}
}
