// Run from the repository root with a NEW output directory.
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {coreReady} from '../../../scripts/verified-core.mjs';
import proof from '../../../scripts/tt05-proof.json' with {type:'json'};
import {tt05CoreAsset,tt05CoreCommit} from '../../../src/lib/tt05-core-pin.mjs';
import {save,recover} from './modern.mjs';
import {batch,sample,destination} from './modern-sample.mjs';

const asset=new URL('../../../public/'+tt05CoreAsset,import.meta.url);
assert.ok(coreReady(fileURLToPath(asset),tt05CoreCommit,new URL('../../../scripts/prepare-tt05-core.mjs',import.meta.url),proof));
const core=await import(asset.href);
const [dir,file]=process.argv.slice(2);
if(file){
 // Read-only comparison. Avoid logging titles, paths and source bytes.
 const incoming=readFileSync(file);
 const result=recover(core,dir,incoming);
 const {state,changes,added,missing}=result;
 console.log({state,changes,added:added?.length,missing:missing?.length});
}else{
 mkdirSync(dir);
 for(const [name,bytes] of Object.entries(batch(core))){
  const folder=join(dir,name);
  save(core,folder,name==='Destino'?destination:sample,bytes);
  const output=join(dir,name+'.xmind');
  writeFileSync(output,bytes,{flag:'wx'});
  assert.equal(recover(core,folder,readFileSync(output)).state,'exact');
 }
}
