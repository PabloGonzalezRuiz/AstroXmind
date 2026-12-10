import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {checkPmdContract,gitBlobHash} from '../scripts/pmd-contract-check.mjs';
import {tt05CoreCommit} from '../src/lib/tt05-core-pin.mjs';
const manifest=JSON.parse(readFileSync(new URL('../docs/pmd-contract-manifest.json',import.meta.url)));
const read=path=>readFileSync(new URL('../'+path,import.meta.url));
test('PMD contract matches actual tracked implementation and pinned core',()=>{
 assert.equal(gitBlobHash(Buffer.from('hello\n')),'ce013625030ba8dba906f756967f9e9ca394464a');
 assert.deepEqual(checkPmdContract(manifest,read,tt05CoreCommit),[]);
});
test('PMD guard rejects drift, changed pin, removed entry and traversal',()=>{
 const path='scripts/tt05-bridge.mjs';
 assert.ok(checkPmdContract(manifest,p=>p===path?Buffer.from('changed'):read(p),tt05CoreCommit).some(e=>e.includes('drift: '+path)));
 assert.ok(checkPmdContract(manifest,read,'0'.repeat(40)).some(e=>e.includes('core pin changed')));
 const m=structuredClone(manifest);delete m.trackedAstroBlobs[path];
 assert.ok(checkPmdContract(m,read,tt05CoreCommit).some(e=>e.includes('missing tracked file')));
 m.trackedAstroBlobs['src/../outside']='0'.repeat(40);
 assert.ok(checkPmdContract(m,read,tt05CoreCommit).some(e=>e.includes('invalid tracked entry')));
});

test('PMD compact synthetic normative example preserves readable text',async()=>{
 const {buildTreeTableRows,treeReadingSegments}=await import('../examples/astro-component-lab/src/components/tree-table-model.ts');
 const {renderEditorMarkdown}=await import('../src/lib/wiki-editor.mjs');
 const input=[
  '- Documento [role=heading]',
  '- Apartado [numbering=arabic; numberingOrigin=editorial]',
  '  - DESCRIPCIÓN [role=descriptor; numbering=none]',
  '  - Texto de ejemplo. [numbering=none]'
 ].join('\n');
 const model=buildTreeTableRows(renderEditorMarkdown(input),{profile:'study',numbering:'path'});
 assert.deepEqual(treeReadingSegments(model).map(s=>s.text),['Documento','Apartado','Texto de ejemplo.']);
 for(const bad of [
  '- A [numbering=arabic; numbering=none]',
  '- A [numbering=arabic; start=0]',
  '- A [numbering=arabic; id=INVALID]',
  '- A [numbering=arabic; unknown=1]',
  '- A [id=ref-duplicate]\n- B [id=ref-duplicate]'
 ]){
  assert.throws(()=>buildTreeTableRows(renderEditorMarkdown(bad),{profile:'study',numbering:'path'}),undefined,bad);
 }
});
