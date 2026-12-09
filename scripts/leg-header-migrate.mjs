import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {execFileSync} from 'node:child_process';
import {reviewSources} from './semantic-review-sources.mjs';
const base='54a602a5a44d5c63d05933e8b30fb2974cf824e9';
const root=process.cwd();
const git=(...args)=>execFileSync('git',args,{cwd:root});
const apply=process.argv.includes('--apply');
const candidates=await reviewSources(root);
const plan=[];
for(const {source,provenance:{path,title}} of candidates){
 const before=git('show',base+':'+path);
 const original=before.toString('utf8');
 if(!Buffer.from(original).equals(before))throw Error('Non UTF-8: '+path);
 const matches=[...original.matchAll(/^## Texto legal consolidado \(BOE\)(\r?\n)\1/gm)];
 if(matches.length!==1)throw Error('Ambiguous section: '+path);
 const m=matches[0],at=m.index+m[0].length;
 const header=title+m[1]+m[1];
 if(original.slice(at).startsWith(header))throw Error('Baseline already has header: '+path);
 const expected=original.slice(0,at)+header+original.slice(at);
 const current=readFileSync(resolve(root,path));
 if(!current.equals(before)&&!current.equals(Buffer.from(expected)))throw Error('Unexpected change: '+path);
 const literal=original.slice(at).split(/^## /m)[0].trim();
 if(source!==literal)throw Error('Literal mismatch: '+path);
 plan.push({path,expected,changed:current.equals(before)});
}
console.log(JSON.stringify({eligible:plan.length,pending:plan.filter(x=>x.changed).length,paths:plan.map(({path,changed})=>({path,changed}))},null,2));
if(apply)for(const p of plan)if(p.changed)writeFileSync(resolve(root,p.path),p.expected);
