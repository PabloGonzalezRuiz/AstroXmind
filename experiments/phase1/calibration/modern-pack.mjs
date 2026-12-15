// Run from the repository root with a NEW output directory.
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {save,recover} from './modern.mjs';
import {batch,sample,destination} from './modern-sample.mjs';

import {core} from './verified-lab-core.mjs';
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
