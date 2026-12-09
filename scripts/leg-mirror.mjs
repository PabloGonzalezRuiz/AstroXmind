import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {resolve,dirname,relative} from 'node:path';
import {execFileSync} from 'node:child_process';
import {reviewSources} from './semantic-review-sources.mjs';
import {inspectProposal} from '../src/lib/semantic-batch-review.mjs';
const root=process.cwd(),dir=resolve(root,'staging/leg-mirror');
const items=await reviewSources(root);
const manifest=JSON.parse(readFileSync(resolve(dir,'manifest.json'),'utf8'));
const candidates=JSON.parse(readFileSync(resolve(dir,'candidates.json'),'utf8'));
if(manifest.length!==candidates.length||candidates.some(c=>!manifest.some(e=>e.path===c.path&&e.blob===c.sha)))throw Error('Incomplete inventory');
const seen=new Set(),prepared=[];
const legal=text=>text.match(/^## Texto legal consolidado \(BOE\)\r?\n[\s\S]*?(?=^## )/m)?.[0];
const front=text=>text.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n/)?.[0];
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
 if(!front(original)||!legal(original)||existsSync(entry.path+'x'))throw Error('Invalid original or destination collision');
 const mdx=original.replace(/^(---\r?\n[\s\S]*?\r?\n---\r?\n)/,'$1\nimport TreeTable from "../../../../../../examples/astro-component-lab/src/components/TreeTable.astro";\n').replace('title: "⚪ Artículo','title: "🟡 Artículo').replace('⚪ **Sin elaboración detectada.** Texto normativo; no indica exclusión del programa.','🟡 **Elaboración generada · pendiente de revisión humana.**').replace(marker,'<TreeTable numbering="siblings" profile="study" collapsible="true" numberingLayout="separate">\n\n'+entry.pmd+'\n\n</TreeTable>');
 if(legal(mdx)!==legal(original)||front(mdx)!==front(original).replace('title: "⚪ Artículo','title: "🟡 Artículo'))throw Error('Metadata or literal changed');
 const component=resolve(dirname(entry.path),'../../../../../../examples/astro-component-lab/src/components/TreeTable.astro');
 if(!existsSync(component))throw Error('Missing TreeTable import');
 if(mdx.includes('Sin elaboración detectada')||mdx===original)throw Error('Stale status');
 prepared.push({source:entry.path,blob:entry.blob,target:resolve(dir,'processed',entry.path+'x'),data:mdx});
}
for(const {target,data} of prepared)if(existsSync(target)&&readFileSync(target,'utf8')!==data)throw Error('Existing mirror differs: '+target);
writeFileSync(resolve(dir,'inventory.json'),JSON.stringify(items.map(({provenance})=>provenance),null,2)+'\n');
for(const {target,data} of prepared){mkdirSync(dirname(target),{recursive:true});writeFileSync(target,data);}
console.log('LEG-MIRROR inventory',items.length,'validated drafts',prepared.length);

writeFileSync(resolve(dir,'plan.json'),JSON.stringify(prepared.map(p=>({source:p.source,blob:p.blob,target:p.source+'x',mirror:relative(root,p.target)})),null,2)+'\n');
