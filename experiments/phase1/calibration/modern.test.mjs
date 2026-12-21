import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync,appendFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {projectTreeTableForAstro,restoreTreeTableFromAstro} from '../../../scripts/tt05-bridge.mjs';
import {semanticLabRows} from '../../../src/lib/semantic-lab.mjs';
import {inspect,compare,planCopy,save,recover,hash,variant,generate} from './modern.mjs';
import {batch,sample,speech,destination} from './modern-sample.mjs';
import {inventory,diagnosticInventory} from './zip-inventory.mjs';

import {core} from './verified-lab-core.mjs';
const archives=batch(core),base=archives.DL,read=b=>inspect(core,b);
const original=read(archives.A),doc=read(base);
const encode=x=>core.strToU8(JSON.stringify(x));
function change(fn,b=base){
 const {entries,sheets}=read(b);
 fn(sheets[0].rootTopic.children.attached,sheets[0],entries);
 entries['content.json']=encode(sheets);
 return core.zipSync(entries);
}
for(const [mode,b] of Object.entries(archives))test('real Astro bridge '+mode,()=>{
 const {sheets:[s],meta,files,nodes}=read(b);
 assert.equal(meta.creator.name,'AstroXmind');
 assert.equal(meta.pmdSha256,hash(mode==='Destino'?destination:sample));
 if(mode!=='Destino'){
  assert.deepEqual(files.filter(x=>x[0]!=='metadata.json'),original.files.filter(x=>x[0]!=='metadata.json'));
  assert.deepEqual(meta,{...original.meta,...(mode.includes('D')?{dataStructureVersion:'3'}:{}),
   ...(mode.includes('L')?{layoutEngineVersion:'5'}:{})});
  assert.equal(new Set([...nodes.values()].map(x=>x.tag.tableId)).size,1);
 }
 const p=projectTreeTableForAstro(core,b,s.id,s.rootTopic.id);
 assert.deepEqual(speech(p.markdown),speech(mode==='Destino'?destination:sample));
 const restored=restoreTreeTableFromAstro(core,b,s.id,s.rootTopic.id,p.mdx);
 assert.deepEqual(Buffer.from(restored.bytes),Buffer.from(b));
 assert.equal(compare(core,b,restored.bytes).state,'exact');
});
test('13/40/157/159 synthetic patterns: punctuation, K3, letters, single heading',()=>{
 const t=[...doc.nodes.values()],root=t[0].n;
 assert.equal(root.title,'Artículo 901 — Estación de luz');
 assert.equal(root.structureClass,'org.xmind.ui.treetable.toptitle');
 assert.equal(doc.sheets[0].theme.map.properties['svg:fill'],'#000000');
 assert.equal(t.length,17);
 const originals=t.filter(x=>x.tag.origin==='original');
 assert.deepEqual(originals.map(x=>x.n.title),['1.º','1.ª','12.º','a)','b)','12.ª']);
 for(const {n} of originals){
  assert.ok(!n.markers && !n.extensions.some(e=>e.provider==='org.xmind.ui.numbering'));
  assert.ok(n.extensions.some(e=>e.provider==='org.astroxmind.pmd.numbering'));
 }
 const props=t.map(x=>x.n.style.properties);
 assert.ok(props.every(p=>p['fo:vertical-align']==='top'));
 assert.equal(new Set(props.map(p=>p['svg:fill'])).size,5);
 assert.deepEqual(props.slice(0,4).map(p=>p['fo:text-align']),['right','center','left','right']);
 assert.equal(props[2]['fo:font-weight'],'700');
 assert.equal(t[2].tag.readable,false);
 assert.equal(t[2].n.title,'INVENTARIO\nDE LUZ');
 assert.equal(t[3].n.title,'El equipo\nregistrará');
 assert.deepEqual(t.slice(4,7).map(x=>x.tag.label),['1.','2.','3.']);
 assert.ok(t.slice(4,7).every(x=>x.n.extensions.some(e=>e.provider==='org.xmind.ui.numbering')));
 assert.deepEqual(speech(sample).slice(1),['El equipo registrará','la hora,','el color y','la intensidad.',
  'Señal azul.','Módulo de copia','Luz roja,','o verde.','Fin de turno.']);
});
test('inheritance and explicit reset',()=>{
 const rows=semanticLabRows('- Grupo [numbering=arabic]\n  - Uno\n  - Dos\n  - Fin [numbering=none]');
 assert.deepEqual(rows.flat().map(c=>c.numberLabel),['1.','1.','2.',undefined]);
});
test('real bound title edit preserves identity and unknown data',()=>{
 const s=doc.sheets[0],args=[core,base,s.id,s.rootTopic.id];
 const p=projectTreeTableForAstro(...args);
 const {bytes}=restoreTreeTableFromAstro(...args,p.mdx.replace('Señal azul.','Señal ámbar.'));
 assert.deepEqual(compare(core,base,bytes).changes,['content']);
 assert.equal([...read(bytes).nodes.values()][8].n.title,'Señal ámbar.');
});
for(const [name,kind,fn] of [
 ['marker','markers',a=>a[1].markers=[{markerId:'priority-1'}]],
 ['insert','structure',a=>a.push({id:'new',title:'Alta'})],
 ['remove','loss',a=>a.pop()],
 ['order','structure',a=>a.reverse()],
 ['move','structure',a=>a[0].children.attached.push(a.pop())],
 ['visual','visual',a=>a[0].style.properties['fo:font-size']='22pt'],
 ['revision','technical',(_,s)=>s.revisionId='new'],
 ['sheet','identity',(_,s)=>s.id='new'],
 ['native ID','identity',a=>a[1].id='new'],
 ['logical ID','identity',a=>a[1].extensions.at(-1).content.knowledgeId='new'],
 ['opaque','opaque',a=>a[1].future={value:1}],
 ['extension loss','loss',a=>delete a[1].extensions],
 ['duplicate ID','ambiguous',a=>a[1].id=a[0].id],
 ['lost ID','ambiguous',a=>delete a[1].id],
 ['duplicate appearance','ambiguous',a=>a[1].extensions=a[0].extensions],
 ['orphan','ambiguous',(_,s)=>s.relationships=[{id:'r',end1Id:'x',end2Id:'y'}]],
 ['incomplete','ambiguous',(_,_s,e)=>delete e['manifest.json']],
 ['duplicate JSON key','ambiguous',(_,_s,e)=>e['metadata.json']=core.strToU8('{"id":1,"id":2}')],
]){
 test('review '+name,()=>{
  const edited=change(fn),before=hash(edited),r=compare(core,base,edited);
  assert.equal(r.state,'review');assert.ok(r.changes.includes(kind));assert.equal(before,hash(edited));
 });
}
test('version only and opaque resource retained',()=>{
 const a=change((_,s,e)=>{s.future={a:1};e['extra.bin']=new Uint8Array([5]);},archives.A);
 const b=variant(core,a,'DL');
 assert.deepEqual(compare(core,a,b).changes,['version']);
 assert.throws(()=>variant(core,b,'D'));
});
test('trusted directory survives reload, no overwrite or replacement',t=>{
 const dir=mkdtempSync(join(tmpdir(),'modern-')),path=join(dir,'receipt');
 t.after(()=>rmSync(dir,{recursive:true,force:true}));
 save(core,path,sample,base);
 assert.throws(()=>save(core,path,sample,base));
 assert.equal(recover(core,path,base).source.toString(),sample);
 const repacked=core.zipSync(doc.entries,{level:0});
 assert.equal(recover(core,path,repacked).state,'repacked');
 assert.equal(recover(core,path,archives.A).source,undefined);
 appendFileSync(join(path,'source.pmd'),'!');
 assert.equal(recover(core,path,base).state,'unavailable');
});
for(const [label,source,target,index] of [
 ['duplicate',base,base,10],['node',base,archives.Destino,8],
 ['branch',base,archives.Destino,10],['table',archives.Destino,base,0]
])test('copy plan '+label,()=>{
 const from=read(source),to=read(target),node=[...from.nodes.values()][index];
 const plan=planCopy(from,to,node.n.id,to.sheets[0].rootTopic.id);
 const result=read(change(a=>a.push(plan.branch),target));
 assert.equal(result.nodes.size,to.nodes.size+plan.mapping.size);
 for(const [old,key] of plan.mapping){
  const origin=from.nodes.get(old),copy=result.nodes.get(key);
  assert.notEqual(key,old);
  assert.equal(origin.tag.knowledgeId,copy.tag.knowledgeId);
  assert.notEqual(origin.tag.appearanceId,copy.tag.appearanceId);
  assert.equal(copy.tag.sourceHash,origin.tag.sourceHash);
 }
});
test('relationship remap and partial omission',()=>{
 const d=read(change((a,s)=>s.relationships=[{id:'r',end1Id:a[2].id,end2Id:a[2].children.attached[0].id}]));
 const r=d.sheets[0].relationships[0],dest=doc.sheets[0].rootTopic.id;
 const p=planCopy(d,doc,r.end1Id,dest);
 assert.equal(p.relationships[0].end2Id,p.mapping.get(r.end2Id));
 assert.equal(p.relationships[0].end1Id,p.mapping.get(r.end1Id));
 assert.deepEqual(planCopy(d,doc,r.end2Id,dest).omitted,['r']);
 assert.throws(()=>planCopy(doc,d,dest,dest)); // descriptor resource requires reconciliation
});
test('directory entries diagnostic only',()=>{
 const b=core.zipSync({'resources/':[new Uint8Array(),{attrs:16,level:0}]});
 assert.throws(()=>inventory(b));assert.equal(diagnosticInventory(b).length,1);
});
test('signed ZIP descriptor: validate all three fields before inflation',()=>{
 const b=Buffer.from(core.zipSync({'x.json':encode({test:'ok'})}));
 const c=b.readUInt32LE(b.length-6);
 const descriptor=Buffer.concat([Buffer.from([80,75,7,8]),b.subarray(14,26)]);
 b.writeUInt16LE(8,6);b.writeUInt16LE(8,c+8);
 b.fill(0,14,26);b.writeUInt32LE(c+16,b.length-6);
 const signed=Buffer.concat([b.subarray(0,c),descriptor,b.subarray(c)]);
 assert.throws(()=>inventory(signed));
 assert.equal(diagnosticInventory(signed).length,1);
 for(const offset of [0,4,8,12]){
  const broken=Buffer.from(signed);broken[c+offset]^=1;
  assert.throws(()=>diagnosticInventory(broken));
 }
});
test('native topic without provenance can only be staged for review',()=>{
 const native=read(change(a=>a.push({id:'local',title:'Nuevo',titleUnedited:true})));
 const p=planCopy(native,doc,'local',doc.sheets[0].rootTopic.id);
 assert.ok(p.requiresReview && p.branch.titleUnedited);
 assert.equal(p.branch.extensions,undefined);
 assert.notEqual(p.branch.id,'local');
});
test('legacy export stays readable without adding version fields or topic styles',()=>{
 // Reproduce an old archive with a map-only theme and an unstyled child.
 // New exports are intentionally styled; old bound files must remain intact.
 const generated=generate(core,destination,'Destino');
 const b=change((children,sheet)=>{
  delete children[0].style;
  sheet.theme={map:sheet.theme.map};
 },generated),d=read(b);
 assert.equal(d.meta.dataStructureVersion,undefined);
 assert.equal([...d.nodes.values()][1].n.style,undefined);
 const modern=variant(core,b,'DL');
 assert.equal(read(modern).sheets[0].rootTopic.children.attached[0].style,undefined);
 for(const archive of [b,modern]){
  const sheet=read(archive).sheets[0],args=[core,archive,sheet.id,sheet.rootTopic.id];
  const p=projectTreeTableForAstro(...args);
  assert.deepEqual(Buffer.from(restoreTreeTableFromAstro(...args,p.mdx).bytes),Buffer.from(archive));
 }
});
test('loss of one extension among several and missing lab payload',()=>{
 const loss=change(a=>a[0].extensions.shift());
 assert.ok(compare(core,base,loss).changes.includes('loss'));
 assert.throws(()=>read(change(a=>delete a[0].extensions.at(-1).content)));
});

