import {readFileSync,existsSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
const git=(args,options={})=>execFileSync('git',args,{encoding:'utf8',...options}).trim();
const plan=JSON.parse(readFileSync('staging/leg-mirror/plan.json','utf8'));
const head=git(['rev-parse','HEAD']);
if(!plan.length||new Set(plan.map(p=>p.source)).size!==plan.length)throw Error('Invalid plan');
const temp=mkdtempSync(join(tmpdir(),'leg-mirror-'));
const env={...process.env,GIT_INDEX_FILE:join(temp,'index')};
try{
 git(['read-tree',head],{env});
 for(const p of plan){
  if(!/^src\/content\/docs\/fuentes\/legislacion\/000_constitucion-1978\/\d+-articulo-\d+\.md$/.test(p.source)||p.target!==p.source+'x'||p.mirror!=='staging/leg-mirror/processed/'+p.target)throw Error('Unsafe path');
  if(git(['rev-parse',head+':'+p.source])!==p.blob||existsSync(p.target))throw Error('Stale source or collision');
  const blob=git(['hash-object','-w',p.mirror]);
  git(['update-index','--force-remove','--',p.source],{env});
  git(['update-index','--add','--cacheinfo','100644,'+blob+','+p.target],{env});
 }
 const tree=git(['write-tree'],{env});
 const changes=git(['diff-tree','--no-commit-id','--name-status','--no-renames','-r',head,tree]).split('\n').sort();
 const expected=plan.flatMap(p=>['D\t'+p.source,'A\t'+p.target]).sort();
 if(JSON.stringify(changes)!==JSON.stringify(expected))throw Error('Unexpected tree changes');
 for(const p of plan)if(git(['rev-parse',tree+':'+p.target])!==git(['hash-object',p.mirror]))throw Error('Tree blob mismatch');
 console.log(JSON.stringify({head,tree,count:plan.length,changes:changes.length,mode:'preview-only'}));
 // No commit, ref update, checkout or push in preparation mode.
}finally{rmSync(temp,{recursive:true,force:true});}
