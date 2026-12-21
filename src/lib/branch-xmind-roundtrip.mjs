import {parseDocument} from 'yaml';
import {getDescendants} from './navigation/index.mjs';
import {documentTables,exportTableXmind,readTableIdentity,planTableImport} from './table-xmind-roundtrip.mjs';
import {assertSemanticRecords} from './semantic-core.mjs';
import {exportArticleXmind,importArticleXmind,readArticleXmindIdentity,prepareArticleExchange as prepared} from './article-xmind-roundtrip.mjs';
import {mirrorArticle,transitionMirror,assertMirrorTransition} from './leg-approval.mjs';
import {hashText} from './semantic-core.mjs';
import {declareXmindFormatVersion} from './xmind-pmd.mjs';
import {xmindExportTheme,xmindTopicStyle} from './xmind-appearance.mjs';

const directory='src/content/docs/fuentes/legislacion/000_constitucion-1978/';
const branchId='Constitucion1978.TituloIX';
const navigation=Object.freeze({engine:'document-navigation',schemaVersion:2,parentId:'Constitucion1978'});
export const branchPilot=Object.freeze({
 id:branchId,title:'Título IX — Del Tribunal Constitucional',
 documents:Object.freeze(Array.from({length:7},(_,i)=>Object.freeze({
  id:branchId+'.Articulo'+(159+i),
  path:directory+(1830+i*10)+'-articulo-'+(159+i)+'.mdx',
  title:'Artículo '+(159+i)
 })))
});
const prefix='AstroXmind:branch-roundtrip:1\n';
const maxBytes=32*1024*1024;
const shaPattern=/^[a-f0-9]{40}$/;
const fail=message=>{throw Error(message);};
export function branchDefinition(index,id){
 const node=index?.nodes?.[id];
 if(!node?.children.length||!Array.isArray(index.traversal))return null;
 const nodes=getDescendants(index,id,{includeSelf:true});
 if(nodes.some(n=>!n.sourcePath))return null;
 return {id,title:node.title,navigation:{engine:'document-navigation',schemaVersion:index.schemaVersion,parentId:node.parent},
  documents:nodes.map(n=>({id:n.id,path:n.sourcePath,title:n.title,parent:n.parent}))};
}
export function branchAvailable(index,id){return !!branchDefinition(index,id);}
function assertSnapshots(snapshots){
 if(!Array.isArray(snapshots)||snapshots.length!==branchPilot.documents.length)fail('La rama no contiene todos los documentos esperados.');
 for(const [i,d] of branchPilot.documents.entries()){
  const s=snapshots[i];
  if(s?.id!==d.id||s.path!==d.path||!shaPattern.test(s.sha)||typeof s.source!=='string')fail('Identidad de documento de rama no válida.');
  const yaml=s.source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if(!yaml)fail('Falta la identidad de navegación de '+d.title);
  const doc=parseDocument(yaml[1]),nav=doc.toJS()?.navigation;
  if(doc.errors.length||nav?.id!==d.id||nav.parent!==branchPilot.id)fail('Ha cambiado la pertenencia a la rama: '+d.title);
 }
}
// Adapt only the old, verified BOE-backed representation, in memory. An
// unchanged sheet will never migrate or stamp the real document.
function readArchive(core,bytes){
 if(bytes.length<22||bytes.length>maxBytes)fail('Selecciona un XMind de rama de hasta 32 MiB.');
 const doc=core.readNativeXMind(bytes);
 if(doc.diagnostics.some(d=>['XMIND_TOPIC_ID','XMIND_SHEET_ID'].includes(d.code)))fail('Identidades duplicadas o inválidas en el XMind.');
 return doc;
}
function resources(doc){
 return doc.entries.filter(e=>e.name.startsWith('resources/')&&!e.name.endsWith('/'));
}
function archive(core,sheets,entries,metadata){
 const files=Object.fromEntries(entries);
 files['content.json']=core.strToU8(JSON.stringify(sheets));
 files['metadata.json']=core.strToU8(JSON.stringify(declareXmindFormatVersion(metadata)));
 files['manifest.json']=core.strToU8(JSON.stringify({'file-entries':Object.fromEntries(Object.keys(files).map(name=>[name,{}]))}));
 const bytes=core.zipSync(files);
 if(bytes.length>maxBytes)fail('La rama supera el tamaño máximo del XMind.');
 return bytes;
}
function sameBytes(a,b){return a.length===b.length&&a.every((v,i)=>v===b[i]);}
async function bindings(snapshots){
 return Promise.all(snapshots.map(async s=>({id:s.id,path:s.path,sha:s.sha,sourceHash:await hashText(s.source)})));
}
async function exportLegacyBranchXmind(core,snapshots){
 assertSnapshots(snapshots);
 const manifest={branchId:branchPilot.id,navigation,documents:await bindings(snapshots)};
 const sheets=[{id:crypto.randomUUID(),title:'Índice de la rama',theme:xmindExportTheme(),rootTopic:{id:crypto.randomUUID(),title:branchPilot.title,style:xmindTopicStyle(0,{structural:true,bold:true}),
  structureClass:'org.xmind.ui.map.unbalanced',notes:{plain:{content:prefix+JSON.stringify(manifest)}},
  children:{attached:[]}}}];
 const entries=new Map();
 for(const s of snapshots){
  const {bytes}=await exportArticleXmind(core,await prepared(s),s.path,s.id);
  const doc=readArchive(core,bytes);
  const sheet=doc.sheets[0].raw;
  sheets.push(sheet);
  sheets[0].rootTopic.children.attached.push({id:crypto.randomUUID(),title:branchPilot.documents.find(d=>d.id===s.id).title,
   href:'xmind:#'+sheet.rootTopic.id,style:xmindTopicStyle(1)});
  for(const entry of resources(doc)){
   const data=entry.readBytes(),old=entries.get(entry.name);
   if(old&&!sameBytes(old,data))fail('Recursos XMind incompatibles en la rama.');
   entries.set(entry.name,data);
  }
 }
 return {bytes:archive(core,sheets,entries,{creator:{name:'AstroXmind'},activeSheetId:sheets[0].id}),filename:'Constitucion-Titulo-IX.xmind'};
}
function unpack(core,bytes){
 const doc=readArchive(core,bytes);
 if(doc.sheets.length!==branchPilot.documents.length+1)fail('El mapa debe contener el índice y todas las hojas de la rama.');
 const indexes=doc.sheets.filter(s=>s.topics[0]?.raw.notes?.plain?.content?.startsWith?.(prefix));
 if(indexes.length!==1)fail('Falta el índice de identidad de la rama.');
 const note=indexes[0].topics[0].raw.notes.plain.content;
 if(note.length>16000)fail('Índice de rama inválido.');
 let manifest;try{manifest=JSON.parse(note.slice(prefix.length));}catch{fail('Índice de rama inválido.');}
 if(manifest?.branchId!==branchPilot.id||!Array.isArray(manifest.documents)||manifest.documents.length!==branchPilot.documents.length)fail('El XMind pertenece a otra rama.');
 // Earlier exports predate the explicit engine binding. Their existing branch/document identities remain valid.
 if(manifest.navigation!==undefined&&Object.entries(navigation).some(([k,v])=>manifest.navigation?.[k]!==v))fail('El XMind pertenece a otro motor de navegación o padre.');
 const entries=resources(doc).map(e=>[e.name,e.readBytes()]);
 const maps=new Map();
 for(const sheet of doc.sheets.filter(s=>s!==indexes[0])){
  const bytes=archive(core,[sheet.raw],entries,{creator:{name:'AstroXmind'}});
  const identity=readArticleXmindIdentity(core,bytes);
  const expected=branchPilot.documents.find(d=>d.id===identity.documentId);
  if(!expected||expected.path!==identity.path||maps.has(expected.id))fail('Hoja duplicada o ajena a la rama.');
  maps.set(expected.id,bytes);
 }
 if(maps.size!==branchPilot.documents.length)fail('Faltan hojas en la rama.');
 return {manifest,maps};
}
async function planLegacyBranchImport(core,bytes,snapshots){
 assertSnapshots(snapshots);
 const {manifest,maps}=unpack(core,bytes);
 const expected=await bindings(snapshots);
 if(expected.some((b,i)=>Object.entries(b).some(([k,v])=>manifest.documents[i]?.[k]!==v)))fail('La rama contiene revisiones anteriores o ha cambiado en GitHub. Descarga una copia nueva.');
 const documents=[];
 for(const s of snapshots){
  const before=mirrorArticle(s.source,s.path,s.id);
  try{
   const result=await importArticleXmind(core,maps.get(s.id),await prepared(s),s.path,s.id,{allowValidatedUnchanged:true});
   const next=result.unchanged?s.source:await transitionMirror(s.source,{path:s.path,id:s.id,state:'draft',body:result.body,expectedSource:s.source});
   await assertMirrorTransition(next,s.source,s.path,s.id);
   documents.push({...s, title:before.title,unchanged:result.unchanged,next,beforeBody:before.item.body,afterBody:result.unchanged?before.item.body:result.body});
  }catch(e){fail(before.title+': '+e.message);}
 }
 return {branchId:branchPilot.id,documents};
}



const universalPrefix='AstroXmind:branch-roundtrip:2\n';
function assertUniversal(snapshots,definition){
 if(!definition||!Array.isArray(snapshots)||snapshots.length!==definition.documents.length)fail('La rama no contiene todos los documentos esperados.');
 for(const [i,d] of definition.documents.entries()){
  const s=snapshots[i];
  if(s?.id!==d.id||s.path!==d.path||!s.path.startsWith('src/content/docs/')||!shaPattern.test(s.sha)||typeof s.source!=='string')fail('Identidad de documento de rama no válida.');
  const yaml=s.source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if(!yaml)fail('Falta identidad de navegación: '+d.title);
  const doc=parseDocument(yaml[1]),nav=doc.toJS()?.navigation;
  if(doc.errors.length||nav?.id!==d.id||nav.parent!==d.parent)fail('Ha cambiado la pertenencia a la rama: '+d.title);
 }
}
async function universalBindings(snapshots){
 const bs=await bindings(snapshots);
 return bs.map((b,i)=>({...b,tables:documentTables(snapshots[i].source,b.path,b.id).map(t=>t.tableId)}));
}
export async function exportBranchXmind(core,snapshots,definition=branchPilot){
 if(definition===branchPilot)return exportLegacyBranchXmind(core,snapshots);
 assertUniversal(snapshots,definition);
 const manifest={branchId:definition.id,navigation:definition.navigation,documents:await universalBindings(snapshots)};
 const root={id:crypto.randomUUID(),title:definition.title,style:xmindTopicStyle(0,{structural:true,bold:true}),structureClass:'org.xmind.ui.map.unbalanced',
  notes:{plain:{content:universalPrefix+JSON.stringify(manifest)}},children:{attached:[]}};
 const sheets=[{id:crypto.randomUUID(),title:'Índice de la rama',theme:xmindExportTheme(),rootTopic:root}],entries=new Map(),indexNodes=new Map([[definition.id,root]]);
 for(const [i,s] of snapshots.entries()){
  const d=definition.documents[i];
  const indexNode=i===0?root:{id:crypto.randomUUID(),title:d.title,style:xmindTopicStyle(1),children:{attached:[]}};
  if(i!==0){const parent=indexNodes.get(d.parent);if(!parent)fail('El índice no conserva la jerarquía.');parent.children.attached.push(indexNode);indexNodes.set(d.id,indexNode);}
  const tables=documentTables(s.source,s.path,s.id);
  for(const t of tables){
   const result=await exportTableXmind(core,s.source,s.path,s.id,t.tableId);
   const doc=readArchive(core,result.bytes),sheet=doc.sheets[0].raw;
   sheet.title=d.title+(tables.length>1?' — '+t.title:'');
   sheets.push(sheet);
   const href='xmind:#'+sheet.rootTopic.id;
   if(tables.length===1&&i!==0)indexNode.href=href;
   else indexNode.children.attached.push({id:crypto.randomUUID(),title:t.title,href,style:xmindTopicStyle(2)});
   for(const e of resources(doc)){const data=e.readBytes(),old=entries.get(e.name);if(old&&!sameBytes(old,data))fail('Recursos XMind incompatibles.');entries.set(e.name,data);}
  }
 }
 return {bytes:archive(core,sheets,entries,{creator:{name:'AstroXmind'},activeSheetId:sheets[0].id}),filename:definition.id+'.xmind',tableCount:sheets.length-1};
}
export async function planBranchImport(core,bytes,snapshots,definition=branchPilot){
 if(definition===branchPilot)return planLegacyBranchImport(core,bytes,snapshots);
 assertUniversal(snapshots,definition);
 const doc=readArchive(core,bytes),indexes=doc.sheets.filter(s=>s.topics[0]?.raw.notes?.plain?.content?.startsWith?.(universalPrefix));
 // The pilot used v1 with the seven articles only; preserve its import contract.
 if(!indexes.length&&definition.id===branchPilot.id&&snapshots.length===8&&snapshots.slice(1).every((s,i)=>s.id===branchPilot.documents[i].id&&s.path===branchPilot.documents[i].path)){
  const old=await planLegacyBranchImport(core,bytes,snapshots.slice(1));
  return {...old,documents:[{...snapshots[0],unchanged:true,next:snapshots[0].source},...old.documents]};
 }
 if(indexes.length!==1)fail('Falta el índice de identidad de la rama.');
 const note=indexes[0].topics[0].raw.notes.plain.content;
 let manifest;try{manifest=JSON.parse(note.slice(universalPrefix.length));}catch{fail('Índice de rama inválido.');}
 const expected=await universalBindings(snapshots);
 if(manifest.branchId!==definition.id||JSON.stringify(manifest.navigation)!==JSON.stringify(definition.navigation)||JSON.stringify(manifest.documents)!==JSON.stringify(expected))fail('La rama pertenece a otro origen o contiene revisiones anteriores. Descarga una copia nueva.');
 const maps=new Map(),entries=resources(doc).map(e=>[e.name,e.readBytes()]);
 for(const sheet of doc.sheets.filter(s=>s!==indexes[0])){
  const bytes=archive(core,[sheet.raw],entries,{creator:{name:'AstroXmind'}});
  const identity=readTableIdentity(core,bytes);
  const b=expected.find(b=>b.id===identity.documentId&&b.path===identity.path);
  if(!b)fail('Hoja ajena a la rama.');
  // A legacy legal representation may acquire the canonical mirror ID on first edit.
  const tableId=identity.kind==='article'&&b.tables.length===1?b.tables[0]:identity.tableId;
  const key=b.id+'\n'+tableId;
  if(!b.tables.includes(tableId)||maps.has(key))fail('Hoja duplicada o ajena a la rama.');
  maps.set(key,bytes);
 }
 if(maps.size!==expected.reduce((n,b)=>n+b.tables.length,0))fail('Faltan hojas en la rama.');
 const documents=[];
 for(const [i,s] of snapshots.entries()){
  const edits=[],before=[],after=[];let next=s.source,literalVerified=true;
  try{
   for(const t of documentTables(s.source,s.path,s.id)){
    const r=await planTableImport(core,maps.get(s.id+'\n'+t.tableId),s.source,s.path,s.id,t.tableId);
    if(r.unchanged)continue;
    before.push(t.title+'\n'+r.beforeBody);after.push(t.title+'\n'+r.body);
    literalVerified&&=r.literalVerified;
    if(r.replacement)edits.push(r.replacement);else next=r.next;
   }
   for(const e of edits.sort((a,b)=>b.start-a.start))next=next.slice(0,e.start)+e.text+next.slice(e.end);
   if(next!==s.source){await assertSemanticRecords(next,s.source);await assertMirrorTransition(next,s.source,s.path,s.id);}
   documents.push({...s,title:definition.documents[i].title,unchanged:next===s.source,next,beforeBody:before.join('\n\n'),afterBody:after.join('\n\n'),literalVerified});
  }catch(e){fail(definition.documents[i].title+': '+e.message);}
 }
 return {branchId:definition.id,documents};
}
