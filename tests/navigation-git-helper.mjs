import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {api} from '../src/lib/github-connection.mjs';
import {ledgerPath} from '../src/lib/navigation/document-transaction.mjs';
export const revision='a'.repeat(40),tree='b'.repeat(40),nextTree='c'.repeat(40),nextCommit='d'.repeat(40);
export const gitSha=text=>createHash('sha1').update('blob '+Buffer.byteLength(text)+'\0').update(text).digest('hex');
export function mockGit(snapshot,{failAt,raceAt,patchLoss=false,recoveryFailure=false,extraEntries=[],extraFiles=[],retainRenameSource=false,alterRead=false,raceAtPatch=false,historical=null,badCompare=false}={}){
 let head=revision,reads=0,patches=0;
 const calls=[],written=new Map(),initial=new Map(snapshot.documents.map(d=>[d.path,d]));
 initial.set(ledgerPath,{source:snapshot.ledgerSource,sha:snapshot.ledgerSha});
 for(const d of extraFiles)initial.set(d.path,d);
 const prior=new Map(historical?.documents.map(d=>[d.path,d])??[]);
 if(historical){prior.set(ledgerPath,{source:historical.ledgerSource,sha:historical.ledgerSha});for(const d of extraFiles)prior.set(d.path,d);}
 const request=async(url,method='GET',body)=>{
  calls.push({url,method,body});
  if(url===api+'/git/ref/heads/dev/nav-sandbox-test'){
   if(recoveryFailure&&patches)throw Error('offline');
   if(++reads===raceAt)head='e'.repeat(40);
   return {object:{sha:head}};
  }
  if(historical){
   if(url===api+'/compare/'+historical.revision+'...'+revision+'?per_page=1')return {status:badCompare?'diverged':'ahead',base_commit:{sha:historical.revision},merge_base_commit:{sha:historical.revision}};
   if(url===api+'/git/commits/'+historical.revision)return {sha:historical.revision,tree:{sha:historical.tree}};
   if(url===api+'/git/trees/'+historical.tree+'?recursive=1')return {sha:historical.tree,truncated:false,tree:[...prior].map(([path,d])=>({path,sha:d.sha,type:'blob',mode:'100644'}))};
  }
  if(url===api+'/git/commits/'+nextCommit)return {sha:nextCommit,tree:{sha:nextTree}};
  if(url===api+'/git/commits/'+revision)return {sha:revision,tree:{sha:tree}};
  if(url===api+'/git/trees/'+tree+'?recursive=1')return {sha:tree,truncated:false,tree:[...[...initial].map(([path,d])=>({path,sha:d.sha,type:'blob',mode:'100644'})),...extraEntries]};
  if(url===api+'/git/trees/'+nextTree+'?recursive=1'){
   const result=new Map(initial);for(const [path,source] of written){if(source===null){if(!retainRenameSource)result.delete(path);}else result.set(path,{source,sha:gitSha(source)});}
   return {sha:nextTree,truncated:false,tree:[...result].map(([path,d])=>({path,sha:d.sha,type:'blob',mode:'100644'}))};
  }
  if(url===api+'/git/trees'&&method==='POST'){
   if(failAt==='tree')throw Error('tree failed');
   assert.equal(body.base_tree,tree);for(const d of body.tree)written.set(d.path,d.sha===null?null:d.content);
   return {sha:nextTree};
  }
  if(url===api+'/git/commits'&&method==='POST'){
   if(failAt==='commit')throw Error('commit failed');
   assert.deepEqual(body.parents,[revision]);return {sha:nextCommit,tree:{sha:nextTree},parents:[{sha:revision}]};
  }
  if(url===api+'/git/refs/heads/dev/nav-sandbox-test'&&method==='PATCH'){
   patches++;assert.deepEqual(body,{sha:nextCommit,force:false});
   if(raceAtPatch){head='e'.repeat(40);throw Error('not fast-forward');}
   if(failAt==='patch')throw Error('conflict');
   head=nextCommit;if(patchLoss)throw Error('lost response');return {object:{sha:nextCommit}};
  }
  if(url.startsWith(api+'/contents/')){
   const [path,ref]=url.slice((api+'/contents/').length).split('?ref=');
   const source=ref===revision?initial.get(path)?.source:ref===historical?.revision?prior.get(path)?.source:(failAt==='verify'?'wrong':written.get(path));
   assert.equal(typeof source,'string');
   return {type:'file',encoding:'base64',sha:gitSha(source),content:Buffer.from(alterRead&&ref===revision?source+'!':source).toString('base64')};
  }
  throw Error('Unexpected mocked endpoint '+url);
 };
 return {request,calls,written,get head(){return head;},get patches(){return patches;}};
}
