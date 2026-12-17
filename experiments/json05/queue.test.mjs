import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,readFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {step} from './queue.mjs'
import {geminiTransport} from './gemini.mjs'
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8')
const article=read('documents/07-159.txt')
const reply={candidates:[{finishReason:'STOP',content:{parts:[{text:read('resultados/159-JSON-05.json')}]}}]}
function setup(t){
  const dir=mkdtempSync(tmpdir()+'/json05-')
  t.after(()=>rmSync(dir,{recursive:true}))
  return {file:dir+'/queue',enabled:true,model:'gemini-mock',clock:()=>0,random:()=>0,items:[article,article],request:async()=>reply}
}
const jobs=s=>Object.values(s.jobs)
const http=(status,delay)=>geminiTransport({apiKey:'mock',fetcher:async()=>new Response('',{status,headers:delay?{'Retry-After':delay}:{}})})
test('503, reinicio, espera global, deduplicación y PMD conservado',async t=>{
  const o=setup(t)
  const a=await step({...o,request:http(503,'90')})
  assert.equal(a.next,90000)
  assert.equal(jobs(a).length,1)
  assert.deepEqual(await step(o),a)
  const b=await step({...o,clock:()=>90000,items:[]})
  assert.equal(jobs(b)[0].pmd,read('resultados/159-JSON-05.md'))
  assert.deepEqual(await step({...o,clock:()=>200000}),b)
})
test('un envío por turno y separación de artículos',async t=>{
  const o=setup(t)
  o.items.push(read('documents/07-040.txt'))
  const a=await step(o)
  assert.deepEqual(jobs(a).map(j=>j.attempts),[1,0])
  assert.deepEqual(await step({...o,clock:()=>9999}),a)
})
test('espera progresiva, pausa de lote y límite',async t=>{
  const o=setup(t)
  let now=0
  for(const wait of [30000,120000,900000,900000]){
    const s=await step({...o,clock:()=>now,request:http(503)})
    assert.equal(s.next-now,wait)
    now=s.next
  }
  assert.equal(jobs(await step({...o,clock:()=>now}))[0].status,'exhausted')
})
for(const [code,paused] of [[401,'check-config'],[403,'check-config'],[429,'check-quota']]){
  test('pausa '+code,async t=>{
    const o=setup(t)
    const s=await step({...o,request:http(code)})
    assert.equal(s.paused,paused)
    assert.deepEqual(await step({...o,clock:()=>9999999}),s)
  })
}
test('sin repetición tras fallo de red o JSON inválido',async t=>{
  for(const [request,status] of [[async()=>{throw Error()},'uncertain'],[async()=>({}),'review-required']]){
    const o=setup(t)
    assert.equal(jobs(await step({...o,request}))[0].status,status)
    assert.equal(jobs(await step({...o,clock:()=>999999}))[0].attempts,1)
  }
})
test('exclusión mutua y desactivación',async t=>{
  const o=setup(t)
  await assert.rejects(step({...o,enabled:false}),/disabled/)
  await step({...o,request:async()=>{await assert.rejects(step(o),/EEXIST/);return reply}})
})
test('reanuda cuota solo tras espera y orden expresa',async t=>{
  const o=setup(t)
  const s=await step({...o,request:http(429)})
  assert.equal(jobs(await step({...o,clock:()=>s.next,resume:true}))[0].status,'review-pending')
})
