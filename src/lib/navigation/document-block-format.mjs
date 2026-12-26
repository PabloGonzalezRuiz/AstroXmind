// Shared non-executing Markdown and representation validation.
import {fromMarkdown} from 'mdast-util-from-markdown';
import {gfmFromMarkdown} from 'mdast-util-gfm';
import {gfm} from 'micromark-extension-gfm';
import {mdxFromMarkdown} from 'mdast-util-mdx';
import {mdxjs} from 'micromark-extension-mdxjs';
import {pmdRows} from '../pmd-rows.mjs';
export const maxDocumentMarkdownChars=200000;
export const importKinds=['markdown','tree','treetable','matrix'];
const fail=m=>{throw Error('Importación: '+m);};
export const parseImportMarkdown=(text,mdx=false)=>fromMarkdown(text,{extensions:[gfm(),...(mdx?[mdxjs()]:[])],mdastExtensions:[gfmFromMarkdown(),...(mdx?[mdxFromMarkdown()]:[])]});
function walk(node,fn){fn(node);for(const child of node.children??[])walk(child,fn);}
// STABLE-02 logical labels; AST headings only, never infer from prose.
export function headingKind(title){
 const patterns=[[/^T[IÍ]TULO\b/iu,'title'],[/^CAP[IÍ]TULO\b/iu,'chapter'],[/^Sección\b/iu,'section'],[/^Subsección\b/iu,'subsection'],[/^Artículo\s+(?:\d+|[a-záéíóú]+\.)/iu,'article'],[/^ANEXO\b/iu,'annex'],[/^(?:[IVXLCDM]+\.|\d+(?:\.\d+)+\.?)\s+/iu,'part'],[/^Disposición\s+/iu,'disposition']];
 return patterns.find(([pattern])=>pattern.test(title))?.[1]??'heading';
}
export function splitImportMarkdown(markdown){
 if(typeof markdown!=='string'||markdown.length>maxDocumentMarkdownChars||markdown.includes('\0'))fail('texto demasiado grande o inválido.');
 const tree=parseImportMarkdown(markdown);
 const headings=[],blocks=[];
 // Keep each corresponding exact source span (including inter-block whitespace)
 // until reviewed; grouping avoids breaking lists or GFM tables.
 for(const node of tree.children){
  if(node.type==='heading'){
   const title=markdown.slice(node.position.start.offset,node.position.end.offset);
   const label=node.children.map(child=>child.type==='text'?child.value:'').join('');
   const kind=headingKind(label);
   let parent=null;
   for(let i=headings.length-1;i>=0;i--)if(headings[i].level<node.depth){parent=i;break;}
   headings.push({level:node.depth,title,kind,parent,start:node.position.start.offset,end:node.position.end.offset});
  }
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
export function validateImportBlock(block,mdx){
 const ast=parseImportMarkdown(block.markdown);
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
  walk(parseImportMarkdown(block.markdown,true),node=>{if(node.type.startsWith('mdx'))fail('MDX ejecutable no admitido; escapa el contenido o elige texto.');});
 }
}

// The same conservative source gate for import, copy and the branch exchange.
export function parseSafeMarkdown(body){
 if(typeof body!=='string'||body.length>maxDocumentMarkdownChars||/\u0000/.test(body))fail('cuerpo Markdown inválido.');
 const tree=parseImportMarkdown(body);
 walk(tree,node=>{
  if(['html','image','imageReference'].includes(node.type))fail('la copia/importación simple no admite HTML, MDX ni recursos incrustados.');
  if(['link','definition'].includes(node.type)&&!node.url.startsWith('doc:')&&!/^(?:https?:\/\/|mailto:)/i.test(node.url))fail('enlace relativo o no compatible en documento nuevo.');
 });
 return tree;
}
