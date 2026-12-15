// Local experiment only. Never write into a received archive.
import {createHash,randomUUID} from 'node:crypto';
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {join} from 'node:path';
import {isDeepStrictEqual as same} from 'node:util';
import {inventory,diagnosticInventory} from './zip-inventory.mjs';
import {exportSemanticTreeTable} from '../../../src/lib/semantic-lab-xmind.mjs';
import {orderedCells} from '../../../src/lib/xmind-cells.mjs';
import {semanticLabRows} from '../../../src/lib/semantic-lab.mjs';

export const hash=b=>createHash('sha256').update(b).digest('hex');
const provider='org.astroxmind.lab.identity';
const requireValid=value=>{if(!value)throw Error('Ambiguous input');};
const id=x=>typeof x==='string' && x.trim().length>0;
const identity=n=>n.extensions?.find(e=>e.provider===provider)?.content;

// JSON.parse validates syntax but otherwise silently drops duplicate keys.
function json(bytes){
 const text=new TextDecoder('utf-8',{fatal:true}).decode(bytes);
 const value=JSON.parse(text),stack=[];
 for(const [token] of text.matchAll(/"(?:[^"\\]|\\.)*"\s*:?|[{}]/g)){
  if(token==='{')stack.push(new Set());
  else if(token==='}')stack.pop();
  else if(token.endsWith(':')){
   const key=JSON.parse(token.slice(0,-1)),keys=stack.at(-1);
   requireValid(!keys.has(key));
   keys.add(key);
  }
 }
 return value;
}

export const inspect=(core,bytes)=>parseDocument(core,bytes,false);
// Diagnostic only. Never use to restore a source or accept a document.
export const inspectCopies=(core,bytes)=>parseDocument(core,bytes,true);
function parseDocument(core,bytes,allowCopies){
 const files=diagnosticInventory(bytes);
 const doc=core.readNativeXMind(bytes);
 const entries=Object.fromEntries(doc.entries.map(e=>[e.name,e.readBytes()]));
 const manifest=json(entries['manifest.json'])['file-entries'];
 const meta=json(entries['metadata.json']), sheets=json(entries['content.json']);
 requireValid(meta && typeof meta==='object' && !Array.isArray(meta) &&
  manifest && typeof manifest==='object' && !Array.isArray(manifest) &&
  Object.hasOwn(manifest,'content.json') && Object.keys(manifest).every(k=>Object.hasOwn(entries,k)));
 requireValid(Array.isArray(sheets) && sheets.length);
 const ids=new Set(),instances=new Set(),nodes=new Map();
 function reserve(key){requireValid(id(key)&&!ids.has(key));ids.add(key);}
 for(const s of sheets){
  reserve(s.id);
  const local=new Set();
  function visit(n,parent,kind,index){
   reserve(n.id);
   local.add(n.id);
   const tag=identity(n);
   if(n.extensions){
    const count=n.extensions.filter(e=>e.provider===provider).length;
    requireValid(count===0 || (count===1 && tag && typeof tag==='object'));
   }
   if(tag!==undefined){
    requireValid([tag.tableId,tag.knowledgeId,tag.appearanceId].every(id)&&(allowCopies||!instances.has(tag.appearanceId)));
    instances.add(tag.appearanceId);
   }
   nodes.set(n.id,{n,parent,kind,index,sheet:s.id,tag});
   for(const [k,list] of Object.entries(n.children??{})){
    requireValid(Array.isArray(list));
    list.forEach((child,i)=>visit(child,n.id,k,i));
   }
  }
  visit(s.rootTopic,null,'root',0);
  for(const r of s.relationships??[]){
   reserve(r.id);
   requireValid(local.has(r.end1Id)&&local.has(r.end2Id));
  }
 }
 if(Object.hasOwn(meta,'activeSheetId'))requireValid(sheets.some(s=>s.id===meta.activeSheetId));
 return {files,entries,sheets,meta,manifest,nodes};
}

export function generate(core,pmd,title,styles=new Map()){
 const bytes=exportSemanticTreeTable(core,pmd,title,undefined,styles,hash(pmd));
 const {entries,sheets,nodes}=inspect(core,bytes);
 const cells=orderedCells(semanticLabRows(pmd));
 requireValid(cells.length===nodes.size && cells[0].role==='heading');
 const tableId=randomUUID();
 let i=0;
 for(const {n} of nodes.values()){
  const c=cells[i++];
  (n.extensions??=[]).push({provider,content:{tableId,knowledgeId:randomUUID(),
   appearanceId:randomUUID(),role:c.role,readable:c.readable,origin:c.numberingOrigin,
   label:c.numberLabel,sourceHash:hash(pmd)}});
 }
 entries['content.json']=core.strToU8(JSON.stringify(sheets));
 return core.zipSync(entries);
}

// Factorial controls. Only freshly generated, unversioned lab archives.
export function variant(core,base,mode){
 const {entries,meta,nodes}=inspect(core,base);
 requireValid(meta.creator?.name==='AstroXmind' && [...nodes.values()].every(t=>t.tag)
  && !('dataStructureVersion' in meta || 'layoutEngineVersion' in meta));
 requireValid(['D','L','DL'].includes(mode));
 if(mode.includes('D'))meta.dataStructureVersion='3';
 if(mode.includes('L'))meta.layoutEngineVersion='5';
 entries['metadata.json']=core.strToU8(JSON.stringify(meta));
 return core.zipSync(entries);
}

function fields(a,b,groups,out){
 const rest=(x)=>Object.fromEntries(Object.entries(x).filter(([k])=>!Object.hasOwn(groups,k)));
 for(const [k,group] of Object.entries(groups)){
  if(!same(a[k],b[k]) && group)out.add(group);
  if(Object.hasOwn(a,k)&&!Object.hasOwn(b,k))out.add('loss');
 }
 if(!same(rest(a),rest(b)))out.add('opaque');
 if(Object.keys(rest(a)).some(k=>!Object.hasOwn(b,k)))out.add('loss');
}

export function compare(core,base,incoming){
 const changes=new Set(),added=[],missing=[];
 try{
  const a=inspect(core,base),b=inspect(core,incoming);
  if(hash(base)===hash(incoming))return {state:'exact'};
  if(same(a.files,b.files)){
   inventory(base);inventory(incoming);
   return {state:'repacked'};
  }
  fields(a.meta,b.meta,{creator:'version',modifier:'version',layoutEngineVersion:'version',
   dataStructureVersion:'version',activeSheetId:'technical',pmdSha256:'identity'},changes);
  if(!same(a.manifest,b.manifest))changes.add('manifest');
  if(!same(a.sheets.map(s=>s.id),b.sheets.map(s=>s.id)))changes.add('identity');
  for(const s of a.sheets){
   const t=b.sheets.find(x=>x.id===s.id);
   if(!t){changes.add('loss');continue;}
   fields(s,t,{rootTopic:null,revisionId:'technical',title:'content',theme:'visual',
    relationships:'references',customMarkerGroups:'markers'},changes);
  }
  for(const [key,x] of a.nodes){
   const y=b.nodes.get(key);
   if(!y){missing.push(key);changes.add('loss');changes.add('structure');continue;}
   if(['parent','sheet','kind','index'].some(k=>x[k]!==y[k]))changes.add('structure');
   if(!same(x.tag,y.tag))changes.add('identity');
   if(x.tag&&!y.tag)changes.add('loss');
   if(x.n.extensions?.some(e=>!y.n.extensions?.some(f=>f.provider===e.provider)))changes.add('loss');
   fields(x.n,y.n,{children:null,title:'content',notes:'content',labels:'content',
    markers:'markers',extensions:'extensions',style:'visual',structureClass:'structure'},changes);
  }
  for(const key of b.nodes.keys())if(!a.nodes.has(key)){added.push(key);changes.add('structure');}
  if(added.length&&missing.length)changes.add('identity');
  const files=new Map(b.files.map(([name,,sha])=>[name,sha]));
  for(const [name,,sha] of a.files){
   if(!files.has(name))changes.add('loss');
   if(files.get(name)!==sha && !['content.json','metadata.json','manifest.json'].includes(name))changes.add('resources');
   files.delete(name);
  }
  if(files.size)changes.add('resources');
  if(!changes.size)changes.add('serialization');
  return {state:'review',changes:[...changes],added,missing};
 }catch{return {state:'review',changes:['ambiguous']};}
}

// Create once, in a trusted directory. Incomplete writes have no valid receipt.
export function save(core,dir,source,archive){
 const files=inventory(archive),sourceHash=hash(source);
 requireValid(inspect(core,archive).meta.pmdSha256===sourceHash);
 mkdirSync(dir,{mode:0o700});
 for(const [name,data] of Object.entries({'source.pmd':source,'base.xmind':archive,
  'receipt.json':JSON.stringify({sourceHash,archiveHash:hash(archive),files})})){
  writeFileSync(join(dir,name),data,{flag:'wx',mode:0o600});
 }
}
export function recover(core,dir,incoming){
 try{
  const read=name=>readFileSync(join(dir,name));
  const r=json(read('receipt.json')),source=read('source.pmd'),base=read('base.xmind');
  requireValid(hash(source)===r.sourceHash&&hash(base)===r.archiveHash&&same(inventory(base),r.files));
  requireValid(inspect(core,base).meta.pmdSha256===r.sourceHash);
  const result=compare(core,base,incoming);
  if(['exact','repacked'].includes(result.state))return {...result,source};
  return result;
 }catch{return {state:'unavailable'};}
}

// Narrow, in-memory REUSE rehearsal for synthetic attached trees only.
// Never persist the plan. Refuse unhandled dependencies instead of guessing.
export function planCopy(from,to,rootId,targetId){
 const source=from.nodes.get(rootId),dest=to.nodes.get(targetId);
 requireValid(source&&dest);
 const mapping=new Map(),tableId=dest.tag?.tableId??randomUUID();
 function copy(n){
  requireValid(Object.keys(n).every(k=>['id','title','titleUnedited','children','structureClass','extensions','style'].includes(k)));
  requireValid(Object.keys(n.children??{}).every(k=>k==='attached'));
  if('titleUnedited' in n)requireValid(typeof n.titleUnedited==='boolean');
  const clone=structuredClone(n),tag=identity(clone);
  requireValid(!clone.extensions?.some(e=>![provider,'org.xmind.ui.numbering','org.astroxmind.pmd.numbering'].includes(e.provider)));
  clone.id=randomUUID();
  mapping.set(n.id,clone.id);
  if(clone.style)clone.style.id=randomUUID();
  if(tag){
   tag.originTableId=tag.tableId;
   tag.tableId=tableId;
   tag.appearanceId=randomUUID();
  }
  if(n.children)clone.children.attached=n.children.attached.map(copy);
  return clone;
 }
 const branch=copy(source.n),relationships=[],omitted=[];
 for(const rel of from.sheets.find(s=>s.id===source.sheet).relationships??[]){
  const a=mapping.get(rel.end1Id),b=mapping.get(rel.end2Id);
  if(a&&b){
   requireValid(Object.keys(rel).every(k=>['id','end1Id','end2Id','title'].includes(k)));
   relationships.push({...rel,id:randomUUID(),end1Id:a,end2Id:b});
  }else if(a||b)omitted.push(rel.id);
 }
 return {branch,mapping,relationships,omitted,requiresReview:true};
}
