import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {previewGemini} from './gemini.mjs'
const read=path=>readFileSync(new URL(path,import.meta.url),'utf8')
const response=text=>({candidates:[{finishReason:'STOP',content:{parts:[{text}]}}]})
const options={model:'gemini-mock',enabled:true,objective:read('documents/07-040.txt')}
for(const id of ['040','099','159']) for(const version of ['05','04-Control']){
  const path='resultados/'+id+'-JSON-'+version
  test(path,async()=>{
    const objective=read('documents/07-'+id+'.txt')
    let calls=0
    const request=async({body})=>{
      calls++
      assert.equal(body.contents.length,1)
      const parts=body.contents[0].parts
      assert.equal(parts.length,7)
      parts.forEach(({text},i)=>assert.ok(text.startsWith('=== 0'+(i+1)+' ·')))
      assert.equal(parts[6].text,objective)
      return response(read(path+'.json'))
    }
    const result=await previewGemini({...options,objective,request})
    assert.equal(calls,1)
    assert.equal(result.pmd,read(path+'.md'))
  })
}
test('desactivado por defecto',async()=>{
  await assert.rejects(previewGemini({request:assert.fail}),/gemini-disabled/)
})
test('rechaza revisión, truncamiento, cambio literal',async()=>{
  const text=read('resultados/040-JSON-05.json')
  const changed=JSON.parse(text)
  changed.nodos[0].hijos[0].texto='Cambio'
  for(const reply of [response('{"estado":"REQUIERE REVISION"}'),response('{'),response(JSON.stringify(changed)),{candidates:[]}]){
    await assert.rejects(previewGemini({...options,request:async()=>reply}))
  }
})
test('transporte simulado de servidor',async()=>{
  const {geminiTransport}=await import('./gemini.mjs')
  const request=geminiTransport({apiKey:'mock-only',fetcher:async(url,init)=>{
    assert.ok(url.endsWith('/gemini-mock:generateContent'))
    assert.equal(init.headers['x-goog-api-key'],'mock-only')
    assert.equal(JSON.parse(init.body).contents[0].parts.length,7)
    return Response.json(response(read('resultados/040-JSON-05.json')))
  }})
  assert.equal((await previewGemini({...options,request})).status,'review-pending')
})
