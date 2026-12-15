import test from 'node:test';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {coreReady} from '../../../scripts/verified-core.mjs';
import proof from '../../../scripts/tt05-proof.json' with {type:'json'};
import {tt05CoreAsset,tt05CoreCommit} from '../../../src/lib/tt05-core-pin.mjs';
import {projectTreeTableForAstro,restoreTreeTableFromAstro} from '../../../scripts/tt05-bridge.mjs';
const asset=new URL('../../../public/'+tt05CoreAsset,import.meta.url);
assert.ok(coreReady(fileURLToPath(asset),tt05CoreCommit,new URL('../../../scripts/prepare-tt05-core.mjs',import.meta.url),proof));
const core=await import(asset.href);
import {sample,k3,batch} from './modern-sample.mjs';
import {inspect,hash} from './modern.mjs';
import {exportModern,alignment,restoreAlignment,reviewWindows,verticalProbe} from './windows.mjs';
const base=exportModern(core,sample,'Control',k3(sample));
const read=b=>inspect(core,b);
function edit(fn,bytes=base){
 const doc=read(bytes);
 fn([...doc.nodes.values()],doc);
 doc.entries['content.json']=core.strToU8(JSON.stringify(doc.sheets));
 return core.zipSync(doc.entries);
}
function copy(bytes=base){
 const node=structuredClone([...read(base).nodes.values()][1].n);
 let i=0;
 function visit(n){
  n.id='new-'+i++;
  for(const c of n.children?.attached??[])visit(c);
 }
 visit(node);
 return edit(([root])=>root.n.children.attached.push(node),bytes);
}
const review=(incoming,opts={})=>reviewWindows(core,{base,current:base,incoming,mode:'REUSE',...opts});
test('modern file, source digest, recorded intent and exact bridge',()=>{
 const {meta,sheets:[s],nodes}=read(base);
 assert.equal(meta.dataStructureVersion,'3');
 assert.equal(meta.layoutEngineVersion,'5');
 assert.equal(meta.pmdSha256,hash(sample));
 assert.ok([...nodes.values()].every(x=>x.tag.verticalAlign==='top'));
 const p=projectTreeTableForAstro(core,base,s.id,s.rootTopic.id);
 assert.equal(hash(restoreTreeTableFromAstro(core,base,s.id,s.rootTopic.id,p.mdx).bytes),hash(base));
});
const stripped=edit(ns=>ns.forEach(x=>delete x.n.style.properties['fo:vertical-align']));
test('W0 style loss and non-destructive recovery',()=>{
 assert.equal(alignment(core,base,stripped).lost.length,17);
 const restored=restoreAlignment(core,base,stripped);
 assert.deepEqual(read(restored).sheets,read(base).sheets);
 assert.equal(alignment(core,base,stripped).retained,0);
 assert.deepEqual(review(stripped).changes,[]);
});
test('do not replace explicit vertical style',()=>{
 assert.throws(()=>restoreAlignment(core,base,edit(([x])=>x.n.style.properties['fo:vertical-align']='bottom')));
});
for(const key of ['vertical-align','text-vertical-align','fo:text-vertical-align'])test('probe '+key,()=>{
 const doc=read(verticalProbe(core,base,key));
 for(const [id,x] of doc.nodes){
  assert.equal(x.n.style.properties[key],'top');
  assert.equal(x.n.title,read(base).nodes.get(id).n.title);
 }
});
const rename=title=>edit(([x])=>x.n.title=title);
test('W1 literal title and concurrent three-way merge',()=>{
 const file=rename('á');
 assert.equal(review(file).changes[0].field,'title');
 assert.equal(review(file,{current:file}).changes.length,0);
 assert.equal(review(file,{current:rename('a')}).conflicts[0].field,'title');
});
test('W2 external copies preserve provenance',()=>{
 const target=batch(core).Destino;
 const r=review(copy(target),{base:target,current:target,source:base});
 assert.ok(r.copies.length>1);
 const output=read(r.preview);
 assert.equal(output.nodes.size,2+r.copies.length);
 for(const {id,from} of r.copies){
  const tag=output.nodes.get(id).tag,original=read(base).nodes.get(from).tag;
  assert.equal(tag.tableId,output.nodes.values().next().value.tag.tableId);
  assert.equal(tag.originTableId,original.tableId);
  assert.equal(tag.sourceHash,original.sourceHash);
 }
 assert.equal(review(copy(target),{base:target,current:target}).preview,undefined);
});
const incoming=copy();
for(const mode of ['REUSE','FORK'])test('W3 '+mode+' deterministic and strict',()=>{
 assert.throws(()=>read(incoming));
 const r=review(incoming,{mode});
 assert.deepEqual(r.copies,review(incoming,{mode}).copies);
 const output=read(r.preview);
 assert.equal(output.nodes.size,17+r.copies.length);
 for(const {id,from,next} of r.copies){
  const old=output.nodes.get(from).tag;
  assert.notEqual(old.appearanceId,next.appearanceId);
  assert.equal(old.knowledgeId===next.knowledgeId,mode==='REUSE');
  assert.deepEqual(output.nodes.get(id).tag,next);
 }
});
test('copy mode and current base required',()=>{
 assert.equal(review(incoming,{mode:null}).preview,undefined);
 assert.equal(review(incoming,{current:rename('other')}).preview,undefined);
});
test('absent origin never authorizes delete or replacement',()=>{
 const r=review(edit(([x])=>x.n.children.attached.shift()));
 assert.ok(r.absent.length&&r.conflicts.length);
 assert.equal(r.preview,undefined);
});
test('duplicate native ID remains invalid',()=>{
 assert.throws(()=>review(edit(([a,b])=>b.n.id=a.n.id)));
});
test('contradictory provenance blocks preview',()=>{
 const r=review(edit(([x])=>x.tag.knowledgeId='other'));
 assert.equal(r.conflicts[0].field,'identity');
 assert.equal(r.preview,undefined);
});
test('wrong base blocked',()=>assert.throws(()=>review(batch(core).Destino)));

import {createSession,openSession,auditReturn} from './modern-session.mjs';
import {recover} from './modern.mjs';
import {mkdtempSync,rmSync,writeFileSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';

function sandbox(t){
 const path=mkdtempSync(join(tmpdir(),'01i-'));
 t.after(()=>rmSync(path,{recursive:true,force:true}));
 return path;
}
test('01I trusted reload, byte-exact PMD, no overwrite or replacement',t=>{
 const dir=join(sandbox(t),'session'),pmd=sample+'\n';
 const first=createSession(core,dir,pmd,'Control',k3(pmd));
 const next=openSession(core,dir);
 assert.deepEqual(next.base,first.base);
 assert.equal(next.source.toString(),pmd);
 assert.throws(()=>createSession(core,dir,sample,'Control',k3(sample)));
 const repacked=core.zipSync(read(first.base).entries,{level:0});
 assert.equal(recover(core,dir,repacked).source.toString(),pmd);
 assert.equal(recover(core,dir,base).source,undefined);
 const receipt=join(dir,'receipt.json');
 writeFileSync(join(dir,'source.pmd'),sample);
 writeFileSync(receipt,JSON.stringify({...JSON.parse(readFileSync(receipt)),sourceHash:hash(sample)}));
 assert.throws(()=>openSession(core,dir));
});
test('01I keep identity separate from visual loss and edited content',()=>{
 const r=auditReturn(core,base,stripped);
 assert.equal(r.stable,true);
 assert.equal(r.state,'review');
 assert.equal(r.vertical.lost,17);
 assert.equal(r.bridgeExact,true);
 const edited=auditReturn(core,base,rename('Distinto'));
 assert.equal(edited.stable,true);
 assert.equal(edited.counts.title,16);
 assert.equal(edited.state,'review');
 assert.ok(!JSON.stringify(edited).includes('Distinto'));
});
for(const key of ['appearanceId','knowledgeId','tableId','sourceHash'])test('01I drift '+key,()=>{
 const altered=edit(([,x])=>x.tag[key]='other');
 const r=auditReturn(core,base,altered);
 assert.equal(r.stable,false);
 assert.equal(r.counts.identity,16);
 assert.equal(r.state,'review');
});
test('01I duplicate appearance requires separate copy review',()=>{
 assert.throws(()=>auditReturn(core,base,incoming));
});
test('01I CLI export, audit and verified receipt',t=>{
 const folder=sandbox(t),dir=join(folder,'ref'),file=join(folder,'source.pmd');
 const cli=fileURLToPath(new URL('./modern-cli.mjs',import.meta.url));
 const run=(...args)=>JSON.parse(execFileSync(process.execPath,[cli,...args]));
 writeFileSync(file,sample);
 const {baseHash}=run('create',file,dir,'Control');
 const archive=join(dir,'base.xmind');
 assert.equal(run('audit',archive,archive).returnHash,baseHash);
 const r=run('review',dir,archive);
 assert.equal(r.recovery,'exact');
 assert.equal(r.stable,true);
});
