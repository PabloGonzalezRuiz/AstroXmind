import {test} from 'node:test';
import assert from 'node:assert/strict';
import {planNavigationTransaction} from '../src/lib/navigation/transaction.mjs';
import {validateNavigation} from '../src/lib/navigation/index.mjs';
import {serializeNavigationLedger} from '../src/lib/navigation/identity.mjs';
import {documentSnapshot,planDocumentTransaction,copyDocumentBranch,planDocumentNavigationRestore,ledgerPath} from '../src/lib/navigation/document-transaction.mjs';
import {readDocumentSnapshot,saveDocumentTransaction,readHistoricalDocumentSnapshot} from '../src/lib/navigation/document-persist.mjs';
import {splitDocumentSource} from '../src/lib/navigation/document-source.mjs';
import {commitGitFiles} from '../src/lib/github-atomic.mjs';

import {revision,tree,nextTree,nextCommit,gitSha,mockGit} from './navigation-git-helper.mjs';
const dir='src/content/docs/';
const nav=(id,parent,order)=>'---\ntitle: '+id+'\nnavigation:\n  id: '+id+'\n  parent: '+(parent??'null')+(order===undefined?'':'\n  order: '+order)+'\n---\n\n';
const doc=(path,source)=>({path:dir+path,source,sha:gitSha(source)});
function fixture(){
 const documents=[
  doc('index.md',nav('Root',null,0)+'Inicio.\n'),
  doc('a.md',nav('A','Root',10)+'[Hijo](doc:B) y [Otro](doc:C)\n'),
  doc('b.md',nav('B','A',undefined)+'[Padre](doc:A)\n'),
  doc('c.md',nav('C','Root',20)+'Contenido.\n')
 ];
 const ledgerSource=serializeNavigationLedger(['Root','A','B','C','00000000000f']);
 return {target:'dev/nav-sandbox-test',revision,tree,documents,ledgerSource,ledgerSha:gitSha(ledgerSource)};
}
function materialize(snapshot,plan){
 const docs=new Map(snapshot.documents.map(d=>[d.path,d]));
 let ledgerSource=snapshot.ledgerSource;
 for(const f of plan.files)if(f.path===ledgerPath)ledgerSource=f.markdown;
 else docs.set(f.path,{path:f.path,source:f.markdown,sha:gitSha(f.markdown)});
 return {...snapshot,documents:[...docs.values()],ledgerSource,ledgerSha:gitSha(ledgerSource)};
}
test('hex string identity, common allocator exhaustion and alias resolution',()=>{
 assert.throws(()=>validateNavigation({id:123456789012,parent:null}),/formato/);
 const snapshot=fixture(),base=documentSnapshot(snapshot);
 const result=planNavigationTransaction({entries:base.entries,issued:base.issued,revision},[
  {tempId:'@child',parent:'@parent',order:10,create:{title:'Hijo',url:'/hijo/'}},
  {tempId:'@parent',parent:'Root',order:20,create:{title:'Padre',url:'/padre/'}}
 ]);
 assert.deepEqual(result.reserved,['000000000010','000000000011']);
 assert.equal(result.index.nodes[result.aliases['@child']].parent,result.aliases['@parent']);
 assert.throws(()=>planNavigationTransaction({entries:base.entries,issued:base.issued,revision},[{tempId:'@a',parent:'@missing',order:10,create:{title:'Falla',url:'/f/'}}]),/alias/);
 assert.throws(()=>planNavigationTransaction({entries:base.entries,issued:[...base.issued,'ffffffffffff'],revision},[{parent:'Root',order:10,create:{title:'Falla',url:'/f/'}}]),/agotado/);
});
test('move entire branch changes only parent metadata; title-only preserves missing order',()=>{
 const snapshot=fixture(),before=JSON.stringify(snapshot);
 const plan=planDocumentTransaction(snapshot,[{id:'A',parent:'C',order:30},{id:'B',parent:'A',order:null,title:'Hijo renombrado'}]);
 assert.equal(JSON.stringify(snapshot),before);
 assert.deepEqual(plan.files.map(f=>f.id),['A','B']);
 assert.deepEqual(plan.index.nodes.B.ancestors,['Root','C','A']);
 for(const f of plan.files){
  const old=snapshot.documents.find(d=>d.path===f.path);
  assert.equal(splitDocumentSource(f.markdown).body,splitDocumentSource(old.source).body);
  assert.equal(splitDocumentSource(f.markdown).data.navigation.id,f.id);
 }
 assert.equal(splitDocumentSource(plan.files[1].markdown).data.navigation.order,undefined);
 assert.throws(()=>planDocumentTransaction(snapshot,[{id:'A',parent:'B',order:10}]),/ciclo/);
 assert.equal(planDocumentTransaction(snapshot,[]).files.length,0);
});
test('multiple additions reserve IDs and resolve mutual references including forward parent',()=>{
 const snapshot=fixture();
 const changes=[{tempId:'@a',parent:'@b',order:10,create:{title:'Nuevo A',body:'[B](doc:@b)\n\n[Existente](doc:A)\n'}},{tempId:'@b',parent:'Root',order:30,create:{title:'Nuevo B',body:'[A](doc:@a)\n'}}];
 const p=planDocumentTransaction(snapshot,changes);
 assert.deepEqual(p.files,planDocumentTransaction(snapshot,changes).files);
 assert.equal(p.files.length,3);assert.equal(p.index.nodes[p.aliases['@a']].parent,p.aliases['@b']);
 assert.match(p.files.find(f=>f.id===p.aliases['@a']).markdown,new RegExp('doc:'+p.aliases['@b']));
 assert.match(p.files.find(f=>f.id===p.aliases['@b']).markdown,new RegExp('doc:'+p.aliases['@a']));
 assert.deepEqual(documentSnapshot(materialize(snapshot,p)).issued,p.issued);
 assert.throws(()=>planDocumentTransaction(snapshot,[{parent:'Root',order:10,create:{title:'Falla',body:'[X](doc:@missing)'}}]),/referencia/);
 assert.throws(()=>planDocumentTransaction(snapshot,[{parent:'Root',order:10,create:{title:'Falla',body:'[X](doc:A#ref-falso)'}}]),/fragmento/);
 assert.throws(()=>planDocumentTransaction(snapshot,[{parent:'Root',order:10,create:{title:'Falla',body:'[X](../old)'}}]),/relativo/);
});
test('copy forks whole branch, rewires only internal references, preserves original and external references',()=>{
 const snapshot=fixture();
 const p=planDocumentTransaction(snapshot,copyDocumentBranch(snapshot,'A','C',10));
 const [a,b]=p.reserved;
 assert.equal(p.index.nodes[b].parent,a);assert.equal(p.index.nodes[a].parent,'C');
 assert.match(p.files[0].markdown,new RegExp('doc:'+b));assert.match(p.files[0].markdown,/doc:C/);
 assert.match(p.files[1].markdown,new RegExp('doc:'+a));
 assert.equal(p.index.nodes.A.parent,'Root');assert.equal(p.index.nodes.B.parent,'A');
 const updated=materialize(snapshot,p),second=planDocumentTransaction(updated,copyDocumentBranch(updated,'A','C',20));
 assert.ok(second.reserved.every(id=>!p.issued.includes(id)));
 const unsupported=fixture();unsupported.documents[1]=doc('a.mdx',unsupported.documents[1].source);
 assert.throws(()=>copyDocumentBranch(unsupported,'A','C',10),/Markdown simple/);
});

const win={atob};
test('snapshot + atomic move/create + ledger, no mutations before review, concurrency and recovery',async()=>{
 const snapshot=fixture();
 const changes=[{id:'A',parent:'C',order:10},{tempId:'@new',parent:'A',order:20,create:{title:'Nuevo'}}];
 for(const scenario of [{},{failAt:'tree'},{failAt:'commit'},{failAt:'verify'},{raceAt:5},{failAt:'patch'},{raceAtPatch:true},{patchLoss:true},{patchLoss:true,recoveryFailure:true}]){
  const mock=mockGit(snapshot,scenario),read=await readDocumentSnapshot(win,'dev/nav-sandbox-test',{request:mock.request});
  const p=planDocumentTransaction(read,changes);
  assert.ok(mock.calls.every(c=>c.method==='GET'));
  if(scenario.failAt||scenario.raceAt||scenario.raceAtPatch||scenario.recoveryFailure){
   await assert.rejects(saveDocumentTransaction(win,'dev/nav-sandbox-test',read,changes,p,{request:mock.request}));
   if(scenario.failAt!=='patch'&&!scenario.raceAtPatch&&!scenario.recoveryFailure)assert.equal(mock.patches,0);
   if(scenario.recoveryFailure)assert.equal(mock.head,nextCommit);
   else assert.notEqual(mock.head,nextCommit);
  }else{
   const result=await saveDocumentTransaction(win,'dev/nav-sandbox-test',read,changes,p,{request:mock.request});
   assert.equal(result.commit,nextCommit);assert.equal(mock.patches,1);
   assert.equal(mock.written.size,3);assert.ok(mock.written.has(ledgerPath));assert.ok(mock.written.has(dir+'a.md'));
  }
 }
});
test('stale or tampered snapshots, changed plan, wrong branch and simultaneous plans fail closed',async()=>{
 const snapshot=fixture(),mock=mockGit(snapshot);
 const changes=[{parent:'Root',order:10,create:{title:'Nuevo'}}],p=planDocumentTransaction(snapshot,changes);
 await assert.rejects(saveDocumentTransaction(win,'main',snapshot,changes,p,{request:mock.request}),/experimental/);
 await assert.rejects(saveDocumentTransaction(win,'dev/nav-sandbox-test',{...snapshot,documents:snapshot.documents.slice(1)},changes,p,{request:mock.request}),/incompleto/);
 const bad=structuredClone(snapshot);bad.documents[0].source+='corrupto';
 await assert.rejects(saveDocumentTransaction(win,'dev/nav-sandbox-test',bad,changes,p,{request:mock.request}),/alterada/);
 await assert.rejects(saveDocumentTransaction(win,'dev/nav-sandbox-test',snapshot,changes,{...p,files:[]},{request:mock.request}),/plan revisado/);
 assert.ok(mock.calls.every(c=>c.method==='GET'));
 await saveDocumentTransaction(win,'dev/nav-sandbox-test',snapshot,changes,p,{request:mock.request});
 await assert.rejects(saveDocumentTransaction(win,'dev/nav-sandbox-test',snapshot,changes,p,{request:mock.request}));
 assert.equal(mock.patches,1);
});
test('atomic transport rejects unsafe duplicate paths before network writes',async()=>{
 const mock=mockGit(fixture());
 await assert.rejects(commitGitFiles(win,mock.request,{commit:revision,tree},[{path:'x',markdown:'a'},{path:'x',markdown:'b'}],{target:'dev/nav-sandbox-test',message:'test'}),/duplicado/);
 assert.equal(mock.calls.length,0);
});

test('DOC-IMPORT-01: batch source evidence, aliases, placements, Git atomicity and rejection of altered receipts',async()=>{
 const {prepareImportFile,recoverImportOriginal}=await import('../src/lib/navigation/document-import-format.mjs');
 const {planDocumentImport}=await import('../src/lib/navigation/document-import.mjs');
 const date='2026-12-21T19:00:00.000Z',snapshot=fixture();
 const input=new TextEncoder().encode('# Tema\n\n- Raíz [id=ref-raiz]\n  - Nodo\n\n| A | B |\n| --- | --- |\n| x | y |\n\n[Otro](doc:@dos)\n');
 const one=await prepareImportFile('uno.md',input),two=await prepareImportFile('dos.md',new TextEncoder().encode('[Primero](doc:@uno#ref-raiz)'));
 const items=[{...one,tempId:'@uno',parent:'@rama',position:null},{...two,tempId:'@dos',parent:'@rama',position:null},{tempId:'@rama',title:'Rama sintética',parent:'Root',position:1}];
 const {changes,plan}=await planDocumentImport(snapshot,items,{created:date});
 const [id1,id2,parent]=plan.reserved;
 assert.deepEqual(plan.index.nodes.Root.children,['A',parent,'C']);
 assert.deepEqual(plan.index.nodes[parent].children,[id1,id2]);
 const source=plan.files.find(f=>f.id===id1).markdown;
 assert.match(source,/<TreeTable>/);assert.match(source,/data-eco-representation="matrix"/);assert.match(source,new RegExp('doc:'+id2));assert.match(source,new RegExp('ax-xmind-table:'+id1+':b2'));
 assert.match(plan.files.find(f=>f.id===id2).markdown,new RegExp('doc:'+id1+'#ref-raiz'));
 const record=JSON.parse(plan.files.find(f=>f.path==='imports/documents/'+id1+'.json').markdown);
 assert.deepEqual(await recoverImportOriginal(record),input);assert.equal(record.documentId,id1);assert.equal(record.baseRevision,snapshot.revision);
 assert.equal(splitDocumentSource(source).data.navigation.created,date);
 assert.equal(plan.files.length,6);
 const mock=mockGit(snapshot),read=await readDocumentSnapshot(win,'dev/nav-sandbox-test',{request:mock.request});
 const bad=structuredClone(changes);bad[0].create.imported.original.sha256='f'.repeat(64);
 await assert.rejects(saveDocumentTransaction(win,'dev/nav-sandbox-test',read,bad,plan,{request:mock.request}),/huella/);
 assert.ok(mock.calls.every(c=>c.method==='GET'));
 const result=await saveDocumentTransaction(win,'dev/nav-sandbox-test',read,changes,plan,{request:mock.request});
 assert.equal(result.count,6);assert.equal(mock.patches,1);assert.equal(mock.written.size,6);
 await assert.rejects(saveDocumentTransaction(win,'dev/nav-sandbox-test',read,changes,plan,{request:mock.request}));
 assert.equal(mock.patches,1);
});

test('scope is protected by physical source and ancestry for move, rename, copy, high-level creation and order',()=>{
 const snapshot=fixture();
 snapshot.documents[2]=doc('Aurora.md',nav('B','A',10).replace('title: B','title: B\nslug: visible')+'Texto privado sintético.');
 for(const changes of [
  [{id:'B',parent:'C',order:10}],
  [{id:'B',parent:'A',order:10,title:'Otro nombre'}],
  [{id:'A',parent:'C',order:10}],
  [{id:'A',parent:'Root',order:30}],
  [{id:'C',parent:'B',order:10}],
  [{parent:'B',order:10,create:{title:'Alta'}}]
 ])assert.throws(()=>planDocumentTransaction(snapshot,changes),/protegido/);
 assert.throws(()=>copyDocumentBranch(snapshot,'A','C',10),/protegido/);
 assert.throws(()=>copyDocumentBranch(snapshot,'C','B',10),/protegido/);
 assert.equal(planDocumentTransaction(snapshot,[]).files.length,0);
 const safe=planDocumentTransaction(snapshot,[{id:'C',parent:'Root',order:20,title:'Inofensivo'}]);
 assert.deepEqual(safe.files.map(f=>f.id),['C']);
});

test('hidden draft and unknown operation cannot bypass the document planner',()=>{
 const snapshot=fixture();
 snapshot.documents[2]=doc('b.md',nav('B','A',10).replace('title: B','title: B\ndraft: true')+'Borrador.');
 assert.throws(()=>planDocumentTransaction(snapshot,[{id:'B',parent:'A',order:10,title:'X'}]),/borrador/);
 assert.throws(()=>planDocumentTransaction(snapshot,[{parent:'A',order:10,create:{title:'X'}}]),/borradores/);
 assert.throws(()=>planDocumentTransaction(snapshot,[{id:'C',parent:'A',order:20}]),/borradores/);
 assert.throws(()=>planDocumentTransaction(snapshot,[{id:'A',parent:'Root',order:10,delete:true}]),/no admitida/);
 assert.throws(()=>planDocumentTransaction(snapshot,[{id:'A',parent:'Root',order:10,path:'other'}]),/no admitida/);
 assert.equal(planDocumentTransaction(snapshot,[{id:'A',parent:'Root',order:10,title:'Título'}]).files.length,1);
});

test('restoring selected historical topology is forward-only and preserves later bodies and issued IDs',()=>{
 const old=fixture();
 const changed=planDocumentTransaction(old,[{id:'A',parent:'C',order:30,title:'A nuevo'},{id:'B',parent:'A',order:10},{tempId:'@new',parent:'C',order:40,create:{title:'Nuevo',body:'[A](doc:A)'}}]);
 const current=materialize(old,changed);current.revision=nextCommit;
 current.documents=current.documents.map(d=>d.path===dir+'a.md'?doc('a.md',d.source+'\nEdición posterior.\n'):d);
 const before=JSON.stringify(current),{plan,changes,historicalRevision}=planDocumentNavigationRestore(current,old,['A','B']);
 assert.equal(historicalRevision,old.revision);assert.equal(plan.baseRevision,current.revision);
 assert.equal(JSON.stringify(current),before);assert.equal(changes.length,2);
 assert.equal(plan.index.nodes.A.parent,'Root');assert.equal(plan.index.nodes.A.title,'A');assert.equal(plan.index.nodes.B.order,null);
 assert.equal(plan.index.nodes[changed.reserved[0]].parent,'C');
 assert.deepEqual(plan.issued,changed.issued);assert.deepEqual(plan.reserved,[]);
 assert.equal(plan.files.length,2);assert.ok(plan.files[0].markdown.includes('Edición posterior.'));
 assert.ok(!plan.files.some(f=>f.path===ledgerPath));
 assert.throws(()=>planDocumentNavigationRestore(current,old,['A','A']),/duplicada/);
 assert.throws(()=>planDocumentNavigationRestore(current,old,[changed.reserved[0]]),/histórica/);
 assert.throws(()=>planDocumentNavigationRestore(old,current,['A']),/incompatible/);
});

test('a verified existing TreeTable fragment remains valid through cross references and logical movement',async()=>{
 const snapshot=fixture();
 snapshot.documents[3]=doc('c.mdx',nav('C','Root',20)+'import TreeTable from "../components/TreeTable.astro";\n\n<TreeTable>\n\n- Raíz [id=ref-raiz]\n  - Hijo [id=ref-hijo]\n\n</TreeTable>\n');
 const p=planDocumentTransaction(snapshot,[{id:'C',parent:'A',order:30,title:'C revisado'},{parent:'Root',order:30,create:{title:'Nuevo',body:'[Detalle](doc:C#ref-hijo)'}}]);
 assert.equal(p.index.nodes.C.url,'/c/');assert.equal(p.index.nodes.C.parent,'A');
 assert.equal(splitDocumentSource(p.files.find(f=>f.id==='C').markdown).body,splitDocumentSource(snapshot.documents[3].source).body);
 assert.match(p.files.find(f=>f.id===p.reserved[0]).markdown,/doc:C#ref-hijo/);
 assert.throws(()=>planDocumentTransaction(snapshot,[{parent:'Root',order:30,create:{title:'Falla',body:'[Detalle](doc:C#ref-no)'}}]),/fragmento/);
 const copy=planDocumentTransaction(materialize(snapshot,p),copyDocumentBranch(materialize(snapshot,p),p.reserved[0],'A',90));
 assert.match(copy.files.find(f=>f.id===copy.reserved[0]).markdown,/doc:C#ref-hijo/);
 const {resolveDocumentReference}=await import('../src/lib/navigation/references.mjs');
 assert.equal(resolveDocumentReference(p.index,'doc:C#ref-hijo').href,'/c/#ref-hijo');
});

test('snapshot rejects cross-sandbox use, altered bytes, collisions with directories and blob ancestors',async()=>{
 const snapshot=fixture(),changes=[{parent:'Root',order:30,create:{title:'Nuevo'}}],p=planDocumentTransaction(snapshot,changes);
 const mock=mockGit(snapshot);
 await assert.rejects(saveDocumentTransaction(win,'dev/nav-reconcile-01',snapshot,changes,p,{request:mock.request}),/ensayo/);
 await assert.rejects(saveDocumentTransaction(win,'dev/nav-sandbox-other',snapshot,changes,p,{request:mock.request}),/otra rama/);
 assert.equal(mock.calls.length,0);
 const altered=mockGit(snapshot,{alterRead:true});
 await assert.rejects(readDocumentSnapshot(win,'dev/nav-sandbox-test',{request:altered.request}),/bytes/);
 const path=p.files.find(f=>f.id).path;
 for(const entry of [{path,type:'tree',mode:'040000',sha:tree},{path:path+'/ignored.txt',type:'blob',mode:'100644',sha:tree},{path:dir+'estudio-documentos',type:'blob',mode:'100644',sha:tree}]){
  const scenario=mockGit(snapshot,{extraEntries:[entry]});
  await assert.rejects(saveDocumentTransaction(win,'dev/nav-sandbox-test',snapshot,changes,p,{request:scenario.request}),/ocupada|Entrada de navegación/);
  assert.ok(scenario.calls.every(c=>c.method==='GET'));
 }
 await assert.rejects(commitGitFiles(win,mock.request,{commit:revision,tree},[{path:'a',markdown:'a'},{path:'a/b',markdown:'b'}],{target:'dev/nav-sandbox-test',message:'test'}),/superpuestas/);
 assert.equal(mock.calls.length,0);
});

test('atomic history annotation keeps BOM, CRLF and original body byte-for-byte',async()=>{
 const snapshot=fixture();snapshot.documents[1]=doc('a.md','\uFEFF'+snapshot.documents[1].source.replace(/\n/g,'\r\n'));
 const mock=mockGit(snapshot),read=await readDocumentSnapshot(win,'dev/nav-sandbox-test',{request:mock.request});
 const changes=[{id:'A',parent:'C',order:30}],plan=planDocumentTransaction(read,changes);
 await saveDocumentTransaction(win,'dev/nav-sandbox-test',read,changes,plan,{request:mock.request});
 const written=mock.written.get(dir+'a.md');
 assert.ok(written.startsWith('\uFEFF---\r\n# astroxmind-revision: '));
 assert.match(written,/previous-blob: [a-f0-9]{40} \| saved-at: [^\r]+\r\n/);
 assert.equal(splitDocumentSource(written).body,splitDocumentSource(snapshot.documents[1].source).body);
 assert.equal(splitDocumentSource(written).data.navigation.id,'A');
 assert.equal(mock.patches,1);
});

test('historical recovery verifies ancestry, old blobs and reviewed delta; commits once with source revision',async()=>{
 const historical={...fixture(),revision:'1'.repeat(40),tree:'2'.repeat(40)};
 const current=materialize(historical,planDocumentTransaction(historical,[{id:'A',parent:'C',order:30,title:'A nuevo'}]));
 current.revision=revision;current.tree=tree;
 const mock=mockGit(current,{historical}),read=await readDocumentSnapshot(win,current.target,{request:mock.request});
 const old=await readHistoricalDocumentSnapshot(win,current.target,read,historical.revision,{request:mock.request});
 assert.equal(old.revision,historical.revision);
 const {changes,plan}=planDocumentNavigationRestore(read,old,['A']);
 assert.ok(mock.calls.every(c=>c.method==='GET'));
 const bad=structuredClone(old);bad.documents[1].source+='alterado';
 await assert.rejects(saveDocumentTransaction(win,current.target,read,changes,plan,{request:mock.request,history:{snapshot:bad,ids:['A']}}),/alterada/);
 await assert.rejects(saveDocumentTransaction(win,current.target,read,changes,plan,{request:mock.request,history:{snapshot:old,ids:['C']}}),/restauración histórica cambió/);
 assert.equal(mock.patches,0);
 const result=await saveDocumentTransaction(win,current.target,read,changes,plan,{request:mock.request,history:{snapshot:old,ids:['A']}});
 assert.equal(result.commit,nextCommit);assert.equal(mock.patches,1);assert.equal(mock.written.size,1);
 assert.ok(mock.calls.find(c=>c.method==='POST'&&c.url.endsWith('/git/commits')).body.message.includes(historical.revision));
 const divergent=mockGit(current,{historical,badCompare:true});
 await assert.rejects(readHistoricalDocumentSnapshot(win,current.target,current,historical.revision,{request:divergent.request}),/no es ancestro/);
 assert.ok(divergent.calls.every(c=>c.method==='GET'));
});

test('forward recovery of compatible block content preserves body identities and historical provenance',async()=>{
 const {contentFixture,applyContentPlan}=await import('./navigation-content-fixture.mjs');
 const {readContentBlocks}=await import('../src/lib/navigation/document-blocks.mjs');
 const historical=contentFixture(),base=structuredClone(historical);
 historical.revision='e'.repeat(40);historical.tree='f'.repeat(40);
 const d=base.documents.find(d=>d.path.endsWith('/A.md'));
 const original=readContentBlocks(splitDocumentSource(d.source).body,d.path,'A');
 const edited=original.map(b=>({...b,markdown:b.markdown.replace('Texto literal','Texto revisado')}));
 const change=planDocumentTransaction(base,[{id:'A',parent:'Root',order:10,blocks:edited}]);
 const current=applyContentPlan(base,change,revision);
 const restored=planDocumentNavigationRestore(current,historical,['A'],{includeBlocks:true});
 assert.equal(restored.plan.files.length,1);assert.deepEqual(restored.changes[0].blocks,original);
 assert.equal(planDocumentNavigationRestore(current,historical,['A']).plan.files.length,0);
 const mock=mockGit(current,{historical});
 await saveDocumentTransaction(win,current.target,current,restored.changes,restored.plan,{request:mock.request,history:{snapshot:historical,ids:['A'],includeBlocks:true}});
 assert.equal(mock.patches,1);
 assert.match(mock.written.get(d.path),/Texto literal/);
 assert.equal(documentSnapshot(current).files.get('A').source.includes('Texto revisado'),true);
 const expanded=planDocumentTransaction(current,[{id:'A',parent:'Root',order:10,blocks:[...edited,{id:'nuevo:b',kind:'markdown',markdown:'Nuevo'}]}]);
 const later=applyContentPlan(current,expanded,'1'.repeat(40));
 assert.throws(()=>planDocumentNavigationRestore(later,historical,['A'],{includeBlocks:true}),/mismas identidades/);
});

test('EL-INT-04 explicit source-backed extension transition, same anchor and block, atomic rename, history and rejection',async()=>{
 const {planLegislativeTransition}=await import('../src/lib/navigation/legislative-transition.mjs');
 const {saveLegislativeTransition}=await import('../src/lib/navigation/document-persist.mjs');
 const {sealImportRecord,makeOriginal,corpusMarker}=await import('../src/lib/navigation/document-import-format.mjs');
 const {readContentBlocks,renderContentBlocks,contentAnchors}=await import('../src/lib/navigation/document-blocks.mjs');
 const snap=fixture(),id='00000000000f',path=dir+'estudio-documentos/'+id+'.md',heading='### Artículo 1. Objeto.',literal='Texto literal.',raw=heading+'\n\n'+literal+'\n\n';
 const original=await makeOriginal('BOE-A-2000-1.pdf',new TextEncoder().encode('original de prueba'));
 const record=await sealImportRecord({original,method:'pdf-text',created:'2026-12-28T12:00:00.000Z',blocks:[{id:'b1',kind:'markdown',markdown:raw}],corpus:{norm:'BOE-A-2000-1',unit:'s1',version:'a'.repeat(64)}});
 const body=renderContentBlocks([{id:id+':b1',kind:'markdown',markdown:raw}],path);
 const header=nav('"'+id+'"','Root',30).replace('title: "'+id+'"','title: Artículo 1. Objeto.').replace('---\n','---\n# astroxmind-import: imports/documents/'+id+'.json | original-sha256: '+original.sha256+'\n'+corpusMarker(record.corpus)).trimEnd()+'\n';
 snap.documents.push({path,source:header+body,sha:gitSha(header+body)});
 const receiptSource=JSON.stringify({...record,documentId:id});
 const extraFiles=[{path:'imports/documents/'+id+'.json',source:receiptSource,sha:gitSha(receiptSource)}];
 const proposal={documentId:id,sourcePath:path,blockId:'b1',managedBlockId:id+':b1',blockSha256:record.blocks[0].sha256,receiptMarkdown:raw,originalSha256:original.sha256,corpus:record.corpus,source:literal,pmd:'- **Artículo 1 — OBJETO.** [role=heading; readable=true; numbering=none]\n  - Texto literal. [numbering=none]'};
 const plan=await planLegislativeTransition(snap,[proposal]);assert.equal(plan.files.length,1);const f=plan.files[0];assert.equal(f.previousPath,path);assert.equal(f.path,path+'x');
 assert.equal(plan.index.nodes[id].url,documentSnapshot(snap).index.nodes[id].url);
 const blocks=readContentBlocks(splitDocumentSource(f.markdown).body,f.path,id);assert.equal(blocks[1].id,id+':b1');assert.equal(blocks[1].kind,'treetable');assert.deepEqual(contentAnchors(blocks),contentAnchors(readContentBlocks(body,path,id)));
 const after={...snap,documents:snap.documents.map(d=>d.path===path?{path:f.path,source:f.markdown,sha:gitSha(f.markdown)}:d)};
 assert.equal((await planLegislativeTransition(after,[proposal])).files.length,0);
 const historic={...snap,revision:'9'.repeat(40),tree:'8'.repeat(40)};
 const recovery=await planLegislativeTransition(after,[proposal],{historical:historic});assert.equal(recovery.files[0].path,path);assert.equal(splitDocumentSource(recovery.files[0].markdown).body,body);
 await assert.rejects(planLegislativeTransition(snap,[{...proposal,pmd:proposal.pmd.replace('literal.','alterado.')}]),/no fiel/);
 await assert.rejects(planLegislativeTransition(snap,[{...proposal,blockSha256:'0'.repeat(64)}]),/huella/);
 const changed={...after,documents:after.documents.map(d=>d.path===f.path?{...d,source:d.source.replace('Texto literal.','Texto distinto.')}:d)};
 await assert.rejects(planLegislativeTransition(changed,[proposal],{historical:historic}),/bloques/);
 for(const scenario of [{},{failAt:'tree'},{failAt:'commit'},{failAt:'verify'},{retainRenameSource:true},{raceAtPatch:true}]){
  const mock=mockGit(snap,{...scenario,extraFiles}),read=await readDocumentSnapshot(win,snap.target,{request:mock.request}),reviewed=await planLegislativeTransition(read,[proposal]);
  if(Object.keys(scenario).length){await assert.rejects(saveLegislativeTransition(win,snap.target,read,[proposal],reviewed,{request:mock.request}));if(!scenario.raceAtPatch)assert.equal(mock.patches,0);}
  else{await saveLegislativeTransition(win,snap.target,read,[proposal],reviewed,{request:mock.request});assert.equal(mock.patches,1);assert.equal(mock.written.size,2);assert.equal(mock.written.get(path),null);assert.match(mock.written.get(path+'x'),/<TreeTable>/);await assert.rejects(saveLegislativeTransition(win,snap.target,read,[proposal],reviewed,{request:mock.request}),/obsoleta/);}
 }
 const mock=mockGit(after,{extraFiles,historical:historic});
 const read=await readDocumentSnapshot(win,snap.target,{request:mock.request}),old=await readHistoricalDocumentSnapshot(win,snap.target,read,historic.revision,{request:mock.request});
 const reviewed=await planLegislativeTransition(read,[proposal],{historical:old});
 await saveLegislativeTransition(win,snap.target,read,[proposal],reviewed,{request:mock.request,history:{snapshot:old,ids:[id],includeBlocks:true}});
 assert.equal(mock.patches,1);assert.equal(mock.written.get(path+'x'),null);assert.equal(splitDocumentSource(mock.written.get(path)).body,body);
});
test('large original parts remain in the same reviewed atomic Git transaction',async()=>{
 const {makeOriginal,hydrateArchivedOriginal,recoverImportOriginal}=await import('../src/lib/navigation/document-import-format.mjs');
 const {planDocumentImport}=await import('../src/lib/navigation/document-import.mjs');
 const snapshot=fixture(),mock=mockGit(snapshot),read=await readDocumentSnapshot(win,'dev/nav-sandbox-test',{request:mock.request});
 const raw=Uint8Array.from({length:700001},(_,i)=>(i*31+17)&255);
 const original=await makeOriginal('large.pdf',raw);
 const item={tempId:'@large',parent:'A',position:null,title:'Archivo grande sintético',method:'manual',original,blocks:[{id:'b1',kind:'markdown',markdown:'Texto sintético.'}]};
 const {changes,plan}=await planDocumentImport(read,[item],{created:'2026-12-21T19:00:00.000Z'});
 const parts=plan.files.filter(f=>f.path.endsWith('.b64'));assert(parts.length>1);
 const result=await saveDocumentTransaction(win,'dev/nav-sandbox-test',read,changes,plan,{request:mock.request});
 assert.equal(result.count,plan.files.length);assert.equal(mock.patches,1);assert.equal(mock.written.size,plan.files.length);
 const record=JSON.parse(plan.files.find(f=>f.path.startsWith('imports/documents/')&&f.path.endsWith('.json')).markdown);
 const hydrated=await hydrateArchivedOriginal(record.original,record.documentId,name=>parts.find(f=>f.path.endsWith('/'+name)).markdown);
 assert.deepEqual(await recoverImportOriginal({...record,original:hydrated}),raw);
});
