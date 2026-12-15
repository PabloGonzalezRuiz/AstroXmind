// Public laboratory only. The receipt belongs to a trusted local store, never the incoming ZIP.
import {fileURLToPath} from 'node:url';
import {inventory} from './zip-inventory.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {exportSemanticTreeTable} from '../../../src/lib/semantic-lab-xmind.mjs';
import {tt05CoreAsset,tt05CoreCommit} from '../../../src/lib/tt05-core-pin.mjs';
import {coreReady} from '../../../scripts/verified-core.mjs';
import proof from '../../../scripts/tt05-proof.json' with {type:'json'};

const asset=new URL('../../../public/'+tt05CoreAsset,import.meta.url);
assert.ok(coreReady(fileURLToPath(asset),tt05CoreCommit,new URL('../../../scripts/prepare-tt05-core.mjs',import.meta.url),proof));
const core=await import(asset.href);
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const body='- **Prueba** [role=heading; readable=true; numbering=none]\n  - 1.º [numberingOrigin=original; numbering=none]\n    - Café breve. [numbering=none]';

function capture(source){
 const sourceHash=hash(source);
 const archive=exportSemanticTreeTable(core,source.toString('utf8'),'Prueba',undefined,new Map(),sourceHash);
 const doc=core.readNativeXMind(archive);
 assert.equal(doc.metadata.pmdSha256,sourceHash);
 return {archive,receipt:{sourceHash,archiveHash:hash(archive),files:inventory(archive)}};
}
function recover(receipt,source,incoming){
 if(!receipt || !source)return {state:'unavailable'};
 if(hash(source)!==receipt.sourceHash)return {state:'invalid-source'};
 if(!(incoming instanceof Uint8Array) || incoming.length>8*1024*1024)return {state:'review'};
 if(hash(incoming)!==receipt.archiveHash){
  try{
   if(JSON.stringify(inventory(incoming))===JSON.stringify(receipt.files)){
    return {state:'repacked',bytes:Buffer.from(source)};
   }
  }catch{
   // Unsupported, ambiguous or damaged input must never authorize recovery.
  }
  return {state:'review'};
 }
 return {state:'exact',bytes:Buffer.from(source)};
}
for(const [name,value] of Object.entries({lf:body,crlf:body.replaceAll('\n','\r\n'),finalLF:body+'\n',nfd:body.normalize('NFD')})){
 test('exact local bytes after disk reload: '+name,t=>{
  const dir=mkdtempSync(join(tmpdir(),'ax-source-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const source=Buffer.from(value),{receipt,archive}=capture(source);
  const file=key=>join(dir,key);
  writeFileSync(file('source'),source);
  writeFileSync(file('receipt'),JSON.stringify(receipt));
  writeFileSync(file('archive'),archive);
  const result=recover(JSON.parse(readFileSync(file('receipt'),'utf8')),readFileSync(file('source')),readFileSync(file('archive')));
  assert.equal(result.state,'exact');
  assert.deepEqual(result.bytes,source);
  const s=core.readNativeXMind(archive).sheets[0];
  const bound=core.exportNativeTreeTablePmd(archive,s.id,s.topics[0].id);
  assert.notDeepEqual(Buffer.from(bound.markdown),source);
  assert.deepEqual(Buffer.from(core.restoreNativeTreeTablePmd(archive,bound.pmd)),Buffer.from(archive));
 });
}
const source=Buffer.from(body),{archive,receipt}=capture(source);
const sheet=core.readNativeXMind(archive).sheets[0];
const bound=core.exportNativeTreeTablePmd(archive,sheet.id,sheet.topics[0].id);
for(const [name,change] of Object.entries({
 title:{id:sheet.topics[2].id,title:'Texto editado.'},
 marker:{id:sheet.topics[1].id,original:false}
})){
 test('preserve edited archive for review: '+name,()=>{
  const edited=core.restoreNativeTreeTablePmd(archive,core.editNativeTreeTablePmd(bound.pmd,[change]));
  const before=Buffer.from(edited);
  const doc=core.readNativeXMind(edited);
  assert.equal(doc.metadata.pmdSha256,receipt.sourceHash);
  assert.notEqual(hash(edited),receipt.archiveHash);
  if(name==='title')assert.equal(doc.sheets[0].topics[2].title,change.title);
  else assert.notEqual(core.exportNativeTreeTablePmd(edited,sheet.id,sheet.topics[0].id).markdown,bound.markdown);
  assert.deepEqual(recover(receipt,source,edited),{state:'review'});
  assert.deepEqual(Buffer.from(edited),before);
 });
}
for(const [name,r,s,a,state] of [
 ['missing receipt',null,source,archive,'unavailable'],
 ['missing source',receipt,null,archive,'unavailable'],
 ['altered source',receipt,Buffer.from(body+' '),archive,'invalid-source'],
 ['another export of same text',receipt,source,capture(source).archive,'review'],
 ['truncated archive',receipt,source,archive.slice(0,-10),'review']
])test(name,()=>assert.deepEqual(recover(r,s,a),{state}));

test('changed ZIP order with identical entries preserves the source',()=>{
 const entries=bytes=>core.readNativeXMind(bytes).entries.map(e=>[e.name,e.readBytes()]);
 const repacked=core.zipSync(Object.fromEntries(entries(archive).reverse()));
 assert.deepEqual(Object.fromEntries(entries(repacked)),Object.fromEntries(entries(archive)));
 assert.notEqual(hash(repacked),receipt.archiveHash);
 assert.deepEqual(recover(receipt,source,repacked),{state:'repacked',bytes:source});
});

const entries=()=>Object.fromEntries(core.readNativeXMind(archive).entries.map(e=>[e.name,e.readBytes()]));
function review(bytes){
 const before=Buffer.from(bytes);
 assert.deepEqual(recover(receipt,source,bytes),{state:'review'});
 assert.deepEqual(Buffer.from(bytes),before);
}
test('store instead of deflate, receipt reloaded',()=>{
 const bytes=core.zipSync(entries(),{level:0});
 assert.notEqual(hash(bytes),receipt.archiveHash);
 const saved=JSON.parse(JSON.stringify(receipt));
 assert.deepEqual(recover(saved,source,bytes),{state:'repacked',bytes:source});
 delete saved.files;
 assert.deepEqual(recover(saved,source,bytes),{state:'review'});
});
for(const [name,edit] of Object.entries({
 identity:t=>t.id='new-id',
 style:t=>t.style={id:'style',properties:{'fo:color':'#FF0000'}},
 hierarchy:t=>t.children.attached.push(t.children.attached[0].children.attached.pop()),
 order:t=>t.children.attached.reverse()
})){
 test('review changed '+name,()=>{
  const files=entries(),data=JSON.parse(Buffer.from(files['content.json']).toString());
  const root=data[0].rootTopic;
  if(name==='order'){
   root.children.attached.push({id:'sibling',title:'Otro'});
   files['content.json']=core.strToU8(JSON.stringify(data));
  }
  const baseline=inventory(core.zipSync(files));
  edit(root);
  files['content.json']=core.strToU8(JSON.stringify(data));
  const changed=core.zipSync(files);
  assert.notDeepEqual(inventory(changed),baseline);
  assert.deepEqual(recover({...receipt,files:baseline},source,changed),{state:'review'});
 });
}
for(const [name,edit] of Object.entries({
 metadata:f=>f['metadata.json']=core.strToU8('{}'),
 resource:f=>f['resources/photo.png']=new Uint8Array([1,2]),
 missing:f=>delete f['manifest.json'],
 whitespace:f=>f['content.json']=core.strToU8(Buffer.from(f['content.json']).toString()+' ')
}))test('review '+name,()=>{
 const f=entries();
 edit(f);
 review(core.zipSync(f));
});
for(const [name,extra] of Object.entries({
 alias:{'CONTENT.JSON':new Uint8Array()},
 traversal:{'../file':new Uint8Array()},
 count:Object.fromEntries(Array.from({length:257},(_,i)=>['file'+i,new Uint8Array()])),
 size:{large:new Uint8Array(4*1024*1024+1)}
}))test('reject unsupported '+name,()=>{
 const bytes=core.zipSync({...entries(),...extra});
 assert.throws(()=>inventory(bytes));
 review(bytes);
});
for(const [name,change] of Object.entries({
 checksum:(b,c)=>{b[14]^=1;b[c+16]^=1;},
 localName:b=>b[30]^=1,
 overlapping:(b,c)=>{
  const second=c+46+b.readUInt16LE(c+28);
  b.writeUInt32LE(0,second+42);
 },
 outputLimit:(b,c)=>{b.writeUInt32LE(1,22);b.writeUInt32LE(1,c+24);}
}))test('reject inconsistent '+name,()=>{
 const b=Buffer.from(archive);
 change(b,b.readUInt32LE(b.length-6));
 assert.throws(()=>inventory(b));
 review(b);
});

test('reject duplicate names even with distinct offsets',()=>{
 const b=Buffer.from(core.zipSync({aaa:new Uint8Array(),bbb:new Uint8Array()}));
 const c=b.readUInt32LE(b.length-6)+49;
 b.write('aaa',c+46);
 b.write('aaa',b.readUInt32LE(c+42)+30);
 assert.throws(()=>inventory(b));
 review(b);
});
test('reject total output above the lab budget',()=>{
 const block=new Uint8Array(4*1024*1024);
 const bytes=core.zipSync({a:block,b:block,c:block,d:block,e:new Uint8Array(1)});
 assert.throws(()=>inventory(bytes));
 review(bytes);
});
test('reject oversized input before parsing',()=>{
 const bytes=new Uint8Array(8*1024*1024+1);
 assert.throws(()=>inventory(bytes));
 review(bytes);
});
