// Explicit, local, read-only exchange. No GitHub token, network or save action.
// The real snapshot comes from HEAD (not the mutable working tree).
import {execFileSync} from 'node:child_process';
import {writeFileSync,readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {tt05CoreAsset} from '../src/lib/tt05-core-pin.mjs';
import {isDocumentPath} from '../src/lib/navigation/document-source.mjs';
import {planDocumentNavigationRestore} from '../src/lib/navigation/document-transaction.mjs';
import {contentFixture} from '../tests/navigation-content-fixture.mjs';
import {serializeNavigationLedger} from '../src/lib/navigation/identity.mjs';
import {exportContentXmind,reviewNavigationExchange} from '../src/lib/navigation/xmind-content.mjs';
import {exportNavigationXmind} from '../src/lib/navigation/xmind-navigation.mjs';

const sha=text=>createHash('sha1').update('blob '+Buffer.byteLength(text)+'\0').update(text).digest('hex');
function fixture(){
 const pages=[['Root',null,0],['A','Root',10],['B','A',10],['C','Root',20]];
 const documents=pages.map(([id,parent,order])=>{
  const source='---\ntitle: '+id+'\nnavigation:\n  id: '+id+'\n  parent: '+(parent??'null')+'\n  order: '+order+'\n---\n\nDocumento sintético '+id+'.\n';
  return {path:'src/content/docs/'+id+'.md',sha:sha(source),source};
 });
 return {revision:'a'.repeat(40),ledgerSource:serializeNavigationLedger(pages.map(p=>p[0])),documents};
}
function fromCommit(ref='HEAD'){
 const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024});
 const revision=git('rev-parse','--verify',ref+'^{commit}').trim();
 const entries=git('ls-tree','-r','-z',revision).split('\0').filter(Boolean).map(line=>{
  const [header,path]=line.split('\t'),[mode,type,sha]=header.split(' ');return {mode,type,sha,path};
 });
 const docs=entries.filter(e=>isDocumentPath(e.path));
 for(const e of docs)if(e.mode!=='100644'||e.type!=='blob')throw Error('Entrada Git no compatible.');
 return {revision,ledgerSource:git('show',revision+':navigation-ids.json'),documents:docs.map(e=>({path:e.path,sha:e.sha,source:git('show',e.sha)}))};
}
try{
 let args=process.argv.slice(2);
 const heterogeneous=args[0]==='--fixture-content';
 const synthetic=args[0]==='--fixture'||heterogeneous;
 if(synthetic)args=args.slice(1);
 if(['restore','restore-content'].includes(args[0])){
  const [mode,ref,...ids]=args;
  if(synthetic||!(/^[a-f0-9]{40}$/.test(ref??''))||!ids.length)throw Error('Uso: node scripts/navigation-xmind.mjs restore|restore-content SHA ID [ID…]');
  const current=fromCommit(),historical=fromCommit(ref);
  execFileSync('git',['merge-base','--is-ancestor',historical.revision,current.revision]);
  const result=planDocumentNavigationRestore(current,historical,ids,{includeBlocks:mode==='restore-content'});
  console.log(JSON.stringify({baseRevision:result.plan.baseRevision,historicalRevision:result.historicalRevision,changes:result.changes,files:result.plan.files.map(f=>f.path)},null,2));
  process.exit(0);
 }
 const [action,id,path]=args;
 if(!['export','export-content','review'].includes(action)||!id||!path||args.length!==3)throw Error('Uso: node scripts/navigation-xmind.mjs [--fixture|--fixture-content] export|export-content|review ID archivo.xmind; restore|restore-content SHA ID [ID…]');
 const core=await import(new URL('../public/'+tt05CoreAsset,import.meta.url));
 const snapshot=heterogeneous?contentFixture():synthetic?fixture():fromCommit();
 if(action==='export'||action==='export-content'){
  const result=action==='export-content'?await exportContentXmind(core,snapshot,id):exportNavigationXmind(core,snapshot,id);
  writeFileSync(path,result.bytes,{flag:'wx'});
  console.log('XMind preparado; revisión '+snapshot.revision+'. No se modifica Git.');
 }else{
  const bytes=readFileSync(path);
  const result=await reviewNavigationExchange(core,bytes,snapshot,id);
  console.log(JSON.stringify({baseRevision:result.plan.baseRevision,changes:result.changes,reserved:result.plan.reserved,files:result.plan.files.map(f=>f.path)},null,2));
 }
}catch(error){console.error(error.message);process.exitCode=1;}
