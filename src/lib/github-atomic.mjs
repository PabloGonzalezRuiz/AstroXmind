// One immutable Git tree + commit, followed by one non-forced ref update.
// No paid provider, force push or working-tree writes. Caller validates domain
// invariants against the same snapshot before calling this transport.
import {api,branch,githubRequest,readToken,repository} from './github-connection.mjs';

export const validSha=s=>typeof s==='string'&&/^[a-f0-9]{40}$/.test(s);
export const contentsUrl=path=>api+'/contents/'+path.split('/').map(encodeURIComponent).join('/');
export const safeGitPath=path=>typeof path==='string'&&!/[\\\u0000-\u001f]/u.test(path)&&path.split('/').every(p=>p&&p!=='.'&&p!=='..');
export function githubAtomicClient(win){
 const token=readToken(win);
 if(!token)throw Error('Configura el token GitHub de AstroXmind antes de operar con una rama.');
 return async (url,method='GET',body)=>{
  if(readToken(win)!==token)throw Error('La conexión GitHub cambió. Vuelve a abrir la rama.');
  const response=await githubRequest(win,token,url,method,body);
  if(!response.ok)throw Error(response.status===401?'El token ya no es válido. Renueva la conexión en Configuración.':
   response.status===409||response.status===422?'GitHub rechazó el cambio por conflicto. Recupera la revisión de la rama.':
   'GitHub rechazó la operación. Comprueba los permisos y la conexión.');
  if(readToken(win)!==token)throw Error('La conexión GitHub cambió durante la operación. Comprueba el repositorio antes de reintentar.');
  return response.json();
 };
}
export function decodeGithubFile(win,data){
 if(data.type!=='file'||data.encoding!=='base64'||!validSha(data.sha)||typeof data.content!=='string')throw Error('GitHub devolvió un documento inesperado.');
 return new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(Uint8Array.from(win.atob(data.content.replace(/\s/g,'')),char=>char.charCodeAt(0)));
}
function refName(target){
 if(typeof target!=='string'||!target||target.split('/').some(p=>!p||p==='.'||p==='..')||!/^[-A-Za-z0-9._/]+$/.test(target))throw Error('Rama Git inválida.');
 return target.split('/').map(encodeURIComponent).join('/');
}
export async function readGitHead(request,target=branch){
 const ref=await request(api+'/git/ref/heads/'+refName(target));
 if(!validSha(ref.object?.sha))throw Error('Revisión de GitHub no válida.');
 return ref.object.sha;
}
export async function readGitSnapshot(request,target=branch){
 const commit=await readGitHead(request,target);
 const data=await request(api+'/git/commits/'+commit);
 if(data.sha!==commit||!validSha(data.tree?.sha))throw Error('Árbol de GitHub no válido.');
 return {commit,tree:data.tree.sha};
}
export async function commitGitFiles(win,request,snapshot,files,{message,progress=()=>{},target=branch}={}){
 if(!validSha(snapshot?.commit)||!validSha(snapshot.tree)||!Array.isArray(files)||typeof message!=='string'||!message.trim())throw Error('Plan Git inválido.');
 const paths=new Set();
 for(const f of files){
  if(!safeGitPath(f.path)||paths.has(f.path)||typeof f.markdown!=='string')throw Error('Ruta o contenido duplicado/inválido en el plan Git.');
  paths.add(f.path);
  if(f.previousPath!==undefined){
   if(!/^dev\/nav-sandbox-[A-Za-z0-9][A-Za-z0-9_-]*$/.test(target)||!validSha(f.previousSha)||
      !/^src\/content\/docs\/estudio-documentos\/[a-f0-9]{12}\.mdx?$/.test(f.path)||
      ![f.path+'x',f.path.slice(0,-1)].includes(f.previousPath)||!f.previousPath.endsWith('.md')&&!f.previousPath.endsWith('.mdx')||
      paths.has(f.previousPath))throw Error('Transición de extensión Git no admitida.');
   paths.add(f.previousPath);
  }
 }
 for(const path of paths){
  const segments=path.split('/');
  if(segments.slice(0,-1).some((_,i)=>paths.has(segments.slice(0,i+1).join('/'))))throw Error('Rutas Git superpuestas en el plan.');
 }
 if(!files.length)return {unchanged:true,count:0};
 if(await readGitHead(request,target)!==snapshot.commit)throw Error('GitHub cambió durante la preparación. No se ha guardado nada.');
 const renames=files.filter(f=>f.previousPath);
 if(renames.length){
  const prior=await request(api+'/git/trees/'+snapshot.tree+'?recursive=1');
  if(prior.sha!==snapshot.tree||prior.truncated!==false||!Array.isArray(prior.tree))throw Error('Árbol de origen de transición no verificable.');
  const entries=new Map(prior.tree.map(e=>[e.path,e]));
  for(const f of renames)if(entries.get(f.previousPath)?.sha!==f.previousSha||entries.get(f.previousPath)?.mode!=='100644'||entries.has(f.path))throw Error('Origen o destino de transición divergente.');
 }
 progress('Preparando un único commit para '+files.length+' archivos…');
 const tree=await request(api+'/git/trees','POST',{base_tree:snapshot.tree,tree:files.flatMap(d=>[...(d.previousPath?[{path:d.previousPath,mode:'100644',type:'blob',sha:null}]:[]),{path:d.path,mode:'100644',type:'blob',content:d.markdown}])});
 if(!validSha(tree.sha))throw Error('No se pudo comprobar el árbol preparado.');
 const commit=await request(api+'/git/commits','POST',{tree:tree.sha,parents:[snapshot.commit],message});
 if(!validSha(commit.sha)||commit.tree?.sha!==tree.sha||commit.parents?.length!==1||commit.parents[0].sha!==snapshot.commit)throw Error('No se pudo verificar el commit preparado.');
 for(const d of files){
  const file=await request(contentsUrl(d.path)+'?ref='+commit.sha);
  if(decodeGithubFile(win,file)!==d.markdown)throw Error('El commit preparado no coincide con los documentos.');
 }
 if(renames.length){
  const next=await request(api+'/git/trees/'+tree.sha+'?recursive=1');
  if(next.sha!==tree.sha||next.truncated!==false||!Array.isArray(next.tree)||renames.some(f=>next.tree.some(e=>e.path===f.previousPath)||!next.tree.some(e=>e.path===f.path&&e.type==='blob'&&e.mode==='100644')))throw Error('El árbol preparado no representa la transición de extensión.');
 }
 if(await readGitHead(request,target)!==snapshot.commit)throw Error('GitHub cambió durante la preparación. No se ha guardado nada.');
 progress('Publicando el commit de rama en GitHub…');
 try{
  const ref=await request(api+'/git/refs/heads/'+refName(target),'PATCH',{sha:commit.sha,force:false});
  if(ref.object?.sha!==commit.sha)throw Error('Respuesta de actualización no verificable.');
 }catch(cause){
  // A lost response may follow a successful write. Never replay a mutation.
  let observed;
  try{observed=await readGitHead(request,target);}catch{/* Indeterminate. */}
  if(observed!==commit.sha){
   const error=new Error('No se pudo confirmar la actualización de la rama. Comprueba GitHub antes de repetir.',{cause});
   error.code='GIT_PUBLICATION_UNCONFIRMED';error.candidateCommit=commit.sha;error.observedHead=observed;throw error;
  }
 }
 return {unchanged:false,count:files.length,commit:commit.sha,url:'https://github.com/'+repository+'/commit/'+commit.sha};
}
