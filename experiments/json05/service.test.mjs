import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {startPilot} from './service.mjs'
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8')
for(const id of ['040','099','159']) test('HTTP '+id,async t=>{
  const objective=read('documents/07-'+id+'.txt')
  const [,titulo,...lines]=objective.split('\n')
  let calls=0
  const api=await startPilot({model:'gemini-mock',enabled:true,request:async({body})=>{
    calls++
    assert.equal(body.contents[0].parts[6].text.trim(),objective.trim())
    return {candidates:[{finishReason:'STOP',content:{parts:[{text:read('resultados/'+id+'-JSON-05.json')}]}}]}
  }})
  t.after(api.close)
  const post=data=>fetch(api.url,{method:'POST',headers:{authorization:'Bearer '+api.token,'content-type':'application/json'},body:JSON.stringify(data)})
  assert.equal((await fetch(api.url)).status,401)
  assert.equal((await post({})).status,400)
  const data={titulo,cuerpo:lines.join('\n')}
  const res=await post(data)
  assert.equal(res.status,200)
  assert.equal((await res.json()).pmd,read('resultados/'+id+'-JSON-05.md'))
  assert.equal((await post(data)).status,409)
  assert.equal(calls,1)
})
