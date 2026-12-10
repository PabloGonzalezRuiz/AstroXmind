import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {tt05CoreCommit} from '../src/lib/tt05-core-pin.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const sha=/^[0-9a-f]{40}$/;
const required=[
 'examples/astro-component-lab/src/components/tree-table-model.ts',
 'examples/astro-component-lab/src/catalog/components.json',
 'scripts/tt05-bridge.mjs','scripts/prepare-tt05-core.mjs',
 'src/lib/tt05-core-pin.mjs','src/lib/tree-break-markdown.mjs',
 'src/lib/semantic-lab.mjs','src/lib/semantic-batch-review.mjs',
 'src/lib/wiki-editor-mdx.mjs','src/lib/tt05-workspace.mjs'
];
export function gitBlobHash(bytes){
 const content=Buffer.from(bytes);
 return createHash('sha1').update('blob '+content.length+'\0').update(content).digest('hex');
}
export function checkPmdContract(manifest,read,pin){
 const errors=[];
 if(manifest?.schema!==1)errors.push('unsupported manifest schema');
 if(manifest?.coreRepository!=='PabloGonzalezRuiz/xmind-md-ts')errors.push('unexpected core repository');
 for(const k of ['astroCodeCommit','coreCodeCommit','coreDocumentationCommit','coreDocumentationBlob','compactDocumentationBlob']){
  if(typeof manifest?.[k]!=='string'||!sha.test(manifest[k]))errors.push('invalid '+k);
 }
 if(manifest?.coreCodeCommit!==pin)errors.push('core pin changed: review both PMD contracts');
 if(manifest?.coreDocumentationPath!=='docs/pmd-implemented-contract.md')errors.push('unexpected core documentation path');
 if(manifest?.compactDocumentationPath!=='docs/pmd-treetable-implemented.md')errors.push('unexpected compact documentation path');
 const tracked=manifest?.trackedAstroBlobs;
 if(!tracked||typeof tracked!=='object'||Array.isArray(tracked))return [...errors,'missing tracked blobs'];
 for(const path of required){
  if(!Object.hasOwn(tracked,path))errors.push('missing tracked file: '+path);
 }
 for(const [path,expected] of [...Object.entries(tracked),['docs/pmd-treetable-implemented.md',manifest.compactDocumentationBlob]]){
  if(!/^(?:src|scripts|examples|docs)\/[A-Za-z0-9_./-]+$/.test(path)||path.split('/').some(p=>p==='..'||p==='.'||!p)||typeof expected!=='string'||!sha.test(expected)){
   errors.push('invalid tracked entry: '+path);continue;
  }
  try{
   if(gitBlobHash(read(path))!==expected)errors.push('PMD contract drift: '+path+' (review and update manifest)');
  }catch{errors.push('missing or unreadable: '+path);}
 }
 return errors;
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 const manifest=JSON.parse(readFileSync(resolve(root,'docs/pmd-contract-manifest.json'),'utf8'));
 const errors=checkPmdContract(manifest,path=>readFileSync(resolve(root,path)),tt05CoreCommit);
 if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}
 else console.log('PMD contract: local tracked blobs and core pin verified; remote documentation provenance is reviewed separately.');
}
