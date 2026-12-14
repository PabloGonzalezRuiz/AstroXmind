import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
import {buildSemanticPrompt} from '../../src/lib/semantic-prompt.mjs';

const read=path=>readFileSync(path,'utf8');
const sha=value=>createHash('sha256').update(value).digest('hex');
const rules=read('docs/semantic-prompt-05.md');
const annex=read('experiments/phase1/candidate-v1.md');
const catalog=JSON.parse(read('docs/constitucion-fuente-manifest.json'));
const inventory=JSON.parse(read('experiments/phase1/inventory.json'));
if(sha(rules)!==inventory.prompt05[1])throw Error('05 changed');
const make=(text,title,source)=>buildSemanticPrompt(text,{source,provenance:{title}},{explicitHeading:false});
const probe=['Prueba','Texto de control.'];
const assembly={};
for(const name of ['semantic-prompt','semantic-prompt-05']){
  const text=read('docs/'+name+'.md');
  const packet=make(text,...probe);
  if(packet!==text+'\n\n## OBJETIVO (único texto que debes transformar)\nProcedencia: {"title":"Prueba"}\nTítulo del objetivo: Prueba\nTexto literal objetivo:\nTexto de control.')throw Error('assembly drift');
  assembly[name]=sha(packet);
}
const records=[];
function prepare(n,kind){
  const suffix=String(n).padStart(3,'0');
  const matches=catalog.filter(x=>x.id.endsWith('.Articulo'+suffix));
  if(matches.length!==1)throw Error('identity');
  const [{id,slug,source_id,source_version}]=matches;
  const path='src/content/docs/'+slug+'.mdx';
  const title='Artículo '+n;
  // Only the explicit BOE section is used. Never extract PMD or decode metadata.
  const text=read(path).split(/^## Elaboración de estudio/m,1)[0];
  const sections=[...text.matchAll(/^## Texto legal consolidado \(BOE\)\r?\n([\s\S]*?)(?=^## |(?![\s\S]))/gm)];
  if(sections.length!==1)return false;
  const body=sections[0][1].trim();
  const source=body.replace(/^Artículo \d+\r?\n\r?\n/,'');
  if(!source || (body!==source&&!body.startsWith(title+'\n\n')) || /[<>{}]|ax-semantic|role=/.test(source))return false;
  const packet=make(rules,title,source);
  const extended=make(rules+'\n'+annex,title,source);
  records.push({kind,id,path,source_id,source_version,sourceHash:sha(source),packet05:sha(packet),packetE1:sha(extended)});
  if(process.argv[2] && kind==='provisional'){
    writeFileSync(join(process.argv[2],suffix+'-05.txt'),packet,{flag:'wx'});
    writeFileSync(join(process.argv[2],suffix+'-E1.txt'),extended,{flag:'wx'});
  }
  return true;
}
for(const n of [13,40,159,157])if(!prepare(n,n===157?'baseline':'development'))throw Error('source '+n);
const excluded=new Set([1,2,3,4,5,6,7,8,9,11,13,14,40,55,56,69,76,148,149,151,155,156,157,159,162,169]);
const pool=Array.from({length:169},(_,i)=>i+1).filter(n=>!excluded.has(n));
pool.sort((a,b)=>sha('05:'+a).localeCompare(sha('05:'+b)));
for(const n of pool)if(prepare(n,'provisional')&&records.length===6)break;
if(records.length!==6)throw Error('insufficient inputs');
console.log(JSON.stringify({assembly,rulesHash:sha(rules),annexHash:sha(annex),records},null,2));
