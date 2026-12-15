import {createHash} from 'node:crypto';
import {parse} from 'node-html-parser';
import {splitEditorMdx,treeProperties} from '../src/lib/wiki-editor-mdx.mjs';
import {renderEditorMarkdown} from '../src/lib/markdown-gfm.mjs';
import {orderedCells} from '../src/lib/xmind-cells.mjs';
import {buildTreeTableRows,treeReadingSegments} from '../examples/astro-component-lab/src/components/tree-table-model.ts';

const digest=s=>createHash('sha256').update(s).digest('hex').slice(0,32);
export function createNativeTreeTable(core,source,path,documentId){
 const part=splitEditorMdx(source,path).parts.filter(p=>p.tree);
 if(part.length!==1||part[0].unclosed)throw Error('TT_NATIVE_CREATE_SCOPE');
 const rows=buildTreeTableRows(renderEditorMarkdown(part[0].markdown),treeProperties(part[0].opening));
 const cells=orderedCells(rows);
 if(!cells.length||cells.some(c=>!c.referenceId))throw Error('TT_NATIVE_CREATE_IDENTITY');
 const ids=new Map(cells.map(c=>[c.key,digest(documentId+':'+c.referenceId)]));
 if(new Set(ids.values()).size!==cells.length)throw Error('TT_NATIVE_CREATE_IDENTITY');
 const sheetId=digest(documentId+':sheet'),rootId=digest(documentId+':table');
 const originalId=digest(documentId+':original'),descriptorId=digest(documentId+':descriptor');
 const originalResource='resources/'+core.ORIGINAL_ENUMERATION_MARKER_SHA256+'.png';
 const descriptorResource='resources/'+core.DESCRIPTIVE_MARKER_SHA256+'.png';
 const nodes=new Map();
 for(const cell of cells){
  const original=cell.numberingOrigin==='original'&&!!cell.numberLabel;
  const descriptive=!cell.readable;
  const title=parse(cell.labelHtml).text;
  const node={id:ids.get(cell.key),class:'topic',title,titleUnedited:false};
  if(cell.numberLabel){
   if(!/^\d+\.$/.test(cell.numberLabel))throw Error('TT_NATIVE_CREATE_COUNTER');
   node.extensions=[{provider:'org.xmind.ui.numbering',content:{pattern:'numeral-arabic'}}];
  }
  if(original||descriptive)node.markers=[...(original?[{markerId:originalId}]:[]),...(descriptive?[{markerId:descriptorId}]:[])];
  nodes.set(cell.key,node);
 }
 const root={id:rootId,class:'topic',title:'Artículo 56',structureClass:'org.xmind.ui.treetable',children:{attached:[]}};
 for(const cell of cells){
  const parent=cell.parent===''?root:nodes.get(cell.parent);
  if(!parent)throw Error('TT_NATIVE_CREATE_TOPOLOGY');
  (parent.children??={attached:[]}).attached.push(nodes.get(cell.key));
 }
 const sheet={id:sheetId,class:'sheet',title:'Piloto artículo 56',rootTopic:root,theme:{map:{id:digest(documentId+':map-style'),properties:{'svg:fill':'#000000'}}},customMarkerGroups:[{id:digest(documentId+':markers'),markers:[{id:originalId,name:'Enumeración original',resource:'xap:'+originalResource},{id:descriptorId,name:'Descriptivo',resource:'xap:'+descriptorResource}]}]};
 const json=v=>core.strToU8(JSON.stringify(v));
 const bytes=core.zipSync({'content.json':json([sheet]),'manifest.json':json({'file-entries':{'content.json':{},[originalResource]:{},[descriptorResource]:{}}}),[originalResource]:core.originalEnumerationMarkerPng(),[descriptorResource]:core.descriptiveMarkerPng()},{mtime:new Date('2026-01-01T00:00:00Z')});
 const projection=core.projectNativeEnumerationTreeTable(bytes,sheetId,rootId);
 if(projection.diagnostics.length||projection.topics.length!==cells.length+1)throw Error('TT_NATIVE_CREATE_ROUNDTRIP');
 for(const [i,cell] of cells.entries()){
  const topic=projection.topics[i+1];
  if(topic.id!==ids.get(cell.key)||topic.title!==nodes.get(cell.key).title||topic.original!==(cell.numberingOrigin==='original'&&!!cell.numberLabel)||topic.descriptive!==!cell.readable)throw Error('TT_NATIVE_CREATE_ROUNDTRIP');
 }
 const pmd=core.exportNativeTreeTablePmd(bytes,sheetId,rootId);
 const restored=core.restoreNativeTreeTablePmd(bytes,pmd.pmd);
 if(!Buffer.from(restored).equals(Buffer.from(bytes)))throw Error('TT_NATIVE_CREATE_ROUNDTRIP');
 return {bytes,sheetId,rootId,projection,pmd,reading:treeReadingSegments(rows).map(s=>s.text).join(' ')};
}
