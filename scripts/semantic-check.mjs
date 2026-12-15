import {reviewRange} from './git-review.mjs';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {assertSemanticRecords} from '../src/lib/semantic-core.mjs';
import {assertMirrorTransition,isMirrorPath} from '../src/lib/leg-approval.mjs';
import {assertCanonicalSources} from './semantic-canonical-source.mjs';
import {readFrontmatter} from './navigation-content.mjs';
try {
    const {base,changed,exists}=reviewRange();
    for(const p of changed.filter(p=>/^src\/content\/docs\/fuentes\/.+\.mdx$/.test(p)&&exists(p))){
      const current=readFileSync(p,'utf8');let previous='';try{previous=execFileSync('git',['show',base+':'+p],{encoding:'utf8',stdio:['ignore','pipe','ignore']});}catch{}
      if(current.includes('ax-semantic:')||previous.includes('ax-semantic:'))await assertSemanticRecords(current,previous);
      if(previous&&isMirrorPath(p))await assertMirrorTransition(current,previous,p,readFrontmatter(previous,p).navigation.id);
    }
    await assertCanonicalSources(process.cwd());
    console.log('[SEMANTIC-CHECK] OK');
}catch(error){console.error('[SEMANTIC-CHECK]',error.message);process.exitCode=1;}
