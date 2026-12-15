// Laboratory only. Keep the trusted receipt separate from received files.
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {isDeepStrictEqual as same} from 'node:util';
import {projectTreeTableForAstro,restoreTreeTableFromAstro} from '../../../scripts/tt05-bridge.mjs';
import {compare,hash,inspect,save,recover} from './modern.mjs';
import {exportModern,alignment} from './windows.mjs';

function verify(value){
 if(!value)throw Error('Invalid modern session');
}

function validate(core,bytes){
 const doc=inspect(core,bytes),{meta,sheets,nodes}=doc;
 verify(sheets.length===1 && meta.dataStructureVersion==='3' && meta.layoutEngineVersion==='5');
 verify(/^[a-f0-9]{64}$/.test(meta.pmdSha256));
 const table=nodes.get(sheets[0].rootTopic.id).tag?.tableId;
 for(const {tag} of nodes.values()){
  verify(tag && tag.tableId===table && tag.sourceHash===meta.pmdSha256);
 }
 return doc;
}

function bridge(core,bytes,sheet){
 const args=[core,bytes,sheet.id,sheet.rootTopic.id];
 const {mdx}=projectTreeTableForAstro(...args);
 verify(Buffer.from(restoreTreeTableFromAstro(...args,mdx).bytes).equals(bytes));
}

// A new session creates new identities. Reopening must use the original bytes.
export function createSession(core,dir,pmd,title,styles){
 const bytes=exportModern(core,pmd,title,styles);
 const doc=validate(core,bytes);
 bridge(core,bytes,doc.sheets[0]);
 save(core,dir,pmd,bytes);
 return openSession(core,dir);
}

export function openSession(core,dir){
 const base=readFileSync(join(dir,'base.xmind'));
 const result=recover(core,dir,base);
 verify(result.state==='exact');
 validate(core,base);
 return {base,source:result.source};
}

// Both inputs are read only. The caller supplies an independent reference.
// Return aggregate evidence, never titles, identities or source text.
export function auditReturn(core,base,incoming){
 const a=validate(core,base),b=inspect(core,incoming);
 const diff=compare(core,base,incoming);
 const counts={native:0,identity:0,title:0,position:0};
 for(const [id,x] of a.nodes){
  const y=b.nodes.get(id);
  if(!y)continue;
  counts.native++;
  if(same(x.tag,y.tag))counts.identity++;
  if(x.n.title===y.n.title)counts.title++;
  if(['sheet','parent','kind','index'].every(k=>x[k]===y[k]))counts.position++;
 }
 const versions=['dataStructureVersion','layoutEngineVersion'].every(k=>a.meta[k]===b.meta[k]);
 const sourceHash=a.meta.pmdSha256===b.meta.pmdSha256;
 const stable=sourceHash && b.sheets.length===1 && b.sheets[0].id===a.sheets[0].id &&
  counts.identity===a.nodes.size && a.nodes.size===b.nodes.size;
 const align=alignment(core,base,incoming);
 verify(b.sheets.length===1);
 bridge(core,base,a.sheets[0]);
 bridge(core,incoming,b.sheets[0]);
 return {baseHash:hash(base),returnHash:hash(incoming),state:diff.state,changes:diff.changes??[],
  before:a.nodes.size,after:b.nodes.size,counts,stable,versions,sourceHash,bridgeExact:true,
  vertical:{requested:align.requested,retained:align.retained,lost:align.lost.length,
   unknown:align.unknown.length},horizontalChanges:align.horizontalChanges.length};
}
