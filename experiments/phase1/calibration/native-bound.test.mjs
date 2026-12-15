// Public synthetic native fixture; not a compact-to-native converter.
import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {tt05CoreCommit} from '../../../src/lib/tt05-core-pin.mjs';
const dir=resolve(process.env.XMIND_MD_TS_CHECKOUT??'');
assert.ok(process.env.XMIND_MD_TS_CHECKOUT,'Set XMIND_MD_TS_CHECKOUT to built pinned checkout');
assert.equal(execFileSync('git',['rev-parse','HEAD'],{cwd:dir,encoding:'utf8'}).trim(),tt05CoreCommit);
assert.equal(execFileSync('git',['status','--porcelain','--untracked-files=no'],{cwd:dir,encoding:'utf8'}).trim(),'','Tracked pin files must be clean');
const {exportNativeTreeTablePmd,editNativeTreeTablePmd,restoreNativeTreeTablePmd,readNativeXMind}=await import(pathToFileURL(join(dir,'dist/src/core-api.js')));
const {zipSync,strToU8}=await import(pathToFileURL(join(dir,'node_modules/fflate/esm/index.mjs')));
const source=zipSync({
 'content.json':strToU8(JSON.stringify([{id:'s',rootTopic:{id:'r',title:'Desarrollo',structureClass:'org.xmind.ui.treetable.toptitle',children:{attached:[{id:'g',title:'Si llueve,',children:{attached:[{id:'a',title:'se cerrará la puerta y'},{id:'b',title:'se apagará la lámpara.'}]}},{id:'x',title:'Después se archivará el acta.'}]}}}])),
 'metadata.json':strToU8('{}'),'manifest.json':strToU8(JSON.stringify({'file-entries':{'content.json':{}}}))
});
const p=exportNativeTreeTablePmd(source,'s','r');
const shape=bytes=>readNativeXMind(bytes).sheets[0].topics.map(t=>[t.id,t.parentIndex,t.title]);
test('bound native no-edit exact bytes',()=>assert.deepEqual(restoreNativeTreeTablePmd(source,p.pmd),source));
test('bound native title edit then re-export preserves IDs and topology',()=>{
 const edited=editNativeTreeTablePmd(p.pmd,[{id:'a',title:'se cerrará la puerta\ny'}]);
 const out=restoreNativeTreeTablePmd(source,edited),after=exportNativeTreeTablePmd(out,'s','r');
 assert.deepEqual(after.nodes,p.nodes);
 assert.deepEqual(shape(out).map(t=>t.slice(0,2)),shape(source).map(t=>t.slice(0,2)));
 assert.equal(shape(out).find(t=>t[0]==='a')[2],'se cerrará la puerta\ny');
 assert.deepEqual(restoreNativeTreeTablePmd(out,after.pmd),out);
});
test('bound native reparent explicitly rejected',()=>{
 const changed=p.pmd.replace('parent: "g"','parent: "r"');
 assert.notEqual(changed,p.pmd);
 assert.throws(()=>restoreNativeTreeTablePmd(source,changed),/TT05_TOPOLOGY/);
});
test('bound native stale source explicitly rejected',()=>{
 const changed=p.pmd.replace(/"archiveSha256":"[a-f0-9]+"/,'"archiveSha256":"bad"');
 assert.notEqual(changed,p.pmd);
 assert.throws(()=>restoreNativeTreeTablePmd(source,changed),/TT05_SOURCE/);
});
