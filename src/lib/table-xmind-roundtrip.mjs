// Canonical single-table exchange, shared by the sidebar and branch transport.
import {parseDocument} from 'yaml';
import {hashText,semanticBody,encodeRecord,reviseSemanticPmd,assertSemanticRecords} from './semantic-core.mjs';
import {splitEditorMdx,treeProperties,treeNodeRanges} from './wiki-editor-mdx.mjs';
import {pmdRows} from './pmd-rows.mjs';
import {orderedCells} from './xmind-cells.mjs';
import {createSemanticArchive} from './xmind-pmd.mjs';
import {exportArticleXmind,importArticleXmind,readArticleXmindIdentity,prepareArticleExchange} from './article-xmind-roundtrip.mjs';
import {isMirrorPath,mirrorArticle,transitionMirror,assertMirrorTransition} from './leg-approval.mjs';
import {renderLab} from './semantic-lab.mjs';

const prefix='AstroXmind:table-roundtrip:1\n';
const articlePrefix='AstroXmind:article-roundtrip:1\n';
const maxBytes=32*1024*1024;
function fail(message){throw Error(message);}
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
export function documentTables(source,path,id){
 const parts=splitEditorMdx(source,path).parts.filter(p=>p.tree&&!p.unclosed);
 const items=parts.map(part=>semanticBody(part.markdown));
 const reserved=new Set(parts.map((part,i)=>items[i].record?.id??part.exchangeId).filter(Boolean));
 const seen=new Set();
 return parts.map((part,i)=>{
  const item=items[i];
  let tableId=item.record?.id??part.exchangeId;
  if(!tableId){tableId=id+':table:'+(i+1);while(reserved.has(tableId)||seen.has(tableId))tableId+=':new';}
  if(seen.has(tableId)||(!item.record&&part.exchangeId&&!tableId.startsWith(id+':')))fail('Identidad de tabla duplicada o ajena: '+tableId);
  seen.add(tableId);
  return {part,item,tableId,title:parts.length===1?'Tabla de estudio':'Tabla '+(i+1)};
 });
}
function read(core,bytes){
 if(bytes.length<22||bytes.length>maxBytes)fail('Selecciona un XMind de hasta 32 MiB.');
 const doc=core.readNativeXMind(bytes),sheet=doc.sheets[0],root=sheet?.topics[0];
 if(doc.sheets.length!==1||!root?.id||root.structureClass!=='org.xmind.ui.treetable.toptitle'||doc.diagnostics.some(d=>['XMIND_TOPIC_ID','XMIND_SHEET_ID'].includes(d.code)))fail('Se necesita una única tabla árbol XMind con identidad.');
 return {doc,sheet,root};
}
export function readTableIdentity(core,bytes){
 const {root}=read(core,bytes),note=root.raw.notes?.plain?.content;
 if(note?.startsWith(articlePrefix)){
  const a=readArticleXmindIdentity(core,bytes);
  return {...a,tableId:a.representationId,kind:'article'};
 }
 if(typeof note!=='string'||!note.startsWith(prefix)||note.length>8192)fail('Falta la identidad de tabla en las notas de la raíz.');
 try{const b=JSON.parse(note.slice(prefix.length));if(typeof b.tableId!=='string'||typeof b.documentId!=='string'||typeof b.path!=='string')throw Error();return {...b,kind:'table'};}catch{fail('Identidad de tabla inválida.');}
}
function select(source,path,id,tableId){
 const t=documentTables(source,path,id).find(x=>x.tableId===tableId);
 if(!t)fail('No se encuentra la tabla de origen. Descarga una copia nueva.');
 return t;
}
async function binding(source,path,id,t){
 const yaml=source.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
 const nav=yaml?parseDocument(yaml[1]).toJS()?.navigation:null;
 if(nav?.id!==id)fail('Identidad de navegación no válida.');
 return {documentId:id,path,tableId:t.tableId,sourceHash:await hashText(source),bodyHash:await hashText(t.part.markdown),navigation:{engine:'document-navigation',schemaVersion:2,parentId:nav.parent}};
}
async function genericArchive(core,source,path,id,t,styles){
 const b=await binding(source,path,id,t),rows=pmdRows(t.item.body,treeProperties(t.part.opening));
 const cells=orderedCells(rows);
 if(!cells.length)fail('La tabla no contiene celdas exportables.');
 const nativeId=async key=>(await hashText(b.tableId+'\n'+b.sourceHash+'\n'+key)).slice(0,32);
 const topicIds=new Map(await Promise.all(cells.map(async c=>[c.key,await nativeId(c.key)])));
 const {archive}=createSemanticArchive(core,t.item.body,t.title,undefined,styles,b.bodyHash,{formatVersion:'DL',rows,syntheticRoot:true,rootId:await nativeId('root'),topicIds,generic:true});
 const {doc,root}=read(core,archive);
 root.raw.notes={plain:{content:prefix+JSON.stringify(b)}};
 const bytes=core.zipSync(Object.fromEntries(doc.entries.map(e=>[e.name,e.name==='content.json'?core.strToU8(JSON.stringify(doc.content)):e.readBytes()])));
 return {bytes,cells,topicIds,b};
}
export async function exportTableXmind(core,source,path,id,tableId,styles=new Map()){
 const t=select(source,path,id,tableId);
 if(isMirrorPath(path)){
  try{
   const prepared=await prepareArticleExchange({source,path,id});
   const result=await exportArticleXmind(core,prepared,path,id,styles);
   return {...result,kind:'article',tableId:id+':leg-mirror'};
  }catch{/* Old or protected representation: still export, without bypassing BOE protection. */}
 }
 const result=await genericArchive(core,source,path,id,t,styles);
 return {bytes:result.bytes,filename:id+'-'+t.title.replaceAll(' ','-')+'.xmind',tableId:t.tableId,kind:'table'};
}
const attrs=raw=>raw.match(/\s+\[(?:[\w]+\s*=)[^\n]*\]\s*$/u)?.[0]??'';
function plain(value){
 if(!value.trim()||/[\r\n\u0000-\u001f]/u.test(value))fail('Las nuevas etiquetas deben ser texto de una sola línea.');
 return value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\{/g,'&#123;').replace(/\}/g,'&#125;').replace(/[\\*`_\[\]~]/g,'\\$&');
}
function extensions(raw){
 return (raw.extensions??[]).filter(e=>!(e.provider==='org.xmind.ui.numbering'&&equal(e.content,{tiered:false}))).filter(e=>['org.xmind.ui.numbering','org.astroxmind.pmd.numbering'].includes(e.provider)).map(e=>{
  if(e.provider==='org.xmind.ui.numbering'&&e.content?.tiered===false){const {tiered,...content}=e.content;return {...e,content};}return e;
 });
}
function shape(sheet){return sheet.topics.map((n,i)=>[n.id,i===0?'':n.title,n.parentIndex,extensions(n.raw)]);}
function changedBody(base,edited,t,cells,topicIds){
 const refs=new Map(cells.map(c=>[topicIds.get(c.key),c]));
 const before=new Map(base.topics.map(n=>[n.id,n]));
 const ranges=treeNodeRanges({markdown:t.item.body,bodyStart:0});
 if(ranges.length!==cells.length)fail('La tabla contiene construcciones Markdown no reversibles automáticamente.');
 const raw=new Map(ranges.map(r=>[r.key,t.item.body.slice(r.start,r.end).replace(/^\s*(?:[-+*]|\d+[.)])\s+/u,'')]));
 const levels=[],lines=[];
 if(edited.topics[0].id!==base.topics[0].id)fail('La raíz de identidad no debe sustituirse.');
 for(const [i,n] of edited.topics.entries()){
  if(i===0){levels.push(-1);continue;}
  if(n.parentIndex===null||levels[n.parentIndex]===undefined)fail('Jerarquía XMind inválida.');
  const level=levels[n.parentIndex]+1;levels.push(level);
  const old=before.get(n.id),cell=refs.get(n.id);
  let label;
  if(old&&cell){
   const original=raw.get(cell.key);
   if(!original||/[\r\n]/.test(original))fail('No se puede reconstruir automáticamente una etiqueta Markdown multilínea editada.');
   if(!equal(extensions(old.raw),extensions(n.raw)))fail('Conserva la numeración original de las celdas existentes.');
   if(n.title===old.title)label=original;
   else{
    const annotation=attrs(original),content=original.slice(0,original.length-annotation.length);
    // Retain original attributes. Reject ambiguous rich and literal numbering edits.
    const emphasis=content.match(/^(\*\*|\*)([^*]+)\1$/u);
    const inner=emphasis?.[2]??content;
    if(cell.numberingOrigin==='original'||/[<>{}\[\]`*_~\\&]/u.test(inner))fail('Edita las etiquetas con formato enriquecido o numeración original desde la wiki.');
    const numberPrefix=cell.numberLabel&&old.title.startsWith(cell.numberLabel+' ')?cell.numberLabel+' ':'';
    if(numberPrefix&&!n.title.startsWith(numberPrefix))fail('Conserva el prefijo de numeración de la etiqueta.');
    const updated=plain(n.title.slice(numberPrefix.length));
    label=(emphasis?emphasis[1]+updated+emphasis[1]:updated)+annotation;
   }
  }else{
   if(old)fail('Identidad de celda inválida.');
   const ex=extensions(n.raw);
   if(ex.length&&!(ex.length===1&&ex[0].provider==='org.xmind.ui.numbering'&&ex[0].content?.pattern==='numeral-arabic'))fail('Numeración nueva no compatible.');
   label=plain(n.title)+(ex.length?' [numbering=arabic; numberingOrigin=editorial]':' [numbering=none]');
  }
  lines.push('  '.repeat(level)+'- '+label);
 }
 if(!lines.length)fail('No se puede dejar vacía una tabla publicada.');
 const body=lines.join('\n');
 if(orderedCells(pmdRows(body,treeProperties(t.part.opening))).length!==lines.length)fail('La reconstrucción no conserva todas las celdas.');
 return body;
}
export async function planTableImport(core,bytes,source,path,id,tableId){
 const identity=readTableIdentity(core,bytes);
 if(identity.documentId!==id||identity.path!==path)fail('El XMind pertenece a otro documento.');
 if(identity.kind==='article'){
  if(!isMirrorPath(path)||identity.tableId!==id+':leg-mirror')fail('El XMind no corresponde a esta tabla.');
  const actual=documentTables(source,path,id);
  if(actual.length!==1||actual[0].tableId!==tableId)fail('El XMind pertenece a otra tabla.');
  const original=mirrorArticle(source,path,id);
  const result=await importArticleXmind(core,bytes,await prepareArticleExchange({source,path,id}),path,id,{allowValidatedUnchanged:true});
  const next=result.unchanged?source:await transitionMirror(source,{path,id,state:'draft',body:result.body,expectedSource:source});
  await assertMirrorTransition(next,source,path,id);
  return {...result,next,kind:'article',beforeBody:original.item.body,literalVerified:true};
 }
 const t=select(source,path,id,tableId);
 const expected=await genericArchive(core,source,path,id,t,new Map());
 if(Object.entries(expected.b).some(([k,v])=>!equal(v,identity[k])))fail('El XMind pertenece a otra tabla o revisión. Descarga una copia nueva.');
 const base=read(core,expected.bytes).sheet,edited=read(core,bytes).sheet;
 if(equal(shape(base),shape(edited)))return {unchanged:true,next:source,body:t.item.body,beforeBody:t.item.body,kind:'table'};
 if(isMirrorPath(path)||t.item.record?.review==='validated')fail('Esta elaboración legal o validada está protegida; no se puede sustituir con este formato.');
 const body=changedBody(base,edited,t,expected.cells,expected.topicIds);
 let content=body;
 if(t.item.record){
  if(!renderLab(body,t.item.record.source).faithful)fail('La modificación no conserva el literal de la fuente.');
  const record=await reviseSemanticPmd(t.item.record,body,'preserve-structure');
  content='{/* ax-semantic:'+encodeRecord(record)+' */}\n\n'+body;
 }
 const part=t.part;
 const closing=source.slice(part.start,part.end).split('\n').at(-1);
 const marker=!t.item.record&&!part.exchangeId?'{/* ax-xmind-table:'+t.tableId+' */}\n':'';
 const replacement={start:part.start,end:part.end,text:marker+part.opening+'\n\n'+content+'\n\n'+closing};
 const next=source.slice(0,replacement.start)+replacement.text+source.slice(replacement.end);
 await assertSemanticRecords(next,source);
 return {unchanged:false,next,body,beforeBody:t.item.body,kind:'table',replacement,literalVerified:!!t.item.record};
}
