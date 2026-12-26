// #243/#244: one-sheet content extension of the existing navigation exchange.
// Topology validation and all writes remain in the existing planner.
import {exportNavigationXmind,readNavigationTree,planNavigationXmindImport} from './xmind-navigation.mjs';
import {documentSnapshot,planDocumentTransaction} from './document-transaction.mjs';
import {splitDocumentSource} from './document-source.mjs';
import {readContentBlocks,blockTypes} from './document-blocks.mjs';
import {parseImportMarkdown} from './document-block-format.mjs';
import {hashText} from '../semantic-core.mjs';
import {xmindTopicStyle} from '../xmind-appearance.mjs';

const root1='AstroXmind:navigation-roundtrip:1\n',root2='AstroXmind:navigation-roundtrip:2\n';
const docPrefix='AstroXmind:navigation-node:1\n',blockPrefix='AstroXmind:content-block:1\n';
const fail=m=>{throw Error('Rama XMind: '+m);};
const note=(prefix,value)=>({plain:{content:prefix+JSON.stringify(value)}});
const notes=t=>t.notes?.plain?.content??'';
function jsonNote(t,p){try{if(!notes(t).startsWith(p))throw Error();return JSON.parse(notes(t).slice(p.length));}catch{fail('notas de identidad inválidas.');}}
const attached=t=>t.children?.attached??[];
// Unsupported semantic attachments are not silently discarded. Visual
// styling/structure hints may change, but links, embedded images, numbering,
// labels and notes outside the contract require another exchange adapter.
const extra=t=>Boolean(t.href||t.image||t.labels?.length||t.markers?.length||t.extensions?.length||t.relationships?.length||t.boundaries?.length||t.summaries?.length);
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const topic=(title,level=1,children=[])=>({id:crypto.randomUUID(),title,style:xmindTopicStyle(level,{structural:children.length>0}),children:{attached:children}});
function zip(core,doc){
 return core.zipSync(Object.fromEntries(doc.entries.map(e=>[e.name,e.name==='content.json'?core.strToU8(JSON.stringify(doc.content)):e.readBytes()])));
}
function rawCell(source,n){
 return source.slice(n.position.start.offset,n.position.end.offset).replace(/^\|/,'').replace(/(?<!\\)\|$/,'').trim();
}
function matrix(source){
 const ast=parseImportMarkdown(source),table=ast.children[0];
 if(ast.children.length!==1||table.type!=='table')fail('matriz GFM inválida.');
 return {align:table.align,rows:table.children.map(r=>r.children.map(c=>rawCell(source,c)))};
}
function simpleTree(source,create=true){
 const lines=source.split('\n'),stack=[],roots=[];
 for(const line of lines){
  const m=line.match(/^( *)- (.+)$/);if(!m||m[1].length%2)return null;
  const depth=m[1].length/2;if(depth>stack.length)return null;
  const t=create?topic(m[2],depth+2):{children:{attached:[]}};
  if(depth)stack[depth-1].children.attached.push(t);else roots.push(t);
  stack.length=depth;stack.push(t);
 }
 return roots.length?roots:null;
}
const isNativeListMode=mode=>mode==='tree'||mode==='tree-natural';
// Check that Markdown interprets the same hierarchy as the native topics.
// A title that starts another Markdown block (e.g. "- texto" or "# título")
// must not silently introduce a nested list or remove a cell.
function matchingListShape(markdown,topics){
 const ast=parseImportMarkdown(markdown);
 function matches(list,nodes){
  if(list?.type!=='list'||list.ordered||list.children.length!==nodes.length)return false;
  return list.children.every((item,i)=>{
   const children=attached(nodes[i]),[paragraph,sublist]=item.children;
   return item.type==='listItem'&&paragraph?.type==='paragraph'&&
    item.children.length===(children.length?2:1)&&(!children.length||matches(sublist,children));
  });
 }
 return ast.children.length===1&&matches(ast.children[0],topics);
}
function compatibleProjection(block,mode){
 // v2 exports before P10 used a visible list marker. Retain the old
 // eligibility rule for those files, even if a new export uses source lines.
 if(mode==='tree')return ['tree','treetable'].includes(block.kind)&&Boolean(simpleTree(block.markdown,false));
 return projection(block,false).mode===mode;
}
function projection(block,create=true){
 if(block.kind==='opaque')return {mode:'opaque',children:[]};
 if(block.kind==='matrix'){
  const m=matrix(block.markdown);
  return {mode:'matrix',children:create?m.rows.map((r,i)=>topic(i?'Fila':'Cabecera',2,r.map((v,j)=>topic('Celda '+(j+1)+': '+v,3)))):[]};
 }
 const tree=['tree','treetable'].includes(block.kind)&&simpleTree(block.markdown,create);
 if(tree&&matchingListShape(block.markdown,tree))return {mode:'tree-natural',children:tree};
 // Exact source lines, including blank lines and leading indentation. The
 // visible prefix distinguishes a content line from a document/topic.
 return {mode:'lines',children:create?block.markdown.split('\n').map(line=>topic('│ '+line,2)):[]};
}
// Explicit root structures only. Inherited/missing and unrelated geometries
// are appearance changes, not a document representation.
const nativeListStructures=new Map([
 ['org.xmind.ui.logic.right','tree'],['org.xmind.ui.logic.left','tree'],
 ['org.xmind.ui.tree.right','tree'],['org.xmind.ui.tree.left','tree'],
 ['org.xmind.ui.treetable.toptitle','treetable'],['org.xmind.ui.treetable','treetable']
]);
function resolveBlockKind(topic,original,mode){
 const titleKind=/^Bloque: (markdown|tree|treetable|matrix|opaque)(?: \(solo lectura\))?$/.exec(topic.title)?.[1];
 if(!blockTypes.includes(titleKind))fail('tipo de bloque ambiguo; usa Bloque: tipo.');
 // The verified original projection determines the interpretation of source
 // nodes. Only simple nested lists have a reversible native structure.
 if(!isNativeListMode(mode))return titleKind;
 const nativeKind=nativeListStructures.get(topic.structureClass);
 if(!nativeKind||nativeKind===original.kind)return titleKind;
 if(titleKind!==original.kind&&titleKind!==nativeKind)
  fail('conversión contradictoria entre el título y la estructura nativa del bloque.');
 return nativeKind;
}
function readProjection(t,mode,original){
 if(mode==='opaque'){if(t.title!=='Bloque: opaque (solo lectura)'||attached(t).length||extra(t))fail('bloque opaco alterado.');return original.markdown;}
 if(isNativeListMode(mode)){
  const lines=[];
  function visit(n,depth){
   const label=mode==='tree'&&n.title.startsWith('- ')?n.title.slice(2):n.title;
   if(depth>100||!label.trim()||/[\r\n]/u.test(label)||notes(n)||extra(n))fail('nodo de lista no compatible; usa un título de una sola línea sin adjuntos.');
   lines.push('  '.repeat(depth)+'- '+label);
   for(const c of attached(n))visit(c,depth+1);
  }
  for(const n of attached(t))visit(n,0);
  const markdown=lines.join('\n');
  if(mode==='tree'&&markdown===original.markdown)return markdown;
  if(!matchingListShape(markdown,attached(t)))fail('título de lista ambiguo; el Markdown interpretaría otra jerarquía.');
  return markdown;
 }
 if(mode==='lines')return attached(t).map(n=>{
  if(attached(n).length||notes(n)||extra(n)||!n.title.startsWith('│ '))fail('línea inválida; conserva el prefijo │ y no introduzcas documentos en un bloque.');
  return n.title.slice(2);
 }).join('\n');
 if(mode==='matrix'){
  const old=matrix(original.markdown),rows=attached(t).map((r,i)=>{
   if(r.title!==(i?'Fila':'Cabecera')||notes(r)||extra(r))fail('cabecera o fila matriz inválida.');
   const cells=attached(r).map((c,j)=>{
    const prefix='Celda '+(j+1)+': ';
    if(!c.title.startsWith(prefix)||attached(c).length||notes(c)||extra(c))fail('coordenada de celda inválida.');
    return c.title.slice(prefix.length);
   });
   if(cells.length!==old.align.length)fail('la matriz debe conservar su número de columnas.');
   return cells;
  });
  if(!rows.length)fail('matriz sin cabecera.');
  if(same(rows,old.rows))return original.markdown;
  const line=r=>'| '+r.join(' | ')+' |';
  const sep=old.align.map(a=>a==='left'?':---':a==='right'?'---:':a==='center'?':---:':'---');
  const next=[line(rows[0]),line(sep),...rows.slice(1).map(line)].join('\n');
  if(!same(matrix(next),{align:old.align,rows}))fail('edición de matriz ambigua; escapa las barras literales.');
  return next;
 }
 fail('proyección desconocida.');
}
function inspect(core,bytes){
 if(bytes.length<22||bytes.length>32*1024*1024)fail('archivo inválido o demasiado grande.');
 const doc=core.readNativeXMind(bytes),root=doc.sheets[0]?.raw.rootTopic;
 if(doc.sheets.length!==1||!root||doc.diagnostics.some(d=>['XMIND_TOPIC_ID','XMIND_SHEET_ID'].includes(d.code)))fail('se requiere una única hoja con identidades válidas.');
 const seen=new Set(),pending=[root];
 while(pending.length){
  const t=pending.pop();
  if(t.title?.includes('\u0000'))fail('tópico con carácter no válido.');
  if(typeof t.id!=='string'||!t.id||seen.has(t.id)||typeof t.title!=='string'||t.title.length>120000||
     t.children&&Object.entries(t.children).some(([k,v])=>k!=='attached'&&(!Array.isArray(v)||v.length))||
     !Array.isArray(attached(t)))fail('tópico duplicado o estructura ajena.');
  seen.add(t.id);for(const child of attached(t))pending.push(child);if(seen.size>50000)fail('demasiados tópicos.');
 }
 if(seen.size!==doc.sheets[0].topics.length)fail('tópicos externos no admitidos.');
 return {doc,root};
}

export async function exportContentXmind(core,snapshot,id){
 const base=documentSnapshot(snapshot),{bytes}=exportNavigationXmind(core,snapshot,id),{doc,root}=inspect(core,bytes);
 const navigation=jsonNote(root,root1),bindings=[],pending=[root];
 while(pending.length){
  const t=pending.pop(),key=t===root?id:jsonNote(t,docPrefix).id,d=base.files.get(key);
  pending.push(...attached(t));
  const blocks=readContentBlocks(splitDocumentSource(d.source).body,d.path,key);
  for(const b of blocks){
   const p=projection(b),node=topic('Bloque: '+b.kind+(b.kind==='opaque'?' (solo lectura)':''),1,p.children);
   if(isNativeListMode(p.mode))node.structureClass=b.kind==='treetable'?'org.xmind.ui.treetable.toptitle':'org.xmind.ui.logic.right';
   const meta={schema:1,id:b.id,owner:key,revision:d.sha,kind:b.kind,hash:await hashText(b.markdown),mode:p.mode,topic:node.id};
   node.notes=note(blockPrefix,{...meta,...(b.kind==='opaque'?{source:b.markdown}:{})});
   bindings.push(meta);t.children.attached.push(node);
  }
 }
 root.notes=note(root2,{navigation,bindings,created:new Date().toISOString()});
 const output=zip(core,doc);inspect(core,output);
 return {bytes:output,filename:id+'-rama-editable.xmind'};
}
// A detached source line is not a new document. Only explicitly chosen empty,
// new Markdown blocks can receive it; the ordinary planner still validates the
// resulting tree, identities, references, protected paths and snapshot.
export class OrphanContentError extends Error{
 constructor(orphans,destinations){
  super('Rama XMind: contenido huérfano. Selecciona un bloque Markdown nuevo y vacío para cada línea.');
  this.orphans=orphans;this.destinations=destinations;
 }
}
function resolveOrphanLines(root,docIds,native,relocations){
 const orphans=[],destinations=[],pending=[{t:root,path:[]}];
 while(pending.length){
  const {t,path}=pending.pop(),here=[...path,t.title];
  for(const c of attached(t)){
   const bound=docIds.has(c.id)||native.has(c.id);
   if(!bound&&!notes(c)&&c.title.startsWith('│ ')){
    if(attached(c).length||extra(c))fail('contenido huérfano con adjuntos o descendientes; corrige el XMind.');
    orphans.push({node:c,parent:t,path:here});
   }else if(!bound&&!notes(c)&&/^Nuevo bloque: (markdown|tree|treetable|matrix)$/.test(c.title)){
    if(c.title==='Nuevo bloque: markdown'&&!attached(c).length&&!extra(c))
     destinations.push({node:c,path:[...here,c.title]});
   }else if(!notes(c).startsWith(blockPrefix)&&!native.has(c.id)){
    pending.push({t:c,path:here});
   }
  }
 }
 if(!Array.isArray(relocations))fail('reubicación inválida.');
 if(!orphans.length){if(relocations.length)fail('reubicación obsoleta.');return;}
 if(!relocations.length)throw new OrphanContentError(
  orphans.map(o=>({id:o.node.id,title:o.node.title,path:o.path})),
  destinations.map(d=>({id:d.node.id,path:d.path})));
 if(relocations.length!==orphans.length)fail('confirma el destino de cada contenido huérfano.');
 const source=new Map(orphans.map(o=>[o.node.id,o])),target=new Map(destinations.map(d=>[d.node.id,d]));
 const used=new Set(),moves=[];
 for(const choice of relocations){
  const o=source.get(choice?.source),d=target.get(choice?.target);
  if(!o||!d||used.has(d.node.id))fail('reubicación inválida, repetida o no disponible.');
  source.delete(o.node.id);used.add(d.node.id);moves.push([o,d]);
 }
 for(const [o,d] of moves){
  o.parent.children.attached=attached(o.parent).filter(c=>c!==o.node);
  d.node.children={attached:[o.node]};
 }
}

export async function reviewNavigationExchange(core,bytes,snapshot,id,options={}){
 const inspected=inspect(core,bytes);
 return notes(inspected.root).startsWith(root2)?planContentTree(inspected,snapshot,id,options):planNavigationXmindImport(core,bytes,snapshot,id);
}
export async function planContentXmindImport(core,bytes,snapshot,id,options={}){return planContentTree(inspect(core,bytes),snapshot,id,options);}
async function planContentTree(inspected,snapshot,id,{relocations=[]}={}){
 const {root}=inspected,manifest=jsonNote(root,root2),created=new Date().toISOString();
 const base=documentSnapshot(snapshot),nav=manifest.navigation;
 if(nav?.revision!==snapshot.revision||nav.rootId!==id||!Array.isArray(nav.bindings)||!Array.isArray(manifest.bindings))fail('origen o revisión obsoleta.');
 const expected=new Map(),native=new Map(),byOwner=new Map(),docIds=new Map(nav.bindings.map(b=>[b.topic,b.id]));
 for(const [key,d] of base.files){
  if(!nav.bindings.some(b=>b.id===key))continue;
  const blocks=readContentBlocks(splitDocumentSource(d.source).body,d.path,key);byOwner.set(key,blocks);
  for(const b of blocks){if(expected.has(b.id))fail('identidad de bloque previa duplicada.');expected.set(b.id,{block:b,owner:key,revision:d.sha});}
 }
 if(manifest.bindings.length!==expected.size)fail('inventario de bloques incompleto.');
 for(const m of manifest.bindings){
  const e=expected.get(m.id);
  if(!e||e.meta||m.owner!==e.owner||m.kind!==e.block.kind||m.revision!==e.revision||m.hash!==await hashText(e.block.markdown)||!compatibleProjection(e.block,m.mode)||typeof m.topic!=='string'||native.has(m.topic)||docIds.has(m.topic))fail('vinculación de bloque inválida.');
  e.meta=m;native.set(m.topic,m.id);
 }
 resolveOrphanLines(root,docIds,native,relocations);
 const blocksByDoc=new Map(),seen=new Set(),pending=[root];
 while(pending.length){
  const t=pending.pop(),owner=t===root?id:notes(t).startsWith(docPrefix)?jsonNote(t,docPrefix).id:null;
  const blocks=[],children=[];
  for(const c of attached(t)){
   const existing=notes(c).startsWith(blockPrefix),newBlock=!notes(c)&&/^Nuevo bloque: (markdown|tree|treetable|matrix)$/.exec(c.title);
   if(!existing&&!newBlock){
    if(native.has(c.id))fail('bloque existente perdió identidad.');
    children.push(c);pending.push(c);continue;
   }
   if(extra(c))fail('adjunto o extensión no compatible en raíz de bloque.');
   if(existing){
    const meta=jsonNote(c,blockPrefix),e=expected.get(meta.id);
    if(!e||seen.has(meta.id)||native.get(c.id)!==meta.id||!same(Object.fromEntries(Object.entries(meta).filter(([k])=>k!=='source')),e.meta))fail('identidad de bloque copiada, sustituida o ajena.');
    seen.add(meta.id);
    const kind=resolveBlockKind(c,e.block,meta.mode);
    if(e.block.kind==='opaque'&&(kind!=='opaque'||owner!==e.owner||meta.source!==e.block.markdown))fail('bloque opaco no se mueve ni transforma.');
    if(e.block.kind!=='opaque'&&kind==='opaque')fail('conversión opaca no autorizada.');
    const markdown=readProjection(c,meta.mode,e.block);
    blocks.push({id:meta.id,kind,markdown});
   }else{
    if(notes(c)||!/^[A-Za-z0-9_-]+$/.test(c.id))fail('bloque nuevo inválido.');
    // New tree blocks can use nested native titles or the original
    // explicit source-line contract. Mixed modes fail validation.
    const mode=['tree','treetable'].includes(newBlock[1])&&!attached(c).some(n=>n.title.startsWith('│ '))?'tree-natural':'lines';
    blocks.push({id:'nuevo:'+c.id,kind:newBlock[1],markdown:readProjection(c,mode,{})});
   }
  }
  blocksByDoc.set(t,{owner,blocks});t.children={attached:children};
 }
 if(seen.size!==expected.size)fail('faltan bloques existentes; no se eliminan por omisión.');
 // Recover the exact v1 topology document, then run its existing identity /
 // order validation and allocation. New document aliases use preorder.
 root.notes=note(root1,nav);
 const topology=readNavigationTree(root,blocksByDoc.size,snapshot,id);
 const changes=new Map(topology.filter(c=>c.id).map(c=>[c.id,c]));
 const newByAlias=new Map(topology.filter(c=>c.create).map(c=>[c.tempId,c]));
 let index=0;
 function visit(t){
  const entry=blocksByDoc.get(t),{owner,blocks}=entry;
  const key='@topic-'+index++;
  if(owner!==null){
   if(!same(blocks,byOwner.get(owner))){
    if(blocks.some(b=>b.kind==='opaque'))fail('documento con bloques opacos no editable.');
    const old=base.index.nodes[owner],c=changes.get(owner)??{id:owner,parent:old.parent,order:old.order};
    c.blocks=blocks;changes.set(owner,c);
   }
  }else{
   const c=newByAlias.get(key);if(!c)fail('alta documental sin correspondencia.');
   c.create.created=created;
   if(blocks.length)c.create.blocks=blocks;
  }
  for(const child of attached(t))visit(child);
 }
 visit(root);
 const result=[...changes.values(),...newByAlias.values()];
 return {changes:result,plan:planDocumentTransaction(snapshot,result)};
}

