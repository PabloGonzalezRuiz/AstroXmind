// Isolated native transport experiment. Not a general exporter or Desktop certification.
import {fromCandidate} from '../pmd-ai-consumer-03/bridge.mjs';
const ns='astroxmindLegislative',prefix='ASTROXMIND-LEGISLATIVE-1\n';
const table='org.xmind.ui.treetable.toptitle';
const fail=m=>{throw Error('NATIVE_BRIDGE: '+m)};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const titleFor=ext=>{
 let s=ext.author;
 if(s.startsWith('**')&&s.endsWith('**'))s=s.slice(2,-2);
 return s.split('<br />').map(x=>x.replace(/\\([.()!#:+-])/g,'$1').trim()).join('\n');
};
const plainTitle=s=>s.replace(/\s+/g,' ').trim();
const noteFor=ext=>prefix+JSON.stringify(ext);
export function createNative(candidate,context,core,zip){
 if(!core.validatePmdConvergentCandidate(candidate).valid)fail('invalid candidate');
 // Validate restricted bridge fields and tree before projecting.
 fromCandidate(candidate,context);
 const sheet=candidate.sheets[0],root=sheet.root;
 const extOf=n=>n.extensions[ns];
 const notes=n=>noteFor(extOf(n));
 const rootNative={id:root.id,class:'topic',title:titleFor(extOf(root)),structureClass:table,titleUnedited:false,notes:{plain:{content:notes(root)}}};
 const seed=zip.zipSync({'content.json':zip.strToU8(JSON.stringify([{id:sheet.id,title:sheet.title,rootTopic:rootNative}])),'metadata.json':zip.strToU8('{}'),'manifest.json':zip.strToU8('{"file-entries":{"content.json":{},"metadata.json":{}}}')});
 const make=n=>({id:n.id,title:titleFor(extOf(n)),notes:notes(n),children:n.children.map(make)});
 const appended=core.appendNativeTopics(seed,{sheetId:sheet.id,parentId:root.id},root.children.map(make));
 const doc=core.readNativeXMind(appended);
 const nodes=new Map();
 const visit=n=>{nodes.set(n.id,n);n.children.forEach(visit)};
 visit(root);
 const original=core.ORIGINAL_ENUMERATION_MARKER_SHA256,descriptive=core.DESCRIPTIVE_MARKER_SHA256;
 const markerSpecs=[
  {id:'ax-original-marker',name:'Enumeración original',sha:original,bytes:core.originalEnumerationMarkerPng(),wanted:a=>a.numberingOrigin==='original'},
  {id:'ax-descriptive-marker',name:'Descriptivo',sha:descriptive,bytes:core.descriptiveMarkerPng(),wanted:a=>a.role==='descriptor'}
 ];
 const nativeSheet=doc.sheets[0];
 const resources={};
 const markers=[];
 for(const spec of markerSpecs){
  if(![...nodes.values()].some(n=>spec.wanted(extOf(n).attributes)))continue;
  const path='resources/'+spec.sha+'.png';resources[path]=spec.bytes;
  markers.push({id:spec.id,name:spec.name,resource:'xap:'+path});
 }
 if(markers.length)nativeSheet.raw.customMarkerGroups=[{id:'ax-legislative-markers',markers}];
 for(const t of nativeSheet.topics){
  const n=nodes.get(t.id);if(!n)fail('unexpected native id');
  const ext=extOf(n),a=ext.attributes;
  if(t.title!==titleFor(ext))fail('title projection');
  const markerIds=markerSpecs.filter(s=>s.wanted(a)).map(s=>({markerId:s.id}));
  if(markerIds.length)t.raw.markers=markerIds;
  // Only the observed native arabic extension is supported, not all counter formats.
  if(a.numbering==='arabic'&&a.numberingOrigin!=='original')t.raw.extensions=[{provider:'org.xmind.ui.numbering',content:{pattern:'numeral-arabic'}}];
  else if(a.numbering&&a.numbering!=='none')fail('native numbering format unsupported');
 }
 const manifest=doc.manifest??{};
 manifest['file-entries']={...manifest['file-entries'],...Object.fromEntries(Object.keys(resources).map(k=>[k,{}]))};
 const files=Object.fromEntries(doc.entries.map(e=>[e.name,e.readBytes()]));
 files['content.json']=zip.strToU8(JSON.stringify(doc.content));
 files['manifest.json']=zip.strToU8(JSON.stringify(manifest));
 return zip.zipSync({...files,...resources});
}
export function recoverNative(bytes,context,core){
 const doc=core.readNativeXMind(bytes);
 if(doc.diagnostics.length||doc.sheets.length!==1)fail('native diagnostics or sheet count');
 const sheet=doc.sheets[0],root=sheet.topics[0];
 if(root.structureClass!==table)fail('missing TreeTable');
 const projection=core.projectNativeEnumerationTreeTable(bytes,sheet.id,root.id);
 const byId=new Map(projection.topics.map(t=>[t.id,t]));
 const tree=[];
 for(const [i,t] of sheet.topics.entries()){
  if(!t.id||typeof t.title!=='string'||(i>0&&t.collection!=='attached'))fail('native identity or collection');
  const note=t.raw.notes?.plain?.content;
  if(typeof note!=='string'||!note.startsWith(prefix))fail('missing node metadata');
  const ext=JSON.parse(note.slice(prefix.length));
  if(ext.version!==1||!ext.attributes||typeof ext.author!=='string')fail('metadata shape');
  if(t.title!==titleFor(ext))fail('native title/metadata conflict');
  const p=byId.get(t.id),a=ext.attributes;
  if(!p||p.original!==(a.numberingOrigin==='original')||p.descriptive!==(a.role==='descriptor'))fail('native marker/metadata conflict');
  if(Boolean(p.numbering)!==(a.numbering==='arabic'&&a.numberingOrigin!=='original'))fail('native numbering/metadata conflict');
  if(p.numbering&&!same(p.numbering.content,{pattern:'numeral-arabic'}))fail('native numbering mismatch');
  const node={id:t.id,title:plainTitle(t.title),extensions:{[ns]:ext},children:[]};
  tree.push(node);
  if(i>0){
   if(t.parentIndex===null||t.parentIndex>=i)fail('native parent');
   tree[t.parentIndex].children.push(node);
  }
 }
 for(const n of tree)if(n.children.length)n.structure={type:'treeTable',rows:n.children.map(c=>[c.id])};
 const compact=fromCandidate({sheets:[{root:tree[0]}]},context);
 return {compact,doc,projection,tree};
}
