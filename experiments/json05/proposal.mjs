import {renderLab} from '../../src/lib/semantic-lab.mjs'
import {readFileSync} from 'node:fs'
import {convert} from './convert.mjs'

const common = ['01-Protocolo','02-Contrato','03-Esquema','04-Semantica','05-Ejemplos','06-Comprobacion']
  .map(name => readFileSync(new URL('./documents/'+name+'.txt',import.meta.url),'utf8'))

export function documents(objective){
  return [...common,objective].map(text=>({text}))
}
export function parseObjective(objective){
  const [header,title,...lines]=objective.trim().split(/\r?\n/)
  const source=lines.join('\n').trim()
  if(header!=='=== 07 · Objetivo ==='||!title?.trim()||!source) throw Error('invalid-objective')
  return {title,source}
}
export function validateProposal(text,{title,source}){
  const data=JSON.parse(text)
  if(data?.estado==='REQUIERE REVISION') throw Error('review-required')
  const pmd=convert(data,[title,source].join('\n'))+'\n'
  const preview=renderLab(pmd,source,title)
  if(preview?.faithful!==true) throw Error('reading-mismatch')
  return {status:'review-pending',pmd,html:preview.html}
}

