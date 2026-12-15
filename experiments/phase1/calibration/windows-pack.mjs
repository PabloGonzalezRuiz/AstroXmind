import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {coreReady} from '../../../scripts/verified-core.mjs';
import proof from '../../../scripts/tt05-proof.json' with {type:'json'};
import {tt05CoreAsset,tt05CoreCommit} from '../../../src/lib/tt05-core-pin.mjs';
import {projectTreeTableForAstro,restoreTreeTableFromAstro} from '../../../scripts/tt05-bridge.mjs';
const asset=new URL('../../../public/'+tt05CoreAsset,import.meta.url);
assert.ok(coreReady(fileURLToPath(asset),tt05CoreCommit,new URL('../../../scripts/prepare-tt05-core.mjs',import.meta.url),proof));
const core=await import(asset.href);
import {readFileSync as read,writeFileSync,mkdirSync} from 'node:fs';
import {restoreAlignment,reviewWindows,verticalProbe,alignment} from './windows.mjs';
import {inspectCopies,inspect,hash,recover} from './modern.mjs';
import {join} from 'node:path';

const [dir,returns,out]=process.argv.slice(2);
assert.ok(dir&&returns&&out,'Expected reference, returns and new output directories');
mkdirSync(out,{mode:0o700});
const save=(name,data)=>writeFileSync(join(out,name),data,{flag:'wx',mode:0o600});
const baseFor=name=>read(join(dir,name,'base.xmind'));
for(const name of ['A','D','L','DL','Destino']){
 assert.equal(recover(core,join(dir,name),baseFor(name)).state,'exact');
}
const source=baseFor('DL'),reports={};
function bridge(bytes){
 const {sheets:[s]}=inspectCopies(core,bytes);
 const p=projectTreeTableForAstro(core,bytes,s.id,s.rootTopic.id);
 const restored=restoreTreeTableFromAstro(core,bytes,s.id,s.rootTopic.id,p.mdx);
 assert.equal(hash(restored.bytes),hash(bytes));
 return true;
}
save('V0.xmind',source);
for(const [i,key] of ['vertical-align','text-vertical-align','fo:text-vertical-align'].entries()){
 const probe=verticalProbe(core,source,key);
 bridge(probe);
 save('V'+(i+1)+'.xmind',probe);
}
for(const i of [0,1,2,3]){
 const ref=i===2?'Destino':'DL',base=baseFor(ref),incoming=read(join(returns,'W'+i+'.xmind'));
 // Explicit simulation with unchanged catalog. Never write into either input directory.
 const {preview,...r}=reviewWindows(core,{base,current:base,incoming,source,mode:'REUSE'});
 r.align=alignment(core,base,incoming);
 r.baseHash=hash(base);
 r.recovery=recover(core,join(dir,ref),incoming).state;
 r.rawExact=bridge(incoming);
 const output=preview??incoming;
 r.count=inspect(core,output).nodes.size;
 r.exact=bridge(output);
 const reexport=restoreAlignment(core,base,output);
 assert.equal(alignment(core,base,reexport).lost.length,0);
 r.outputHash=hash(output);
 if(preview)save('W'+i+'-REUSE.xmind',preview);
 reports['W'+i]=r;
 console.log(i,r.count,r.changes.length,r.conflicts.length,r.copies.length,r.unknown.length,r.align.lost.length);
}
save('resultados.json',JSON.stringify(reports,null,2));
