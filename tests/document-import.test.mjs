import {test} from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {makeOriginal,prepareImportFile,recoverImportOriginal,sealImportRecord,splitImportMarkdown} from '../src/lib/navigation/document-import-format.mjs';
import {planDocumentImport,splitDocumentDraft,adaptMvpCorpus} from '../src/lib/navigation/document-import.mjs';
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
 await assert.rejects(makeOriginal('oversize.pdf',new Uint8Array(640*1024+1)),/640 KiB/);
});
