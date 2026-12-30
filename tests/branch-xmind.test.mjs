import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';
import {tt05CoreAsset} from '../src/lib/tt05-core-pin.mjs';
import {branchPilot,branchAvailable,exportBranchXmind,planBranchImport} from '../src/lib/branch-xmind-roundtrip.mjs';
import {mirrorArticle} from '../src/lib/leg-approval.mjs';
import {readBranchSnapshot,saveBranchPlan} from '../src/lib/branch-xmind-persist.mjs';
import {installBranchXmind} from '../src/lib/branch-xmind-ui.mjs';
import {api,tokenKey} from '../src/lib/github-connection.mjs';

// Frozen public pre-edit Title IX fixture; never depend on editable wiki pages.
const snapshots=JSON.parse(readFileSync(new URL('./fixtures/branch-xmind-title-ix.json',import.meta.url),'utf8'));
const getCore=()=>import(new URL('../dist/'+tt05CoreAsset,import.meta.url));
function alter(core,bytes,edit){
 const doc=core.readNativeXMind(bytes);edit(doc);
 return core.zipSync(Object.fromEntries(doc.entries.map(e=>[e.name,e.name==='content.json'?core.strToU8(JSON.stringify(doc.content)):e.readBytes()])));
}
async function testMap(core){
 const {bytes}=await exportBranchXmind(core,snapshots);
 const edited=alter(core,bytes,doc=>{
  for(const s of doc.sheets.slice(1,3))s.topics[0].raw.title+=' MODIFICADO';
 });
 return {bytes,edited};
}
test('RAMA-01–05: seven sheets, unchanged, two changes, stale and identity checks',async()=>{
 const core=await getCore(),{bytes,edited}=await testMap(core);
 const index={schemaVersion:2,traversal:[branchPilot.id,...branchPilot.documents.map(d=>d.id)],nodes:{[branchPilot.id]:{id:branchPilot.id,sourcePath:'src/content/docs/title-ix.mdx',children:branchPilot.documents.map(d=>d.id),ancestors:[]},...Object.fromEntries(branchPilot.documents.map(d=>[d.id,{id:d.id,sourcePath:d.path,children:[],ancestors:[branchPilot.id]}]))}};
 assert.ok(branchAvailable(index,branchPilot.id));assert.equal(branchAvailable(index,'another'),false);
 const doc=core.readNativeXMind(bytes);assert.equal(doc.sheets.length,8);assert.deepEqual(doc.diagnostics,[]);
 assert.equal(doc.metadata.dataStructureVersion,'3');assert.equal(doc.metadata.layoutEngineVersion,'5');
 // Every sheet is legible with no DOM, even the navigation-only index.
 assert.equal(doc.metadata.activeSheetId,doc.sheets[0].id);
 for(const sheet of doc.sheets){
  assert.equal(sheet.raw.theme.map.properties['svg:fill'],'#000000');
  for(const node of sheet.topics){
   const style=node.raw.style.properties;
   assert.equal(style['fo:color'],'#FFFFFFFF');
   assert.match(style['svg:fill'],/^#[0-9A-F]{8}$/);
   assert.notEqual(style['svg:fill'],'#FFFFFFFF');
   assert.equal(style['fill-pattern'],'solid');
  }
  for(const category of ['mainTopic','subTopic','level3']){
   assert.equal(sheet.raw.theme[category].properties['fo:text-align'],'left');
   assert.equal(sheet.raw.theme[category].properties['fo:color'],'#FFFFFFFF');
  }
 }
 const indexRoot=doc.sheets[0].topics[0].raw;
 for(const [i,link] of indexRoot.children.attached.entries()){
  assert.equal(link.title,branchPilot.documents[i].title);
  assert.equal(link.href,'xmind:#'+doc.sheets[i+1].topics[0].id);
 }
 const manifest=JSON.parse(indexRoot.notes.plain.content.split('\n')[1]);
 assert.deepEqual(manifest.navigation,{engine:'document-navigation',schemaVersion:2,parentId:'Constitucion1978'});
 const indexEdit=alter(core,bytes,doc=>{
  const root=doc.sheets[0].topics[0].raw;
  root.title='Índice modificado';root.children.attached=[];
 });
 assert.ok((await planBranchImport(core,indexEdit,snapshots)).documents.every(d=>d.unchanged));
 const rewriteNavigation=(doc,edit)=>{
  const notes=doc.sheets[0].topics[0].raw.notes.plain;
  const [prefix,json]=notes.content.split('\n');const manifest=JSON.parse(json);edit(manifest);
  notes.content=prefix+'\n'+JSON.stringify(manifest);
 };
 await assert.rejects(planBranchImport(core,alter(core,bytes,doc=>rewriteNavigation(doc,m=>{m.navigation.engine='other';})),snapshots),/motor de navegación/);
 assert.ok((await planBranchImport(core,alter(core,bytes,doc=>rewriteNavigation(doc,m=>{delete m.navigation;})),snapshots)).documents.every(d=>d.unchanged));
 const unchanged=await planBranchImport(core,bytes,snapshots);assert.ok(unchanged.documents.every(d=>d.unchanged&&d.next===d.source));
 const result=await planBranchImport(core,edited,snapshots);assert.equal(result.documents.filter(d=>!d.unchanged).length,2);
 for(const d of result.documents){
  const before=mirrorArticle(d.source,d.path,d.id),after=mirrorArticle(d.next,d.path,d.id);
  assert.equal(after.legal,before.legal);assert.equal(after.id,before.id);
  if(d.unchanged){assert.equal(d.next,d.source);assert.equal(after.item.record,before.item.record);}
  else{assert.equal(after.item.record.revision,2);assert.equal(after.item.record.history.at(-1).body,before.item.body);}
 }
 const nextSnapshots=result.documents.map((d,i)=>({...snapshots[i],source:d.next,sha:d.unchanged?d.sha:'b'.repeat(40)}));
 const nextMap=await exportBranchXmind(core,nextSnapshots);
 assert.ok((await planBranchImport(core,nextMap.bytes,nextSnapshots)).documents.every(d=>d.unchanged));
 const reordered=alter(core,edited,doc=>doc.content.reverse());
 assert.equal((await planBranchImport(core,reordered,snapshots)).documents.filter(d=>!d.unchanged).length,2);
 const stale=snapshots.map((s,i)=>i===6?{...s,sha:'a'.repeat(40)}:s);
 await assert.rejects(planBranchImport(core,edited,stale),/revisiones anteriores/);
 await assert.rejects(planBranchImport(core,alter(core,edited,doc=>doc.content.pop()),snapshots),/todas las hojas/);
 await assert.rejects(planBranchImport(core,alter(core,edited,doc=>{doc.sheets[2].topics[0].raw.notes=doc.sheets[1].topics[0].raw.notes;}),snapshots),/duplicada/);
 await assert.rejects(planBranchImport(core,alter(core,edited,doc=>{doc.sheets[1].topics.at(-1).raw.title='Texto incorrecto.';}),snapshots),/literal/);
});
function mockGit(win,{race=false,failVerify=false}={}){
 const old='1'.repeat(40),tree='2'.repeat(40),newTree='3'.repeat(40),commit='4'.repeat(40);
 const calls=[],written=new Map();let heads=0;
 win.localStorage.setItem(tokenKey,'github_pat_TEST');
 win.fetch=async (url,options)=>{
  const method=options.method,body=options.body?JSON.parse(options.body):null;calls.push({url,method,body});
  const response=(data,status=200)=>({ok:status<300,status,json:async()=>data});
  if(url===api+'/git/ref/heads/main')return response({object:{sha:race&&++heads>1?'5'.repeat(40):old}});
  if(url===api+'/git/commits/'+old)return response({sha:old,tree:{sha:tree}});
  if(url===api+'/git/trees'&&method==='POST'){
   assert.equal(body.base_tree,tree);for(const d of body.tree)written.set(d.path,d.content);
   return response({sha:newTree},201);
  }
  if(url===api+'/git/commits'&&method==='POST'){
   assert.deepEqual(body.parents,[old]);assert.equal(body.tree,newTree);return response({sha:commit,tree:{sha:newTree},parents:[{sha:old}]},201);
  }
  if(url===api+'/git/refs/heads/main'&&method==='PATCH'){
   assert.deepEqual(body,{sha:commit,force:false});return response({object:{sha:commit}});
  }
  if(url.startsWith(api+'/contents/')){
   const [path,ref]=url.slice((api+'/contents/').length).split('?ref=');
   const s=snapshots.find(d=>d.path===path);assert.ok(s);
   const source=ref===old?s.source:(failVerify?'wrong':written.get(path));assert.ok(source);
   return response({type:'file',encoding:'base64',sha:s.sha,content:Buffer.from(source).toString('base64')});
  }
  throw Error('Unexpected mocked endpoint '+url);
 };
 return {calls,written};
}
test('RAMA-06: one atomic Git commit, only changed paths; reject race and unverifiable commit',async()=>{
 const core=await getCore(),{bytes,edited}=await testMap(core);
 const plan=await planBranchImport(core,edited,snapshots),unchanged=await planBranchImport(core,bytes,snapshots);
 for(const scenario of [{},{race:true},{failVerify:true},{noChanges:true}]){
  const dom=new JSDOM('',{url:'https://example.test'});
  try{
   const mock=mockGit(dom.window,scenario);
   if(scenario.race||scenario.failVerify){
    await assert.rejects(saveBranchPlan(dom.window,plan),/durante la preparación|no coincide/);
    assert.equal(mock.calls.filter(c=>c.method==='PATCH').length,0);
   }else if(scenario.noChanges){
    assert.equal((await saveBranchPlan(dom.window,unchanged)).count,0);
    assert.ok(mock.calls.every(c=>c.method==='GET'));
   }else{
    assert.equal((await readBranchSnapshot(dom.window)).documents.length,7);
    const result=await saveBranchPlan(dom.window,plan);
    assert.equal(result.count,2);
    assert.equal(mock.calls.filter(c=>c.method==='POST'&&c.url.endsWith('/git/commits')).length,1);
    assert.equal(mock.calls.filter(c=>c.method==='PATCH').length,1);
    assert.deepEqual([...mock.written.keys()],snapshots.slice(0,2).map(d=>d.path));
    for(const [path,source] of mock.written){
     const old=snapshots.find(s=>s.path===path),a=mirrorArticle(source,path,old.id),b=mirrorArticle(old.source,path,old.id);
     assert.equal(a.legal,b.legal);assert.equal(a.item.record.history.at(-1).body,b.item.body);
    }
   }
  }finally{dom.window.close();}
 }
});
test('RAMA-UI: sidebar upload, review, explicit commit only',async()=>{
 const core=await getCore(),{edited}=await testMap(core);
 const dom=new JSDOM('<details data-branch-xmind-menu data-settings-url="/configuracion/"><button data-branch-xmind-download>Descargar</button><button data-branch-xmind-upload>Importar</button></details>',{url:'https://example.test'});
 try{
  const {window}=dom,doc=window.document;let saved=0;
  installBranchXmind(doc,{loadCore:async()=>core,readSnapshot:async()=>({documents:snapshots}),savePlan:async(win,plan)=>{saved++;assert.equal(plan.documents.filter(d=>!d.unchanged).length,2);return {count:2,url:'https://example.test/commit'};}});
  doc.querySelector('[data-branch-xmind-upload]').click();
  const dialog=doc.querySelector('[data-branch-xmind-dialog]'),picker=dialog.querySelector('input'),status=dialog.querySelector('[data-branch-xmind-status]'),save=dialog.querySelector('[data-branch-xmind-save]');
  assert.ok(dialog.open);assert.ok(save.disabled);
  Object.defineProperty(picker,'files',{value:[{name:'Rama.xmind',size:edited.length,arrayBuffer:async()=>Uint8Array.from(edited).buffer}]});
  picker.dispatchEvent(new window.Event('change'));assert.equal(dialog.querySelector('progress').hidden,false);
  const until=async predicate=>{for(let i=0;i<200&&!predicate();i++)await new Promise(r=>setTimeout(r,10));assert.ok(predicate());};
  await until(()=>!save.disabled);
  assert.match(status.textContent,/2 modificados · 5 sin cambios/);assert.equal(saved,0);
  assert.equal(dialog.querySelectorAll('[data-branch-xmind-review] section').length,7);
  save.click();await until(()=>saved===1&&status.dataset.state==='success');
  assert.match(status.textContent,/Publicación de la wiki pendiente/);
 }finally{dom.window.close();}
});

test('XMIND-UNIVERSAL-01 rendered every branch in the navigation tree',()=>{
 const page=new JSDOM(readFileSync(new URL('../dist/fuentes/legislacion/000_constitucion-1978/1820-titulo-ix-del-tribunal-constitucional/index.html',import.meta.url),'utf8'));
 try{
  const sidebar=page.window.document.querySelector('[data-sync-sidebar]');
  assert.ok(sidebar);
  const menus=sidebar.querySelectorAll('[data-branch-xmind-menu]');
  assert.equal(sidebar.dataset.xmindNavigation,undefined);
  assert.match(sidebar.dataset.xmindNavigationUrl,/\/navigation\.json$/);
  const index=JSON.parse(readFileSync(new URL('../dist/navigation.json',import.meta.url),'utf8'));
  const ids=[...menus].map(m=>m.dataset.branchId);
  assert.ok(ids.includes(branchPilot.id));
  assert.ok(ids.includes('Constitucion1978'));
  assert.ok(menus.length>10);
  for(const menu of menus){
   assert.ok(index.nodes[menu.dataset.branchId].children.length);
   assert.ok(menu.querySelector('[data-branch-xmind-download]'));
   assert.ok(menu.querySelector('[data-branch-xmind-upload]'));
  }
 }finally{page.window.close();}
});



test('XMIND-UNIVERSAL-01: nested branches, two tables in one document, index-only parent, identities and edits',async()=>{
 const {buildNavigationIndex}=await import('../src/lib/navigation/index.mjs');
 const {branchDefinition}=await import('../src/lib/branch-xmind-roundtrip.mjs');
 const {documentTables,exportTableXmind,planTableImport}=await import('../src/lib/table-xmind-roundtrip.mjs');
 const core=await getCore();
 const entries=[
  {id:'Root',parent:null,title:'Root'},
  {id:'Root.Title',parent:'Root',title:'Title'},
  {id:'Root.Title.Child',parent:'Root.Title',title:'Child'},
  {id:'Root.Other',parent:'Root',title:'Other'}
 ].map((n,i)=>({title:n.title,source:n.id+'.mdx',url:'/'+i+'/',navigation:{id:n.id,parent:n.parent,order:i}}));
 const index=buildNavigationIndex(entries),definition=branchDefinition(index,'Root.Title');
 assert.ok(branchAvailable(index,'Root'));assert.ok(branchAvailable(index,'Root.Title'));assert.equal(branchAvailable(index,'Root.Other'),false);
 const first='<TreeTable numbering="siblings">\n\n- Primero\n  - Segundo\n\n</TreeTable>';
 const second='<TreeTable numbering="siblings">\n\n- Otro\n\n</TreeTable>';
 const snaps=definition.documents.map((d,i)=>({...d,sha:String(i+1).repeat(40),source:'---\ntitle: '+d.title+'\nnavigation:\n  id: '+d.id+'\n  parent: '+d.parent+'\n---\n\n'+(i?'Antes\n\n'+first+'\n\nTexto intermedio\n\n'+second+'\n\nDespués\n':'Índice sin tablas\n')}));
 const {bytes,tableCount}=await exportBranchXmind(core,snaps,definition);
 assert.equal(tableCount,2);
 const native=core.readNativeXMind(bytes);assert.equal(native.sheets.length,3);
 assert.equal(native.sheets[0].topics.filter(t=>t.raw.href).length,2);
 assert.ok((await planBranchImport(core,bytes,snaps,definition)).documents.every(d=>d.unchanged));
 const changed=alter(core,bytes,doc=>{
  doc.sheets[1].topics[1].raw.title='Primero corregido';
  doc.sheets[2].topics[1].raw.title='Otro corregido';
  doc.sheets[1].topics[1].raw.children.attached.push({id:'new-topic',title:'Nuevo'});
 });
 const result=await planBranchImport(core,changed,snaps,definition);
 assert.equal(result.documents[0].next,snaps[0].source);
 const modified=result.documents[1].next;
 for(const text of ['Primero corregido','Otro corregido','Nuevo','Texto intermedio','Antes','Después'])assert.ok(modified.includes(text));
 assert.deepEqual(documentTables(modified,snaps[1].path,snaps[1].id).map(t=>t.tableId),documentTables(snaps[1].source,snaps[1].path,snaps[1].id).map(t=>t.tableId));
 await assert.rejects(planBranchImport(core,bytes,[snaps[0],{...snaps[1],source:snaps[1].source+'\n'}],definition),/revisiones anteriores/);
 await assert.rejects(planBranchImport(core,alter(core,bytes,doc=>doc.content.pop()),snaps,definition),/Faltan hojas/);
 const ts=documentTables(snaps[1].source,snaps[1].path,snaps[1].id);
 const single=await exportTableXmind(core,snaps[1].source,snaps[1].path,snaps[1].id,ts[0].tableId);
 await assert.rejects(planTableImport(core,single.bytes,snaps[1].source,snaps[1].path,snaps[1].id,ts[1].tableId),/otra tabla/);
 assert.equal((await planTableImport(core,single.bytes,snaps[1].source,snaps[1].path,snaps[1].id,ts[0].tableId)).next,snaps[1].source);
});

test('XMIND-UNIVERSAL-01: independent published entry controls for two canonical tables',async()=>{
 const {installSemanticEditor}=await import('../src/lib/semantic-editor.mjs');
 const core=await getCore();
 const source='---\ntitle: Dos tablas\nnavigation:\n  id: Root.Child\n  parent: Root\n---\n\n<TreeTable>\n\n- Primera\n\n</TreeTable>\n\n<TreeTable>\n\n- Segunda\n\n</TreeTable>\n';
 const dom=new JSDOM('<eco-markdown-reader><div class="sl-markdown-content">'+
  '<astro-xmind-tree-table><div class="tree-table-frame"></div></astro-xmind-tree-table>'.repeat(2)+
  '<div data-frame-ejemplo><astro-xmind-tree-table><div class="tree-table-frame"></div></astro-xmind-tree-table></div></div></eco-markdown-reader>'+
  '<div data-root><textarea></textarea><div data-preview></div><section data-semantic-panel hidden><span data-semantic-status></span><select data-semantic-review><option>draft</option></select><span data-semantic-revision></span><pre data-semantic-comparison></pre><div data-semantic-lab><textarea data-semantic-original></textarea><textarea data-semantic-pmd></textarea><div data-semantic-live></div><span data-semantic-fidelity></span></div>'+
  ['save-pmd','close','apply','copy','generate','mark','restore'].map(s=>'<button data-semantic-'+s+'></button>').join('')+'</section></div>');
 try{
  const {window}=dom,doc=window.document,editor=doc.querySelector('[data-root]'),input=editor.querySelector('textarea');
  editor.dataset.documentId='Root.Child';editor.dataset.sourcePath='src/content/docs/child.mdx';input.defaultValue=source;
  installSemanticEditor(editor,input,editor.querySelector('[data-preview]'),{apply(){throw Error('No save expected');}},{loadCore:async()=>core});
  assert.equal(doc.querySelectorAll('[data-semantic-xmind-download]').length,2);
  assert.equal(doc.querySelectorAll('[data-semantic-xmind-upload]').length,2);
  assert.equal(doc.querySelector('[data-frame-ejemplo] [data-semantic-xmind-upload]'),null);
 }finally{dom.window.close();}
});

test('ENERO-LITE: static branch index is loaded on demand, retriable and shared',async()=>{
 const dom=new JSDOM('<nav data-xmind-navigation-url="/AstroXmind/navigation.json"><details data-branch-xmind-menu data-branch-id="Root" data-settings-url="/configuracion/"><button data-branch-xmind-download>Descargar</button><button data-branch-xmind-upload>Importar</button></details></nav>',{url:'https://example.test'});
 try{
  const {window}=dom,doc=window.document;
  const index={schemaVersion:2,traversal:['Root','Child'],nodes:{Root:{id:'Root',title:'Rama',parent:null,sourcePath:'root.mdx',children:['Child'],ancestors:[]},Child:{id:'Child',title:'Hijo',parent:'Root',sourcePath:'child.mdx',children:[],ancestors:['Root']}}};
  let requests=0,choices=0;
  window.fetch=async href=>{assert.equal(href,'/AstroXmind/navigation.json');requests++;return {ok:requests>1,json:async()=>index};};
  installBranchXmind(doc);
  const dialog=doc.querySelector('dialog'),status=dialog.querySelector('[data-branch-xmind-status]');
  dialog.querySelector('input').click=()=>{choices++;};
  const upload=doc.querySelector('[data-branch-xmind-upload]');
  const until=async predicate=>{for(let i=0;i<100&&!predicate();i++)await new Promise(r=>setTimeout(r,5));assert.ok(predicate());};
  assert.equal(requests,0);
  upload.click();await until(()=>status.dataset.state==='error');assert.equal(choices,0);
  upload.click();await until(()=>status.textContent.includes('Selecciona el XMind'));assert.equal(dialog.querySelector('h2').textContent,'Rama');assert.equal(choices,0);
  const select=[...dialog.querySelectorAll('button')].find(b=>b.textContent==='Seleccionar XMind');assert.equal(select.hidden,false);select.click();assert.equal(choices,1);
  upload.click();assert.equal(requests,2);assert.equal(choices,2);
 }finally{dom.window.close();}
});
