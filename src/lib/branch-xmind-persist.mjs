import {githubAtomicClient as client, contentsUrl as contents, decodeGithubFile as decode, readGitSnapshot, commitGitFiles} from './github-atomic.mjs';
import {stampPageRevision,validatePageSource} from './wiki-editor-pat.mjs';
import {assertMirrorTransition} from './leg-approval.mjs';
import {assertSemanticRecords} from './semantic-core.mjs';
import {branchPilot} from './branch-xmind-roundtrip.mjs';

async function snapshot(win,request,definition){
 const {commit,tree}=await readGitSnapshot(request);
 const documents=[];
 for(let i=0;i<definition.documents.length;i+=8)documents.push(...await Promise.all(definition.documents.slice(i,i+8).map(async d=>{
  const file=await request(contents(d.path)+'?ref='+commit);
  return {...d,sha:file.sha,source:decode(win,file).replace(/\r\n/g,'\n')};
 })));
 return {commit,tree,documents};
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
 return commitGitFiles(win,request,current,changed,{message:'Editar rama '+definition.id+' desde AstroXmind ['+revision+']',progress});
}
