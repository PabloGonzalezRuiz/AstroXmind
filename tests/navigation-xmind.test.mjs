import {test} from 'node:test';
import assert from 'node:assert/strict';
import {tt05CoreAsset} from '../src/lib/tt05-core-pin.mjs';
import {exportNavigationXmind,planNavigationXmindImport} from '../src/lib/navigation/xmind-navigation.mjs';
import {serializeNavigationLedger} from '../src/lib/navigation/identity.mjs';

const core=await import(new URL('../dist/'+tt05CoreAsset,import.meta.url));
const sha='a'.repeat(40);
const page=(id,parent,order)=>({sha,path:'src/content/docs/'+id+'.md',source:'---\ntitle: '+id+'\nnavigation:\n  id: '+id+'\n  parent: '+(parent??'null')+'\n  order: '+order+'\n---\n\n'+id+' body\n'});
const snapshot={revision:sha,ledgerSource:serializeNavigationLedger(['Root','A','B','C']),documents:[page('Root',null,0),page('A','Root',10),page('B','A',10),page('C','Root',20)]};
function edit(bytes,fn){
 const doc=core.readNativeXMind(bytes);fn(doc.sheets[0].raw.rootTopic,doc);
 return core.zipSync(Object.fromEntries(doc.entries.map(e=>[e.name,e.name==='content.json'?core.strToU8(JSON.stringify(doc.content)):e.readBytes()])));
}
test('editable navigation single sheet: unchanged, move, title, reorder, create and reimport',()=>{
 const {bytes}=exportNavigationXmind(core,snapshot,'Root');
 const doc=core.readNativeXMind(bytes);
 assert.equal(doc.sheets.length,1);assert.equal(doc.metadata.dataStructureVersion,'3');assert.equal(doc.metadata.layoutEngineVersion,'5');
 assert.equal(doc.sheets[0].raw.theme.map.properties['svg:fill'],'#000000');
 assert.deepEqual(doc.diagnostics,[]);
 assert.equal(planNavigationXmindImport(core,bytes,snapshot,'Root').plan.files.length,0);
 const edited=edit(bytes,root=>{
  const [a,c]=root.children.attached;
  c.children.attached.push(a.children.attached.pop());
  a.title='A revisado';
  root.children.attached=[c,a,{id:'nuevo',title:'Nuevo padre',children:{attached:[{id:'nuevo-hijo',title:'Nuevo hijo'}]}}];
 });
 const {plan}=planNavigationXmindImport(core,edited,snapshot,'Root');
 assert.equal(plan.index.nodes.B.parent,'C');assert.equal(plan.index.nodes.A.title,'A revisado');
 assert.deepEqual(plan.index.nodes.Root.children,['C','A',plan.reserved[0]]);
 assert.equal(plan.index.nodes[plan.reserved[1]].parent,plan.reserved[0]);
 assert.equal(plan.files.filter(f=>f.id==='B').length,1);
 const sources=new Map(snapshot.documents.map(d=>[d.path,d]));
 for(const file of plan.files.filter(f=>f.id))sources.set(file.path,{path:file.path,sha,source:file.markdown});
 const next={revision:'b'.repeat(40),ledgerSource:plan.files.find(f=>f.path==='navigation-ids.json').markdown,documents:[...sources.values()]};
 const again=exportNavigationXmind(core,next,'Root');
 assert.equal(planNavigationXmindImport(core,again.bytes,next,'Root').plan.files.length,0);
 assert.throws(()=>planNavigationXmindImport(core,bytes,next,'Root'),/obsoleta/);
});
test('selected scope cannot delete, impersonate, lose identity or include another sheet',()=>{
 const {bytes}=exportNavigationXmind(core,snapshot,'A');
 assert.equal(planNavigationXmindImport(core,bytes,snapshot,'A').plan.files.length,0);
 assert.throws(()=>planNavigationXmindImport(core,bytes,snapshot,'Root'),/origen/);
 assert.throws(()=>planNavigationXmindImport(core,edit(bytes,r=>r.children.attached=[]),snapshot,'A'),/faltan documentos/);
 assert.throws(()=>planNavigationXmindImport(core,edit(bytes,r=>delete r.children.attached[0].notes),snapshot,'A'),/perdido/);
 assert.throws(()=>planNavigationXmindImport(core,edit(bytes,r=>r.children.attached.push({...r.children.attached[0],id:'duplicate'})),snapshot,'A'),/copiada/);
 assert.throws(()=>planNavigationXmindImport(core,edit(bytes,(r,d)=>d.content.push({...d.content[0],id:'other'})),snapshot,'A'),/única hoja/);
 const changed=edit(bytes,r=>r.children.attached.push({id:'extra',title:'Extra'}));
 const plan=planNavigationXmindImport(core,changed,snapshot,'A').plan;
 assert.equal(plan.index.nodes.C.parent,'Root');assert.equal(plan.index.nodes[plan.reserved[0]].parent,'A');
});

test('experimental UI: explicit sandbox only, review before one commit, no main write',async()=>{
 const {JSDOM}=await import('jsdom');
 const {installNavigationXmind}=await import('../src/lib/navigation/xmind-navigation-ui.mjs');
 const dom=new JSDOM('<details data-branch-id="Root"><button data-nav-xmind-experiment>Editar</button></details>',{url:'https://test.example'});
 const {window}=dom,{document}=window;
 let reads=0,saves=0;
 try{
  installNavigationXmind(document,{loadCore:async()=>core,readSnapshot:async(_w,target)=>{
   reads++;assert.equal(target,'dev/nav-sandbox-test');return snapshot;
  },saveTransaction:async(_w,target,s,changes,plan)=>{
   saves++;assert.equal(target,'dev/nav-sandbox-test');assert.equal(s,snapshot);assert.equal(changes.length,1);assert.equal(plan.reserved.length,1);
   return {url:'https://example.test/commit',commit:'c'.repeat(40)};
  }});
  document.querySelector('[data-nav-xmind-experiment]').click();
  const dialog=document.querySelector('[data-nav-xmind-dialog]'),target=dialog.querySelector('input[type=text]'),save=dialog.querySelector('[data-nav-xmind=save]'),picker=dialog.querySelector('[data-nav-xmind=file]'),status=dialog.querySelector('[role=status]');
  assert.ok(dialog.open);assert.ok(save.disabled);
  target.value='main';dialog.querySelector('[data-nav-xmind=import]').click();assert.match(status.textContent,/ensayo/);assert.equal(reads,0);
  target.value='dev/nav-sandbox-test';target.dispatchEvent(new window.Event('input'));
  const {bytes}=exportNavigationXmind(core,snapshot,'Root'),edited=edit(bytes,r=>r.children.attached.push({id:'extra',title:'Extra'}));
  Object.defineProperty(picker,'files',{value:[{name:'map.xmind',size:edited.length,arrayBuffer:async()=>Uint8Array.from(edited).buffer}]});
  picker.dispatchEvent(new window.Event('change'));
  const until=async predicate=>{for(let i=0;i<200&&!predicate();i++)await new Promise(r=>setTimeout(r,10));assert.ok(predicate());};
  await until(()=>!save.disabled);
  assert.equal(saves,0);assert.match(status.textContent,/Nada guardado/);
  save.click();await until(()=>saves===1&&status.textContent.includes('Commit confirmado'));assert.equal(reads,1);
  assert.equal(save.hidden,true);
 }finally{window.close();}
});

test('DOC-IMPORT-01: native TreeTable uses shared PMD projection; unsupported map is retained opaque',async()=>{
 const {prepareImportFile,recoverImportOriginal,sealImportRecord}=await import('../src/lib/navigation/document-import-format.mjs');
 const {createSemanticArchive}=await import('../src/lib/xmind-pmd.mjs');
 const archive=createSemanticArchive(core,'- Tema\n  - Hijo','Tema',null,new Map(),null,{formatVersion:'DL'}).archive;
 const loaded=await prepareImportFile('map.xmind',archive,{loadCore:async()=>core});
 assert.equal(loaded.method,'xmind-treetable');assert.equal(loaded.blocks[0].kind,'treetable');
 assert.match(loaded.blocks[0].markdown,/Hijo/);
 assert.deepEqual(await recoverImportOriginal(await sealImportRecord({...loaded,created:'2026-12-21T19:00:00.000Z'})),archive);
 const navigation=exportNavigationXmind(core,snapshot,'Root').bytes;
 const opaque=await prepareImportFile('nav.xmind',navigation,{loadCore:async()=>core});
 assert.equal(opaque.method,'manual');assert.match(opaque.warning,/sin proyección/);
});

test('edited XMind cannot move a protected descendant or hide it through a parent move',()=>{
 const protectedSnapshot=structuredClone(snapshot);
 protectedSnapshot.documents[2].path='src/content/docs/Aurora.md';
 const {bytes}=exportNavigationXmind(core,protectedSnapshot,'Root');
 const edited=edit(bytes,root=>{
  const [a,c]=root.children.attached;
  c.children.attached.push(a);
  root.children.attached=[c];
 });
 assert.throws(()=>planNavigationXmindImport(core,edited,protectedSnapshot,'Root'),/protegido/);
 assert.equal(planNavigationXmindImport(core,bytes,protectedSnapshot,'Root').plan.files.length,0);
});
test('historical UI reviews prior topology, invalidates on change and saves only explicitly',async()=>{
 const {JSDOM}=await import('jsdom');
 const {installNavigationXmind}=await import('../src/lib/navigation/xmind-navigation-ui.mjs');
 const dom=new JSDOM('<details data-branch-id="A"><button data-nav-xmind-experiment>Editar</button></details>',{url:'https://test.example'});
 const {window}=dom,{document}=window;
 const historical=structuredClone(snapshot);historical.revision='b'.repeat(40);
 historical.documents[1].source=historical.documents[1].source.replace('title: A','title: A histórico');
 let saves=0;
 try{
  installNavigationXmind(document,{readSnapshot:async()=>snapshot,readHistorical:async(_w,target,s,ref)=>{
   assert.equal(target,'dev/nav-sandbox-test');assert.equal(s,snapshot);assert.equal(ref,historical.revision);return historical;
  },saveTransaction:async(_w,target,s,changes,plan,options)=>{
   saves++;assert.equal(target,'dev/nav-sandbox-test');assert.equal(s,snapshot);assert.equal(changes[0].title,'A histórico');
   assert.equal(plan.files.length,1);assert.deepEqual(options.history.ids,['A','B']);assert.equal(options.history.snapshot,historical);
   return {url:'https://example.test/commit',commit:'c'.repeat(40)};
  }});
  document.querySelector('[data-nav-xmind-experiment]').click();
  const dialog=document.querySelector('[data-nav-xmind-dialog]'),target=dialog.querySelector('input[type=text]'),history=dialog.querySelector('[data-nav-xmind=history]'),save=dialog.querySelector('[data-nav-xmind=save]'),restore=dialog.querySelector('[data-nav-xmind=restore]'),status=dialog.querySelector('[role=status]');
  target.value='dev/nav-sandbox-test';target.dispatchEvent(new window.Event('input'));
  history.value=historical.revision;restore.click();
  const until=async predicate=>{for(let i=0;i<200&&!predicate();i++)await new Promise(r=>setTimeout(r,10));assert.ok(predicate());};
  await until(()=>!save.disabled);assert.equal(saves,0);assert.match(status.textContent,/Restauración/);
  history.dispatchEvent(new window.Event('input'));assert.equal(save.disabled,true);restore.click();await until(()=>!save.disabled);
  save.click();await until(()=>saves===1&&status.textContent.includes('Commit confirmado'));
 }finally{window.close();}
});

test('heterogeneous one-sheet exchange: text, tree, TreeTable, matrix, movement, conversion, create, atomic roundtrip',async()=>{
 const {exportContentXmind,planContentXmindImport}=await import('../src/lib/navigation/xmind-content.mjs');
 const {contentFixture,applyContentPlan}=await import('./navigation-content-fixture.mjs');
 const {mockGit,nextCommit}=await import('./navigation-git-helper.mjs');
 const {readDocumentSnapshot,saveDocumentTransaction}=await import('../src/lib/navigation/document-persist.mjs');
 const {documentSnapshot,copyDocumentBranch,planDocumentTransaction}=await import('../src/lib/navigation/document-transaction.mjs');
 const {splitDocumentSource}=await import('../src/lib/navigation/document-source.mjs');
 const {readContentBlocks}=await import('../src/lib/navigation/document-blocks.mjs');
 const fixture=contentFixture(),mock=mockGit(fixture),base=await readDocumentSnapshot({atob},fixture.target,{request:mock.request});
 const {bytes}=await exportContentXmind(core,base,'Root');
 const xmind=core.readNativeXMind(bytes);
 assert.equal(xmind.sheets.length,1);assert.deepEqual(xmind.diagnostics,[]);
 assert.equal((await planContentXmindImport(core,bytes,base,'Root')).plan.files.length,0);
 const updated=edit(bytes,root=>{
  const [a,b,c,rootBlock]=root.children.attached;
  const [opaque,text,table,tree]=b.children.attached;
  assert.equal(opaque.title,'O');
  a.children.attached[0].children.attached[0].title='│ Texto revisado [enlace](doc:B#ref-raiz).';
  text.title='Bloque: treetable'; // same literal, explicit compatible conversion
  table.children.attached[0].children.attached[0].title='Celda revisada';
  c.children.attached[0].children.attached[1].children.attached[1].title='Celda 2: dato \\| nuevo';
  b.children.attached.pop();c.children.attached.push(tree); // move entire unanchored block
  const newDoc={id:'nuevo-documento',title:'D',children:{attached:[{id:'nuevo-bloque',title:'Nuevo bloque: markdown',children:{attached:[{id:'nueva-linea',title:'│ Texto de D'}]}}]}};
  root.children.attached=[c,a,newDoc,b,rootBlock];
 });
 const {changes,plan}=await planContentXmindImport(core,updated,base,'Root');
 const [d]=plan.reserved;
 assert.deepEqual(plan.index.nodes.Root.children,['C','A',d,'B']);
 assert.equal(plan.index.nodes.O.parent,'B');
 assert.equal(plan.index.nodes[d].created!==null,true);
 assert.equal(plan.files.filter(f=>f.id).length,4);
 assert.ok(mock.calls.every(c=>c.method==='GET'));
 const read=(id,s)=>{const f=documentSnapshot(s).files.get(id);return readContentBlocks(splitDocumentSource(f.source).body,f.path,id);};
 const next=applyContentPlan(base,plan,nextCommit),bb=read('B',next),cc=read('C',next);
 assert.deepEqual(bb.map(b=>[b.id,b.kind]),[['B:b1','treetable'],['B:b2','treetable']]);
 assert.match(bb[1].markdown,/Celda revisada/);assert.match(cc[0].markdown,/dato \\\| nuevo/);
 assert.equal(cc[1].id,'B:b3');assert.equal(read(d,next)[0].id,'nuevo:nuevo-bloque');
 assert.match(read('A',next)[0].markdown,/doc:B#ref-raiz/);
 assert.equal(documentSnapshot(next).files.get('O').source,documentSnapshot(base).files.get('O').source);
 const result=await saveDocumentTransaction({atob},fixture.target,base,changes,plan,{request:mock.request});
 assert.equal(result.commit,nextCommit);assert.equal(mock.patches,1);
 assert.equal(mock.written.size,5);assert.ok(mock.written.has('navigation-ids.json'));
 assert.ok(mock.written.get('src/content/docs/B.mdx').includes('previous-blob:'));
 await assert.rejects(saveDocumentTransaction({atob},fixture.target,base,changes,plan,{request:mock.request}),/obsoleta/);
 assert.equal(mock.patches,1);
 const repeat=await exportContentXmind(core,next,'Root');
 assert.equal((await planContentXmindImport(core,repeat.bytes,next,'Root')).plan.files.length,0);
 await assert.rejects(planContentXmindImport(core,bytes,next,'Root'),/obsoleta/);
 const copy=planDocumentTransaction(next,copyDocumentBranch(next,'C','Root',100));
 const cloned=applyContentPlan(next,copy,'e'.repeat(40)),fork=read(copy.reserved[0],cloned);
 assert.deepEqual(fork.map(b=>b.kind),cc.map(b=>b.kind));assert.ok(fork.every(b=>!cc.some(c=>c.id===b.id)));
});

test('heterogeneous exchange fails closed: ambiguous conversion, loss, forged binding, matrix and concurrency',async()=>{
 const {exportContentXmind,planContentXmindImport}=await import('../src/lib/navigation/xmind-content.mjs');
 const {contentFixture}=await import('./navigation-content-fixture.mjs');
 const {mockGit}=await import('./navigation-git-helper.mjs');
 const {saveDocumentTransaction}=await import('../src/lib/navigation/document-persist.mjs');
 const fixture=contentFixture(),{bytes}=await exportContentXmind(core,fixture,'Root');
 const verify=(fn,pattern)=>assert.rejects(planContentXmindImport(core,edit(bytes,fn),fixture,'Root'),pattern);
 const b=r=>r.children.attached[1],table=r=>b(r).children.attached[2],matrix=r=>r.children.attached[2].children.attached[0];
 await verify(r=>b(r).children.attached.pop(),/faltan bloques/);
 await verify(r=>{const t=table(r);b(r).children.attached.push({...t,id:'clonado',children:{attached:[]}});},/copiada/);
 await verify(r=>{table(r).title='Bloque: matrix';},/matriz/);
 await verify(r=>{table(r).children.attached[0].title='Raíz sin ancla';},/ancla/);
 await verify(r=>{matrix(r).children.attached[1].children.attached.pop();},/columnas/);
 await verify(r=>{matrix(r).children.attached[1].children.attached[1].title='Celda 2: dato | extra';},/ambigua/);
 await verify(r=>{b(r).children.attached[0].children.attached[0].title='Bloque: markdown';},/opaco/);
 await verify(r=>{const t=table(r);b(r).children.attached.splice(2,1);r.children.attached[2].children.attached.push(t);},/ancla/);
 const changed=edit(bytes,r=>{r.children.attached[0].children.attached[0].children.attached[0].title='│ nuevo texto';});
 const {changes,plan}=await planContentXmindImport(core,changed,fixture,'Root');
 for(const scenario of [{raceAt:4},{failAt:'verify'},{raceAtPatch:true}]){
  const mock=mockGit(fixture,scenario);
  await assert.rejects(saveDocumentTransaction({atob},fixture.target,fixture,changes,plan,{request:mock.request}));
  assert.notEqual(mock.head,'d'.repeat(40));
 }
 const protectedFixture=contentFixture();protectedFixture.documents[1].path='src/content/docs/Aurora.md';
 const protectedBytes=(await exportContentXmind(core,protectedFixture,'Root')).bytes;
 await assert.rejects(planContentXmindImport(core,edit(protectedBytes,r=>{r.children.attached[0].children.attached[0].children.attached[0].title='│ No';}),protectedFixture,'Root'));
});

test('v2 experimental UI reviews heterogeneous content and copies a compatible branch with fresh identities',async()=>{
 const {JSDOM}=await import('jsdom');
 const {installNavigationXmind}=await import('../src/lib/navigation/xmind-navigation-ui.mjs');
 const {contentFixture}=await import('./navigation-content-fixture.mjs');
 const {exportContentXmind}=await import('../src/lib/navigation/xmind-content.mjs');
 const fixture=contentFixture(),dom=new JSDOM('<details data-branch-id="C"><button data-nav-xmind-experiment>Editar</button></details>',{url:'https://test.example'});
 const {window}=dom,{document}=window;
 let saves=0;
 const until=async predicate=>{for(let i=0;i<200&&!predicate();i++)await new Promise(r=>setTimeout(r,10));assert.ok(predicate());};
 try{
  installNavigationXmind(document,{loadCore:async()=>core,readSnapshot:async()=>fixture,saveTransaction:async(_w,target,s,changes,plan)=>{
   assert.equal(target,fixture.target);assert.equal(s,fixture);assert.equal(saves++,0);
   assert.equal(changes[0].id,'C');assert.match(changes[0].blocks[0].markdown,/celda revisada/);assert.equal(plan.files.length,1);
   return {commit:'d'.repeat(40),url:'https://example.test/commit'};
  }});
  document.querySelector('[data-nav-xmind-experiment]').click();
  const dialog=document.querySelector('[data-nav-xmind-dialog]'),select=k=>dialog.querySelector('[data-nav-xmind='+k+']'),target=dialog.querySelector('input[type=text]'),save=select('save');
  target.value=fixture.target;target.dispatchEvent(new window.Event('input'));
  select('copy-load').click();await until(()=>!select('copy-review').disabled);
  select('copy-review').click();await until(()=>!save.disabled);
  assert.match(dialog.querySelector('[role=status]').textContent,/1 IDs nuevos/);
  assert.equal(saves,0);select('copy-order').dispatchEvent(new window.Event('input'));assert.equal(save.disabled,true);
  const {bytes}=await exportContentXmind(core,fixture,'C');
  const edited=edit(bytes,r=>{r.children.attached[0].children.attached[1].children.attached[1].title='Celda 2: celda revisada';});
  const picker=select('file');Object.defineProperty(picker,'files',{value:[{name:'rama.xmind',size:edited.length,arrayBuffer:async()=>Uint8Array.from(edited).buffer}]});
  picker.dispatchEvent(new window.Event('change'));await until(()=>!save.disabled);
  assert.match(dialog.querySelector('[data-branch-xmind-review]').textContent,/celda revisada/);assert.equal(saves,0);
  save.click();await until(()=>saves===1&&dialog.querySelector('[role=status]').textContent.includes('Commit confirmado'));
 }finally{window.close();}
});


test('P08-FIX: detached copied source line is recovered only with explicit destination',async()=>{
 const {exportContentXmind,reviewNavigationExchange,OrphanContentError}=await import('../src/lib/navigation/xmind-content.mjs');
 const {contentFixture,applyContentPlan}=await import('./navigation-content-fixture.mjs');
 const {mockGit,nextCommit}=await import('./navigation-git-helper.mjs');
 const {readDocumentSnapshot,saveDocumentTransaction}=await import('../src/lib/navigation/document-persist.mjs');
 const fixture=contentFixture(),mock=mockGit(fixture);
 const base=await readDocumentSnapshot({atob},fixture.target,{request:mock.request});
 const {bytes}=await exportContentXmind(core,base,'Root');
 const edited=edit(bytes,r=>{
  r.children.attached[2].children.attached.push({id:'empty-block',title:'Nuevo bloque: markdown'});
  r.children.attached.push({id:'copied-line',title:'│ Copia independiente.'});
 });
 const before=Buffer.from(edited);
 await assert.rejects(reviewNavigationExchange(core,edited,base,'Root'),e=>{
  assert.ok(e instanceof OrphanContentError);
  assert.deepEqual(e.orphans,[{id:'copied-line',title:'│ Copia independiente.',path:['Root']}]);
  assert.deepEqual(e.destinations,[{id:'empty-block',path:['Root','C','Nuevo bloque: markdown']}]);
  return true;
 });
 for(const relocations of [[{source:'copied-line',target:'missing'}],[{source:'wrong',target:'empty-block'}],[{source:'copied-line',target:'empty-block'},{source:'copied-line',target:'empty-block'}]])
  await assert.rejects(reviewNavigationExchange(core,edited,base,'Root',{relocations}),/reubicación|confirma/);
 assert.equal(mock.patches,0);
 const relocations=[{source:'copied-line',target:'empty-block'}];
 const {changes,plan}=await reviewNavigationExchange(core,edited,base,'Root',{relocations});
 assert.deepEqual(Buffer.from(edited),before);
 assert.deepEqual(plan.reserved,[]);
 assert.equal(changes.length,1);assert.equal(changes[0].id,'C');
 assert.deepEqual(changes[0].blocks[1],{id:'nuevo:empty-block',kind:'markdown',markdown:'Copia independiente.'});
 assert.equal(plan.files.length,1);
 const result=await saveDocumentTransaction({atob},fixture.target,base,changes,plan,{request:mock.request});
 assert.equal(result.commit,nextCommit);assert.equal(mock.patches,1);
 const next=applyContentPlan(base,plan,nextCommit),roundtrip=await exportContentXmind(core,next,'Root');
 assert.equal((await reviewNavigationExchange(core,roundtrip.bytes,next,'Root')).plan.files.length,0);
 await assert.rejects(reviewNavigationExchange(core,edited,next,'Root',{relocations}),/obsoleta/);
 const unsafe=edit(bytes,r=>r.children.attached.push({id:'bad-line',title:'│ Copia',href:'https://example.org'}));
 await assert.rejects(reviewNavigationExchange(core,unsafe,base,'Root'),/huérfano con adjuntos/);
 const noTarget=edit(bytes,r=>r.children.attached.push({id:'lonely',title:'│ Sin destino'}));
 await assert.rejects(reviewNavigationExchange(core,noTarget,base,'Root'),e=>e instanceof OrphanContentError&&e.destinations.length===0);
});

test('P08-FIX UI: no preselected destination or save until relocation and separate final review',async()=>{
 const {JSDOM}=await import('jsdom');
 const {installNavigationXmind}=await import('../src/lib/navigation/xmind-navigation-ui.mjs');
 const {contentFixture}=await import('./navigation-content-fixture.mjs');
 const {exportContentXmind}=await import('../src/lib/navigation/xmind-content.mjs');
 const fixture=contentFixture(),dom=new JSDOM('<details data-branch-id="Root"><button data-nav-xmind-experiment>Editar</button></details>',{url:'https://test.example'});
 const {window}=dom,{document}=window;
 let saves=0;
 const until=async predicate=>{for(let i=0;i<200&&!predicate();i++)await new Promise(r=>setTimeout(r,10));assert.ok(predicate());};
 try{
  installNavigationXmind(document,{loadCore:async()=>core,readSnapshot:async()=>fixture,saveTransaction:async(_w,target,s,changes,plan)=>{
   assert.equal(target,fixture.target);assert.equal(s,fixture);assert.equal(saves++,0);
   assert.equal(changes[0].id,'C');assert.equal(plan.reserved.length,0);
   return {commit:'d'.repeat(40),url:'https://example.test/commit'};
  }});
  document.querySelector('[data-nav-xmind-experiment]').click();
  const dialog=document.querySelector('[data-nav-xmind-dialog]'),select=k=>dialog.querySelector('[data-nav-xmind='+k+']'),target=dialog.querySelector('input[type=text]'),save=select('save');
  target.value=fixture.target;target.dispatchEvent(new window.Event('input'));
  const {bytes}=await exportContentXmind(core,fixture,'Root');
  const edited=edit(bytes,r=>{
   r.children.attached[2].children.attached.push({id:'empty-block',title:'Nuevo bloque: markdown'});
   r.children.attached.push({id:'copied-line',title:'│ Copia independiente.'});
  });
  const picker=select('file');Object.defineProperty(picker,'files',{value:[{name:'rama.xmind',size:edited.length,arrayBuffer:async()=>Uint8Array.from(edited).buffer}]});
  picker.dispatchEvent(new window.Event('change'));await until(()=>!!select('orphan-review'));
  assert.ok(save.hidden&&save.disabled);assert.ok(select('orphan-review').disabled);
  const destination=select('orphan-destination');assert.equal(destination.value,'');
  destination.value='empty-block';destination.dispatchEvent(new window.Event('change'));
  select('orphan-review').click();await until(()=>!save.disabled);
  assert.equal(saves,0);assert.match(dialog.querySelector('[data-branch-xmind-review]').textContent,/Copia independiente/);
  save.click();await until(()=>saves===1&&dialog.querySelector('[role=status]').textContent.includes('Commit confirmado'));
 }finally{window.close();}
});

test('P09-FIX: native tree ⇄ TreeTable conversion preserves block identity and exact source across roundtrips',async()=>{
 const {exportContentXmind,reviewNavigationExchange}=await import('../src/lib/navigation/xmind-content.mjs');
 const {contentFixture,applyContentPlan}=await import('./navigation-content-fixture.mjs');
 const fixture=contentFixture(),base=await exportContentXmind(core,fixture,'Root');
 const block=r=>r.children.attached[1].children.attached[3];
 const convert=(bytes,structure,title)=>edit(bytes,r=>{
  const b=block(r);b.structureClass=structure;if(title)b.title=title;
 });
 for(const structure of ['org.xmind.ui.treetable','org.xmind.ui.treetable.toptitle']){
  const edited=convert(base.bytes,structure);
  const {changes,plan}=await reviewNavigationExchange(core,edited,fixture,'Root');
  const b=changes[0].blocks.find(b=>b.id==='B:b3');
  assert.deepEqual(b,{id:'B:b3',kind:'treetable',markdown:'- Nodo\n  - Subnodo'});
  assert.equal(plan.files.length,1);assert.deepEqual(plan.reserved,[]);
  const next=applyContentPlan(fixture,plan,'b'.repeat(40)),round=await exportContentXmind(core,next,'Root');
  const raw=block(core.readNativeXMind(round.bytes).sheets[0].raw.rootTopic);
  assert.equal(raw.title,'Bloque: treetable');assert.equal(raw.structureClass,'org.xmind.ui.treetable.toptitle');
  assert.equal((await reviewNavigationExchange(core,round.bytes,next,'Root')).plan.files.length,0);
  for(const tree of ['org.xmind.ui.logic.right','org.xmind.ui.logic.left','org.xmind.ui.tree.right','org.xmind.ui.tree.left']){
   const reverse=await reviewNavigationExchange(core,convert(round.bytes,tree),next,'Root');
   assert.deepEqual(reverse.changes[0].blocks.find(b=>b.id==='B:b3'),{...b,kind:'tree'});
   const last=applyContentPlan(next,reverse.plan,'c'.repeat(40)),exported=await exportContentXmind(core,last,'Root');
   const rawBack=block(core.readNativeXMind(exported.bytes).sheets[0].raw.rootTopic);
   assert.equal(rawBack.title,'Bloque: tree');assert.equal(rawBack.structureClass,'org.xmind.ui.logic.right');
   assert.equal((await reviewNavigationExchange(core,exported.bytes,last,'Root')).plan.files.length,0);
  }
 }
 // The physical Windows P09 file changed only the title. Preserve that route.
 const legacy=await reviewNavigationExchange(core,convert(base.bytes,'org.xmind.ui.logic.right','Bloque: treetable'),fixture,'Root');
 assert.equal(legacy.changes[0].blocks.find(b=>b.id==='B:b3').kind,'treetable');
});

test('P09-FIX: native conversion conflict, content change and anchor loss are rejected, visual-only layout stays unchanged',async()=>{
 const {exportContentXmind,reviewNavigationExchange}=await import('../src/lib/navigation/xmind-content.mjs');
 const {contentFixture}=await import('./navigation-content-fixture.mjs');
 const fixture=contentFixture(),{bytes}=await exportContentXmind(core,fixture,'Root');
 const block=r=>r.children.attached[1].children.attached[3];
 const review=fn=>reviewNavigationExchange(core,edit(bytes,fn),fixture,'Root');
 for(const structure of [undefined,'org.xmind.ui.logic.left','org.xmind.ui.tree.right','org.xmind.ui.map.unbalanced','org.xmind.ui.spreadsheet']){
  assert.equal((await review(r=>{block(r).structureClass=structure;})).plan.files.length,0);
 }
 await assert.rejects(review(r=>{block(r).structureClass='org.xmind.ui.treetable';block(r).title='Bloque: markdown';}),/contradictoria/);
 await assert.rejects(review(r=>{block(r).structureClass='org.xmind.ui.treetable';block(r).children.attached[0].title='Edición';}),/conversión con cambio de texto/);
 await assert.rejects(review(r=>{r.children.attached[1].children.attached[2].structureClass='org.xmind.ui.logic.right';}),/ancla/);
 // Changing appearance of a source-lines projection cannot produce a native list conversion.
 assert.equal((await review(r=>{r.children.attached[1].children.attached[1].structureClass='org.xmind.ui.treetable';})).plan.files.length,0);
});

test('P10-FIX: old v2 physical fixture accepts mixed prefixed and natural cell titles without changing identities',async()=>{
 const {readFileSync}=await import('node:fs');
 const {exportContentXmind,reviewNavigationExchange}=await import('../src/lib/navigation/xmind-content.mjs');
 const {contentFixture,applyContentPlan}=await import('./navigation-content-fixture.mjs');
 const fixture=contentFixture(),bytes=readFileSync(new URL('./fixtures/nav-heterogeneous-v2.xmind',import.meta.url));
 const table=r=>r.children.attached[1].children.attached[2];
 assert.equal((await reviewNavigationExchange(core,bytes,fixture,'Root')).plan.files.length,0);
 const updated=edit(bytes,r=>{
  const root=table(r).children.attached[0];assert.equal(root.title,'- Raíz [id=ref-raiz]');
  root.children.attached=[{id:'p10-beta',title:'Beta'},{id:'p10-alfa',title:'Alfa'}];
 });
 const {changes,plan}=await reviewNavigationExchange(core,updated,fixture,'Root');
 assert.equal(changes.length,1);assert.equal(changes[0].id,'B');assert.deepEqual(plan.reserved,[]);
 assert.deepEqual(changes[0].blocks.find(b=>b.id==='B:b2'),{id:'B:b2',kind:'treetable',markdown:'- Raíz [id=ref-raiz]\n  - Beta\n  - Alfa'});
 const next=applyContentPlan(fixture,plan,'b'.repeat(40)),round=await exportContentXmind(core,next,'Root');
 const raw=table(core.readNativeXMind(round.bytes).sheets[0].raw.rootTopic);
 assert.equal(raw.children.attached[0].title,'Raíz [id=ref-raiz]');
 assert.deepEqual(raw.children.attached[0].children.attached.map(n=>n.title),['Beta','Alfa']);
 assert.equal((await reviewNavigationExchange(core,round.bytes,next,'Root')).plan.files.length,0);
});

test('P10-FIX: natural list titles, insert/delete/reorder/reparent and new native block retain source and references',async()=>{
 const {exportContentXmind,reviewNavigationExchange}=await import('../src/lib/navigation/xmind-content.mjs');
 const {contentFixture,applyContentPlan}=await import('./navigation-content-fixture.mjs');
 const {mockGit,nextCommit}=await import('./navigation-git-helper.mjs');
 const {readDocumentSnapshot,saveDocumentTransaction}=await import('../src/lib/navigation/document-persist.mjs');
 const fixture=contentFixture(),mock=mockGit(fixture);
 const base=await readDocumentSnapshot({atob},fixture.target,{request:mock.request});
 const {bytes}=await exportContentXmind(core,base,'Root');
 const table=r=>r.children.attached[1].children.attached[2];
 const edited=edit(bytes,r=>{
  const b=r.children.attached[1],root=table(r).children.attached[0];
  assert.equal(root.title,'Raíz [id=ref-raiz]');assert.equal(root.children.attached[0].title,'Celda');
  const existing=root.children.attached[0];existing.title='Texto **literal** - dato';
  const beta={id:'p10-beta',title:'Beta',children:{attached:[existing]}};
  const alfa={id:'p10-alfa',title:'Alfa [enlace](doc:B#ref-raiz)'};
  root.children.attached=[beta,alfa];
  b.children.attached.push({id:'p10-new-block',title:'Nuevo bloque: tree',children:{attached:[{id:'p10-parent',title:'Padre',children:{attached:[{id:'p10-child',title:'Hijo'}]}}]}});
 });
 const {changes,plan}=await reviewNavigationExchange(core,edited,base,'Root');
 assert.equal(changes.length,1);assert.equal(changes[0].id,'B');assert.deepEqual(plan.reserved,[]);
 assert.equal(changes[0].blocks.find(b=>b.id==='B:b2').markdown,'- Raíz [id=ref-raiz]\n  - Beta\n    - Texto **literal** - dato\n  - Alfa [enlace](doc:B#ref-raiz)');
 assert.deepEqual(changes[0].blocks.at(-1),{id:'nuevo:p10-new-block',kind:'tree',markdown:'- Padre\n  - Hijo'});
 assert.equal(plan.files.length,1);assert.equal(mock.patches,0);
 const result=await saveDocumentTransaction({atob},fixture.target,base,changes,plan,{request:mock.request});
 assert.equal(result.commit,nextCommit);assert.equal(mock.patches,1);
 const next=applyContentPlan(base,plan,nextCommit),round=await exportContentXmind(core,next,'Root');
 assert.equal((await reviewNavigationExchange(core,round.bytes,next,'Root')).plan.files.length,0);
 const removed=edit(round.bytes,r=>{table(r).children.attached[0].children.attached.shift();});
 const deleted=await reviewNavigationExchange(core,removed,next,'Root');
 assert.equal(deleted.changes[0].blocks.find(b=>b.id==='B:b2').markdown,'- Raíz [id=ref-raiz]\n  - Alfa [enlace](doc:B#ref-raiz)');
});

test('P10-FIX: natural mode rejects ambiguous structural Markdown, newlines and lost anchors',async()=>{
 const {exportContentXmind,reviewNavigationExchange}=await import('../src/lib/navigation/xmind-content.mjs');
 const {contentFixture}=await import('./navigation-content-fixture.mjs');
 const fixture=contentFixture(),{bytes}=await exportContentXmind(core,fixture,'Root'),table=r=>r.children.attached[1].children.attached[2];
 for(const title of ['- lista adicional','1. lista adicional','# Encabezado','---','Texto\notro',' ']){
  await assert.rejects(reviewNavigationExchange(core,edit(bytes,r=>{table(r).children.attached[0].children.attached[0].title=title;}),fixture,'Root'),/ambiguo|nodo de lista/);
 }
 await assert.rejects(reviewNavigationExchange(core,edit(bytes,r=>{table(r).children.attached[0].title='Raíz sin ancla';}),fixture,'Root'),/ancla/);
 await assert.rejects(reviewNavigationExchange(core,edit(bytes,r=>{const cell=table(r).children.attached[0].children.attached[0];cell.href='https://example.org';}),fixture,'Root'),/nodo de lista/);
 await assert.rejects(reviewNavigationExchange(core,edit(bytes,r=>{const cell=table(r).children.attached[0].children.attached[0];table(r).children.attached[0].children.attached.push({...cell});}),fixture,'Root'),/identidades|duplicado/);
});
