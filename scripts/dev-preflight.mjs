import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {collectContext} from './dev-context.mjs';
import {functional,editorialChange,validateGate} from './obs-gate.mjs';

// Read-only advisory analysis of the committed diff. Reuse the canonical gate.
export function preflight({git,read,exists,readBefore,base='HEAD^'}){
 const context=collectContext({git,read,base});
 const changed=context.changedFiles;
 const required=changed.filter(p=>functional(p)&&!(exists(p)&&p.endsWith('.mdx')&&editorialChange(p,readBefore(p),read(p))));
 const gate=validateGate(changed,read,exists,readBefore);
 const tests=[...new Set([...context.tests,...gate.tests])].sort();
 const warnings=[];
 if(context.dirty)warnings.push('Working tree dirty: committed diff only; run after committing or inspect uncommitted changes separately.');
 if(context.checkpointState!=='matching')warnings.push('No verified checkpoint for this SHA.');
 return {sha:context.sha,branch:context.branch,base,dirty:context.dirty,changedFiles:changed,functionalFiles:required,evidence:context.evidence,errors:gate.errors,missingEvidence:gate.errors.filter(e=>e.startsWith('Sin evidencia OBS: ')).map(e=>e.slice('Sin evidencia OBS: '.length)),candidateTests:tests,gateTests:gate.tests,warnings,status:gate.errors.length?'blocked':context.dirty?'inconclusive':'advisory-ok',requiredNext:'Run OBS-GATE and required CI; this report does not execute tests or semantic integrity checks.'};
}
export function localPreflight(base='HEAD^'){
 const git=args=>execFileSync('git',args,{encoding:'utf8',maxBuffer:8*1024*1024,stdio:['ignore','pipe','pipe']});
 // All content used for diff analysis comes from immutable commits, not the working tree.
 const head=git(['rev-parse','HEAD']).trim();
 const read=p=>{try{return git(['show',head+':'+p]);}catch(e){if(e.status===128){const error=Error('Missing committed file: '+p);error.code='ENOENT';throw error;}throw e;}};
 const exists=p=>{try{read(p);return true;}catch(e){if(e.code==='ENOENT')return false;throw e;}};
 const readBefore=p=>{try{return git(['show',base+':'+p]);}catch(e){if(e.status===128)return undefined;throw e;}};
 return preflight({git,read,exists,readBefore,base});
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 try{const result=localPreflight(process.argv[2]??'HEAD^');console.log(JSON.stringify(result,null,2));if(result.status!=='advisory-ok')process.exitCode=1;}catch(e){console.error('[DEV-PREFLIGHT]',e.message);process.exitCode=1;}
}
