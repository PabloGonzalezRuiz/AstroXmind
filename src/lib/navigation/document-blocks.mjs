// Canonical, source-backed exchange blocks. Legacy content is opened only if
// its syntax is in the existing import catalog; otherwise the whole body is
// an opaque, immovable block. No second stored copy of editable text.
import {maxDocumentMarkdownChars,importKinds,parseImportMarkdown,splitImportMarkdown,validateImportBlock,parseSafeMarkdown} from './document-block-format.mjs';
import {planComponentTransformation,relativeComponentImport} from '../wiki-editor-transform.mjs';
import {pmdRows} from '../pmd-rows.mjs';
const catalogPath='examples/astro-component-lab/src/components/TreeTable.astro';
const fail=m=>{throw Error('Bloques documentales: '+m);};
const idPattern=/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,179}$/;
export const blockTypes=[...importKinds,'opaque'];
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const walk=(n,fn)=>{fn(n);for(const c of n.children??[])walk(c,fn);};
const span=(text,n)=>text.slice(n.position.start.offset,n.position.end.offset);
const strip=text=>text.replace(/^(?:\r?\n)+|(?:\r?\n)+$/g,'');
const marker=(b,mdx)=>mdx?'{/* ax-block:'+b.id+' '+b.kind+' */}':'<!-- ax-block:'+b.id+' '+b.kind+' -->';
function allowed(block,mdx){
 if(!idPattern.test(block.id)||!importKinds.includes(block.kind)||typeof block.markdown!=='string'||block.markdown.length>maxDocumentMarkdownChars||/\u0000|ax-blocks?:|ax-xmind-table:|ax-semantic:|astroxmind-semantic/i.test(block.markdown))fail('identidad o contenido no admitido.');
 if(block.kind==='treetable'&&!mdx)fail('TreeTable requiere MDX; no se cambia la ruta ni extensión de un documento existente.');
 validateImportBlock(block,mdx);
 parseSafeMarkdown(block.markdown);
 if(block.kind==='treetable')pmdRows(block.markdown);
}
export function validateContentBlocks(blocks,path){
 if(!Array.isArray(blocks)||blocks.length>100||new Set(blocks.map(b=>b.id)).size!==blocks.length||blocks.reduce((n,b)=>n+b.markdown.length,0)>maxDocumentMarkdownChars)fail('lista de bloques duplicada o demasiado grande.');
 for(const b of blocks){if(Object.keys(b).some(k=>!['id','kind','markdown'].includes(k)))fail('metadatos de bloque desconocidos.');allowed(b,path.endsWith('.mdx'));}
}
const emptyMarker=path=>path.endsWith('.mdx')?'{/* ax-blocks:1 */}':'<!-- ax-blocks:1 -->';
const declaration=path=>'import TreeTable from "'+relativeComponentImport(path,catalogPath)+'";';
function renderBlock(b,path){
 const mdx=path.endsWith('.mdx'),text=strip(b.markdown);
 if(b.kind==='treetable'){
  const result=planComponentTransformation({source:text,start:0,end:text.length,path});
  if(!result.ok)fail(result.reason);
  const wrapped=result.after.value.slice(declaration(path).length).trimStart();
  return marker(b,mdx)+'\n\n{/* ax-xmind-table:'+b.id+' */}\n'+wrapped;
 }
 if(mdx&&['tree','matrix'].includes(b.kind))return marker(b,mdx)+'\n\n<div data-eco-representation="'+b.kind+'" data-import-block="'+b.id+'">\n\n'+text+'\n\n</div>';
 return marker(b,mdx)+'\n\n'+text;
}
export function renderContentBlocks(blocks,path){
 validateContentBlocks(blocks,path);
 if(!blocks.length)return '\n'+emptyMarker(path)+'\n';
 const body='\n'+(blocks.some(b=>b.kind==='treetable')?declaration(path)+'\n\n':'')+blocks.map(b=>renderBlock(b,path)).join('\n\n')+'\n';
 // Syntax and roundtrip guard across block boundaries, e.g. fences carrying
 // a following identity marker or markup into a different AST node.
 const recovered=extractManaged(body,path);
 if(!eq(recovered,blocks.map(b=>({...b,markdown:strip(b.markdown)}))))fail('la combinación altera delimitadores o contenido de bloque.');
 return body;
}
function extractManaged(body,path){
 if(body.trim()===emptyMarker(path))return [];
 const mdx=path.endsWith('.mdx'),ast=parseImportMarkdown(body,mdx);
 const blocks=[];let current=null,tableMarker=null,imported=false;
 const finish=()=>{
  if(!current)return;
  if(tableMarker!==null)fail('identidad TreeTable sin tabla.');
  if(current.kind==='treetable'&&!current.wrapped)fail('falta TreeTable.');
  if(mdx&&['tree','matrix'].includes(current.kind)&&!current.wrapped)fail('falta envoltura de representación.');
  const {start,end,wrapped,...block}=current;
  block.markdown=wrapped?current.markdown:start===null?'':span(body,{position:{start:{offset:start},end:{offset:end}}});
  blocks.push(block);current=null;
 };
 for(const n of ast.children){
  const raw=span(body,n);
  if(n.type==='mdxjsEsm'&&raw===declaration(path)&&!current&&!blocks.length&&!imported){imported=true;continue;}
  const match=raw.match(mdx?/^\{\/\* ax-block:([\w.:-]+) (markdown|tree|treetable|matrix) \*\/\}$/:/^<!-- ax-block:([\w.:-]+) (markdown|tree|treetable|matrix) -->$/);
  if(match){finish();current={id:match[1],kind:match[2],markdown:'',start:null,end:null,wrapped:false};continue;}
  if(!current)fail('contenido fuera de bloque.');
  if(n.type==='mdxFlowExpression'&&raw==='{/* ax-xmind-table:'+current.id+' */}'&&!tableMarker&&!current.wrapped&&current.start===null){tableMarker=current.id;continue;}
  if(n.type==='mdxJsxFlowElement'){
   if(current.start!==null||current.wrapped)fail('envoltura duplicada.');
   let opening,closing;
   if(current.kind==='treetable'&&tableMarker===current.id&&imported){opening='<TreeTable>';closing='</TreeTable>';tableMarker=null;}
   else if(['tree','matrix'].includes(current.kind)){opening='<div data-eco-representation="'+current.kind+'" data-import-block="'+current.id+'">';closing='</div>';}
   else fail('componente no admitido.');
   if(!raw.startsWith(opening+'\n\n')||!raw.endsWith('\n\n'+closing))fail('envoltura no canónica.');
   current.markdown=raw.slice(opening.length+2,-closing.length-2);current.wrapped=true;continue;
  }
  if(current.wrapped||tableMarker)fail('contenido fuera de envoltura.');
  if(current.start===null)current.start=n.position.start.offset;
  current.end=n.position.end.offset;
 }
 finish();
 if(imported&&!blocks.some(b=>b.kind==='treetable'))fail('import sin bloque correspondiente.');
 if(!blocks.length&&body.trim())fail('sin bloques reconocibles.');
 validateContentBlocks(blocks,path);
 return blocks;
}
// Legacy imported MDX: support exactly the wrappers and import declaration
// produced by DOC-IMPORT-01 (no arbitrary component props or semantic records).
function extractLegacy(body,path,documentId){
 const mdx=path.endsWith('.mdx');
 if(!mdx){
  const blocks=splitImportMarkdown(body).blocks.map((b,i)=>({id:documentId+':b'+(i+1),kind:b.kind==='treetable'?'tree':b.kind,markdown:strip(b.markdown)}));
  validateContentBlocks(blocks,path);return blocks;
 }
 const ast=parseImportMarkdown(body,true),blocks=[];let tableId=null,imported=false,start=null,end=null;
 const flush=()=>{if(start!==null){blocks.push({kind:'markdown',markdown:body.slice(start,end)});start=null;}};
 for(const n of ast.children){
  const raw=span(body,n);
  if(n.type==='mdxjsEsm'){if(raw!==declaration(path)||imported||blocks.length||start!==null)fail('import distinto del catálogo.');imported=true;continue;}
  if(n.type==='mdxFlowExpression'){
   flush();const m=raw.match(/^\{\/\* ax-xmind-table:([\w.:-]+) \*\/\}$/);
   if(!m||tableId)fail('expresión opaca.');tableId=m[1];continue;
  }
  if(n.type==='mdxJsxFlowElement'){
   flush();let kind,id,opening,closing;
   if(n.name==='TreeTable'&&n.attributes.length===0&&imported){kind='treetable';id=tableId;tableId=null;opening='<TreeTable>';closing='</TreeTable>';}
   else{
    const m=raw.match(/^<div data-eco-representation="(tree|matrix)" data-import-block="(b[1-9][0-9]*)">/);
    if(!m||tableId)fail('componente opaco.');kind=m[1];id=documentId+':'+m[2];opening=m[0];closing='</div>';
   }
   if(!raw.startsWith(opening+'\n\n')||!raw.endsWith('\n\n'+closing))fail('envoltura no canónica.');
   blocks.push({id,kind,markdown:raw.slice(opening.length+2,-closing.length-2)});continue;
  }
  if(tableId)fail('marcador sin tabla.');
  if(start===null)start=n.position.start.offset;end=n.position.end.offset;
 }
 flush();if(tableId)fail('marcador sin tabla.');
 if(imported&&!blocks.some(b=>b.kind==='treetable'))fail('import sin bloque correspondiente.');
 const used=new Set(blocks.map(b=>b.id).filter(Boolean));let seq=0;
 for(const b of blocks)if(!b.id){do{b.id=documentId+':b'+(++seq);}while(used.has(b.id));used.add(b.id);}
 validateContentBlocks(blocks,path);return blocks;
}
export function readContentBlocks(body,path,documentId){
 try{
  return (body.includes('ax-block:')||body.includes('ax-blocks:1'))?extractManaged(body,path):extractLegacy(body,path,documentId);
 }catch{return [{id:documentId+':opaque',kind:'opaque',markdown:body}];}
}
export function contentAnchors(blocks){
 const anchors=new Set(),headings=new Map();
 for(const b of blocks){
  if(b.kind==='treetable')for(const c of pmdRows(b.markdown).flat())if(c.referenceId){
   if(anchors.has(c.referenceId))fail('ancla duplicada '+c.referenceId);anchors.add(c.referenceId);
  }
  // Heading changes can invalidate published implicit anchors; protect them.
  walk(parseImportMarkdown(b.markdown),n=>{if(n.type==='heading'){const key='heading:'+span(b.markdown,n),count=(headings.get(key)??0)+1;headings.set(key,count);anchors.add(key+':'+count);}});
 }
 return anchors;
}
