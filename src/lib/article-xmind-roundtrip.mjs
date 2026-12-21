import {createSemanticArchive,declareXmindFormatVersion} from './xmind-pmd.mjs';
import {structuralMarker} from './xmind-cells.mjs';
import {hashText} from './semantic-core.mjs';
import {mirrorArticle} from './leg-approval.mjs';
import {inspectProposal} from './semantic-batch-review.mjs';

const prefix='AstroXmind:article-roundtrip:1\n';
const maxBytes=32*1024*1024;
const invalid=message=>{throw Error(message);};
async function current(source,path,id){
 const a=mirrorArticle(source,path,id);
 const r=a?.item.record;
 if(!r||r.id!==id+':leg-mirror'||r.body!==a.item.body||r.source!==a.text||
   r.sourceHash!==await hashText(a.text)||r.bodyHash!==await hashText(a.item.body))invalid('La elaboración no tiene identidad verificable.');
 return {article:a,identity:{documentId:id,representationId:r.id,path,revision:r.revision,review:r.review,sourceHash:r.sourceHash,bodyHash:r.bodyHash}};
}
function nativeRoot(core,bytes){
 const doc=core.readNativeXMind(bytes);
 const sheet=doc.sheets[0],root=sheet?.topics[0];
 if(doc.sheets.length!==1||!sheet?.id||!root?.id||root.parentIndex!==null||
   root.structureClass!=='org.xmind.ui.treetable.toptitle'||doc.diagnostics.some(d=>['XMIND_TOPIC_ID','XMIND_SHEET_ID'].includes(d.code)))invalid('Se necesita una única tabla árbol XMind con raíz identificable.');
 return {doc,sheet,root};
}
function project(core,bytes){
 const {doc,sheet,root}=nativeRoot(core,bytes);
 // Desktop writes an explicit disabled counter even on unnumbered cells.
 // Only this exact inactive representation is equivalent to no extension.
 // Never suppress an active, ambiguous or unknown numbering configuration.
 let normalized=false;
 for(const {raw} of sheet.topics){
  if(!Array.isArray(raw.extensions))continue;
  const counters=raw.extensions.filter(e=>e?.provider==='org.xmind.ui.numbering');
  if(counters.length!==1)continue;
  const counter=counters[0],content=counter.content;
  if(content&&typeof content==='object'&&!Array.isArray(content)&&Object.keys(content).length===1&&content.tiered===false){
   raw.extensions=raw.extensions.filter(e=>e!==counter);
   if(!raw.extensions.length)delete raw.extensions;
   normalized=true;
  }
 }
 const projectionBytes=normalized?core.zipSync(Object.fromEntries(doc.entries.map(entry=>[entry.name,entry.name==='content.json'?core.strToU8(JSON.stringify(doc.content)):entry.readBytes()]))):bytes;
 const projected=core.projectNativeEnumerationTreeTable(projectionBytes,sheet.id,root.id);
 if(projected.topics.length!==sheet.topics.length)invalid('El archivo contiene ramas fuera de la tabla.');
 if(projected.diagnostics.some(d=>d.code!=='ENUM_AMBIGUOUS_PREFIX'||!structuralMarker(projected.topics.find(t=>t.id===d.id)?.title??'')))invalid('Numeración XMind no compatible.');
 const raw=new Map(sheet.topics.map(t=>[t.id,t.raw]));
 const lines=projected.markdown.split('\n').map((line,i)=>{
  const t=projected.topics[i],m=/^(\s*- )(.*?) \[([^\]]+)\]$/.exec(line);
  if(!m||!t.title.trim())invalid('Celda XMind vacía o no compatible.');
  const [,indent,label,attributes]=m;
  if(i===0)return indent+'**'+label+'** [role=heading; readable=true; numbering=none]';
  if(t.descriptive){
   if(t.original||t.numbering)invalid('Una celda descriptiva no puede tener numeración.');
   return indent+'**'+label+'** [role=descriptor; readable=false; numbering=none]';
  }
  const weight=raw.get(t.id)?.style?.properties?.['fo:font-weight'];
  const bold=weight==='bold'||Number(weight)>=600;
  const attrs=attributes.includes('numbering=arabic')?attributes+'; numberingOrigin=editorial':attributes;
  return indent+(bold&&!t.original?'**'+label+'**':label)+' ['+attrs+']';
 });
 return {doc,root,body:lines.join('\n')};
}
async function check(article,body){
 const checks=await inspectProposal(article.text,body,{title:article.title,document:article.id,path:article.path});
 if(!['faithful','structure','numbering','header'].every(k=>checks[k]))invalid('La tabla no conserva el literal, la cabecera o la numeración original del BOE.');
}
export async function exportArticleXmind(core,source,path,id,styles=new Map()){
 const {article,identity}=await current(source,path,id);
 const {archive}=createSemanticArchive(core,article.item.body,article.title,article.item.record.agentVersion,styles,identity.bodyHash);
 const {doc,root,body}=project(core,archive);
 await check(article,body);
 const note={...identity,projectionHash:await hashText(body)};
 root.raw.notes={plain:{content:prefix+JSON.stringify(note)}};
 // Only the editable entry-point copy: topic defaults must not override explicit styles.
 const theme=doc.sheets[0].raw.theme??={};
 for(const category of ['mainTopic','subTopic','level3']){
  const style=theme[category]??={id:crypto.randomUUID(),properties:{}};
  (style.properties??={})['fo:text-align']='left';
 }
 const metadata=declareXmindFormatVersion(doc.metadata);
 const bytes=core.zipSync(Object.fromEntries(doc.entries.map(entry=>[entry.name,entry.name==='content.json'?core.strToU8(JSON.stringify(doc.content)):
   entry.name==='metadata.json'?core.strToU8(JSON.stringify(metadata)):entry.readBytes()])));
 return {bytes,filename:article.title+'.xmind'};
}
function readBinding(root){
 const note=root.raw.notes?.plain?.content;
 if(typeof note!=='string'||!note.startsWith(prefix)||note.length>8192)invalid('No contiene la identidad AstroXmind en las notas de la raíz.');
 let binding;try{binding=JSON.parse(note.slice(prefix.length));}catch{invalid('Identidad XMind inválida.');}
 if(!binding||typeof binding.documentId!=='string'||typeof binding.path!=='string'||binding.representationId!==binding.documentId+':leg-mirror')invalid('Identidad XMind inválida.');
 return binding;
}
// Independiente del nombre del fichero o de la página abierta.
export function readArticleXmindIdentity(core,bytes){
 if(bytes.length<22||bytes.length>maxBytes)invalid('El archivo XMind debe ocupar menos de 32 MiB.');
 return readBinding(nativeRoot(core,bytes).root);
}
export async function importArticleXmind(core,bytes,source,path,id,{allowValidatedUnchanged=false}={}){
 if(bytes.length<22||bytes.length>maxBytes)invalid('El archivo XMind debe ocupar menos de 32 MiB.');
 const {article,identity}=await current(source,path,id);
 if(article.state==='validated'&&!allowValidatedUnchanged)invalid('La elaboración está validada y protegida.');
 const {root,body}=project(core,bytes);
 const binding=readBinding(root);
 if(Object.entries(identity).some(([k,v])=>binding[k]!==v))invalid('El archivo pertenece a otro artículo o a una revisión anterior. Descarga una copia nueva.');
 await check(article,body);
 const unchanged=await hashText(body)===binding.projectionHash;
 if(article.state==='validated'&&!unchanged)invalid('La elaboración está validada y protegida.');
 return {body:unchanged?article.item.body:body,unchanged};
}


