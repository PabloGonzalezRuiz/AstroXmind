// Public laboratory only. The receipt belongs to a trusted local store, never the incoming ZIP.
import {fileURLToPath} from 'node:url';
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
 return {archive,receipt:{sourceHash,archiveHash:hash(archive)}};
}
function recover(receipt,source,incoming){
 if(!receipt || !source)return {state:'unavailable'};
 if(hash(source)!==receipt.sourceHash)return {state:'invalid-source'};
 if(hash(incoming)!==receipt.archiveHash)return {state:'review'};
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

test('changed ZIP order with identical entries requires review',()=>{
 const entries=bytes=>core.readNativeXMind(bytes).entries.map(e=>[e.name,e.readBytes()]);
 const repacked=core.zipSync(Object.fromEntries(entries(archive).reverse()));
 assert.deepEqual(Object.fromEntries(entries(repacked)),Object.fromEntries(entries(archive)));
 assert.notEqual(hash(repacked),receipt.archiveHash);
 assert.deepEqual(recover(receipt,source,repacked),{state:'review'});
});
