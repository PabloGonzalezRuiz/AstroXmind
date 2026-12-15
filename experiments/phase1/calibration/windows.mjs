import {isDeepStrictEqual as same} from 'node:util';
import {generate,variant,hash,inspect,inspectCopies,compare} from './modern.mjs';

export function exportModern(core,pmd,title,styles){
 const bytes=variant(core,generate(core,pmd,title,styles),'DL');
 const {entries,sheets,nodes}=inspect(core,bytes);
 for(const {n,tag} of nodes.values()){
  if(n.style?.properties?.['fo:vertical-align']==='top')tag.verticalAlign='top';
 }
 entries['content.json']=core.strToU8(JSON.stringify(sheets));
 return core.zipSync(entries);
}

// Compare a trusted generated document with one native save. No change of text.
export function alignment(core,base,incoming){
 const a=inspect(core,base),b=inspectCopies(core,incoming);
 const result={requested:0,retained:0,lost:[],unknown:[],horizontalChanges:[]};
 for(const [id,x] of a.nodes){
  const before=x.n.style?.properties;
  if(before?.["fo:vertical-align"]!=="top"&&x.tag?.verticalAlign!=="top")continue;
  result.requested++;
  const y=b.nodes.get(id);
  if(!x.tag||!same(x.tag,y?.tag)||x.sheet!==y.sheet){result.unknown.push(id);continue;}
  const after=y.n.style?.properties;
  if(after?.['fo:vertical-align']==='top')result.retained++;
  else result.lost.push(id);
  if(after?.['fo:text-align']!==before['fo:text-align'])result.horizontalChanges.push(id);
 }
 return result;
}

// Isolated probes for native rendering. No padding with spaces or line breaks.
export function verticalProbe(core,base,key){
 const {entries,sheets,nodes,meta}=inspect(core,base);
 if(!['vertical-align','text-vertical-align','fo:text-vertical-align'].includes(key)||
    meta.creator?.name!=='AstroXmind')throw Error('Unsupported probe');
 for(const {n,tag} of nodes.values()){
  const p=n.style?.properties;
  if(!tag||p?.['fo:vertical-align']!=='top'||Object.hasOwn(p,key))throw Error('Missing control');
  delete p['fo:vertical-align'];
  p[key]='top';
 }
 entries['content.json']=core.strToU8(JSON.stringify(sheets));
 return core.zipSync(entries);
}

const position=x=>[x.sheet,x.parent,x.kind,x.index];
const check=(condition,reason)=>{if(!condition)throw Error(reason);};

// A proposal only. The current snapshot is supplied explicitly, never read from production.
export function reviewWindows(core,{base,current,incoming,source=base,mode}){
 const a=inspect(core,base),b=inspectCopies(core,incoming),c=inspect(core,current);
 const origin=inspect(core,source);
 const conflicts=[],changes=[],copies=[],absent=[],unknown=[];
 const byAppearance=new Map(),used=new Set();
 const root=a.sheets[0].rootTopic.id;
 check([a,b,c,origin].every(d=>d.sheets.length===1),'Single sheet required');
 check([b,c].every(d=>d.sheets[0].id===a.sheets[0].id&&d.sheets[0].rootTopic.id===root&&
  d.meta.pmdSha256===a.meta.pmdSha256),'Wrong base');
 for(const doc of [a,origin]){
  const table=doc.nodes.get(doc.sheets[0].rootTopic.id).tag?.tableId;
  check(/^[a-f0-9]{64}$/.test(doc.meta.pmdSha256),'Missing source digest');
  for(const [id,x] of doc.nodes){
   check(x.tag&&x.tag.tableId===table&&x.tag.sourceHash===doc.meta.pmdSha256,'Untrusted provenance');
   const key=x.tag.appearanceId,prior=byAppearance.get(key);
   check(!prior||(prior.n.id===id&&same(prior.tag,x.tag)&&prior.sheet===x.sheet),'Ambiguous origin');
   byAppearance.set(key,x);
  }
 }
 for(const d of [a,b,c,origin])for(const x of d.nodes.values()){
  if(x.tag){used.add(x.tag.appearanceId);used.add(x.tag.knowledgeId);}
 }
 for(const [id,x] of a.nodes){
  const y=b.nodes.get(id),z=c.nodes.get(id);
  if(!y)absent.push(id);
  if(!y||!z||!same(x.tag,y.tag)||!same(x.tag,z.tag)){
   conflicts.push({id,field:'identity'});continue;
  }
  for(const [field,get] of [['position',position],['title',t=>t.n.title],['notes',t=>t.n.notes],['labels',t=>t.n.labels]]){
   const old=get(x),next=get(y),now=get(z);
   if(same(old,next)||same(now,next))continue;
   (same(old,now)?changes:conflicts).push({id,field});
  }
 }
 const reserve=(kind,id)=>{
  const key=hash(JSON.stringify(['01H',kind,a.sheets[0].id,root,id]));
  check(!used.has(key),'Reservation collision');
  used.add(key);
  return key;
 };
 const forks=new Map();
 for(const [id,y] of b.nodes){
  if(a.nodes.has(id))continue;
  const x=byAppearance.get(y.tag?.appearanceId);
  if(!x){unknown.push(id);continue;}
  if(!same(x.tag,y.tag)||origin.nodes.has(id)||c.nodes.has(id)||!['REUSE','FORK'].includes(mode)){
   conflicts.push({id,field:'copy'});continue;
  }
  const old=x.tag.knowledgeId;
  if(mode==='FORK'&&!forks.has(old))forks.set(old,reserve('knowledge',old));
  const next={...x.tag,appearanceId:reserve('appearance',id),knowledgeId:forks.get(old)??old};
  const destination=a.nodes.get(root).tag.tableId;
  if(next.tableId!==destination){
   next.originTableId=next.tableId;
   next.tableId=destination;
  }
  copies.push({id,from:x.n.id,previous:x.tag.appearanceId,next,titleChanged:x.n.title!==y.n.title});
 }
 const report={state:'review',mode,changes,conflicts,copies,absent,unknown,
  currentChanged:hash(current)!==hash(base),inputHash:hash(incoming)};
 if(!copies.length||conflicts.length||unknown.length||report.currentChanged)return report;
 // Native IDs and reference endpoints remain intact. Only the copied extension changes.
 for(const {id,next} of copies)Object.assign(b.nodes.get(id).tag,next);
 const entries=Object.fromEntries(Object.entries(b.entries).filter(([k])=>!k.endsWith('/')));
 entries['content.json']=core.strToU8(JSON.stringify(b.sheets));
 const preview=core.zipSync(entries),verified=inspect(core,preview);
 check(same(verified.sheets,b.sheets),'Content drift');
 for(const [name,data] of Object.entries(entries))
  check(Buffer.from(data).equals(Buffer.from(verified.entries[name])),'Entry drift');
 return {...report,preview,diff:compare(core,base,preview)};
}

// Reapply recorded intent only on a separate laboratory export, never in the input.
export function restoreAlignment(core,base,incoming){
 const {entries,nodes,sheets,meta}=inspect(core,incoming);
 if(meta.pmdSha256!==inspect(core,base).meta.pmdSha256)throw Error("Wrong base");
 const {lost,unknown}=alignment(core,base,incoming);
 if(unknown.length)throw Error('Unresolved identity');
 for(const id of lost){
  const properties=nodes.get(id).n.style?.properties;
  if(!properties||Object.hasOwn(properties,'fo:vertical-align'))throw Error('Conflicting style');
  properties['fo:vertical-align']='top';
 }
 if(!lost.length)return incoming;
 entries['content.json']=core.strToU8(JSON.stringify(sheets));
 return core.zipSync(Object.fromEntries(Object.entries(entries).filter(([k])=>!k.endsWith('/'))));
}
