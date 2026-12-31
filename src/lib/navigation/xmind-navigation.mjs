// Separate, opt-in single-sheet topology exchange. v1/v2 branch/table exports
// remain content exchanges; their visual indexes never acquire write authority.
import {getDescendants} from './index.mjs';
import {documentSnapshot,planDocumentTransaction} from './document-transaction.mjs';
import {declareXmindFormatVersion} from '../xmind-pmd.mjs';
import {xmindExportTheme,xmindTopicStyle} from '../xmind-appearance.mjs';

const rootPrefix='AstroXmind:navigation-roundtrip:1\n';
const nodePrefix='AstroXmind:navigation-node:1\n';
const limit=32*1024*1024;
const structure='org.xmind.ui.logic.right';
const note=(prefix,value)=>({plain:{content:prefix+JSON.stringify(value)}});
const fail=m=>{throw Error('Índice editable XMind: '+m);};
function parseNote(raw,prefix){
 const value=raw.notes?.plain?.content;
 if(typeof value!=='string'||!value.startsWith(prefix)||value.length>1024*1024)fail('identidad ausente o inválida.');
 try{return JSON.parse(value.slice(prefix.length));}catch{fail('identidad JSON inválida.');}
}
function scope(snapshot,id){
 const base=documentSnapshot(snapshot),nodes=getDescendants(base.index,id,{includeSelf:true});
 // Drafts are not exported by the public navigation index; refusing such a
 // scope avoids implicit reordering around invisible siblings.
 const exported=new Set(nodes.map(n=>n.id));
 if(base.entries.some(e=>e.draft&&exported.has(e.navigation.parent)))fail('la rama contiene borradores no visibles.');
 return {base,nodes};
}
export function exportNavigationXmind(core,snapshot,id){
 const {nodes}=scope(snapshot,id);
 const bindings=nodes.map(n=>({id:n.id,topic:crypto.randomUUID()}));
 const manifest={revision:snapshot.revision,rootId:id,bindings};
 const raw=new Map();
 for(const [i,n] of nodes.entries()){
  const topic={id:bindings[i].topic,title:n.title,style:xmindTopicStyle(n.ancestors.length,{structural:!!n.children.length}),children:{attached:[]},
   notes:i===0?note(rootPrefix,manifest):note(nodePrefix,{id:n.id})};
  if(i===0)topic.structureClass=structure;
  else raw.get(n.parent).children.attached.push(topic);
  raw.set(n.id,topic);
 }
 const sheet={id:crypto.randomUUID(),title:'Navegación editable',theme:xmindExportTheme(),rootTopic:raw.get(id)};
 const files={'content.json':core.strToU8(JSON.stringify([sheet])),'metadata.json':core.strToU8(JSON.stringify(declareXmindFormatVersion({creator:{name:'AstroXmind'},activeSheetId:sheet.id})))};
 files['manifest.json']=core.strToU8(JSON.stringify({'file-entries':Object.fromEntries(Object.keys(files).map(k=>[k,{}]))}));
 const bytes=core.zipSync(files);
 if(bytes.length>limit)fail('archivo demasiado grande.');
 return {bytes,filename:id+'-navegacion.xmind'};
}
export function readNavigationChanges(core,bytes,snapshot,id){
 if(bytes.length<22||bytes.length>limit)fail('archivo inválido o demasiado grande.');
 const doc=core.readNativeXMind(bytes),root=doc.sheets[0]?.raw.rootTopic;
 if(doc.sheets.length!==1||!root||doc.diagnostics.some(d=>['XMIND_TOPIC_ID','XMIND_SHEET_ID'].includes(d.code)))fail('se requiere una única hoja con identidades válidas.');
 return readNavigationTree(root,doc.sheets[0].topics.length,snapshot,id);
}
// Shared topology reader for v1 and the already validated/stripped v2 tree.
export function readNavigationTree(root,topicCount,snapshot,id){
 const {base,nodes}=scope(snapshot,id);
 const m=parseNote(root,rootPrefix);
 const all=new Set(nodes.map(n=>n.id));
 if(m?.revision!==snapshot.revision||m.rootId!==id||!Array.isArray(m.bindings)||m.bindings.length!==all.size)fail('origen o revisión obsoleta; descarga otra copia.');
 const expected=new Map(),nativeIds=new Set();
 for(const b of m.bindings){
  if(!all.has(b?.id)||expected.has(b.id)||typeof b.topic!=='string'||!b.topic||nativeIds.has(b.topic))fail('vinculación duplicada o ajena.');
  expected.set(b.id,b.topic);nativeIds.add(b.topic);
 }
 const seen=new Set(),topics=new Set(),rows=[],children=new Map();
 const stack=[{raw:root,parent:null}];
 while(stack.length){
  const item=stack.pop(),raw=item.raw;
  if(!raw?.id||topics.has(raw.id)||typeof raw.title!=='string'||!raw.title.trim())fail('tema inválido o duplicado.');
  topics.add(raw.id);
  if(raw.children&&Object.entries(raw.children).some(([k,v])=>k!=='attached'&&(!Array.isArray(v)||v.length)))fail('solo se admiten hijos adjuntos.');
  if(raw.children?.attached!==undefined&&!Array.isArray(raw.children.attached))fail('hijos inválidos.');
  let key,isNew=false;
  if(raw===root)key=id;
  else if(raw.notes?.plain?.content)key=parseNote(raw,nodePrefix)?.id;
  else{key='@topic-'+rows.length;isNew=true;}
  if(!isNew){
   if(expected.get(key)!==raw.id||seen.has(key))fail('identidad copiada, sustituida o ajena.');
   seen.add(key);
  }else if(nativeIds.has(raw.id))fail('un tema existente ha perdido sus notas de identidad.');
  if(raw!==root&&raw.href)fail('el índice editable no transporta enlaces o recursos de contenido.');
  rows.push({key,isNew,parent:item.parent,title:raw.title});
  const attached=raw.children?.attached??[];
  children.set(key,[]);
  for(let i=attached.length-1;i>=0;i--)stack.push({raw:attached[i],parent:key});
 }
 if(seen.size!==expected.size)fail('faltan documentos existentes; eliminar temas no elimina documentos.');
 if(topics.size!==topicCount)fail('hay temas de estructura no admitida.');
 for(const row of rows)if(row.parent!==null)children.get(row.parent).push(row.key);
 const orders=new Map();
 for(const [parent,kids] of children){
  const before=base.index.nodes[parent]?.children??[];
  if(JSON.stringify(kids)!==JSON.stringify(before))kids.forEach((key,i)=>orders.set(key,(i+1)*10));
 }
 const result=[];
 for(const row of rows){
  if(row.isNew){result.push({tempId:row.key,parent:row.parent,order:orders.get(row.key),create:{title:row.title}});continue;}
  const old=base.index.nodes[row.key],parent=row.key===id?old.parent:row.parent,order=orders.get(row.key)??old.order;
  if(parent!==old.parent||order!==old.order||row.title!==old.title)result.push({id:row.key,parent,order,...(row.title===old.title?{}:{title:row.title})});
 }
 return result;
}
export function planNavigationXmindImport(core,bytes,snapshot,id){
 const changes=readNavigationChanges(core,bytes,snapshot,id);
 return {changes,plan:planDocumentTransaction(snapshot,changes)};
}
