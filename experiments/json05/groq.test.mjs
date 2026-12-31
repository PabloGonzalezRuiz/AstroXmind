import {pilotGroq} from './groq.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8')
for(const id of ['040','099','159']) for(const strict of [false,true]) test('Groq simulado '+id+' strict='+strict,async()=>{
  const objective=read('documents/07-'+id+'.txt')
  const result=await pilotGroq({objective,strict,send:async body=>{
    assert.equal(body.messages[1].content.length,7)
    assert.equal(body.messages[1].content[6].text,objective)
    assert.equal(body.response_format.type,strict?'json_schema':'json_object')
    if(strict) assert.equal(body.response_format.json_schema.schema.$defs.nodo.properties.hijos.items.$ref,'#/$defs/nodo')
    return {choices:[{finish_reason:'stop',message:{content:read('resultados/'+id+'-JSON-05.json')}}]}
  }})
  assert.equal(result.pmd,read('resultados/'+id+'-JSON-05.md'))
})
test('salida truncada',async()=>assert.rejects(pilotGroq({objective:read('documents/07-040.txt'),send:async()=>({choices:[{finish_reason:'length'}]})}),/incomplete/))
test('conserva salida rechazada sin credenciales',async()=>{
  const {groqFailure}=await import('./groq.mjs')
  const s=groqFailure(400,{error:{message:'dummyKey',failed_generation:'{truncado',code:'json_validate_failed'},key:'private'},'dummyKey')
  assert.equal(JSON.parse(s).failed_generation,'{truncado')
  assert.doesNotMatch(s,/dummyKey|private/)
})
