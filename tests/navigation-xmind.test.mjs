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
