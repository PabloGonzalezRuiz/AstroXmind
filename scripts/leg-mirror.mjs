import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {execFileSync} from 'node:child_process';
import {reviewSources} from './semantic-review-sources.mjs';
import {inspectProposal} from '../src/lib/semantic-batch-review.mjs';
const root=process.cwd(),dir=resolve(root,'staging/leg-mirror');
const items=await reviewSources(root);
const manifest=JSON.parse(readFileSync(resolve(dir,'manifest.json'),'utf8'));
const seen=new Set(),prepared=[];
for(const entry of manifest){
 const item=items.find(i=>i.provenance.path===entry.path);
 if(!item||seen.has(entry.path))throw Error('Protected or duplicate: '+entry.path);
 seen.add(entry.path);
 const blob=execFileSync('git',['hash-object',entry.path],{encoding:'utf8'}).trim();
 if(blob!==entry.blob)throw Error('Stale original: '+entry.path);
 const check=await inspectProposal(item.source,entry.pmd,item.provenance);
 if(!['faithful','structure','numbering','header'].every(k=>check[k]))throw Error('Invalid proposal: '+entry.path);
 const original=readFileSync(entry.path,'utf8');
 const marker='<!-- Pendiente; no equivale a contenido fuera de temario. -->';
 if(original.split(marker).length!==2)throw Error('Missing unique placeholder');
 const mdx=original.replace(/^(---\r?\n[\s\S]*?\r?\n---\r?\n)/,'$1\nimport TreeTable from "../../../../../../examples/astro-component-lab/src/components/TreeTable.astro";\n').replace(marker,'<TreeTable numbering="siblings" profile="study" collapsible="true" numberingLayout="separate">\n\n'+entry.pmd+'\n\n</TreeTable>');
 prepared.push({target:resolve(dir,'processed',entry.path+'x'),data:mdx});
}
for(const {target,data} of prepared)if(existsSync(target)&&readFileSync(target,'utf8')!==data)throw Error('Existing mirror differs: '+target);
writeFileSync(resolve(dir,'inventory.json'),JSON.stringify(items.map(({provenance})=>provenance),null,2)+'\n');
for(const {target,data} of prepared){mkdirSync(dirname(target),{recursive:true});writeFileSync(target,data);}
console.log('LEG-MIRROR inventory',items.length,'validated drafts',prepared.length);
