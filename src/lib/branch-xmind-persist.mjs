import {api,branch,githubRequest,readToken,repository} from './github-connection.mjs';
import {stampPageRevision,validatePageSource} from './wiki-editor-pat.mjs';
import {assertMirrorTransition} from './leg-approval.mjs';
import {assertSemanticRecords} from './semantic-core.mjs';
import {branchPilot} from './branch-xmind-roundtrip.mjs';

const validSha=s=>/^[a-f0-9]{40}$/.test(s??'');
const contents=path=>api+'/contents/'+path.split('/').map(encodeURIComponent).join('/');
function client(win){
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
function decode(win,data){
 if(data.type!=='file'||data.encoding!=='base64'||!validSha(data.sha)||typeof data.content!=='string')throw Error('GitHub devolvió un documento inesperado.');
 return new TextDecoder().decode(Uint8Array.from(win.atob(data.content.replace(/\s/g,'')),char=>char.charCodeAt(0)));
}
async function head(request){
 const ref=await request(api+'/git/ref/heads/'+branch);
 if(!validSha(ref.object?.sha))throw Error('Revisión de GitHub no válida.');
 return ref.object.sha;
}
async function snapshot(win,request,definition){
 const commit=await head(request);
 const data=await request(api+'/git/commits/'+commit);
 if(data.sha!==commit||!validSha(data.tree?.sha))throw Error('Árbol de GitHub no válido.');
 const documents=[];
 for(let i=0;i<definition.documents.length;i+=8)documents.push(...await Promise.all(definition.documents.slice(i,i+8).map(async d=>{
  const file=await request(contents(d.path)+'?ref='+commit);
  return {...d,sha:file.sha,source:decode(win,file).replace(/\r\n/g,'\n')};
 })));
 return {commit,tree:data.tree.sha,documents};
}
export function readBranchSnapshot(win,definition=branchPilot){return snapshot(win,client(win),definition);}

// All touched blobs are built in one tree/commit; only the last, non-forced
// ref update publishes it. A concurrent change is not overwritten.
export async function saveBranchPlan(win,plan,progress=()=>{},definition=branchPilot){
 if(plan?.branchId!==definition.id||plan.documents?.length!==definition.documents.length)throw Error('Plan de rama no válido.');
 const request=client(win);
 progress('Revalidando todos los documentos frente a GitHub…');
 const current=await snapshot(win,request,definition);
 const changed=[];
 const revision=win.crypto.randomUUID(),date=new Date().toISOString();
 for(const [i,s] of current.documents.entries()){
  const draft=plan.documents[i];
  if(draft?.id!==s.id||draft.path!==s.path||draft.sha!==s.sha||draft.source!==s.source)throw Error('La rama ha cambiado en GitHub. No se ha guardado nada.');
  if(draft.unchanged){
   if(draft.next!==s.source)throw Error('Plan sin cambios incoherente.');
   continue;
  }
  if(typeof draft.next!=='string'||draft.next===s.source)throw Error('Plan de cambio incoherente.');
  validatePageSource(draft.next,s.id);
  await assertSemanticRecords(draft.next,s.source);
  await assertMirrorTransition(draft.next,s.source,s.path,s.id);
  const markdown=stampPageRevision(draft.next,s.sha,revision,date);
  if(markdown.length>120000)throw Error('Un documento supera el límite de 120.000 caracteres.');
  changed.push({path:s.path,markdown});
 }
 if(!changed.length)return {unchanged:true,count:0};
 progress('Preparando un único commit para '+changed.length+' documentos…');
 const tree=await request(api+'/git/trees','POST',{base_tree:current.tree,tree:changed.map(d=>({path:d.path,mode:'100644',type:'blob',content:d.markdown}))});
 if(!validSha(tree.sha))throw Error('No se pudo comprobar el árbol preparado.');
 const commit=await request(api+'/git/commits','POST',{tree:tree.sha,parents:[current.commit],message:'Editar rama '+definition.id+' desde AstroXmind ['+revision+']'});
 if(!validSha(commit.sha)||commit.tree?.sha!==tree.sha||commit.parents?.length!==1||commit.parents[0].sha!==current.commit)throw Error('No se pudo verificar el commit preparado.');
 // Verify the exact data before moving the ref, not after publication.
 for(const d of changed){
  const file=await request(contents(d.path)+'?ref='+commit.sha);
  if(decode(win,file)!==d.markdown)throw Error('El commit preparado no coincide con los documentos.');
 }
 if(await head(request)!==current.commit)throw Error('GitHub cambió durante la preparación. No se ha guardado nada.');
 progress('Publicando el commit de rama en GitHub…');
 const ref=await request(api+'/git/refs/heads/'+branch,'PATCH',{sha:commit.sha,force:false});
 if(ref.object?.sha!==commit.sha)throw Error('No se pudo confirmar la actualización de la rama. Comprueba GitHub antes de repetir.');
 return {unchanged:false,count:changed.length,commit:commit.sha,url:'https://github.com/'+repository+'/commit/'+commit.sha};
}

