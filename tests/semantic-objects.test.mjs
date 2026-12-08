import test from 'node:test';
import assert from 'node:assert/strict';
import {propose,review,translate,encodeRecord,decodeRecord,batchCandidates,updateStatus,semanticBody,assertSemanticRecords} from '../src/lib/semantic-core.mjs';
import {diagnosticCode} from '../src/lib/diagnostics.mjs';
import {readFileSync} from 'node:fs';
test('SEM-OBJ-02 preserves literal, revision, approved state and excludes validated bulk',async()=>{
 const source='1. El Rey es símbolo de su unidad y permanencia, arbitra y modera el funcionamiento regular de las instituciones.';
 const result=await propose({source,id:'CE56:pilot'});
 assert.equal(translate(source).map(r=>r.text).join(' '),source);
 assert.deepEqual(decodeRecord(encodeRecord(result.record)),result.record);
 const accepted=await review(result.record,result.body,'validated');
 assert.equal(accepted.approval.revision,1);
 assert.deepEqual(batchCandidates([accepted,result.record]),[result.record]);
 await assert.rejects(propose({source,record:accepted,previous:result.body}),/SEM_PROTECTED/);
 const next=await propose({source,record:accepted,previous:result.body,authorized:true});
 assert.equal(next.record.id,accepted.id);assert.equal(next.record.revision,2);assert.equal(next.record.review,'draft');assert.equal(next.record.history[0].body,result.body);
 assert.equal(updateStatus(accepted,accepted.sourceHash),'current');
 assert.equal(diagnosticCode(Error('SEM_PROTECTED')),'SEM_PROTECTED');
 await assert.rejects(propose({source:'<script>',id:'bad'}),/SEM_UNSUPPORTED/);
 const ledger=JSON.parse(readFileSync('navigation-ids.json','utf8'));assert.ok(ledger.issued.includes('doc-000232'));
});

import {editorialChange} from '../scripts/obs-gate.mjs';
import {buildTreeTableRows,treeReadingSegments} from '../examples/astro-component-lab/src/components/tree-table-model.ts';
import {renderEditorMarkdown} from '../src/lib/wiki-editor.mjs';
test('SEM-OBJ-03 metadata is inert, guarded and absent from the reading plan',async()=>{
 const r=await propose({source:'El Rey arbitra y modera las instituciones.',id:'pilot'});
 const comment='{/* ax-semantic:'+encodeRecord(r.record)+' */}';
 const body=comment+'\n\n'+r.body;
 const s=semanticBody(body);assert.equal(s.body,r.body);assert.deepEqual(s.record,r.record);
 const rows=buildTreeTableRows(renderEditorMarkdown(body.slice(s.offset)),{});
 assert.equal(treeReadingSegments(rows).map(x=>x.text).join(' '),r.record.source);
 const prefix='---\ntitle: A\n---\n\n<TreeTable>\n\n',suffix='\n\n</TreeTable>\n';
 const before=prefix+r.body+suffix,after=prefix+body+suffix;
 assert.equal(editorialChange('src/content/docs/fuentes/a.mdx',before,after),true);
 await assertSemanticRecords(after);
 await assert.rejects(assertSemanticRecords(after.replace('instituciones. [','instituciones modificadas. [')),/SEM_STALE/);
 const approved=await review(r.record,r.body,'validated');const validated=prefix+'{/* ax-semantic:'+encodeRecord(approved)+' */}\n\n'+r.body+suffix;
 await assert.rejects(assertSemanticRecords(before,validated),/SEM_PROTECTED/);
 assert.equal(editorialChange('src/content/docs/fuentes/a.mdx',before,after.replace(comment,'{1+1}')),false);
});

import {planSemanticBatch} from '../src/lib/semantic-batch-plan.mjs';
test('SEM-BATCH-PLAN-01 scopes, protects approvals and detects conflicts without mutating input',()=>{
 const h='a'.repeat(64),base={id:'a',document:'doc-a',branch:'b',law:'CE',convocation:'TAI',review:'draft',revision:1,sourceHash:h,currentSourceHash:h,bodyHash:h,agent:'AI.SEM',representation:'TreeTable'};
 const objects=[base,{...base,id:'v',review:'validated'},{...base,id:'stale',currentSourceHash:'b'.repeat(64)},{...base,id:'other',law:'other'},{...base,id:'dup'},{...base,id:'dup',law:'other'}];
 const original=JSON.stringify(objects);
 const p=planSemanticBatch(objects,{scope:'law',target:'CE'});
 assert.deepEqual(p.candidates.map(x=>x.id),['a']);
 assert.deepEqual(p.excluded,[{id:'v',reason:'protected'}]);
 assert.deepEqual(p.conflicts.map(x=>x.reason),['source-changed','duplicate-id']);
 assert.throws(()=>planSemanticBatch(objects,{includeValidated:true}),/SEM_PROTECTED/);
 const authorized=planSemanticBatch(objects,{includeValidated:true,authorized:true,states:['validated']});
 assert.equal(authorized.candidates[0].requiresExplicitApproval,true);
 assert.equal(JSON.stringify(objects),original);
 assert.equal(p.mode,'plan-only');
});

import {readSemanticInventory,planPublishedSemanticBatch} from '../scripts/semantic-inventory.mjs';
test('SEM-BATCH-CATALOG-02 reads published identity and exact explicit source without inventing scope',async()=>{
 const root=process.cwd(),inventory=await readSemanticInventory(root);
 const id='Constitucion1978.TituloIII.CapituloI.Articulo069';
 const item=inventory.objects.find(o=>o.document===id);
 assert.ok(item);assert.equal(item.id,'Constitucion1978.Articulo069:estudio');
 assert.equal(item.sourceHash,item.currentSourceHash);
 assert.equal(item.inventoryConflict,null);
 assert.ok(item.branchIds.includes('Constitucion1978.TituloIII.CapituloI'));
 assert.equal(item.law,undefined);assert.equal(item.convocation,undefined);
 const plan=await planPublishedSemanticBatch(root,{scope:'document',target:id});
 assert.equal(plan.candidates[0].id,item.id);
 assert.equal(plan.candidates[0].revision,item.revision);
 assert.equal(plan.candidates[0].source,undefined);
});

import {JSDOM as BatchDOM} from 'jsdom';
import {installSemanticBatch} from '../src/lib/semantic-batch-ui.mjs';
test('SEM-BATCH-UI-01 real inventory renders read-only plan and protects validated objects',async()=>{
 const inventory=await readSemanticInventory(process.cwd());
 const item=inventory.objects.find(o=>o.document==='Constitucion1978.TituloIII.CapituloI.Articulo069');
 assert.ok(item);
 const dom=new BatchDOM('<main><select data-scope><option value="catalog">Catálogo</option><option value="document">Documento</option></select><select data-target></select><select data-state><option value="all">Todos</option></select><p data-status></p><ul data-candidates></ul><ul data-excluded></ul><ul data-conflicts></ul><pre data-manifest></pre></main>');
 const root=dom.window.document.querySelector('main');
 const protectedItem={...item,id:'protected-test',review:'validated'};
 installSemanticBatch(root,{...inventory,objects:[...inventory.objects,protectedItem],documents:[]});
 const plan=JSON.parse(root.querySelector('[data-manifest]').textContent);
 assert.ok(plan.candidates.some(o=>o.id===item.id));assert.ok(plan.excluded.some(o=>o.id==='protected-test'));
 assert.equal(plan.candidates.some(o=>o.id==='protected-test'),false);
 root.querySelector('[data-scope]').value='document';root.querySelector('[data-scope]').dispatchEvent(new dom.window.Event('change'));
 root.querySelector('[data-target]').value=item.document;root.querySelector('[data-target]').dispatchEvent(new dom.window.Event('change'));
 assert.equal(JSON.parse(root.querySelector('[data-manifest]').textContent).target,item.document);
 dom.window.close();
});
