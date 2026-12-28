import {api} from '../github-connection.mjs';
import {validSha,safeGitPath,contentsUrl,decodeGithubFile,githubAtomicClient,readGitSnapshot,readGitHead,commitGitFiles} from '../github-atomic.mjs';
import {assertSemanticRecords} from '../semantic-core.mjs';
import {assertMirrorTransition} from '../leg-approval.mjs';
import {isDocumentPath,contentDirectory} from './document-source.mjs';
import {documentSnapshot,planDocumentTransaction,planDocumentNavigationRestore,ledgerPath} from './document-transaction.mjs';
import {verifyImportEvidence,validateImportRecord} from './document-import-format.mjs';
import {planLegislativeTransition} from './legislative-transition.mjs';
import {stampPageRevision} from '../wiki-editor-pat.mjs';

export function assertNavigationSandbox(target){
 if(typeof target!=='string'||!/^dev\/nav-sandbox-[A-Za-z0-9][A-Za-z0-9_-]*$/.test(target))throw Error('Transacción documental experimental: indica una rama de ensayo existente dev/nav-sandbox-…; main y desarrollo activo no se admiten.');
 return target;
}
async function inventory(request,tree){
 const data=await request(api+'/git/trees/'+tree+'?recursive=1');
 if(data.sha!==tree||data.truncated!==false||!Array.isArray(data.tree))throw Error('No se pudo verificar el inventario Git completo.');
 const files=new Map(),occupied=new Map();
 for(const entry of data.tree){
  if(!safeGitPath(entry.path)||occupied.has(entry.path)||!validSha(entry.sha)||!['tree','blob','commit'].includes(entry.type))throw Error('Inventario Git inválido o duplicado.');
  occupied.set(entry.path,entry);
  if(entry.path===ledgerPath||isDocumentPath(entry.path)){
   if(files.has(entry.path)||entry.type!=='blob'||entry.mode!=='100644'||!validSha(entry.sha))throw Error('Entrada de navegación Git no compatible.');
   files.set(entry.path,entry.sha);
  }else if(entry.path?.startsWith(contentDirectory)&&entry.mode==='120000')throw Error('No se admiten enlaces simbólicos en contenido.');
 }
 if(!files.has(ledgerPath))throw Error('Falta el registro de identidad Git.');
 return {files,occupied};
}
async function readFile(win,request,revision,path,sha){
 const file=await request(contentsUrl(path)+'?ref='+revision);
 if(file.sha!==sha)throw Error('El archivo no coincide con el árbol Git.');
 const source=decodeGithubFile(win,file);
 if(await gitBlobSha(source)!==sha)throw Error('Los bytes del archivo no coinciden con el SHA Git.');
 return source;
}
export async function readDocumentSnapshot(win,target,{request}={}){
 assertNavigationSandbox(target);request??=githubAtomicClient(win);
 const {commit,tree}=await readGitSnapshot(request,target);
 return hydrateSnapshot(win,request,target,commit,tree);
}
async function hydrateSnapshot(win,request,target,commit,tree){
 const {files:entries}=await inventory(request,tree),documents=[],paths=[...entries.keys()].filter(p=>p!==ledgerPath).sort();
 const ledgerSource=await readFile(win,request,commit,ledgerPath,entries.get(ledgerPath));
 for(let i=0;i<paths.length;i+=8)documents.push(...await Promise.all(paths.slice(i,i+8).map(async path=>({path,sha:entries.get(path),source:await readFile(win,request,commit,path,entries.get(path))}))));
 const snapshot={target,revision:commit,tree,ledgerSource,ledgerSha:entries.get(ledgerPath),documents};
 documentSnapshot(snapshot);
 return snapshot;
}
// Read-only historical recovery. Both endpoints are immutable SHAs; the
// returned ancestor must be the requested commit, not merely a related fork.
async function assertHistoricalAncestor(request,target,current,historical){
 assertNavigationSandbox(target);
 if(current?.target!==target||!validSha(current.revision)||!validSha(historical))throw Error('Indica SHA histórico completo de esta rama de ensayo.');
 if(await readGitHead(request,target)!==current.revision)throw Error('Transacción documental: revisión obsoleta; recalcular propuesta.');
 if(historical===current.revision)return;
 const compare=await request(api+'/compare/'+historical+'...'+current.revision+'?per_page=1');
 if(compare.status!=='ahead'||compare.base_commit?.sha!==historical||compare.merge_base_commit?.sha!==historical)
  throw Error('La revisión histórica no es ancestro de la rama de ensayo.');
}
async function historicalTree(request,historical){
 const commit=await request(api+'/git/commits/'+historical);
 if(commit.sha!==historical||!validSha(commit.tree?.sha))throw Error('Árbol histórico no verificable.');
 return commit.tree.sha;
}
export async function readHistoricalDocumentSnapshot(win,target,current,historical,{request}={}){
 assertNavigationSandbox(target);request??=githubAtomicClient(win);
 await assertHistoricalAncestor(request,target,current,historical);
 if(historical===current.revision)return current;
 return hydrateSnapshot(win,request,target,historical,await historicalTree(request,historical));
}
async function gitBlobSha(source){
 const data=new TextEncoder().encode(source),header=new TextEncoder().encode('blob '+data.length+'\0');
 const bytes=new Uint8Array(header.length+data.length);bytes.set(header);bytes.set(data,header.length);
 return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-1',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
}
async function verifySnapshotBytes(snapshot,entries){
 if(entries.size!==snapshot.documents.length+1||entries.get(ledgerPath)!==snapshot.ledgerSha||await gitBlobSha(snapshot.ledgerSource)!==snapshot.ledgerSha)throw Error('Instantánea o registro incompleto/alterado.');
 for(const d of snapshot.documents){
  if(entries.get(d.path)!==d.sha||await gitBlobSha(d.source)!==d.sha)throw Error('Instantánea documental alterada.');
 }
}
// The ordinary circuit still rejects extension changes. Only this explicit
// legislative call can request the rigorously checked paired rename.
export async function saveLegislativeTransition(win,target,snapshot,proposals,reviewed,options={}){
 return saveDocumentTransaction(win,target,snapshot,proposals,reviewed,{...options,legislative:true});
}
async function verifyLegislativeReceipts(win,request,revision,occupied,proposals){
 const records=new Map();
 async function receipt(id){
  if(!/^[a-f0-9]{12}$/.test(id))throw Error('Identidad del recibo legislativo inválida.');
  if(!records.has(id)){
   const path='imports/documents/'+id+'.json',entry=occupied.get(path);
   if(entry?.type!=='blob'||entry.mode!=='100644')throw Error('Recibo legislativo inexistente o inválido.');
   records.set(id,JSON.parse(await readFile(win,request,revision,path,entry.sha)));
  }
  return records.get(id);
 }
 for(const p of proposals){
  const r=await receipt(p.documentId),b=r.blocks?.[0];
  if(r.documentId!==p.documentId||r.blocks?.length!==1||b?.kind!=='markdown'||b.id!==p.blockId||b.sha256!==p.blockSha256||b.markdown!==p.receiptMarkdown||
     JSON.stringify(r.corpus)!==JSON.stringify(p.corpus)||r.original?.sha256!==p.originalSha256)throw Error('Recibo legislativo no coincide con la propuesta.');
  let original=r.original;
  if(original.receipt){
   const match=/^([a-f0-9]{12})\.json$/.exec(original.receipt);
   if(!match)throw Error('Recibo original compartido inválido.');
   const owner=await receipt(match[1]);
   if(owner.documentId!==match[1]||owner.original?.receipt||owner.original?.sha256!==original.sha256||owner.original?.bytes!==original.bytes||owner.original?.name!==original.name)throw Error('Recibo original compartido divergente.');
   validateImportRecord(owner);await verifyImportEvidence(owner);original=owner.original;
  }
  const full={...r,original};validateImportRecord(full);await verifyImportEvidence(full);
 }
}
export async function saveDocumentTransaction(win,target,snapshot,changes,reviewed,{request,progress=()=>{},history,legislative=false}={}){
 assertNavigationSandbox(target);
 if(snapshot?.target!==target)throw Error('La instantánea pertenece a otra rama de ensayo. Vuelve a revisar.');
 request??=githubAtomicClient(win);
 // Verify complete snapshot against committed Git tree, including omitted or
 // modified files and the reservation ledger, without downloading them again.
 const current=await readGitSnapshot(request,target);
 if(current.commit!==snapshot.revision||current.tree!==snapshot.tree)throw Error('Transacción documental: revisión obsoleta; recalcular propuesta.');
 const {files:entries,occupied}=await inventory(request,current.tree);
 await verifySnapshotBytes(snapshot,entries);
 for(const c of changes)if(c.create?.imported)await verifyImportEvidence(c.create.imported);
 const fresh=legislative?await planLegislativeTransition(snapshot,changes,{historical:history?.snapshot}):planDocumentTransaction(snapshot,changes);let historical='';
 if(legislative)await verifyLegislativeReceipts(win,request,current.commit,occupied,changes);
 if(history){
  const old=history.snapshot;
  if(old?.target!==target)throw Error('El histórico pertenece a otra rama.');
  historical=old.revision;
  await assertHistoricalAncestor(request,target,snapshot,historical);
  if(await historicalTree(request,historical)!==old.tree)throw Error('Árbol histórico alterado.');
  await verifySnapshotBytes(old,(await inventory(request,old.tree)).files);
  if(legislative){
   if(history.includeBlocks!==true||JSON.stringify(history.ids)!==JSON.stringify(changes.map(c=>c.documentId)))throw Error('Selección histórica legislativa divergente.');
   await verifyLegislativeReceipts(win,request,historical,(await inventory(request,old.tree)).occupied,changes);
  }else{
   const restored=planDocumentNavigationRestore(snapshot,old,history.ids,{includeBlocks:history.includeBlocks===true});
   if(JSON.stringify(restored.changes)!==JSON.stringify(changes)||JSON.stringify(restored.plan.files)!==JSON.stringify(fresh.files))throw Error('La restauración histórica cambió; vuelve a revisar.');
  }
 }
 // Include every Git entry, not only pages. Never replace a directory, an
 // ignored file or a non-directory ancestor when creating a page/receipt.
 for(const f of fresh.files){
  if(f.previousPath){
   if(!legislative||entries.get(f.previousPath)!==f.previousSha)throw Error('Transición de archivo no autorizada.');
  }else if(f.path===ledgerPath||f.previousSha)continue;
  const segments=f.path.split('/');
  if(occupied.has(f.path)||[...occupied.keys()].some(p=>p.startsWith(f.path+'/'))||
     segments.slice(0,-1).some((_,i)=>{const entry=occupied.get(segments.slice(0,i+1).join('/'));return entry&&entry.type!=='tree';}))
   throw Error('Ruta de alta u original ocupada: '+f.path);
 }
 if(reviewed?.baseRevision!==fresh.baseRevision||JSON.stringify(reviewed.files)!==JSON.stringify(fresh.files))throw Error('El plan revisado no coincide con el candidato; volver a revisar.');
 const originals=new Map(snapshot.documents.map(d=>[d.path,d.source]));
 for(const file of fresh.files)if(file.id){
  const previous=originals.get(file.previousPath??file.path)??'';
  await assertSemanticRecords(file.markdown,previous);
  await assertMirrorTransition(file.markdown,previous,file.path,file.id);
 }
 const revision=crypto.randomUUID(),date=new Date().toISOString();
 const files=fresh.files.map(f=>({...f,markdown:f.previousSha?stampPageRevision(f.markdown,f.previousSha,revision,date):f.markdown}));
 if(await readGitHead(request,target)!==current.commit)throw Error('Transacción documental: revisión obsoleta; recalcular propuesta.');
 return commitGitFiles(win,request,current,files,{target,progress,message:'Transacción documental AstroXmind ['+revision+']'+(historical?' · restauración desde '+historical:'')});
}
