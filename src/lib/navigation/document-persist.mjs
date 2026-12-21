import {api} from '../github-connection.mjs';
import {validSha,contentsUrl,decodeGithubFile,githubAtomicClient,readGitSnapshot,readGitHead,commitGitFiles} from '../github-atomic.mjs';
import {isDocumentPath,contentDirectory} from './document-source.mjs';
import {documentSnapshot,planDocumentTransaction,ledgerPath} from './document-transaction.mjs';
import {verifyImportEvidence,importArchiveDirectory} from './document-import-format.mjs';
import {stampPageRevision} from '../wiki-editor-pat.mjs';

function experimentalBranch(target){
 if(typeof target!=='string'||!target||target==='main'||!/^dev\/[A-Za-z0-9._/-]+$/.test(target))throw Error('La transacción documental experimental solo admite una rama dev/ explícita.');
}
async function inventory(request,tree){
 const data=await request(api+'/git/trees/'+tree+'?recursive=1');
 if(data.sha!==tree||data.truncated!==false||!Array.isArray(data.tree))throw Error('No se pudo verificar el inventario Git completo.');
 const files=new Map();
 for(const entry of data.tree){
  if(entry.path===ledgerPath||isDocumentPath(entry.path)){
   if(files.has(entry.path)||entry.type!=='blob'||entry.mode!=='100644'||!validSha(entry.sha))throw Error('Entrada de navegación Git no compatible.');
   files.set(entry.path,entry.sha);
  }else if(entry.path?.startsWith(contentDirectory)&&entry.mode==='120000')throw Error('No se admiten enlaces simbólicos en contenido.');
 }
 if(!files.has(ledgerPath))throw Error('Falta el registro de identidad Git.');
 return {files,occupied:new Set(data.tree.map(e=>e.path))};
}
async function readFile(win,request,revision,path,sha){
 const file=await request(contentsUrl(path)+'?ref='+revision);
 if(file.sha!==sha)throw Error('El archivo no coincide con el árbol Git.');
 return decodeGithubFile(win,file);
}
export async function readDocumentSnapshot(win,target,{request=githubAtomicClient(win)}={}){
 experimentalBranch(target);
 const {commit,tree}=await readGitSnapshot(request,target);
 const {files:entries}=await inventory(request,tree),documents=[],paths=[...entries.keys()].filter(p=>p!==ledgerPath).sort();
 const ledgerSource=await readFile(win,request,commit,ledgerPath,entries.get(ledgerPath));
 for(let i=0;i<paths.length;i+=8)documents.push(...await Promise.all(paths.slice(i,i+8).map(async path=>({path,sha:entries.get(path),source:await readFile(win,request,commit,path,entries.get(path))}))));
 const snapshot={revision:commit,tree,ledgerSource,ledgerSha:entries.get(ledgerPath),documents};
 documentSnapshot(snapshot);
 return snapshot;
}
async function gitBlobSha(source){
 const data=new TextEncoder().encode(source),header=new TextEncoder().encode('blob '+data.length+'\0');
 const bytes=new Uint8Array(header.length+data.length);bytes.set(header);bytes.set(data,header.length);
 return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-1',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
}
export async function saveDocumentTransaction(win,target,snapshot,changes,reviewed,{request=githubAtomicClient(win),progress=()=>{}}={}){
 experimentalBranch(target);
 // Verify complete snapshot against committed Git tree, including omitted or
 // modified files and the reservation ledger, without downloading them again.
 const current=await readGitSnapshot(request,target);
 if(current.commit!==snapshot.revision||current.tree!==snapshot.tree)throw Error('Transacción documental: revisión obsoleta; recalcular propuesta.');
 const {files:entries,occupied}=await inventory(request,current.tree);
 if(entries.size!==snapshot.documents.length+1||entries.get(ledgerPath)!==snapshot.ledgerSha||await gitBlobSha(snapshot.ledgerSource)!==snapshot.ledgerSha)throw Error('Instantánea o registro incompleto/alterado.');
 for(const d of snapshot.documents){
  if(entries.get(d.path)!==d.sha||await gitBlobSha(d.source)!==d.sha)throw Error('Instantánea documental alterada.');
 }
 for(const c of changes)if(c.create?.imported)await verifyImportEvidence(c.create.imported);
 const fresh=planDocumentTransaction(snapshot,changes);
 for(const f of fresh.files)if(f.path.startsWith(importArchiveDirectory)){
  if(occupied.has(f.path)||[...occupied].some(p=>p.startsWith(f.path+'/')))throw Error('Ruta de original ocupada.');
 }
 if(reviewed?.baseRevision!==fresh.baseRevision||JSON.stringify(reviewed.files)!==JSON.stringify(fresh.files))throw Error('El plan revisado no coincide con el candidato; volver a revisar.');
 const revision=crypto.randomUUID(),date=new Date().toISOString();
 const files=fresh.files.map(f=>({...f,markdown:f.previousSha?stampPageRevision(f.markdown,f.previousSha,revision,date):f.markdown}));
 if(await readGitHead(request,target)!==current.commit)throw Error('Transacción documental: revisión obsoleta; recalcular propuesta.');
 return commitGitFiles(win,request,current,files,{target,progress,message:'Transacción documental AstroXmind ['+revision+']'});
}
