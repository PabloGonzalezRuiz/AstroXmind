import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {buildSemanticPrompt} from '../../../src/lib/semantic-prompt.mjs';

export const hash=s=>createHash('sha256').update(s).digest('hex');
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const locked=JSON.parse(read('../inputs.json'));
const rules=read('../../../docs/semantic-prompt-05.md');
const annex=read('../candidate-v1.md');
assert.equal(hash(rules),locked.rulesHash);
assert.equal(hash(annex),locked.annexHash);
export const cases=JSON.parse(read('sources.json')).map(c=>{
  const source=read(c.file);
  assert.equal(hash(source),c.sha256);
  assert.equal(Buffer.byteLength(source),c.bytes);
  assert.doesNotMatch(source,/\[|\]|[<>{}`]|^\s*[-#]|\*\*|ax-semantic|(?:role|numbering|readable)=/mi);
  return {...c,source};
});
export function verify(c,variant,packet){
  assert.ok(['05','05-E1'].includes(variant));
  const prefix=variant==='05'?rules:rules+'\n'+annex;
  const target='\n\n## OBJETIVO (único texto que debes transformar)\nProcedencia: '+
    JSON.stringify({title:c.title})+'\nTítulo del objetivo: '+c.title+'\nTexto literal objetivo:\n'+c.source;
  assert.ok(packet===prefix+target,'unexpected data or variant');
  assert.equal(packet.split(c.source).length,2);
  for(const other of cases)if(other.id!==c.id)assert.ok(!packet.includes(other.source));
}
export function assemble(c,variant){
  const text=buildSemanticPrompt(variant==='05'?rules:rules+'\n'+annex,
    {source:c.source,provenance:{title:c.title}},{explicitHeading:false});
  verify(c,variant,text);
  return text;
}
if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url){
  const packets=[];
  for(const c of cases)for(const variant of ['05','05-E1']){
    const text=assemble(c,variant);
    const file=c.id+'-'+variant+'.txt';
    if(process.argv[2])writeFileSync(join(process.argv[2],file),text,{flag:'wx'});
    packets.push({id:c.id,version:c.version,variant,file,sourceHash:c.sha256,packetHash:hash(text)});
  }
  assert.equal(new Set(packets.map(p=>p.packetHash)).size,4);
  console.log(JSON.stringify({rulesHash:hash(rules),annexHash:hash(annex),packets},null,2));
}
