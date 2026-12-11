import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

// Read-only, deterministic context. Never executes project tasks or claims test success.
export function collectContext({git,read,base='HEAD^',checkpoint='docs/dev-checkpoint.json'}){
 if(!/^(?:HEAD\^|[a-f0-9]{40})$/.test(base))throw Error('Invalid base; use HEAD^ or a full commit SHA');
 const sha=git(['rev-parse','HEAD']).trim();
 const branch=git(['rev-parse','--abbrev-ref','HEAD']).trim();
 const files=git(['diff','--name-only','--no-renames','-z',base,'HEAD','--']).split('\0').filter(Boolean).sort();
 const dirty=git(['status','--porcelain=v1','-z']).length>0;
 let plan;
 try{plan=JSON.parse(read(checkpoint));}catch(e){if(e.code!=='ENOENT')throw e;}
 const current=plan?.sha===sha;
 const tests=new Set(files.filter(p=>/^tests\/[\w.-]+\.test\.mjs$/.test(p)));
 const evidence=[];
 for(const file of files.filter(p=>/^docs\/observability\/evidence\/[\w-]+\.json$/.test(p))){
  try{const entry=JSON.parse(read(file));for(const t of entry.tests??[])if(/^tests\/[\w.-]+\.test\.mjs$/.test(t))tests.add(t);evidence.push(file);}catch(e){if(e.code!=='ENOENT')throw e;}
 }
 return {branch,sha,base,dirty,objective:plan?.objective??null,next:plan?.next??null,checkpointState:!plan?'missing':current?'matching':'stale',changedFiles:files,tests:[...tests].sort(),evidence,results:current?plan.results??[]:[],validation:'Recorded results only; OBS-GATE and required CI remain mandatory'};
}
export function localContext(base){
 const git=args=>execFileSync('git',args,{encoding:'utf8',maxBuffer:8*1024*1024});
 return collectContext({git,read:p=>readFileSync(p,'utf8'),base});
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 try{console.log(JSON.stringify(localContext(process.argv[2]??'HEAD^'),null,2));}catch(e){console.error('[DEV-CONTEXT]',e.message);process.exitCode=1;}
}
