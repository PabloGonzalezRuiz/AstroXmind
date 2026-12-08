import test from 'node:test';
import assert from 'node:assert/strict';
import {propose,review,translate,encodeRecord,decodeRecord,batchCandidates,updateStatus,semanticBody,assertSemanticRecords,article56Literal,article56Tree} from '../src/lib/semantic-core.mjs';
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

test('SEM-VIS-01 Art56 uses the existing faithful hierarchical pilot, with editorial numbering',async()=>{
 const result=await propose({source:article56Literal,id:'CE56:visual'});
 assert.equal(result.body,article56Tree);
 const rows=buildTreeTableRows(renderEditorMarkdown(result.body),{numbering:'siblings',profile:'study'});
 assert.ok(rows.flat().some(c=>c.level>=3));
 assert.ok(rows.flat().some(c=>c.numberingOrigin==='editorial'&&c.numberLabel));
 assert.equal(treeReadingSegments(rows).map(s=>s.text).join(' ').replace(/\\s+/g,' '),article56Literal.replace(/\\s+/g,' '));
 const before='---\ntitle: A\n---\n\n<TreeTable numbering="none">\n\n- anterior\n\n</TreeTable>\n';
 const after=before.replace('numbering="none"','numbering="siblings"').replace('- anterior','{/* ax-semantic:'+encodeRecord(result.record)+' */}\n\n'+result.body);
 assert.equal(editorialChange('src/content/docs/fuentes/a.mdx',before,after),true);
 await assertSemanticRecords(after);
});
