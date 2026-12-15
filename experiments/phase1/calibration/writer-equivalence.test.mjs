import test from 'node:test';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {core} from './verified-lab-core.mjs';
import {sample,destination,k3} from './modern-sample.mjs';
import {hash} from './modern.mjs';
import {exportSemanticTreeTable} from '../../../src/lib/semantic-lab-xmind.mjs';
import {projectTreeTableForAstro,restoreTreeTableFromAstro} from '../../../scripts/tt05-bridge.mjs';

const path=process.env.AX_CANDIDATE;
const candidate=path ? await import(pathToFileURL(path).href) : null;

// Independent writers allocate custom marker IDs. Compare their descriptors,
// resources and references, keeping the sheet, topic and style IDs intact.
function content(doc){
 const sheets=structuredClone(doc.content);
 for(const sheet of sheets){
  const ids=new Map();
  for(const [i,group] of (sheet.customMarkerGroups??[]).entries()){
   group.id='group-'+i;
   for(const [j,marker] of group.markers.entries()){
    const id='marker-'+i+'-'+j;
    ids.set(marker.id,id);
    marker.id=id;
   }
  }
  function visit(topic){
   for(const marker of topic.markers??[])marker.markerId=ids.get(marker.markerId)??marker.markerId;
   for(const child of topic.children?.attached??[])visit(child);
  }
  visit(sheet.rootTopic);
 }
 return sheets;
}

for(const [name,pmd,ordinal] of [
 ['root and child',destination,false],
 ['mixed counters, descriptors and style',sample.replace(/\\\.[ºª]/g,'\\.'),false],
 ['ordinal counters',sample,true],
]){
 test('Portable writer · '+name,{skip:!candidate},()=>{
  const title='Control',promptVersion='test';
  const base=exportSemanticTreeTable(core,pmd,title,promptVersion,k3(pmd),hash(pmd));
  const baseline=core.readNativeXMind(base);
  const sheet=baseline.sheets[0],root=sheet.topics[0].id;
  const projection=core.projectNativeEnumerationTreeTable(base,sheet.id,root);
  const cells=sheet.topics.map((n,i)=>({
   id:n.id,parentId:n.parentIndex===null?null:sheet.topics[n.parentIndex].id,
   title:n.title,style:n.raw.style,descriptive:projection.topics[i].descriptive,
   numbering:projection.topics[i].original?'original-structural':
    projection.topics[i].numbering?'editorial-arabic':'none',
  }));
  const request={pmd,promptVersion,sheetId:sheet.id,title,mapStyle:sheet.raw.theme.map,cells};
  if(ordinal && process.env.AX_EXPECT_LEGACY_ORDINAL==='1'){
   assert.throws(()=>candidate.createNativeTreeTable(request),{message:"NATIVE_CREATE_NUMBER"});
   return;
  }
  const bytes=candidate.createNativeTreeTable(request);
  const actual=core.readNativeXMind(bytes);
  assert.deepEqual(content(actual),content(baseline));
  assert.deepEqual(actual.metadata,baseline.metadata);
  assert.deepEqual(actual.manifest,baseline.manifest);
  const resources=doc=>doc.entries.filter(e=>e.name.startsWith('resources/')).map(e=>[e.name,e.sha256]);
  assert.deepEqual(resources(actual),resources(baseline));
  for(const archive of [base,bytes]){
   const args=[core,archive,sheet.id,root];
   const p=projectTreeTableForAstro(...args);
   assert.deepEqual(Buffer.from(restoreTreeTableFromAstro(...args,p.mdx).bytes),Buffer.from(archive));
  }
 });
}
