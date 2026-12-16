// Experimental only. Not imported by production.
import {createHash,randomUUID} from 'node:crypto';
import {orderedCells,structuralMarker,describeCell} from '../../../src/lib/xmind-cells.mjs';
import {semanticLabRows} from '../../../src/lib/pmd-rows.mjs';
export const digest=s=>createHash('sha256').update(s).digest('hex');
export {structuralMarker};
export function deriveCells(pmd){
 const rows=orderedCells(semanticLabRows(pmd));
 if(!rows.length||rows[0].role!=='heading'||rows[0].parent!=='')throw Error('BIND_ROOT');
 const seen=new Set();
 return rows.map((c,i)=>{
  if(seen.has(c.key)||(i>0&&!seen.has(c.parent)))throw Error('BIND_TOPOLOGY');
  seen.add(c.key);
  const {title,numbering,descriptive}=describeCell(c);
  if(!title.trim())throw Error('BIND_TITLE');
  if(numbering==='original-structural'&&!structuralMarker(title))throw Error('BIND_MARKER');
  if(numbering==='editorial-text')throw Error('BIND_COUNTER');
  return {key:c.key,parentKey:i===0?null:c.parent,title,numbering,descriptive};
 });
}
function documentRows(documentId,pmd){
 if(typeof documentId!=='string'||!documentId.trim())throw Error('IDENTITY_DOCUMENT');
 return deriveCells(pmd);
}
export function allocateIdentity(documentId,pmd,previous=null){
 return identityFor(documentId,pmd,previous,documentRows(documentId,pmd));
}
function identityFor(documentId,pmd,previous,rows){
 const hash=digest(pmd);
 if(previous){
  if(previous.documentId!==documentId||previous.pmdSha256!==hash)throw Error('IDENTITY_RECONCILE_REQUIRED');
  if(!Array.isArray(previous.nodes)||previous.nodes.length!==rows.length||previous.nodes.some((n,i)=>n.key!==rows[i].key||typeof n.id!=='string'||!n.id.trim())||new Set(previous.nodes.map(n=>n.id)).size!==rows.length)throw Error('IDENTITY_MAP');
  if(typeof previous.sheetId!=='string'||!previous.sheetId.trim()||previous.nodes.some(n=>n.id===previous.sheetId))throw Error('IDENTITY_MAP');
  return structuredClone(previous);
 }
 return {documentId,pmdSha256:hash,sheetId:randomUUID(),nodes:rows.map(r=>({key:r.key,id:randomUUID()}))};
}
export function boundRequest(documentId,pmd,identity){
 const rows=documentRows(documentId,pmd);
 const m=identityFor(documentId,pmd,identity,rows),ids=new Map(m.nodes.map(n=>[n.key,n.id]));
 const cells=rows.map(r=>({id:ids.get(r.key),parentId:r.parentKey===null?null:ids.get(r.parentKey),title:r.title,numbering:r.numbering,descriptive:r.descriptive}));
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
