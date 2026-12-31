// Explicit, narrowly scoped representation change for a single source-backed
// legislative article. No generic rename, deletion, or semantic approval.
import {buildNavigationIndex} from './index.mjs';
import {documentSnapshot,assertDocumentScope} from './document-transaction.mjs';
import {splitDocumentSource,sourceEntry,contentDirectory} from './document-source.mjs';
import {readContentBlocks,renderContentBlocks,contentAnchors} from './document-blocks.mjs';
import {parseImportMarkdown} from './document-block-format.mjs';
import {readCorpusMarker} from './document-import-format.mjs';
import {inspectProposal} from '../semantic-batch-review.mjs';
import {hashText} from '../semantic-core.mjs';

const fail=m=>{throw Error('Transición legislativa: '+m);};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const sorted=s=>[...s].sort();
const trim=s=>s.replace(/^(?:\r?\n)+|(?:\r?\n)+$/g,'');
const root=contentDirectory+'estudio-documentos/';

export async function planLegislativeTransition(snapshot,proposals,{historical}={}){
 const base=documentSnapshot(snapshot),past=historical&&documentSnapshot(historical);
 if(!Array.isArray(proposals)||!proposals.length||proposals.length>100||new Set(proposals.map(p=>p.documentId)).size!==proposals.length)fail('selección inválida o duplicada.');
 if(past&&(past.index.rootId!==base.index.rootId||past.issued.some(id=>!base.issued.includes(id))))fail('histórico incompatible.');
 const files=[],entries=base.entries.map(e=>({...e})),ids=new Set(proposals.map(p=>p.documentId));
 assertDocumentScope(base,entries,new Map([...ids].map(id=>[id,{blocks:true}])));
 // The deterministic heading-only block retains the pre-existing Markdown
 // heading anchor. The original managed block remains the TreeTable block.
 for(const p of proposals){
  const id=p.documentId,md=root+id+'.md',mdx=md+'x',old=base.files.get(id);
  if(!/^[a-f0-9]{12}$/.test(id)||p.sourcePath!==md||!old||![md,mdx].includes(old.path)||!base.index.nodes[id]||p.managedBlockId!==id+':'+p.blockId||!/^b[1-9][0-9]*$/.test(p.blockId))fail('ruta o identidad no admitida.');
  const {header,data,body}=splitDocumentSource(old.source);
  const marker='# astroxmind-import: imports/documents/'+id+'.json | original-sha256: '+p.originalSha256;
  if(!/^[a-f0-9]{64}$/.test(p.originalSha256)||!header.split(/\r?\n/).includes(marker)||!same(readCorpusMarker(header),p.corpus))fail('procedencia de corpus divergente.');
  if(typeof p.receiptMarkdown!=='string'||await hashText(p.receiptMarkdown)!==p.blockSha256)fail('huella de bloque original distinta.');
  const raw=trim(p.receiptMarkdown),ast=parseImportMarkdown(raw),first=ast.children[0];
  const head=raw.split(/\r?\n/)[0],match=/^### (Artículo \d+(?:\.[a-z]+)?)\. (.+)$/u.exec(head);
  if(!match||first?.type!=='heading'||first.depth!==3||!ast.children.slice(1).length||
     !ast.children.every((n,i)=>n.type===(i?'paragraph':'heading')&&n.children.every(c=>c.type==='text')))fail('requiere encabezado literal y párrafos simples sin enlaces/HTML.');
  if(data.title!==head.slice(4)||p.source!==raw.slice(head.length).trim().replace(/\\([.)])/g,'$1'))fail('título o literal de origen distinto.');
  // The certified heading form may not add invented editorial descriptors.
  if(p.pmd.split('\n')[0]!=='- **'+match[1]+' — '+match[2].toUpperCase()+'** [role=heading; readable=true; numbering=none]')fail('cabecera de propuesta distinta.');
  const check=await inspectProposal(p.source,p.pmd,{title:match[1]});
  if(!['structure','faithful','numbering','header'].every(k=>check[k]))fail('propuesta PMD no fiel, numeración o estructura incompatible.');
  const before=[{id:p.managedBlockId,kind:'markdown',markdown:raw}];
  const after=[{id:'nuevo:el-int-04-heading-'+id,kind:'markdown',markdown:head},{id:p.managedBlockId,kind:'treetable',markdown:p.pmd}];
  const current=readContentBlocks(body,old.path,id),expected=old.path===md?before:after;
  if(!same(current,expected)||!same(sorted(contentAnchors(before)),sorted(contentAnchors(after))))fail('bloques, literal o anclas distintos; no sobrescribir edición.');
  for(const [other,d] of base.files)if(other!==id&&d.source.includes(after[0].id))fail('identidad auxiliar de encabezado ya ocupada.');
  let path=mdx,nextBody=renderContentBlocks(after,mdx);
  if(past){
   const h=past.files.get(id);
   if(!h||h.path!==md)fail('histórico Markdown no verificable.');
   const oldSource=splitDocumentSource(h.source);
   if(!same(data,oldSource.data)||!same(readContentBlocks(oldSource.body,h.path,id),before)||!oldSource.header.split(/\r?\n/).includes(marker)||!same(readCorpusMarker(oldSource.header),p.corpus))fail('histórico incompatible con la fuente original y metadatos actuales.');
   path=md;nextBody=oldSource.body;
  }
  if(path===old.path)continue;
  if(base.paths.has(path))fail('destino ocupado.');
  const next=header+nextBody,entry=sourceEntry(path,next),prior=sourceEntry(old.path,old.source);
  if(entry.url!==prior.url||!same(entry.navigation,prior.navigation)||entry.title!==prior.title)fail('URL o identidad alterada.');
  entries[entries.findIndex(e=>e.navigation.id===id)]=entry;
  files.push({path,previousPath:old.path,previousSha:old.sha,markdown:next,id});
 }
 return {baseRevision:snapshot.revision,files,issued:base.issued,reserved:[],aliases:{},index:buildNavigationIndex(entries)};
}
