// Experimental creator for NEW documents only. The historical Art56 writer remains untouched.
import {createHash} from 'node:crypto';
import {parse} from 'node-html-parser';
import {semanticLabRows} from '../src/lib/semantic-lab.mjs';

const id=(documentId,key)=>createHash('sha256').update(documentId+':'+key).digest('hex').slice(0,32);

export function createNativeTreeTableCandidate(core,{pmd,documentId,title,promptVersion,styles=new Map(),referenceIds}){
 if(!documentId||!title||!pmd||typeof core.createNativeTreeTable!=='function')throw Error('TT_CANDIDATE_INPUT');
 const rows=semanticLabRows(pmd).flat().sort((a,b)=>Number(a.key)-Number(b.key));
 if(!rows.length)throw Error('TT_CANDIDATE_EMPTY');
 const sheetId=id(documentId,'sheet'),rootId=id(documentId,'table');
 const heading=rows[0].role==='heading'?rows[0]:null;
 const ids=new Map();
 const root={id:rootId,parentId:null,title};
 const cells=[root];
 for(const row of rows){
  const key=referenceIds?.get(row.key);
  if(!key)throw Error('TT_CANDIDATE_STABLE_REFERENCE_REQUIRED');
  const cell=row===heading?root:{id:id(documentId,key),parentId:ids.get(row.parent)??rootId};
  const html=row.originalLabelHtml??row.labelHtml;
  cell.title=html.split(/<br\s*\/?>\r?\n?/gi).map(line=>parse(line).text).join('\n');
  const properties=styles.get(row.key);
  if(properties)cell.style={id:id(documentId,'style:'+key),properties};
  else if(/^<(?:strong|b)>[\s\S]*<\/(?:strong|b)>$/.test(html))cell.style={id:id(documentId,'style:'+key),properties:{'fo:font-weight':'700'}};
  if(row.numberingOrigin==='original'){
   // Reject ambiguous integrated numbering rather than silently converting it to a structural cell.
   if(!/^(?:\d+(?:\.\d+)*|[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]|[IVXLCDMivxlcdm]+)[.)]$/u.test(cell.title.trim()))throw Error('TT_CANDIDATE_INTEGRATED_ORIGINAL_UNSUPPORTED');
   cell.numbering='original-structural';
  }else if(row.numberLabel){
   if(/^\d+\.$/.test(row.numberLabel))cell.numbering='editorial-arabic';
   else cell.title=row.numberLabel+' '+cell.title;
  }
  cell.descriptive=row.role==='descriptor'||!row.readable;
  ids.set(row.key,cell.id);
  if(cell!==root)cells.push(cell);
 }
 const bytes=core.createNativeTreeTable({sheetId,title,pmd,promptVersion,mapStyle:{id:id(documentId,'map-style'),properties:{'svg:fill':'#000000'}},cells});
 const transport=core.exportNativeTreeTablePmd(bytes,sheetId,rootId);
 const restored=core.restoreNativeTreeTablePmd(bytes,transport.pmd);
 if(!Buffer.from(restored).equals(Buffer.from(bytes)))throw Error('TT_CANDIDATE_RESTORATION');
 return {bytes,sheetId,rootId,transport};
}
