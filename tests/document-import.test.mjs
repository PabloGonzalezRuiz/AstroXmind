import {test} from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {makeOriginal,prepareImportFile,recoverImportOriginal,sealImportRecord,splitImportMarkdown,validateOriginal} from '../src/lib/navigation/document-import-format.mjs';
import {planDocumentImport,splitDocumentDraft,adaptMvpCorpus} from '../src/lib/navigation/document-import.mjs';
import {planDocumentTransaction,maxDocumentTitleLength} from '../src/lib/navigation/document-transaction.mjs';
import {serializeNavigationLedger} from '../src/lib/navigation/identity.mjs';
import {installDocumentImport} from '../src/lib/navigation/document-import-ui.mjs';

const created='2026-12-21T19:00:00.000Z',bytes=text=>new TextEncoder().encode(text);
const doc=(path,id,parent,order)=>({path:'src/content/docs/'+path+'.md',sha:'a'.repeat(40),source:'---\ntitle: '+id+'\nnavigation:\n  id: '+id+'\n  parent: '+(parent??'null')+'\n  order: '+order+'\n---\n\n'});
const snapshot={revision:'a'.repeat(40),ledgerSource:serializeNavigationLedger(['Root','A','B','Aurora']),documents:[doc('index','Root',null,0),doc('a','A','Root',1),doc('b','B','A',1),doc('aurora/index','Aurora','Root',20)]};
const draft=(data,parent='A',position=null)=>({...data,tempId:'@new',parent,position});
test('original exact incl BOM and CRLF, heading spans, opaque and PDF fallback',async()=>{
 const raw=bytes('\uFEFF---\r\ntitle: External\r\n---\r\n# T\r\n\r\n## S\r\n\r\n- x\r\n  - y\r\n');
 const file=await prepareImportFile('test.md',raw);
 assert.deepEqual(file.headings.map(h=>h.level),[1,2]);assert.equal(file.blocks.at(-1).kind,'treetable');
 const receipt=await sealImportRecord({...file,created});
 assert.deepEqual(await recoverImportOriginal(receipt),raw);
 const opaque=await prepareImportFile('test.docx',new Uint8Array([0,255,1]));
 assert.equal(opaque.method,'manual');assert.match(opaque.warning,/conversor/);
 const pdf=await prepareImportFile('test.pdf',bytes('pdf'),{readPdf:async()=>({paginas:['p 1','p 2']})});
 assert.equal(pdf.method,'pdf-text');assert.deepEqual(pdf.headings.map(h=>h.level),[2,2]);
 assert.equal((await prepareImportFile('test.pdf',bytes('pdf'),{readPdf:async()=>{throw Error('invalid');}})).method,'manual');
 assert.equal(splitImportMarkdown('a\n\n- x\n\n| A | B |\n| - | - |\n| 1 | 2 |').blocks.map(b=>b.kind).join(','),'markdown,tree,matrix');
});
test('invalid representations, unsafe links, MDX, cycles, protected scope and fragments fail closed',async()=>{
 const good=await prepareImportFile('a.md',bytes('- X\n  - Y'));
 const scenarios=[
  {...good,blocks:[{id:'b1',kind:'matrix',markdown:'- a'}]},
  {...good,blocks:[{id:'b1',kind:'matrix',markdown:'| A | B |\n| --- | --- |\n| one |'}]},
  {...good,blocks:[{id:'b1',kind:'markdown',markdown:'[x](javascript:alert%281%29)'}]},
  {...good,blocks:[{id:'b1',kind:'tree',markdown:'- {alert(1)}'}]},
  {...good,blocks:[{id:'b1',kind:'markdown',markdown:'[x](doc:@new#ref-missing)'}]},
  {...good,blocks:[{id:'b1',kind:'treetable',markdown:'- x [id=ref-x]'},{id:'b2',kind:'treetable',markdown:'- y [id=ref-x]'}]}
 ];
 for(const item of scenarios)await assert.rejects(planDocumentImport(snapshot,[draft(item)],{created}));
 await assert.rejects(planDocumentImport(snapshot,[draft(good,'Aurora')],{created}),/protegido/);
 await assert.rejects(planDocumentImport(snapshot,[draft(good,'@new')],{created}),/ciclo/);
 await assert.rejects(planDocumentImport(snapshot,[draft(good,'A',10)],{created}),/posición/);
 assert.equal(snapshot.documents.length,4);
});
test('UI: selection, representation correction, review invalidation, one save in sandbox',async()=>{
 const dom=new JSDOM('<details data-branch-id="A"><button data-doc-import>Importar</button></details>',{url:'https://test.example'});
 const {window}=dom,{document}=window;let reads=0,saves=0;
 const until=async predicate=>{for(let i=0;i<100&&!predicate();i++)await new Promise(r=>setTimeout(r,10));assert.ok(predicate());};
 try{
  installDocumentImport(document,{readSnapshot:async(_w,target)=>{reads++;assert.equal(target,'dev/nav-sandbox-test');return snapshot;},
   saveTransaction:async(_w,target,s,changes,plan)=>{saves++;assert.equal(target,'dev/nav-sandbox-test');assert.equal(s,snapshot);assert.equal(plan.reserved.length,1);assert.equal(changes[0].create.imported.blocks[0].kind,'tree');return {commit:'d'.repeat(40),url:'https://example.test/commit'};}});
  document.querySelector('[data-doc-import]').click();
  const dialog=document.querySelector('[data-doc-import-dialog]'),target=dialog.querySelector('input[type=text]'),action=k=>dialog.querySelector('[data-doc-import-action='+k+']'),status=dialog.querySelector('[role=status]'),picker=dialog.querySelector('[data-doc-import-files]');
  target.value='main';action('load').click();await until(()=>status.textContent.includes('ensayo'));assert.equal(reads,0);
  target.value='dev/nav-sandbox-test';target.dispatchEvent(new window.Event('input'));action('load').click();await until(()=>!picker.disabled);
  const input=bytes('- Padre\n  - Hijo');
  Object.defineProperty(picker,'files',{value:[{name:'a.md',size:input.length,arrayBuffer:async()=>input.buffer}]});
  picker.dispatchEvent(new window.Event('change'));await until(()=>!!dialog.querySelector('[data-doc-import-block]'));
  assert.ok(action('save').disabled);action('review').click();await until(()=>!action('save').disabled);
  dialog.querySelector('[data-kind=tree]').click();assert.ok(action('save').disabled);
  action('review').click();await until(()=>!action('save').disabled);assert.equal(saves,0);
  action('save').click();await until(()=>saves===1&&status.textContent.includes('Commit confirmado'));
  assert.ok(action('save').disabled);
 }finally{window.close();}
});

test('MVP-INT-01: malformed and non-text PDF extraction stays manual, original preserved',async()=>{
 const raw=bytes('synthetic pdf');
 for(const paginas of [null,{},[null],[],['   ','---']]){
  const file=await prepareImportFile('scan.pdf',raw,{readPdf:async()=>({paginas})});
  assert.equal(file.method,'manual');
  assert.match(file.warning,/PDF/);
  assert.deepEqual(await recoverImportOriginal(await sealImportRecord({...file,created})),raw);
 }
 const mixed=await prepareImportFile('mixed.pdf',raw,{readPdf:async()=>({paginas:['','Artículo 1']})});
 assert.equal(mixed.method,'pdf-text');assert.match(mixed.warning,/páginas sin texto/);
});

test('MVP-INT-01: conservative TXT opening heading and original evidence',async()=>{
 const raw=bytes('MANUAL DE ESTUDIO\r\n\r\nEste es el contenido.\r\n');
 const file=await prepareImportFile('manual.txt',raw);
 assert.equal(file.method,'text');assert.equal(file.headings.length,1);
 assert.equal(file.headings[0].title,'# MANUAL DE ESTUDIO');
 assert.deepEqual(await recoverImportOriginal(await sealImportRecord({...file,created})),raw);
 for(const source of ['AVISO\\nTexto sin separación','Texto normal\\n\\nOtro párrafo','12345\\n\\nTexto normal']){
  const plain=await prepareImportFile('plain.txt',bytes(source.replaceAll('\\\\n','\\n')));
  assert.equal(plain.headings.length,0);
 }
});

test('MVP-INT-01: STABLE-02 legislative heading labels, ancestry and exact spans',()=>{
 const source='# Norma\n\n## TÍTULO I\n\n### CAPÍTULO I\n\n#### Sección 1.ª\n\n##### Subsección 1.ª\n\n###### Artículo 46 bis.\n\nSegún el artículo primero.\n\n## Disposición final primera.\n\n## ANEXO I\n\n### 1.2 Requisitos\n\n```md\n## Artículo 99\n```\n';
 const result=splitImportMarkdown(source);
 assert.deepEqual(result.headings.map(h=>h.kind),['heading','title','chapter','section','subsection','article','disposition','annex','part']);
 assert.deepEqual(result.headings.map(h=>h.parent),[null,0,1,2,3,4,0,0,7]);
 for(const h of result.headings)assert.equal(source.slice(h.start,h.end),h.title);
 assert.equal(result.blocks.map(b=>b.markdown).join(''),source);
 assert.equal(splitImportMarkdown('Artículo primero.\n---\n').headings[0].kind,'article');
});

test('MVP-INT-01: optional heading split preserves exact spans and uses transaction aliases',async()=>{
 const source='# Norma\n\nIntroducción.\n\n## TÍTULO I\n\n### Artículo 1.\n\nTexto.\n\n## ANEXO I\n\nFinal.\n';
 const item=draft(await prepareImportFile('norma.md',bytes(source)));
 let n=0;const parts=splitDocumentDraft(item,()=> '@part-'+(++n));
 assert.equal(parts.map(p=>p.blocks.map(b=>b.markdown).join('')).join(''),source);
 assert.deepEqual(parts.map(p=>p.parent),['A','@new','@part-1','@new']);
 const result=await planDocumentImport(snapshot,parts,{created});
 assert.equal(result.plan.reserved.length,4);
 for(const c of result.changes.filter(c=>c.create))assert.deepEqual(await recoverImportOriginal(c.create.imported),bytes(source));
 assert.equal(snapshot.documents.length,4);
});

test('MVP-INT-01: large heading batch stores one original payload',async()=>{
 const source='# Norma\n\n'+Array.from({length:133},(_,i)=>'## Artículo '+(i+1)+'.\n\nTexto.\n\n').join('');
 const item=draft(await prepareImportFile('norma.md',bytes(source)));let n=0;
 const parts=splitDocumentDraft(item,()=> '@part-'+(++n));
 const {plan}=await planDocumentImport(snapshot,parts,{created});
 assert.equal(plan.reserved.length,134);
 const receipts=plan.files.filter(f=>f.path.startsWith('imports/documents/')).map(f=>JSON.parse(f.markdown));
 assert.equal(receipts.length,134);assert.equal(receipts.filter(r=>r.original.base64).length,1);
 const owner=receipts.find(r=>r.original.base64);
 for(const r of receipts.filter(r=>r.original.receipt)){assert.equal(r.original.receipt,owner.documentId+'.json');assert.equal(r.original.sha256,owner.original.sha256);}
 assert.deepEqual(await recoverImportOriginal(owner),bytes(source));
});

test('MVP-01 adapter rejects duplicate fragments and plans a shared original',async()=>{
 const source='# Norma\n\nTexto.\n';
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes(source))),b=>b.toString(16).padStart(2,'0')).join('');
 const input={source,output:{source_sha256:hash,nodes:[{id:'root',parent:null,fragments:[]},{id:'a',parent:'root',title:'Norma',fragments:['f1']}]},fragments:[{id:'f1',start:0,end:source.length,text:source}],name:'norma.pdf',bytes:bytes('synthetic pdf'),parent:'A',namespace:'pilot',title:'Piloto'};
 const items=await adaptMvpCorpus(input);
 const {plan}=await planDocumentImport(snapshot,items,{created});
 assert.equal(plan.reserved.length,2);
 await assert.rejects(adaptMvpCorpus({...input,output:{...input.output,nodes:[...input.output.nodes,{id:'b',parent:'root',title:'Duplicado',fragments:['f1']}]}}),/corpus/);
});

test('MVP integration: 459 nodes, two originals, cross references and deterministic allocation',async()=>{
 const items=[];
 for(const [namespace,count] of [['ley39',198],['ley40',261]]){
  const fragments=[],nodes=[{id:'root',parent:null,fragments:[]}];let offset=0;
  for(let i=1;i<count;i++){
   const text='## Artículo '+i+'.\n\nTexto sintético '+i+'.'+(i===2?' [Referencia](doc:@'+namespace+'-1)':'')+'\n\n';
   fragments.push({id:'f'+i,start:offset,end:offset+text.length,text});offset+=text.length;
   nodes.push({id:'n'+i,parent:i===1?'root':'n1',title:'Artículo '+i,fragments:['f'+i]});
  }
  const source=fragments.map(f=>f.text).join('');
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes(source))),b=>b.toString(16).padStart(2,'0')).join('');
  const derived=await adaptMvpCorpus({source,output:{source_sha256:hash,nodes},fragments,name:namespace+'.pdf',bytes:bytes(namespace),parent:'A',namespace,title:namespace});
  assert.equal(derived.map(d=>d.blocks.map(b=>b.markdown).join('')).join(''),source);
  items.push(...derived);
 }
 const before=JSON.stringify(snapshot);
 const {plan}=await planDocumentImport(snapshot,items,{created});
 assert.equal(plan.reserved.length,459);
 assert.equal(new Set(plan.reserved).size,459);
 assert.equal(JSON.stringify(snapshot),before);
 assert.deepEqual((await planDocumentImport(snapshot,items,{created})).plan.files,plan.files);
 const receipts=plan.files.filter(f=>f.path.startsWith('imports/documents/')).map(f=>JSON.parse(f.markdown));
 assert.equal(receipts.length,459);assert.equal(receipts.filter(r=>r.original.base64).length,2);
 for(const item of items){
  const id=plan.aliases[item.tempId],parent=plan.aliases[item.parent]??item.parent;
  assert.equal(plan.index.nodes[id].parent,parent);
 }
 for(const ns of ['ley39','ley40']){
  const id=plan.aliases['@'+ns+'-2'],target=plan.aliases['@'+ns+'-1'];
  assert.ok(plan.files.find(f=>f.id===id).markdown.includes('doc:'+target));
 }
});

test('MVP original size boundary covers the Ley 40 corpus',async()=>{
 const raw=new Uint8Array(616751);
 const original=await makeOriginal('synthetic.pdf',raw);
 assert.equal(original.bytes,616751);
 await assert.rejects(makeOriginal('oversize.pdf',new Uint8Array(5*1024*1024+1)),/5 MiB/);
});


test('ENERO-LITE: insert before unordered protected sibling without changing existing ranks',async()=>{
 const base={...snapshot,documents:snapshot.documents.map(d=>d.path.includes('/aurora/')?{...d,source:d.source.replace('  order: 20\n','')}:d)};
 const result=await planDocumentImport(base,[draft(await prepareImportFile('test.md',bytes('Literal.')),'Root',1)],{created});
 const id=result.plan.aliases['@new'];
 assert.deepEqual(result.plan.index.nodes.Root.children,['A',id,'Aurora']);
 assert.equal(result.plan.index.nodes.Aurora.order,null);
 assert.equal(result.plan.index.nodes.A.order,1);
 assert.ok(!result.plan.files.some(f=>base.documents.some(d=>d.path===f.path)));
 await assert.rejects(planDocumentImport(base,[draft(await prepareImportFile('test.md',bytes('Literal.')),'Root',null)],{created}),/protegido/);
});


test('ENERO-LITE: large original byte decoding preserves canonical Base64 and hash guards',async()=>{
 const raw=Uint8Array.from({length:616751},(_,i)=>(i*31+17)&255);
 const original=await makeOriginal('large.pdf',raw);
 assert.deepEqual(validateOriginal(original),raw);
 assert.throws(()=>validateOriginal({...original,base64:original.base64.slice(0,-1)+'!'}));
 assert.throws(()=>validateOriginal({...original,bytes:original.bytes-1}));
 const record=await sealImportRecord({original,method:'manual',blocks:[{id:'b1',kind:'markdown',markdown:''}],created});
 assert.deepEqual(await recoverImportOriginal(record),raw);
 await assert.rejects(recoverImportOriginal({...record,original:{...original,sha256:'0'.repeat(64)}}),/huella/);
});

const sampleNorm='BOE-A-2099-999999'; // synthetic, not an actual legal source
async function corpusFixture({norm=sampleNorm,namespace='test-corpus',text='Literal de ensayo.',parent='@container'}={}){
 const parts=['Referencia: '+norm+'\n\n','## Artículo 1.\n\n'+text+'\n'];
 let offset=0;
 const fragments=parts.map((text,i)=>{const start=offset;offset+=Array.from(text).length;return {id:'f'+i,start,end:offset,text};});
 const source=parts.join(''),source_sha256=Buffer.from(await crypto.subtle.digest('SHA-256',bytes(source))).toString('hex');
 const output={source_sha256,nodes:[{id:'root',parent:null,fragments:['f0']},{id:'article-1',parent:'root',title:'Artículo 1',fragments:['f1']}]};
 return adaptMvpCorpus({source,output,fragments,name:norm+'.pdf',bytes:bytes('synthetic '+norm),parent,namespace,title:'Norma sintética'});
}
function snapshotAfter(s,plan){
 const ledger=plan.files.find(f=>f.path==='navigation-ids.json');
 return {...s,ledgerSource:ledger.markdown,documents:[...s.documents,...plan.files.filter(f=>f.id).map(f=>({path:f.path,source:f.markdown,sha:'a'.repeat(40)}))]};
}
test('ENERO-LITE: native BOE corpus retry is a no-op, with reused IDs and no extra container',async()=>{
 const items=[{tempId:'@container',parent:'A',position:null,title:'Normas'},...await corpusFixture()];
 const first=await planDocumentImport(snapshot,items,{created});
 assert.equal(first.plan.reserved.length,3);
 const next=snapshotAfter(snapshot,first.plan);
 const retry=await planDocumentImport(next,items,{created:'2026-12-26T05:00:00.000Z'});
 assert.throws(()=>planDocumentTransaction(next,first.changes),/corpus ya importado/);
 assert.deepEqual(retry.changes,[]);assert.deepEqual(retry.plan.files,[]);assert.deepEqual(retry.plan.reserved,[]);
 assert.equal(retry.reused['@test-corpus-0'],first.plan.aliases['@test-corpus-0']);
 assert.equal(retry.reused['@test-corpus-1'],first.plan.aliases['@test-corpus-1']);
 // Different provisional alias and a changed destination are still a retry,
 // not an implicit move/reset of existing identities.
 const changed=await corpusFixture({namespace:'other',parent:'B'});
 const again=await planDocumentImport(next,changed,{created});
 assert.deepEqual(again.plan.files,[]);assert.equal(again.reused['@other-1'],first.plan.aliases['@test-corpus-1']);
 // An editorial move or rename does not erase source identity or trigger a reset.
 const article=first.plan.aliases['@test-corpus-1'];
 const move=planDocumentTransaction(next,[{id:article,parent:'B',order:10,title:'Título editorial'}]);
 const moved={...next,documents:next.documents.map(d=>move.files.some(f=>f.path===d.path)?{...d,source:move.files.find(f=>f.path===d.path).markdown}:d)};
 const retryMoved=await planDocumentImport(moved,items,{created});
 assert.equal(retryMoved.reused['@test-corpus-1'],article);assert.equal(retryMoved.plan.files.length,0);
 const receipts=first.plan.files.filter(f=>f.path.startsWith('imports/documents/')).map(f=>JSON.parse(f.markdown));
 assert.equal(receipts.length,2);assert.ok(receipts.every(r=>r.corpus.norm===sampleNorm));
 assert.ok(first.plan.files.filter(f=>f.id&&f.markdown.includes('astroxmind-corpus:')).length===2);
});
test('ENERO-LITE: changed, partial, mixed or legacy BOE identity fails closed',async()=>{
 const baseItems=await corpusFixture({parent:'A'}),first=await planDocumentImport(snapshot,baseItems,{created}),next=snapshotAfter(snapshot,first.plan);
 const changed=await corpusFixture({parent:'A',text:'Versión diferente.'});
 await assert.rejects(planDocumentImport(next,changed,{created}),/reconciliación explícita/);
 const edited=baseItems.map((i,n)=>n?{...i,blocks:i.blocks.map(b=>({...b,markdown:b.markdown+' añadido'}))}:i);
 await assert.rejects(planDocumentImport(next,edited,{created}),/reconciliación explícita/);
 await assert.rejects(planDocumentImport(next,baseItems.slice(0,1),{created}),/parcial/);
 const other=await corpusFixture({norm:'BOE-A-2099-999998',namespace:'other',parent:'A'});
 await assert.rejects(planDocumentImport(next,[...baseItems,...other],{created}),/mezcla/);
 const unrelated={tempId:'@unrelated',parent:'A',position:null,title:'Otro documento'};
 await assert.rejects(planDocumentImport(next,[...baseItems,unrelated],{created}),/ajenas/);
 const legacy={...snapshot,ledgerSource:serializeNavigationLedger(['Root','A','B','Aurora','Legacy']),documents:[...snapshot.documents,{...doc('fuentes/legislacion/test','Legacy','Root',99),source:doc('fuentes/legislacion/test','Legacy','Root',99).source+'[BOE](https://www.boe.es/buscar/act.php?id='+sampleNorm+')\n'}]};
 await assert.rejects(planDocumentImport(legacy,baseItems,{created}),/sin identidad de corpus/);
});


test('long legislative heading is preserved, title bounds shared with review UI',async()=>{
 const title='Artículo de ensayo '+ 'x'.repeat(maxDocumentTitleLength-'Artículo de ensayo '.length);
 assert.equal(title.length,maxDocumentTitleLength);
 const source='# '+title+'\n\nTexto de ensayo sin contenido normativo.\n';
 const file=await prepareImportFile('test.md',bytes(source));
 const {plan}=await planDocumentImport(snapshot,[draft({...file,title})],{created});
 assert.equal(plan.reserved.length,1);
 const document=plan.files.find(f=>f.path.startsWith('src/content/docs/estudio-documentos/'));
 assert.ok(document.markdown.includes(title));
 const receipt=JSON.parse(plan.files.find(f=>f.path.startsWith('imports/documents/')).markdown);
 assert.deepEqual(await recoverImportOriginal(receipt),bytes(source));
 await assert.rejects(planDocumentImport(snapshot,[draft({...file,title:title+'x'})],{created}),/título nuevo inválido/);
 await assert.rejects(planDocumentImport(snapshot,[draft({...file,title:'a\nb'})],{created}),/título nuevo inválido/);
});

test('ENERO-LITE: explicit DOUE identity with long literal Markdown, bounded and idempotent',async()=>{
 const {maxDocumentMarkdownChars,parseSafeMarkdown}=await import('../src/lib/navigation/document-block-format.mjs');
 const {validateCorpusIdentity,readCorpusMarker}=await import('../src/lib/navigation/document-import-format.mjs');
 const norm='DOUE-L-2099-999999',literal='Párrafo sintético de prueba.\n\n'.repeat(6000);
 const items=await corpusFixture({norm,parent:'A',text:literal});
 const text=items[1].blocks.map(b=>b.markdown).join('');assert(text.length>120000&&text.length<maxDocumentMarkdownChars);
 assert.equal(text,'## Artículo 1.\n\n'+literal+'\n');
 const first=await planDocumentImport(snapshot,items,{created}),next=snapshotAfter(snapshot,first.plan);
 const records=first.plan.files.filter(f=>f.path.startsWith('imports/documents/')).map(f=>JSON.parse(f.markdown));
 assert.equal(records.length,2);assert(records.every(r=>r.corpus.norm===norm));
 for(const r of records){const d=first.plan.files.find(f=>f.id===r.documentId);assert.deepEqual(readCorpusMarker(d.markdown),r.corpus);}
 assert.equal(records.find(r=>r.corpus.unit==='article-1').blocks.map(b=>b.markdown).join(''),text);
 const retry=await planDocumentImport(next,items,{created});assert.equal(retry.plan.files.length,0);assert.equal(Object.keys(retry.reused).length,2);
 const invalid={...records[0].corpus,norm:'OTHER-2099-999999'};assert.throws(()=>validateCorpusIdentity(invalid),/identidad/);
 const tooLong='x'.repeat(maxDocumentMarkdownChars+1);assert.throws(()=>splitImportMarkdown(tooLong),/grande/);assert.throws(()=>parseSafeMarkdown(tooLong),/inválido/);
});

test('ENERO-LITE: large original is partitioned atomically and recovered from owner or child',async()=>{
 const {hydrateArchivedOriginal,originalPartChars,maxInlineOriginalBytes}=await import('../src/lib/navigation/document-import-format.mjs');
 const {mkdtempSync,writeFileSync,readFileSync,rmSync,existsSync}=await import('node:fs');
 const {tmpdir}=await import('node:os');const {join,basename}=await import('node:path');const {spawnSync}=await import('node:child_process');
 const norm='BOE-A-2099-999997',source='Referencia: '+norm+'\n\n',txt='Texto literal de ensayo.\n';
 const f=[{id:'f0',start:0,end:source.length,text:source},{id:'f1',start:source.length,end:source.length+txt.length,text:txt}];
 const raw=Uint8Array.from({length:maxInlineOriginalBytes+645123},(_,i)=>(i*31+7)&255);
 const source_sha256=Buffer.from(await crypto.subtle.digest('SHA-256',bytes(source+txt))).toString('hex');
 const items=await adaptMvpCorpus({source:source+txt,output:{source_sha256,nodes:[{id:'root',parent:null,fragments:['f0']},{id:'article-1',parent:'root',title:'Artículo 1',fragments:['f1']}]},fragments:f,name:norm+'.pdf',bytes:raw,parent:'A',namespace:'chunk',title:'Norma sintética'});
 const {plan}=await planDocumentImport(snapshot,items,{created});
 const receipts=plan.files.filter(f=>f.path.endsWith('.json')&&f.path.startsWith('imports/documents/')).map(f=>JSON.parse(f.markdown));
 const owner=receipts.find(r=>r.original.parts),child=receipts.find(r=>r.original.receipt);assert(owner&&child);assert(!('base64' in owner.original));assert.equal(child.original.receipt,owner.documentId+'.json');
 const parts=plan.files.filter(f=>f.path.endsWith('.b64'));assert.equal(parts.length,owner.original.parts);assert(parts.length>1);assert(parts.every(f=>f.markdown.length<=originalPartChars));
 const map=new Map(parts.map(f=>[basename(f.path),f.markdown]));
 const hydrated=await hydrateArchivedOriginal(owner.original,owner.documentId,name=>map.get(name));assert.deepEqual(await recoverImportOriginal({...owner,original:hydrated}),raw);
 await assert.rejects(hydrateArchivedOriginal(owner.original,'../unsafe',name=>map.get(name)),/propietario/);
 await assert.rejects(hydrateArchivedOriginal({...owner.original,parts:owner.original.parts+1},owner.documentId,name=>map.get(name)),/manifiesto/);
 await assert.rejects(hydrateArchivedOriginal(owner.original,owner.documentId,()=>undefined),/parte/);
 const first=basename(parts[0].path),bad=await hydrateArchivedOriginal(owner.original,owner.documentId,name=>name===first?(map.get(name)[0]==='A'?'B':'A')+map.get(name).slice(1):map.get(name));
 await assert.rejects(recoverImportOriginal({...owner,original:bad}),/huella/);
 const next=snapshotAfter(snapshot,plan),retry=await planDocumentImport(next,items,{created});assert.equal(retry.plan.files.length,0);assert.equal(Object.keys(retry.reused).length,2);
 const dir=mkdtempSync(join(tmpdir(),'ax-original-'));
 try{
  for(const file of plan.files.filter(f=>f.path.startsWith('imports/documents/')))writeFileSync(join(dir,basename(file.path)),file.markdown);
  const cli=new URL('../scripts/document-import-original.mjs',import.meta.url);
  for(const r of [owner,child]){const output=join(dir,r.documentId+'.pdf');const result=spawnSync(process.execPath,[cli.pathname,join(dir,r.documentId+'.json'),output],{encoding:'utf8'});assert.equal(result.status,0,result.stderr);assert.deepEqual(readFileSync(output),Buffer.from(raw));}
  rmSync(join(dir,first));const target=join(dir,'no-file.pdf');const result=spawnSync(process.execPath,[cli.pathname,join(dir,child.documentId+'.json'),target],{encoding:'utf8'});assert.notEqual(result.status,0);assert.equal(existsSync(target),false);
 }finally{rmSync(dir,{recursive:true,force:true});}
});
