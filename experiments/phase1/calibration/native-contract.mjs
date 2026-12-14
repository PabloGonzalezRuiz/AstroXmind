// Experimental only. Not imported by production.
import {createHash,randomUUID} from 'node:crypto';
import {parse} from 'node-html-parser';
import {semanticLabRows} from '../../../src/lib/semantic-lab.mjs';
export const digest=s=>createHash('sha256').update(s).digest('hex');
export const structuralMarker=s=>/^(?:\d+(?:\.\d+)*[.)]|[1-9]\d*\.[ºª]|[A-Za-zÁÉÍÓÚÜÑáéíóúüñ][.)]|[IVXLCDMivxlcdm]+[.)])$/u.test(s);
export function deriveCells(pmd){
 const rows=semanticLabRows(pmd).flat().sort((a,b)=>Number(a.key)-Number(b.key));
 if(!rows.length||rows[0].role!=='heading'||rows[0].parent!=='')throw Error('BIND_ROOT');
 const seen=new Set();
 return rows.map((c,i)=>{
  if(seen.has(c.key)||(i>0&&!seen.has(c.parent)))throw Error('BIND_TOPOLOGY');
  seen.add(c.key);
  const title=(c.originalLabelHtml??c.labelHtml).split(/<br\s*\/?>\r?\n?/gi).map(x=>parse(x).text).join('\n');
  if(!title.trim())throw Error('BIND_TITLE');
  const numbering=c.numberingOrigin==='original'?'original-structural':c.numberLabel?'editorial-arabic':'none';
  if(numbering==='original-structural'&&!structuralMarker(title))throw Error('BIND_MARKER');
  if(numbering==='editorial-arabic'&&!/^\d+\.$/.test(c.numberLabel))throw Error('BIND_COUNTER');
  return {key:c.key,parentKey:i===0?null:c.parent,title,numbering,descriptive:c.role==='descriptor'||!c.readable};
 });
}
export function allocateIdentity(documentId,pmd,previous=null){
 if(typeof documentId!=='string'||!documentId.trim())throw Error('IDENTITY_DOCUMENT');
 const rows=deriveCells(pmd),hash=digest(pmd);
 if(previous){
  if(previous.documentId!==documentId||previous.pmdSha256!==hash)throw Error('IDENTITY_RECONCILE_REQUIRED');
  if(!Array.isArray(previous.nodes)||previous.nodes.length!==rows.length||previous.nodes.some((n,i)=>n.key!==rows[i].key||typeof n.id!=='string'||!n.id.trim())||new Set(previous.nodes.map(n=>n.id)).size!==rows.length)throw Error('IDENTITY_MAP');
  if(typeof previous.sheetId!=='string'||!previous.sheetId.trim()||previous.nodes.some(n=>n.id===previous.sheetId))throw Error('IDENTITY_MAP');
  return structuredClone(previous);
 }
 return {documentId,pmdSha256:hash,sheetId:randomUUID(),nodes:rows.map(r=>({key:r.key,id:randomUUID()}))};
}
export function boundRequest(documentId,pmd,identity){
 const m=allocateIdentity(documentId,pmd,identity),ids=new Map(m.nodes.map(n=>[n.key,n.id]));
 const cells=deriveCells(pmd).map(r=>({id:ids.get(r.key),parentId:r.parentKey===null?null:ids.get(r.parentKey),title:r.title,numbering:r.numbering,descriptive:r.descriptive}));
 return {sheetId:m.sheetId,title:'Prueba pública',pmd,promptVersion:'public-contract',mapStyle:{id:'map-'+m.sheetId,properties:{'svg:fill':'#000000'}},cells};
}
export function verifyBinding(documentId,pmd,identity,request){
 const expected=boundRequest(documentId,pmd,identity);
 if(request.pmd!==pmd||request.sheetId!==expected.sheetId||!Array.isArray(request.cells)||request.cells.length!==expected.cells.length)throw Error('BIND_MISMATCH');
 for(const [i,e] of expected.cells.entries()){
  const a=request.cells[i];
  for(const k of Object.keys(e))if(a?.[k]!==e[k])throw Error('BIND_MISMATCH:'+k);
 }
 return {pmdSha256:digest(pmd),semanticSha256:digest(JSON.stringify(expected.cells))};
}
