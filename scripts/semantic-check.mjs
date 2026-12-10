import {execFileSync} from 'node:child_process';
import {readFileSync,statSync} from 'node:fs';
import {assertSemanticRecords} from '../src/lib/semantic-core.mjs';
import {assertMirrorTransition,isMirrorPath} from '../src/lib/leg-approval.mjs';
import {assertCanonicalSources} from './semantic-canonical-source.mjs';
import {readFrontmatter} from './navigation-content.mjs';
try {
    let base=process.argv[2]||process.env.OBS_BASE||'HEAD^';
    if(/^0+$/.test(base))base='HEAD^';
    if(base!=='HEAD^'&&!/^[a-f0-9]{40}$/.test(base))throw Error('Base Git inválida');
    const changed=execFileSync('git',['diff','--name-only','--no-renames','-z',base,'HEAD','--'],{encoding:'utf8'}).split('\0').filter(Boolean);
    const exists=p=>{try{return statSync(p).isFile();}catch{return false;}};
    for(const p of changed.filter(p=>/^src\/content\/docs\/fuentes\/.+\.mdx$/.test(p)&&exists(p))){
      const current=readFileSync(p,'utf8');let previous='';try{previous=execFileSync('git',['show',base+':'+p],{encoding:'utf8',stdio:['ignore','pipe','ignore']});}catch{}
      if(current.includes('ax-semantic:')||previous.includes('ax-semantic:'))await assertSemanticRecords(current,previous);
      if(previous&&isMirrorPath(p))await assertMirrorTransition(current,previous,p,readFrontmatter(previous,p).navigation.id);
    }
    await assertCanonicalSources(process.cwd());
    console.log('[SEMANTIC-CHECK] OK');
}catch(error){console.error('[SEMANTIC-CHECK]',error.message);process.exitCode=1;}
