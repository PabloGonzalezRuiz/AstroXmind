import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {reviewSources} from './semantic-review-sources.mjs';
import {inspectProposal} from '../src/lib/semantic-batch-review.mjs';
const root=process.cwd(),dir=resolve(root,'staging/leg-mirror');
const items=await reviewSources(root);
const index=items.map(({provenance})=>provenance);
mkdirSync(dir,{recursive:true});
writeFileSync(resolve(dir,'inventory.json'),JSON.stringify(index,null,2)+'\n');
if(process.argv.includes('--inventory')){console.log('LEG-MIRROR inventory',index.length);process.exit(0);}
const manifest=JSON.parse(readFileSync(resolve(dir,'manifest.json'),'utf8'));
const seen=new Set(),prepared=[];
for(const entry of manifest){
 const item=items.find(i=>i.provenance.path===entry.path);
 if(!item||seen.has(entry.path)||item.provenance.sourceHash!==entry.sourceHash||item.provenance.document!==entry.document)throw Error('Stale, protected or duplicate: '+entry.path);
 seen.add(entry.path);
 if(typeof entry.pmd!=='string')throw Error('Missing PMD');
 const check=await inspectProposal(item.source,entry.pmd,item.provenance);
 if(!['faithful','structure','numbering','header'].every(k=>check[k]))throw Error('Invalid proposal: '+entry.path);
 const target=resolve(dir,'processed',entry.path+'.json');
 prepared.push({target,data:JSON.stringify({provenance:item.provenance,pmd:entry.pmd,review:'draft',checks:{faithful:true,structure:true,numbering:true,header:true}},null,2)+'\n'});
}
for(const {target,data} of prepared){mkdirSync(dirname(target),{recursive:true});if(existsSync(target)&&readFileSync(target,'utf8')!==data)throw Error('Existing mirror differs: '+target);}
for(const {target,data} of prepared)writeFileSync(target,data);
console.log('LEG-MIRROR validated drafts',prepared.length);
