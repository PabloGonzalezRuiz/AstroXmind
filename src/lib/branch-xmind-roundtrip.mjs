import {parseDocument} from 'yaml';
import {exportArticleXmind,importArticleXmind,readArticleXmindIdentity} from './article-xmind-roundtrip.mjs';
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
export function branchAvailable(index,id){
 const node=index?.nodes?.[id];
 return id===branchPilot.id&&node?.children.length===branchPilot.documents.length&&
  branchPilot.documents.every((d,i)=>node.children[i]===d.id&&index.nodes[d.id]?.children.length===0);
}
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
async function prepared(s){
 const a=mirrorArticle(s.source,s.path,s.id);
 if(!a)fail('No hay elaboración verificable en '+s.id);
 if(a.item.record&&a.item.body.startsWith('- **'+a.title+' — '))return s.source;
 if(a.state==='validated')fail('La elaboración validada no tiene un formato de intercambio compatible.');
 const lines=a.item.body.split('\n'),m=lines[1]?.match(/^  - \*\*(.+)\*\* \[role=descriptor; readable=false; numbering=none\]$/);
 if(lines[0]!=='- **'+a.title+'** [role=heading; readable=true; numbering=none]'||!m||lines.length<3||!lines[2].startsWith('- '))fail('Cabecera antigua no compatible: '+a.title);
 const body=['- **'+a.title+' — '+m[1]+'** [role=heading; readable=true; numbering=none]',...lines.slice(2).map(l=>'  '+l)].join('\n');
 return transitionMirror(s.source,{path:s.path,id:s.id,state:'draft',body,expectedSource:s.source,date:'1970-01-01T00:00:00.000Z'});
}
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
export async function exportBranchXmind(core,snapshots){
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
export async function planBranchImport(core,bytes,snapshots){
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

