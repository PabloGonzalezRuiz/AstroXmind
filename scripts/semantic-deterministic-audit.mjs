import {readdirSync,readFileSync} from 'node:fs';
import {generateDeterministic} from '../src/lib/semantic-deterministic.mjs';
import {inspectProposal} from '../src/lib/semantic-batch-review.mjs';
const dir='src/content/docs/fuentes/legislacion/000_constitucion-1978';
const files=readdirSync(dir).filter(x=>/^\d+-articulo-\d+\.mdx$/.test(x)).sort();
const results=[];
for(const file of files){
 const text=readFileSync(dir+'/'+file,'utf8'),n=Number(file.match(/articulo-(\d+)/)[1]),title='Artículo '+n;
 const source=text.match(/^## Texto legal consolidado \(BOE\)\r?\n([\s\S]*?)(?=^## )/m)?.[1]?.trim();
 const reference=text.match(/<TreeTable\b[^>]*>([\s\S]*?)<\/TreeTable>/)?.[1]?.trim();
 const literal=source?.replace(new RegExp('^'+title+'\\s*\\n\\s*\\n'),'');
 let classification='missing',v1=null,v2=null;
 if(literal&&reference){try{const check=await inspectProposal(literal,reference,{title});classification=check.faithful&&check.structure&&check.numbering&&check.header?'canonical-literal':'not-canonical-literal';}catch{classification='unparseable';}}
 if(literal){for(const revision of [1,2]){try{const p=generateDeterministic(literal,title,{revision});const c=await inspectProposal(literal,p.pmd,{title});const v={faithful:c.faithful,structure:c.structure,numbering:c.numbering,header:c.header,rows:p.pmd.split('\n').length};if(revision===1)v1=v;else v2=v;}catch(e){if(revision===1)v1={error:e.message};else v2={error:e.message};}}}
 results.push({file,split:n%5===0?'evaluation':'development',classification,v1,v2});
}
console.log(JSON.stringify({count:files.length,results},null,2));
