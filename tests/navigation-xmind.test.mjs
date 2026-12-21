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
