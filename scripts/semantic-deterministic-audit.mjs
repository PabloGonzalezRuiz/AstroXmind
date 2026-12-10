import {readdirSync,readFileSync} from 'node:fs';
import {generateDeterministic} from '../src/lib/semantic-deterministic.mjs';
import {inspectProposal} from '../src/lib/semantic-batch-review.mjs';
import {canonicalArticleSource,constitutionDir as dir} from './semantic-document-sources.mjs';
import {semanticBody} from '../src/lib/semantic-core.mjs';
const files=readdirSync(dir).filter(x=>/^\d+-articulo-\d+\.mdx$/.test(x)).sort();
const results=[];
for(const file of files){
 const text=readFileSync(dir+'/'+file,'utf8'),n=Number(file.match(/articulo-(\d+)/)[1]),title='Artículo '+n;
 const source=text.match(/^## Texto legal consolidado \(BOE\)\r?\n([\s\S]*?)(?=^## )/m)?.[1]?.trim();
 const reference=text.match(/<TreeTable\b[^>]*>([\s\S]*?)<\/TreeTable>/)?.[1]?.trim();
 const path = dir + '/' + file;
 const canonical = await canonicalArticleSource(process.cwd(), path, text);
 const representation = reference ? semanticBody(reference) : null;
 const approved = representation?.record?.review === 'validated';
 const literal=canonical?.source ?? source?.replace(new RegExp('^'+title+'\\s*\\n\\s*\\n'),'');
 let classification='missing';const versions={};
 if(literal&&reference){try{const check=await inspectProposal(literal,representation.body,{title});classification=check.faithful&&check.structure&&check.numbering&&check.header?'canonical-literal':'not-canonical-literal';}catch{classification='unparseable';}}
 if(literal&&!approved){for(const revision of [1,2,3,4,5]){try{const p=generateDeterministic(literal,title,{revision});const c=await inspectProposal(literal,p.pmd,{title});const v={faithful:c.faithful,structure:c.structure,numbering:c.numbering,header:c.header,rows:p.pmd.split('\n').length};versions['v'+revision]=v;}catch(e){versions['v'+revision]={error:e.message};}}}
 results.push({file,split:n%5===0?'evaluation':'development',classification,...(canonical && { sourceHash: canonical.sourceHash }),...(approved && { generation: 'skipped-validated' }),...versions});
}
console.log(JSON.stringify({count:files.length,results},null,2));
