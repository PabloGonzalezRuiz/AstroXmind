// DOC-IMPORT-01: parsing and representation adapters. No evaluation of user MDX,
// network, provider calls, or document identities allocated here.
import {fromMarkdown} from 'mdast-util-from-markdown';
import {gfmFromMarkdown} from 'mdast-util-gfm';
import {gfm} from 'micromark-extension-gfm';
import {mdxFromMarkdown} from 'mdast-util-mdx';
import {mdxjs} from 'micromark-extension-mdxjs';
import {hashText} from '../semantic-core.mjs';
import {planComponentTransformation} from '../wiki-editor-transform.mjs';
import {pmdRows} from '../pmd-rows.mjs';
import {projectTreeTableForAstro} from '../xmind-pmd.mjs';
import {normalizeNavigationDate} from './index.mjs';

export const maxOriginalBytes=600*1024;
export const maxImportDocuments=25;
export const importArchiveDirectory='imports/documents/';
export const importKinds=['markdown','tree','treetable','matrix'];
const fail=m=>{throw Error('Importación: '+m);};
const parse=(text,mdx=false)=>fromMarkdown(text,{extensions:[gfm(),...(mdx?[mdxjs()]:[])],mdastExtensions:[gfmFromMarkdown(),...(mdx?[mdxFromMarkdown()]:[])]});
function walk(node,fn){fn(node);for(const child of node.children??[])walk(child,fn);}
export function encodeOriginal(bytes){
 let text='';for(let i=0;i<bytes.length;i+=8192)text+=String.fromCharCode(...bytes.subarray(i,i+8192));
 return btoa(text);
}
const decodeOriginal=base64=>Uint8Array.from(atob(base64),c=>c.charCodeAt(0));
const shaBytes=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
const hashPattern=/^[a-f0-9]{64}$/;
export function validateOriginal(original){
 if(!original||typeof original.name!=='string'||!original.name.trim()||original.name.length>240||/[\\/\u0000-\u001f]/u.test(original.name)||
 !Number.isSafeInteger(original.bytes)||original.bytes<1||original.bytes>maxOriginalBytes||typeof original.base64!=='string'||original.base64.length!==4*Math.ceil(original.bytes/3)||!hashPattern.test(original.sha256))fail('original inválido.');
 const bytes=decodeOriginal(original.base64);
 if(bytes.length!==original.bytes||encodeOriginal(bytes)!==original.base64)fail('original no reversible.');
 return bytes;
}
export async function makeOriginal(name,bytes){
 if(!(bytes instanceof Uint8Array)||!bytes.length||bytes.length>maxOriginalBytes)fail('el original debe tener entre 1 byte y 600 KiB.');
 const original={name,bytes:bytes.length,base64:encodeOriginal(bytes),sha256:await shaBytes(bytes)};
 validateOriginal(original);return original;
}
export async function recoverImportOriginal(record){
 await verifyImportEvidence(record);return validateOriginal(record.original);
}
export async function verifyImportEvidence(record){
 const bytes=validateOriginal(record.original);
 if(await shaBytes(bytes)!==record.original.sha256)fail('huella del original alterada.');
 for(const block of record.blocks)if(await hashText(block.markdown)!==block.sha256)fail('huella de bloque alterada.');
}
export function splitImportMarkdown(markdown){
 if(typeof markdown!=='string'||markdown.length>120000||markdown.includes('\0'))fail('texto demasiado grande o inválido.');
 const tree=parse(markdown);
 const headings=[],blocks=[];
 // Keep each corresponding exact source span (including inter-block whitespace)
 // until reviewed; grouping avoids breaking lists or GFM tables.
 for(const node of tree.children){
  if(node.type==='heading')headings.push({level:node.depth,title:markdown.slice(node.position.start.offset,node.position.end.offset)});
  let kind=node.type==='table'?'matrix':node.type==='list'?'tree':'markdown';
  if(kind==='tree'&&node.children.some(item=>item.children.some(child=>child.type==='list'))){
   try{pmdRows(markdown.slice(node.position.start.offset,node.position.end.offset));kind='treetable';}catch{/* Retain a generic list. */}
  }
  const prev=blocks.at(-1),start=node.position.start.offset,end=node.position.end.offset;
  if(kind==='markdown'&&prev?.kind==='markdown'){prev.end=end;continue;}
  blocks.push({kind,start,end});
 }
 if(!blocks.length)return {headings,blocks:[{id:'b1',kind:'markdown',markdown}]};
 return {headings,blocks:blocks.map((b,i)=>({id:'b'+(i+1),kind:b.kind,markdown:markdown.slice(i===0?0:b.start,blocks[i+1]?.start??markdown.length)}))};
}
export function literalMarkdown(text){
 // Keep plain text literal rather than interpreting it as HTML or Markdown.
 return text.replace(/[\\`*_{}\[\]<>#!|~+\-.&]/g,'\\$&');
}
export async function prepareImportFile(name,bytes,{readPdf,loadCore}={}){
 const original=await makeOriginal(name,bytes);
 let text='',method='manual',warning='';
 if(/\.(md|markdown|txt)$/i.test(name)){
  text=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(bytes).replace(/^\uFEFF/,'');
  if(/\.txt$/i.test(name)){method='text';text=literalMarkdown(text);}
  else{
   method='markdown';
   const header=text.match(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/);
   if(header){text=text.slice(header[0].length);warning='El YAML original se conserva en el archivo; no se reutilizan identidades ni metadatos externos.';}
  }
 }else if(/\.pdf$/i.test(name)&&readPdf){
  let paginas;
  try{({paginas}=await readPdf(bytes));}catch{return {title:name.replace(/\.[^.]+$/,''),original,method:'manual',warning:'PDF no extraíble; conserva el original y corrige con transcripción manual.',...splitImportMarkdown('')};}
  method='pdf-text';
  text=paginas.map((p,i)=>'## Página '+(i+1)+'\n\n'+literalMarkdown(p)).join('\n\n');
  warning='Extracción de texto, no OCR. Revisa el orden y las páginas sin texto frente al original.';
  if(!paginas.some(p=>p.trim())){text='';method='manual';warning='PDF sin texto extraíble. Introduce una transcripción o conserva solo el original.';}
 }else if(/\.xmind$/i.test(name)&&loadCore){
  try{
   const core=await loadCore(),doc=core.readNativeXMind(bytes),sheet=doc.sheets[0],root=sheet?.raw.rootTopic;
   if(doc.sheets.length!==1||!root?.id||!/^org\.xmind\.ui\.treetable(?:\.toptitle)?$/.test(root.structureClass)||doc.diagnostics.some(d=>['XMIND_TOPIC_ID','XMIND_SHEET_ID'].includes(d.code)))throw Error();
   const projection=projectTreeTableForAstro(core,bytes,sheet.id,root.id),body=projection.mdx.split(/<TreeTable[^>]*>\n\n/)[1]?.split('\n\n</TreeTable>')[0];
   if(!body)throw Error();
   return {title:root.title||name,original,method:'xmind-treetable',warning:'Proyección PMD de TreeTable; el XMind exacto conserva estilos, notas y recursos. No es sustitución de un documento existente.',headings:[],blocks:[{id:'b1',kind:'treetable',markdown:body}]};
  }catch{warning='XMind sin proyección TreeTable certificada; conserva el original y elige una transcripción manual.';}
 }else warning='Formato sin conversor general certificado. Conserva el original y añade una transcripción manual si procede.';
 return {title:name.replace(/\.[^.]+$/,'').trim()||name,original,method,warning,...splitImportMarkdown(text)};
}
export async function sealImportRecord({original,method,blocks,created,warning=''}){
 const record={schema:1,original,method,created,warning,blocks:await Promise.all(blocks.map(async b=>({id:b.id,kind:b.kind,markdown:b.markdown,sha256:await hashText(b.markdown)})))};
 validateImportRecord(record);await verifyImportEvidence(record);return record;
}
export function validateImportRecord(record){
 if(record?.schema!==1||!['markdown','text','pdf-text','xmind-treetable','manual'].includes(record.method)||typeof record.warning!=='string'||record.warning.length>500||
 !Array.isArray(record.blocks)||!record.blocks.length||record.blocks.length>100)fail('registro de importación inválido.');
 normalizeNavigationDate(record.created);validateOriginal(record.original);
 const ids=new Set();let size=0;
 for(const b of record.blocks){
  if(!/^b[1-9][0-9]*$/.test(b.id)||ids.has(b.id)||!importKinds.includes(b.kind)||typeof b.markdown!=='string'||!hashPattern.test(b.sha256))fail('bloque inválido o duplicado.');
  ids.add(b.id);size+=b.markdown.length;
 }
 if(size>120000)fail('contenido derivado demasiado grande.');
 // Never publish an empty automatic extraction as if it were the original.
 if(!record.blocks.some(b=>b.markdown.trim())&&record.method!=='manual')fail('no hay texto extraído; corrige la propuesta.');
}
export function importDocumentExtension(record){
 return record.blocks.some(b=>b.kind!=='markdown')?'mdx':'md';
}
export function validateImportBlock(block,mdx){
 const ast=parse(block.markdown);
 if(block.kind==='tree'||block.kind==='treetable'){
  if(ast.children.length!==1||ast.children[0].type!=='list')fail('el árbol requiere una lista Markdown completa; corrige el bloque o elige texto.');
 }
 if(block.kind==='matrix'){
  if(ast.children.length!==1||ast.children[0].type!=='table')fail('la matriz requiere una tabla GFM con cabecera explícita.');
  const rows=ast.children[0].children,width=rows[0].children.length;
  if(!width||rows.some(r=>r.children.length!==width))fail('la matriz contiene filas no rectangulares.');
 }
 if(mdx){
  // Parse user data in isolation; reject *all* user executable syntax, including
  // ESM and JS expressions. Only the adapter below can introduce MDX constructs.
  walk(parse(block.markdown,true),node=>{if(node.type.startsWith('mdx'))fail('MDX ejecutable no admitido; escapa el contenido o elige texto.');});
 }
}
export function renderImportBody(record,path,remap){
 validateImportRecord(record);
 const mdx=importDocumentExtension(record)==='mdx';
 const documentId=path.split('/').at(-1).split('.')[0];
 let source='',ranges=[];
 for(const b of record.blocks){
  validateImportBlock(b,mdx);
  const text=remap(b.markdown);
  if(b.kind==='treetable'){
   const start=source.length;source+=text.trim();ranges.push({start,end:source.length,blockId:b.id});source+='\n\n';
  }else if(b.kind==='tree'||b.kind==='matrix'){
   source+='<div data-eco-representation="'+b.kind+'" data-import-block="'+b.id+'">\n\n'+text.trim()+'\n\n</div>\n\n';
  }else source+=text+'\n\n';
 }
 // Apply the shared catalog transformation from the end, using selection
 // offsets after any import insertion. For each pass, recompute its offset
 // relative to the inserted import (the preceding ranges are otherwise intact).
 let shift=0;
 for(const r of ranges.reverse()){
  const start=r.start+shift,end=r.end+shift;
  const result=planComponentTransformation({source,start,end,path});
  if(!result.ok)fail(result.reason);
  const delta=result.addedImport?result.after.value.indexOf('\n\n')+2:0;
  source=result.after.value;
  const opening=source.lastIndexOf('<'+result.name+'>',result.after.start);
  if(opening<0)fail('no se pudo asociar la identidad de la tabla.');
  source=source.slice(0,opening)+'{/* ax-xmind-table:'+documentId+':'+r.blockId+' */}\n'+source.slice(opening);
  shift+=delta;
 }
 if(!mdx)return remap(source);
 const expected=record.blocks.filter(b=>b.kind!=='markdown');
 const actual=[];
 // Reject constructs introduced by an accidental cross-block interaction.
 for(const node of parse(source,true).children){
  if(node.type==='mdxjsEsm'){
   if(!/^import TreeTable from "[.\/]+examples\/astro-component-lab\/src\/components\/TreeTable\.astro";$/.test(node.value))fail('importación MDX no autorizada.');
  }else if(node.type==='mdxFlowExpression'){
   if(!/^\/\* ax-xmind-table:[0-9a-f]{12}:b[1-9][0-9]* \*\/$/.test(node.value))fail('expresión MDX no autorizada.');
  }else if(node.type==='mdxJsxFlowElement'){
   let kind;
   if(node.name==='TreeTable'&&node.attributes.length===0)kind='treetable';
   else if(node.name==='div'&&node.attributes.length===2&&node.attributes.every(a=>a.type==='mdxJsxAttribute'&&typeof a.value==='string')){
    kind=node.attributes.find(a=>a.name==='data-eco-representation')?.value;
    if(!['matrix','tree'].includes(kind)||!node.attributes.some(a=>a.name==='data-import-block'&&/^b[1-9][0-9]*$/.test(a.value)))fail('envoltura MDX inválida.');
   }else fail('componente MDX no autorizado.');
   actual.push(kind);
   for(const child of node.children)walk(child,n=>{if(n.type.startsWith('mdx'))fail('MDX anidado no autorizado.');});
  }else walk(node,n=>{if(n.type.startsWith('mdx'))fail('MDX no autorizado.');});
 }
 if(JSON.stringify(actual)!==JSON.stringify(expected.map(b=>b.kind)))fail('la combinación altera la estructura; revisa delimitadores y bloques.');
 return source;
}
