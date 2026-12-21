import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {planNavigationTransaction} from '../src/lib/navigation/transaction.mjs';
import {validateNavigation} from '../src/lib/navigation/index.mjs';
import {serializeNavigationLedger} from '../src/lib/navigation/identity.mjs';
import {documentSnapshot,planDocumentTransaction,copyDocumentBranch,ledgerPath} from '../src/lib/navigation/document-transaction.mjs';
import {readDocumentSnapshot,saveDocumentTransaction} from '../src/lib/navigation/document-persist.mjs';
import {splitDocumentSource} from '../src/lib/navigation/document-source.mjs';
import {commitGitFiles} from '../src/lib/github-atomic.mjs';
import {api} from '../src/lib/github-connection.mjs';

export const revision='a'.repeat(40),tree='b'.repeat(40),nextTree='c'.repeat(40),nextCommit='d'.repeat(40);
const dir='src/content/docs/';
const gitSha=text=>createHash('sha1').update('blob '+Buffer.byteLength(text)+'\0').update(text).digest('hex');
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
 return {revision,tree,documents,ledgerSource,ledgerSha:gitSha(ledgerSource)};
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

function mockGit(snapshot,{failAt,raceAt,patchLoss=false,recoveryFailure=false}={}){
 let head=revision,reads=0,patches=0;
 const calls=[],written=new Map(),initial=new Map(snapshot.documents.map(d=>[d.path,d]));
 initial.set(ledgerPath,{source:snapshot.ledgerSource,sha:snapshot.ledgerSha});
 const request=async(url,method='GET',body)=>{
  calls.push({url,method,body});
  if(url===api+'/git/ref/heads/dev/test'){
   if(recoveryFailure&&patches)throw Error('offline');
   if(++reads===raceAt)head='e'.repeat(40);
   return {object:{sha:head}};
  }
  if(url===api+'/git/commits/'+revision)return {sha:revision,tree:{sha:tree}};
  if(url===api+'/git/trees/'+tree+'?recursive=1')return {sha:tree,truncated:false,tree:[...initial].map(([path,d])=>({path,sha:d.sha,type:'blob',mode:'100644'}))};
  if(url===api+'/git/trees'&&method==='POST'){
   if(failAt==='tree')throw Error('tree failed');
   assert.equal(body.base_tree,tree);for(const d of body.tree)written.set(d.path,d.content);
   return {sha:nextTree};
  }
  if(url===api+'/git/commits'&&method==='POST'){
   if(failAt==='commit')throw Error('commit failed');
   assert.deepEqual(body.parents,[revision]);return {sha:nextCommit,tree:{sha:nextTree},parents:[{sha:revision}]};
  }
  if(url===api+'/git/refs/heads/dev/test'&&method==='PATCH'){
   patches++;assert.deepEqual(body,{sha:nextCommit,force:false});
   if(failAt==='patch')throw Error('conflict');
   head=nextCommit;if(patchLoss)throw Error('lost response');return {object:{sha:nextCommit}};
  }
  if(url.startsWith(api+'/contents/')){
   const [path,ref]=url.slice((api+'/contents/').length).split('?ref=');
   const source=ref===revision?initial.get(path)?.source:(failAt==='verify'?'wrong':written.get(path));
   assert.equal(typeof source,'string');
   return {type:'file',encoding:'base64',sha:gitSha(source),content:Buffer.from(source).toString('base64')};
  }
  throw Error('Unexpected mocked endpoint '+url);
 };
 return {request,calls,written,get head(){return head;},get patches(){return patches;}};
}
const win={atob};
test('snapshot + atomic move/create + ledger, no mutations before review, concurrency and recovery',async()=>{
 const snapshot=fixture();
 const changes=[{id:'A',parent:'C',order:10},{tempId:'@new',parent:'A',order:20,create:{title:'Nuevo'}}];
 for(const scenario of [{},{failAt:'tree'},{failAt:'commit'},{failAt:'verify'},{raceAt:5},{failAt:'patch'},{patchLoss:true},{patchLoss:true,recoveryFailure:true}]){
  const mock=mockGit(snapshot,scenario),read=await readDocumentSnapshot(win,'dev/test',{request:mock.request});
  const p=planDocumentTransaction(read,changes);
  assert.ok(mock.calls.every(c=>c.method==='GET'));
  if(scenario.failAt||scenario.raceAt||scenario.recoveryFailure){
   await assert.rejects(saveDocumentTransaction(win,'dev/test',read,changes,p,{request:mock.request}));
   if(scenario.failAt!=='patch'&&!scenario.recoveryFailure)assert.equal(mock.patches,0);
   if(scenario.recoveryFailure)assert.equal(mock.head,nextCommit);
   else assert.notEqual(mock.head,nextCommit);
  }else{
   const result=await saveDocumentTransaction(win,'dev/test',read,changes,p,{request:mock.request});
   assert.equal(result.commit,nextCommit);assert.equal(mock.patches,1);
   assert.equal(mock.written.size,3);assert.ok(mock.written.has(ledgerPath));assert.ok(mock.written.has(dir+'a.md'));
  }
 }
});
test('stale or tampered snapshots, changed plan, wrong branch and simultaneous plans fail closed',async()=>{
 const snapshot=fixture(),mock=mockGit(snapshot);
 const changes=[{parent:'Root',order:10,create:{title:'Nuevo'}}],p=planDocumentTransaction(snapshot,changes);
 await assert.rejects(saveDocumentTransaction(win,'main',snapshot,changes,p,{request:mock.request}),/experimental/);
 await assert.rejects(saveDocumentTransaction(win,'dev/test',{...snapshot,documents:snapshot.documents.slice(1)},changes,p,{request:mock.request}),/incompleto/);
 const bad=structuredClone(snapshot);bad.documents[0].source+='corrupto';
 await assert.rejects(saveDocumentTransaction(win,'dev/test',bad,changes,p,{request:mock.request}),/alterada/);
 await assert.rejects(saveDocumentTransaction(win,'dev/test',snapshot,changes,{...p,files:[]},{request:mock.request}),/plan revisado/);
 assert.ok(mock.calls.every(c=>c.method==='GET'));
 await saveDocumentTransaction(win,'dev/test',snapshot,changes,p,{request:mock.request});
 await assert.rejects(saveDocumentTransaction(win,'dev/test',snapshot,changes,p,{request:mock.request}));
 assert.equal(mock.patches,1);
});
test('atomic transport rejects unsafe duplicate paths before network writes',async()=>{
 const mock=mockGit(fixture());
 await assert.rejects(commitGitFiles(win,mock.request,{commit:revision,tree},[{path:'x',markdown:'a'},{path:'x',markdown:'b'}],{target:'dev/test',message:'test'}),/duplicado/);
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
 const mock=mockGit(snapshot),read=await readDocumentSnapshot(win,'dev/test',{request:mock.request});
 const bad=structuredClone(changes);bad[0].create.imported.original.sha256='f'.repeat(64);
 await assert.rejects(saveDocumentTransaction(win,'dev/test',read,bad,plan,{request:mock.request}),/huella/);
 assert.ok(mock.calls.every(c=>c.method==='GET'));
 const result=await saveDocumentTransaction(win,'dev/test',read,changes,plan,{request:mock.request});
 assert.equal(result.count,6);assert.equal(mock.patches,1);assert.equal(mock.written.size,6);
 await assert.rejects(saveDocumentTransaction(win,'dev/test',read,changes,plan,{request:mock.request}));
 assert.equal(mock.patches,1);
});
