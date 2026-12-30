// Experimental document-level operations. No deletion, implicit import or
// unvalidated modification of PMD/semantic representations. The repository head is the
// concurrency token: a reviewed plan is never rebased silently.
import {stringify} from 'yaml';
import {parseSafeMarkdown as parsePlain} from './document-block-format.mjs';
import {buildNavigationIndex,getDescendants} from './index.mjs';
import {parseNavigationLedger,serializeNavigationLedger} from './identity.mjs';
import {parseDocumentReference} from './references.mjs';
import {planNavigationTransaction} from './transaction.mjs';
import {pmdRows} from '../pmd-rows.mjs';
import {splitEditorMdx,treeProperties} from '../wiki-editor-mdx.mjs';
import {semanticBody} from '../semantic-core.mjs';
import {validateImportRecord,archiveOriginal,importDocumentExtension,renderImportBody,importArchiveDirectory,readCorpusMarker,corpusMarker,validateCorpusIdentity} from './document-import-format.mjs';
import {readContentBlocks,renderContentBlocks,validateContentBlocks,contentAnchors} from './document-blocks.mjs';
import {sourceEntry,splitDocumentSource,contentDirectory} from './document-source.mjs';

const fail=m=>{throw Error('Transacción documental: '+m);};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const sha=s=>typeof s==='string'&&/^[a-f0-9]{40}$/.test(s);
export const ledgerPath='navigation-ids.json';
export const maxDocumentTitleLength=512;
const titleOk=t=>typeof t==='string'&&!!t.trim()&&t.length<=maxDocumentTitleLength&&!/[\u0000-\u001f]/u.test(t);
const mapRoot=contentDirectory+'estudio-documentos/';
const newPath=(id,change)=>mapRoot+id+'.'+(change.create.imported?importDocumentExtension(change.create.imported):change.create.blocks?.some(b=>b.kind!=='markdown')?'mdx':'md');

export function documentSnapshot(snapshot){
 if(!sha(snapshot?.revision)||typeof snapshot.ledgerSource!=='string'||!Array.isArray(snapshot.documents))fail('instantánea inválida.');
 const issued=parseNavigationLedger(snapshot.ledgerSource);
 const files=new Map(),entries=[],paths=new Set(),routes=new Set(),known=new Set(issued);
 for(const d of snapshot.documents){
  if(!sha(d.sha)||paths.has(d.path))fail('archivo duplicado o revisión inválida.');
  const entry=sourceEntry(d.path,d.source),id=entry.navigation.id;
  if(!known.has(id)||files.has(id)||routes.has(entry.url))fail('identidad no reservada, ruta o ID duplicado.');
  paths.add(d.path);routes.add(entry.url);files.set(id,d);entries.push(entry);
 }
 return {issued,files,entries,index:buildNavigationIndex(entries),paths};
}

// Corpus identities are deliberately scoped to a frozen, explicitly identified
// BOE norm. A changed version, incomplete retry or legacy match is not an update.
export function inspectCorpusImports(base,records){
 const requested=new Map(),existing=new Map(),reused={};
 for(const {alias,record} of records){
  if(!record?.corpus)continue;
  const c=record.corpus;validateCorpusIdentity(c);
  if(!requested.has(c.norm))requested.set(c.norm,new Map());
  const units=requested.get(c.norm);
  if(units.has(c.unit))fail('unidad de corpus duplicada en el lote.');
  if(units.size&&[...units.values()][0].record.corpus.version!==c.version)fail('versiones de norma mezcladas.');
  units.set(c.unit,{alias,record});
 }
 if(!requested.size)return {reused,matched:0,total:0};
 for(const [id,d] of base.files){
  const {header,body}=splitDocumentSource(d.source,d.path),c=readCorpusMarker(header);
  if(c&&requested.has(c.norm)){
   if(!existing.has(c.norm))existing.set(c.norm,new Map());
   const units=existing.get(c.norm);
   if(units.has(c.unit))fail('identidad de corpus existente duplicada.');
   const original=/^# astroxmind-import: imports\/documents\/[^\s]+\.json \| original-sha256: ([a-f0-9]{64})$/m.exec(header)?.[1];
   if(!original)fail('corpus existente sin procedencia verificable.');
   units.set(c.unit,{id,c,original});
  }else if(!c){
   const original=/^# astroxmind-import: imports\/documents\/[^\s]+\.json \| original-sha256: ([a-f0-9]{64})$/m.exec(header)?.[1];
   for(const [norm,units] of requested){
    // Protected legacy sources are never adopted or duplicated automatically.
    if((d.path.includes('/fuentes/legislacion/')&&body.includes(norm))||body.split(/\r?\n/).includes('Referencia: '+norm)||original&&[...units.values()].some(x=>x.record.original.sha256===original))
     fail('norma u original existente sin identidad de corpus; requiere reconciliación explícita: '+norm);
   }
  }
 }
 let total=0,matched=0;
 for(const [norm,units] of requested){
  total+=units.size;
  const old=existing.get(norm);if(!old)continue;
  if(old.size!==units.size)fail('corpus parcial o versión distinta; requiere reconciliación explícita: '+norm);
  for(const [unit,{alias,record}] of units){
   const prior=old.get(unit),c=record.corpus;
   if(!prior||prior.c.version!==c.version||prior.c.unitHash!==c.unitHash||prior.original!==record.original.sha256)
    fail('corpus distinto; requiere reconciliación explícita: '+norm);
   reused[alias]=prior.id;matched++;
  }
 }
 if(matched&&matched!==total)fail('mezcla de corpus nuevos y existentes; separa los lotes.');
 return {reused,matched,total};
}

// Authority is derived from the committed navigation AND source path. A slug
// cannot hide a protected source, and moving an ancestor cannot bypass it.
const protectedPath=entry=>/(?:^|\/)(?:fuentes|aurora)(?:\/|$)/i.test(entry.source.replace(/\.[^.\/]+$/,''))||/(?:^|\/)(?:fuentes|aurora)(?:\/|$)/i.test(entry.url);
function protectedIds(entries){
 const byId=new Map(entries.map(e=>[e.navigation.id,e]));
 const protectedSet=new Set();
 for(const entry of entries){
  let node=entry;
  while(node){
   if(protectedPath(node)){protectedSet.add(entry.navigation.id);break;}
   node=byId.get(node.navigation.parent);
  }
 }
 return protectedSet;
}
export function assertDocumentScope(base,entries,changes){
 const prior=new Map(base.entries.map(e=>[e.navigation.id,e]));
 const oldProtected=protectedIds(base.entries),newProtected=protectedIds(entries);
 // Reparenting or reordering a branch also changes the position of every
 // descendant. Refuse protected descendants, including invisible drafts.
 const protectedAncestors=new Set();
 for(const id of oldProtected){
  let parent=prior.get(id).navigation.parent;
  while(parent!==null){protectedAncestors.add(parent);parent=prior.get(parent).navigation.parent;}
 }
 const draftParents=new Set(base.entries.filter(e=>e.draft).map(e=>e.navigation.parent));
 for(const entry of entries){
  const nav=entry.navigation,c=changes.get(nav.id);
  if(!c)continue;
  const before=prior.get(nav.id);
  const structural=!before||before.navigation.parent!==nav.parent||(before.navigation.order??null)!==(nav.order??null);
  const renamed=before&&before.title!==entry.title;
  if(!structural&&!renamed&&!c.blocks)continue;
  if(before?.draft)fail('documento borrador no editable por este circuito.');
  if(oldProtected.has(nav.id)||newProtected.has(nav.id)||(structural&&protectedAncestors.has(nav.id)))fail('ámbito protegido (fuentes/Aurora).');
  if(structural&&(draftParents.has(nav.parent)||before&&draftParents.has(before.navigation.parent)))fail('orden no verificable: hermanos borradores no visibles.');
 }
}
// Copy/import accepts plain Markdown, not MDX modules, semantic records,
// relative resource paths or rich HTML. Unsupported documents are rejected,
// never silently flattened or rewritten. Existing documents are not rewritten.
function visit(node,fn){fn(node);for(const child of node.children??[])visit(child,fn);}
function remapPlain(body,mapping,index,hasFragment=()=>false){
 const edits=[];
 visit(parsePlain(body),node=>{
  if(!['link','definition'].includes(node.type)||!node.url.startsWith('doc:'))return;
  const source=node.url;
  const draft=/^doc:(@[A-Za-z0-9_-]+)(#ref-[a-z][a-z0-9-]*)?$/.exec(source);
  const old=draft?draft[1]:parseDocumentReference(source).documentId;
  const fragment=draft?draft[2]??'':source.slice(('doc:'+old).length);
  const id=mapping.get(old)??old;
  if(!index.nodes[id])fail('referencia no publicada o desconocida: '+source);
  // Plain Markdown creates no ref-* targets. Destinations require explicit
  // verified TreeTable anchors (including other documents in the batch).
  if(fragment&&!hasFragment(id,fragment.slice(1)))fail('referencia a fragmento requiere destino explícito y verificado: '+source);
  const next='doc:'+id+fragment;
  if(next===source)return;
  const start=node.position.start.offset,end=node.position.end.offset;
  const raw=body.slice(start,end),at=raw.lastIndexOf(source);
  if(at<0||raw.indexOf(source)!==at)fail('referencia no reversible: '+source);
  edits.push({start:start+at,end:start+at+source.length,next});
 });
 for(const e of edits.sort((a,b)=>b.start-a.start))body=body.slice(0,e.start)+e.next+body.slice(e.end);
 return body;
}

function patchExisting(source,after,title){
 const {yaml,data,header,body}=splitDocumentSource(source);
 // Preserve body byte for byte and YAML comments/order. Only nav parent/order
 // and explicit title change; never emit historical semantic records anew.
 yaml.setIn(['navigation','parent'],after.parent);
 if(after.order===undefined)yaml.deleteIn(['navigation','order']);
 else yaml.setIn(['navigation','order'],after.order);
 if(title!==undefined&&title!==data.title)yaml.set('title',title);
 const newline=header.includes('\r\n')?'\r\n':'\n';
 let yamlText=yaml.toString({lineWidth:0}).trimEnd().replace(/\n/g,newline);
 // Decimal-only hex IDs must be quoted; YAML's string emitter handles this.
 return (header.startsWith('\uFEFF')?'\uFEFF':'')+'---'+newline+yamlText+newline+'---'+newline+body;
}

// New documents can have aliases and mutually refer to each other. A copy
// supplies a namespace map (old ID -> temporary alias) for all documents in
// its subtree. Cross-document references to outside the copy remain unchanged.
export function planDocumentTransaction(snapshot,changes){
 const base=documentSnapshot(snapshot);
 if(!Array.isArray(changes))fail('cambios inválidos.');
 if(inspectCorpusImports(base,changes.map(c=>({alias:c?.tempId,record:c?.create?.imported}))).matched)fail('corpus ya importado; usar el planificador de importación sin cambios.');
 const usedUrls=new Set(base.entries.map(e=>e.url));
 let provisional=0;
 const prepared=changes.map(change=>{
  if(!change||typeof change!=='object'||Array.isArray(change)||Object.keys(change).some(k=>!['id','tempId','parent','order','title','create','blocks'].includes(k)))fail('operación documental no admitida.');
  if(Object.hasOwn(change,'create')&&(!change.create||typeof change.create!=='object'||Array.isArray(change.create)||(change.title!==undefined||change.blocks!==undefined)))fail('alta documental ambigua.');
  if(change.create){
   if(!titleOk(change.create.title))fail('título nuevo inválido.');
   if(Object.keys(change.create).some(k=>!['title','body','copyNamespace','imported','created','blocks'].includes(k)))fail('metadatos de alta no soportados.');
   if(change.create.blocks&&(change.create.body!==undefined||change.create.imported!==undefined))fail('alta de bloques ambigua.');
   if(change.create.imported){validateImportRecord(change.create.imported);if(change.create.body!==undefined||change.create.copyNamespace!==undefined||change.create.created!==change.create.imported.created)fail('alta importada ambigua.');}
   let url;do{url='/__astroxmind-provisional-'+(++provisional)+'/';}while(usedUrls.has(url));usedUrls.add(url);
   return {...change,create:{title:change.create.title,url}};
  }
  if(change.title!==undefined&&!titleOk(change.title))fail('título inválido.');
  return change;
 });
 const result=planNavigationTransaction({entries:base.entries,issued:base.issued,revision:snapshot.revision},prepared);
 let reservedIndex=0;
 const byId=new Map(changes.map(c=>[c.create?result.reserved[reservedIndex++]:c.id,c]));
 const newEntries=result.entries.map(entry=>{
  const c=byId.get(entry.navigation.id);
  if(c?.create){const path=newPath(entry.navigation.id,c);const navigation=c.create.created?{...entry.navigation,created:c.create.created,modified:c.create.created}:entry.navigation;return {...entry,navigation,source:path.slice(contentDirectory.length),url:'/estudio-documentos/'+entry.navigation.id+'/'};}
  return c?.title===undefined?entry:{...entry,title:c.title};
 });
 if(new Set(newEntries.map(e=>e.url)).size!==newEntries.length)fail('ruta duplicada.');
 const index=buildNavigationIndex(newEntries),files=[];
 assertDocumentScope(base,newEntries,byId);
 // The block plan is a batch: every previous identity from a changed
 // document must occur once in its destination. Copy = a fresh identity.
 const oldBlocks=new Map(),newBlocks=new Map(),unaffected=new Set();
 const affected=new Map([...byId].filter(([,c])=>c.blocks!==undefined||c.create?.blocks!==undefined));
 if(affected.size){
  for(const [id,d] of base.files){
   const blocks=readContentBlocks(splitDocumentSource(d.source).body,d.path,id);
   if(affected.has(id)){
    if(blocks.some(b=>b.kind==='opaque'))fail('documento con bloques opacos no editable.');
    for(const b of blocks){if(oldBlocks.has(b.id))fail('identidad previa duplicada.');oldBlocks.set(b.id,b);}
   }else for(const b of blocks)unaffected.add(b.id);
  }
  for(const [id,c] of affected){
   const path=base.files.get(id)?.path??newPath(id,c),blocks=c.blocks??c.create?.blocks;
   validateContentBlocks(blocks,path);
   for(const b of blocks){
    if(newBlocks.has(b.id)||unaffected.has(b.id))fail('identidad de bloque duplicada o ajena.');
    if(!oldBlocks.has(b.id)&&!/^nuevo:[A-Za-z0-9_-]+$/.test(b.id))fail('identidad nueva de bloque inválida.');
    const previous=oldBlocks.get(b.id);
    if(previous&&previous.kind!==b.kind&&previous.markdown!==b.markdown)fail('conversión con cambio de texto no certificada; conserva el contenido y elige un tipo compatible.');
    newBlocks.set(b.id,b);
   }
   if(!c.create){
    const d=base.files.get(id),before=readContentBlocks(splitDocumentSource(d.source).body,d.path,id);
    const after=contentAnchors(blocks);
    for(const a of contentAnchors(before))if(!after.has(a))fail('traslado o pérdida de ancla existente: '+a);
   }
  }
  for(const id of oldBlocks.keys())if(!newBlocks.has(id))fail('falta bloque existente; no se elimina por omisión.');
 }
 const targets=new Map();
 function collectTargets(id,blocks){
  const found=new Set();
  for(const block of blocks)for(const cell of pmdRows(block.markdown,block.props).flat())if(cell.referenceId){
   if(found.has(cell.referenceId))fail('fragmento duplicado: '+cell.referenceId);
   found.add(cell.referenceId);
  }
  targets.set(id,found);return found;
 }
 for(const [id,c] of byId){
  const blocks=c.blocks??c.create?.blocks??c.create?.imported?.blocks;
  if(blocks)collectTargets(id,blocks.filter(b=>b.kind==='treetable'));
 }
 function hasFragment(id,fragment){
  if(!targets.has(id)){
   const old=base.files.get(id);
   if(!old?.path.endsWith('.mdx'))return false;
   // Only existing explicit TreeTable anchors can be verified from source.
   try{collectTargets(id,splitEditorMdx(old.source,old.path).parts.filter(p=>p.tree&&!p.unclosed).map(p=>({markdown:semanticBody(p.markdown).body,props:treeProperties(p.opening)})));}
   catch{return false;}
  }
  return targets.get(id)?.has(fragment)??false;
 }
 const originalOwners=new Map();
 for(const entry of newEntries){
  const id=entry.navigation.id,c=byId.get(id);
  if(!c)continue;
  const old=base.files.get(id);
  let next,path;
  if(c.create){
   path=newPath(id,c);
   if(base.paths.has(path))fail('la ruta de alta ya existe.');
   const mapping=new Map(Object.entries(result.aliases));
   for(const [oldId,alias] of Object.entries(c.create.copyNamespace??{})){
    if(!mapping.has(alias))fail('alias de copia desconocido.');
    mapping.set(oldId,mapping.get(alias));
   }
   const imported=c.create.imported;
   const body=imported?renderImportBody(imported,path,text=>remapPlain(text,mapping,index,hasFragment)):c.create.blocks?renderContentBlocks(c.create.blocks.map(b=>({...b,markdown:remapPlain(b.markdown,mapping,index,hasFragment)})),path):remapPlain(c.create.body??'',mapping,index,hasFragment);
   const archivePath=importArchiveDirectory+id+'.json';
   const marker=imported?'# astroxmind-import: '+archivePath+' | original-sha256: '+imported.original.sha256+'\n'+corpusMarker(imported.corpus):'';
   if(imported){
    const key=JSON.stringify(imported.original);
    const owner=originalOwners.get(key);
    if(!owner)originalOwners.set(key,id);
    const archived=owner?null:archiveOriginal(imported.original,id);
    const stored={...imported,original:owner?{name:imported.original.name,bytes:imported.original.bytes,sha256:imported.original.sha256,receipt:owner+'.json'}:archived.original};
    for(const part of archived?.parts??[])files.push({path:importArchiveDirectory+part.name,markdown:part.content,previousSha:null});
    const markdown=JSON.stringify({...stored,documentId:id,baseRevision:snapshot.revision,aliases:result.aliases},null,2)+'\n';
    if(new TextEncoder().encode(markdown).length>950000)fail('recibo de importación demasiado grande para GitHub.');
    files.push({path:archivePath,markdown,previousSha:null});
   }
   next='---\n'+marker+stringify({title:entry.title,navigation:entry.navigation},{lineWidth:0})+'---\n'+(body?(c.create.blocks||imported?body:'\n'+body):'');
  }else{
   path=old.path;
   const before=sourceEntry(path,old.source);
   const structural=!same(before.navigation,entry.navigation)||entry.title!==before.title;
   if(!structural&&c.blocks===undefined)continue;
   next=structural?patchExisting(old.source,entry.navigation,c.title):old.source;
   if(c.blocks!==undefined){
    const {header}=splitDocumentSource(next);
    next=header+renderContentBlocks(c.blocks.map(b=>({...b,markdown:remapPlain(b.markdown,new Map(Object.entries(result.aliases)),index,hasFragment)})),path);
   }
  }
  if(old){
   const before=splitDocumentSource(old.source),after=splitDocumentSource(next);
   const nonNavigation=({navigation,title,...rest})=>rest;
   if((c.blocks===undefined&&before.body!==after.body)||!same(nonNavigation(before.data),nonNavigation(after.data)))fail('metadatos o contenido ajenos modificados.');
  }
  const verify=sourceEntry(path,next);
  if(!same(Object.entries(verify.navigation).sort(),Object.entries(entry.navigation).sort())||verify.title!==entry.title||verify.url!==entry.url)fail('el documento generado no coincide con el modelo.');
  files.push({path,markdown:next,id,previousSha:old?.sha??null});
 }
 if(result.reserved.length)files.push({path:ledgerPath,markdown:serializeNavigationLedger(result.issued),previousSha:null});
 return {baseRevision:snapshot.revision,files,issued:result.issued,reserved:result.reserved,aliases:result.aliases,index};
}

// Logical copies fork both document and supported block identities; opaque
// components, official sources and semantic approval records are excluded.
export function copyDocumentBranch(snapshot,id,parent,order,{namespace='copy'}={}){
 const base=documentSnapshot(snapshot),nodes=getDescendants(base.index,id,{includeSelf:true});
 if(!base.index.nodes[parent]||id===base.index.rootId||!/^[A-Za-z0-9_-]+$/.test(namespace)||!Number.isSafeInteger(order)||order<0)fail('destino o rama de copia inválidos.');
 const restricted=protectedIds(base.entries);
 if(restricted.has(parent)||nodes.some(n=>restricted.has(n.id)))fail('ámbito protegido (fuentes/Aurora).');
 const allDescendants=base.entries.filter(e=>e.navigation.parent!==null&&!base.index.nodes[e.navigation.id]);
 if(allDescendants.some(e=>nodes.some(n=>n.id===e.navigation.parent)))fail('rama con borradores no copiable.');
 const alias=Object.fromEntries(nodes.map((n,i)=>[n.id,'@'+namespace+'-'+i]));
 return nodes.map((n,i)=>{
  const d=base.files.get(n.id),{data,body}=splitDocumentSource(d.source);
  if(Object.keys(data).some(k=>!['title','navigation'].includes(k))||d.path.includes('/fuentes/')||/<!--\s*astroxmind/i.test(body))fail('copia requiere formato Markdown simple o bloques compatibles, sin metadatos especiales.');
  const placement={tempId:alias[n.id],parent:i?alias[n.parent]:parent,order:i?(n.order??i*10):order};
  if(d.path.endsWith('.md')&&!body.includes('ax-block:')&&!body.includes('ax-blocks:1')){
   parsePlain(body);return {...placement,create:{title:n.title,body,copyNamespace:alias}};
  }
  const blocks=readContentBlocks(body,d.path,n.id);
  if(blocks.some(b=>b.kind==='opaque')||(!body.includes('ax-block:')&&!body.includes('ax-blocks:1')&&blocks.every(b=>b.kind==='markdown')))fail('copia requiere formato Markdown simple o bloques compatibles.');
  return {...placement,create:{title:n.title,copyNamespace:alias,blocks:blocks.map((b,j)=>({...b,id:'nuevo:copy-'+snapshot.revision.slice(0,12)+'-'+namespace+'-'+i+'-'+j}))}};
 });
}


// Recovery is a forward transaction on today's revision, never a Git rewind.
// Only selected extant identities are restored. Bodies are retained by
// default; explicit compatible block recovery preserves URLs, receipts,
// newer documents and the current issued ledger.
export function planDocumentNavigationRestore(current,historical,ids,{includeBlocks=false}={}){
 const base=documentSnapshot(current),old=documentSnapshot(historical);
 if(base.index.rootId!==old.index.rootId||old.issued.some(id=>!base.issued.includes(id)))fail('histórico incompatible con el registro actual.');
 if(!Array.isArray(ids)||!ids.length||new Set(ids).size!==ids.length)fail('selección histórica vacía o duplicada.');
 const changes=ids.map(id=>{
  const before=old.index.nodes[id],now=base.index.nodes[id];
  if(!before||!now)fail('identidad histórica no publicada o inexistente: '+id);
  const change={id,parent:before.parent,order:before.order,...(before.title!==now.title?{title:before.title}:{})};
  if(includeBlocks){
   const currentFile=base.files.get(id),oldFile=old.files.get(id);
   const currentBody=splitDocumentSource(currentFile.source).body,oldBody=splitDocumentSource(oldFile.source).body;
   if(currentBody!==oldBody){
    if(currentFile.path!==oldFile.path)fail('ruta histórica distinta; no se restaura contenido.');
    const currentBlocks=readContentBlocks(currentBody,currentFile.path,id),oldBlocks=readContentBlocks(oldBody,oldFile.path,id);
    if([...currentBlocks,...oldBlocks].some(b=>b.kind==='opaque')||!same(currentBlocks.map(b=>b.id).sort(),oldBlocks.map(b=>b.id).sort()))fail('restauración de bloques requiere las mismas identidades y formato reversible; no elimina ni recupera bloques por omisión.');
    if(!same(currentBlocks,oldBlocks))change.blocks=oldBlocks;
   }
  }
  return before.parent!==now.parent||before.order!==now.order||before.title!==now.title||change.blocks!==undefined?change:null;
 }).filter(Boolean);
 const plan=planDocumentTransaction(current,changes);
 return {historicalRevision:historical.revision,changes,plan};
}
