// DOC-IMPORT-01: parsing and representation adapters. No evaluation of user MDX,
// network, provider calls, or document identities allocated here.
import {hashText} from '../semantic-core.mjs';
import {projectTreeTableForAstro} from '../xmind-pmd.mjs';
import {normalizeNavigationDate} from './index.mjs';

export const maxInlineOriginalBytes=640*1024;
export const maxOriginalBytes=5*1024*1024;
export const maxBatchOriginalBytes=8*1024*1024;
// Base64 chunks use an exact multiple of 4 and remain below Git blob limits.
export const originalPartChars=600000;
export const maxImportDocuments=512;
export const importArchiveDirectory='imports/documents/';
import {maxDocumentMarkdownChars,importKinds,splitImportMarkdown} from './document-block-format.mjs';
export {importKinds,splitImportMarkdown,parseImportMarkdown,validateImportBlock} from './document-block-format.mjs';
import {renderContentBlocks} from './document-blocks.mjs';
const fail=m=>{throw Error('Importación: '+m);};
export function encodeOriginal(bytes){
 let text='';for(let i=0;i<bytes.length;i+=8192)text+=String.fromCharCode(...bytes.subarray(i,i+8192));
 return btoa(text);
}
// atob already validates and decodes Base64. Copy the decoded bytes without
// the per-character iterator/callback overhead of Uint8Array.from. Canonical
// encoding, size and SHA checks remain identical at their existing callers.
const decodeOriginal=base64=>{
 const text=atob(base64),bytes=new Uint8Array(text.length);
 for(let i=0;i<text.length;i++)bytes[i]=text.charCodeAt(i);
 return bytes;
};
const shaBytes=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
const hashPattern=/^[a-f0-9]{64}$/;
export function validateCorpusIdentity(corpus){
 if(!corpus||Object.keys(corpus).sort().join(',')!=='norm,unit,unitHash,version'||
 !/^(?:BOE-A|DOUE-L)-[0-9]{4}-[0-9]{1,10}$/.test(corpus.norm)||!/^[-A-Za-z0-9_]{1,128}$/.test(corpus.unit)||
 !hashPattern.test(corpus.version)||!hashPattern.test(corpus.unitHash))fail('identidad de corpus inválida.');
}
export const corpusMarker=c=>c?'# astroxmind-corpus: '+c.norm+' '+c.unit+' '+c.version+' '+c.unitHash+'\n':'';
export function readCorpusMarker(header){
 const lines=header.split(/\r?\n/).filter(l=>/^\s*#\s*astroxmind-corpus:/.test(l));
 if(!lines.length)return null;
 const match=lines.length===1&&/^# astroxmind-corpus: ((?:BOE-A|DOUE-L)-[0-9]{4}-[0-9]+) ([-A-Za-z0-9_]{1,128}) ([a-f0-9]{64}) ([a-f0-9]{64})$/.exec(lines[0]);
 if(!match)fail('marca de corpus inválida.');
 return {norm:match[1],unit:match[2],version:match[3],unitHash:match[4]};
}
export function validateOriginal(original){
 if(!original||typeof original.name!=='string'||!original.name.trim()||original.name.length>240||/[\\/\u0000-\u001f]/u.test(original.name)||
 !Number.isSafeInteger(original.bytes)||original.bytes<1||original.bytes>maxOriginalBytes||typeof original.base64!=='string'||original.base64.length!==4*Math.ceil(original.bytes/3)||!hashPattern.test(original.sha256))fail('original inválido.');
 const bytes=decodeOriginal(original.base64);
 if(bytes.length!==original.bytes||encodeOriginal(bytes)!==original.base64)fail('original no reversible.');
 return bytes;
}
export async function makeOriginal(name,bytes){
 if(!(bytes instanceof Uint8Array)||!bytes.length||bytes.length>maxOriginalBytes)fail('el original debe tener entre 1 byte y 5 MiB.');
 const original={name,bytes:bytes.length,base64:encodeOriginal(bytes),sha256:await shaBytes(bytes)};
 validateOriginal(original);return original;
}
const partOwnerPattern=/^[a-f0-9]{12}$/;
function partName(ownerId,i){
 if(!partOwnerPattern.test(ownerId))fail('ID de propietario del original inválido.');
 return ownerId+'.original-'+String(i+1).padStart(3,'0')+'.b64';
}
// Called by the synchronous transaction planner on an already reviewed original.
// Parts belong to the newly issued owner ID, so no previous blobs are replaced.
export function archiveOriginal(original,ownerId){
 if(original.bytes<=maxInlineOriginalBytes)return {original,parts:[]};
 validateOriginal(original);
 const parts=[];
 for(let offset=0,i=0;offset<original.base64.length;offset+=originalPartChars,i++)parts.push({name:partName(ownerId,i),content:original.base64.slice(offset,offset+originalPartChars)});
 return {original:{name:original.name,bytes:original.bytes,sha256:original.sha256,parts:parts.length},parts};
}
// Restore only the exact prescribed filenames and lengths; the caller subsequently
// verifies canonical Base64, complete SHA-256 and receipt block fingerprints.
export async function hydrateArchivedOriginal(original,ownerId,readPart){
 if(!Object.hasOwn(original??{},'parts'))return original;
 const length=4*Math.ceil(original.bytes/3),count=Math.ceil(length/originalPartChars);
 if(!Number.isSafeInteger(original.bytes)||original.bytes<=maxInlineOriginalBytes||original.bytes>maxOriginalBytes||
  !Number.isSafeInteger(original.parts)||original.parts!==count||typeof readPart!=='function'||Object.hasOwn(original,'base64')||Object.hasOwn(original,'receipt'))fail('manifiesto de original dividido inválido.');
 const fragments=[];
 for(let i=0;i<count;i++){
  const part=await readPart(partName(ownerId,i)),expected=Math.min(originalPartChars,length-i*originalPartChars);
  if(typeof part!=='string'||part.length!==expected||!/^[A-Za-z0-9+/]+={0,2}$/.test(part))fail('parte de original inválida.');
  fragments.push(part);
 }
 const hydrated={name:original.name,bytes:original.bytes,sha256:original.sha256,base64:fragments.join('')};
 validateOriginal(hydrated);return hydrated;
}
export async function recoverImportOriginal(record){
 await verifyImportEvidence(record);return validateOriginal(record.original);
}
export async function verifyImportEvidence(record){
 const bytes=validateOriginal(record.original);
 if(await shaBytes(bytes)!==record.original.sha256)fail('huella del original alterada.');
 for(const block of record.blocks)if(await hashText(block.markdown)!==block.sha256)fail('huella de bloque alterada.');
 if(record.corpus&&await hashText(JSON.stringify(record.blocks))!==record.corpus.unitHash)fail('huella de unidad de corpus alterada.');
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
  if(/\.txt$/i.test(name)){
   method='text';
   // Conservative STABLE-02 profile: only an isolated uppercase opening
   // title followed by prose. Preserve all original bytes in the receipt.
   const lines=text.split(/\r?\n/);
   const first=lines.findIndex(line=>line.trim());
   const title=lines[first]?.trim()??'';
   const following=lines.slice(first+1).find(line=>line.trim())??'';
   const heading=first>=0&&title.length>=5&&title.length<=100&&/\p{Lu}/u.test(title)&&! /\p{Ll}/u.test(title)&&/^\p{L}/u.test(title)&&lines[first+1]?.trim()===''&&/\p{Ll}/u.test(following);
   text=lines.map((line,i)=>(heading&&i===first?'# ':'')+literalMarkdown(line)).join('\n');
  }
  else{
   method='markdown';
   const header=text.match(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/);
   if(header){text=text.slice(header[0].length);warning='El YAML original se conserva en el archivo; no se reutilizan identidades ni metadatos externos.';}
  }
 }else if(/\.pdf$/i.test(name)&&readPdf){
  let paginas;
  try{({paginas}=await readPdf(bytes));if(!Array.isArray(paginas)||!paginas.every(p=>typeof p==='string'))throw Error('Extracción PDF inválida');}catch{return {title:name.replace(/\.[^.]+$/,''),original,method:'manual',warning:'PDF no extraíble; conserva el original y corrige con transcripción manual.',...splitImportMarkdown('')};}
  method='pdf-text';
  text=paginas.map((p,i)=>'## Página '+(i+1)+'\n\n'+literalMarkdown(p)).join('\n\n');
  warning='Extracción de texto, no OCR. Revisa el orden y las páginas sin texto frente al original.';
  if(!paginas.some(p=>/[\p{L}\p{N}]/u.test(p))){text='';method='manual';warning='PDF sin texto extraíble. Introduce una transcripción o conserva solo el original.';}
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
export async function sealImportRecord({original,method,blocks,created,warning='',corpus}){
 const record={schema:1,original,method,created,warning,blocks:await Promise.all(blocks.map(async b=>({id:b.id,kind:b.kind,markdown:b.markdown,sha256:await hashText(b.markdown)})))};
 if(corpus)record.corpus={...corpus,unitHash:await hashText(JSON.stringify(record.blocks))};
 validateImportRecord(record);await verifyImportEvidence(record);return record;
}
export function validateImportRecord(record){
 if(record?.schema!==1||!['markdown','text','pdf-text','xmind-treetable','manual'].includes(record.method)||typeof record.warning!=='string'||record.warning.length>500||
 !Array.isArray(record.blocks)||!record.blocks.length||record.blocks.length>100)fail('registro de importación inválido.');
 normalizeNavigationDate(record.created);validateOriginal(record.original);
 if(record.corpus){validateCorpusIdentity(record.corpus);if(record.original.name!==record.corpus.norm+'.pdf')fail('original e identidad de corpus no coinciden.');}
 const ids=new Set();let size=0;
 for(const b of record.blocks){
  if(!/^b[1-9][0-9]*$/.test(b.id)||ids.has(b.id)||!importKinds.includes(b.kind)||typeof b.markdown!=='string'||!hashPattern.test(b.sha256))fail('bloque inválido o duplicado.');
  ids.add(b.id);size+=b.markdown.length;
 }
 if(size>maxDocumentMarkdownChars)fail('contenido derivado demasiado grande.');
 // Never publish an empty automatic extraction as if it were the original.
 if(!record.blocks.some(b=>b.markdown.trim())&&record.method!=='manual')fail('no hay texto extraído; corrige la propuesta.');
}
export function importDocumentExtension(record){
 return record.blocks.some(b=>b.kind!=='markdown')?'mdx':'md';
}
export function renderImportBody(record,path,remap){
 validateImportRecord(record);
 const documentId=path.split('/').at(-1).split('.')[0];
 return renderContentBlocks(record.blocks.map(b=>({id:documentId+':'+b.id,kind:b.kind,markdown:remap(b.markdown)})),path);
}
