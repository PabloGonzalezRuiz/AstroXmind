import {documentSnapshot,planDocumentTransaction} from './document-transaction.mjs';
import {maxImportDocuments,sealImportRecord,splitImportMarkdown,makeOriginal} from './document-import-format.mjs';

// Each position is an insertion index in the destination's current visible
// children plus previous insertions in this batch. The final candidate is
// reviewed, not written. New branches may be selected before IDs exist.
export async function planDocumentImport(snapshot,items,{created}={}){
 const base=documentSnapshot(snapshot);
 if(!Array.isArray(items)||!items.length||items.length>maxImportDocuments)throw Error('Importación: selecciona entre 1 y '+maxImportDocuments+' documentos o ramas.');
 if(importOriginalBytes(items)>4*1024*1024)throw Error('Importación: máximo de 4 MiB de originales por lote.');
 const aliases=new Set(),groups=new Map(),changes=[];
 for(const item of items){
  if(!/^@[A-Za-z0-9_-]+$/.test(item.tempId)||aliases.has(item.tempId))throw Error('Importación: alias inválido o duplicado.');
  aliases.add(item.tempId);
 }
 for(const item of items){
  if(!base.index.nodes[item.parent]&&!aliases.has(item.parent))throw Error('Importación: destino no disponible.');
  if(base.entries.some(e=>e.draft&&e.navigation.parent===item.parent))throw Error('Importación: destino con borradores; orden no verificable.');
  if(!groups.has(item.parent))groups.set(item.parent,[...(base.index.nodes[item.parent]?.children??[])]);
  const children=groups.get(item.parent);
  const position=item.position===null?children.length:item.position;
  if(!Number.isSafeInteger(position)||position<0||position>children.length)throw Error('Importación: posición fuera del destino.');
  children.splice(position,0,item.tempId);
  const imported=item.original?await sealImportRecord({original:item.original,method:item.method,blocks:item.blocks,warning:item.warning,created}):null;
  changes.push({tempId:item.tempId,parent:item.parent,order:0,create:{title:item.title,created,...(imported?{imported}:{})}});
 }
 const byAlias=new Map(changes.map(c=>[c.tempId,c]));
 for(const [parent,children] of groups){
  // If all former sibling ranks are strictly increasing and there is room,
  // keep their order metadata. Otherwise the review lists renumbering.
  let previous=-1,canKeep=true;
  const planned=new Map();
  for(let i=0;i<children.length;i++){
   const id=children[i],old=base.index.nodes[id];
   if(old){if(old.order===null||old.order<=previous){canKeep=false;break;}previous=old.order;continue;}
   const next=children.slice(i+1).map(k=>base.index.nodes[k]).find(Boolean);
   const order=previous+1;
   if(next&&(next.order===null||order>=next.order)){canKeep=false;break;}
   if(!Number.isSafeInteger(order)){canKeep=false;break;}
   previous=order;planned.set(id,order);
  }
  children.forEach((id,i)=>{
   const old=base.index.nodes[id];
   if(old){if(!canKeep&&old.order!==(i+1)*10)changes.push({id,parent,order:(i+1)*10});}
   else byAlias.get(id).order=canKeep?planned.get(id):(i+1)*10;
  });
 }
 // The same domain planner protects source authorities, hidden drafts,
 // aliases, references and all existing/new paths for every entry point.
 return {changes,plan:planDocumentTransaction(snapshot,changes)};
}

 // Optional split of an unedited extraction. Each derived receipt retains
 // the exact original; the existing batch size gate counts every copy.
 export function splitDocumentDraft(item,allocate){
  if(!item.original||!['markdown','text'].includes(item.method))throw Error('División: solo Markdown o TXT extraído.');
  const source=item.blocks.map(b=>b.markdown).join('');
  if(item.initialBlocks&&JSON.stringify(item.blocks)!==JSON.stringify(item.initialBlocks))throw Error('División: realiza la división antes de editar los bloques.');
  const {headings}=splitImportMarkdown(source);
  if(headings.length<2)throw Error('División: se necesitan al menos dos encabezados.');
  if(headings.length>maxImportDocuments)throw Error('División: demasiados encabezados para un lote.');
  const ids=headings.map((h,i)=>i===0?item.tempId:allocate());
  return headings.map((h,i)=>{
   const text=source.slice(i===0?0:h.start,headings[i+1]?.start??source.length);
   const blocks=splitImportMarkdown(text).blocks;
   const title=i===0?item.title:h.title.replace(/^#{1,6}\s+/,'').split(/\r?\n/)[0].trim();
   return {...item,title,tempId:ids[i],parent:i===0?item.parent:h.parent===null?item.tempId:ids[h.parent],position:i===0?item.position:null,headings:[],blocks,initialBlocks:blocks.map(b=>({...b})),warning:'División revisable; cada derivado conserva el original completo.'};
  });
 }

// Count exact original payloads once per batch, including filename metadata.
export function importOriginalBytes(items){
 const unique=new Map();for(const {original} of items)if(original)unique.set(JSON.stringify(original),original.bytes);
 return [...unique.values()].reduce((sum,n)=>sum+n,0);
}

 // MVP-01 adapter: exact fragment coverage, parent-first tree, no persistent IDs.
 export async function adaptMvpCorpus({source,output,fragments,name,bytes,parent,namespace,title}){
  const fail=()=>{throw Error('MVP-01: corpus o jerarquía inválidos.');};
  if(typeof source!=='string'||!Array.isArray(fragments)||!Array.isArray(output?.nodes)||!/^[-A-Za-z0-9_]+$/.test(namespace)||!title)fail();
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(source))),b=>b.toString(16).padStart(2,'0')).join('');
  if(hash!==output.source_sha256)fail();
  const map=new Map(),used=new Set(),nodes=new Map(),items=[];
  let offset=0;
  // Python offsets count Unicode code points, not UTF-16 code units.
  for(const f of fragments){
   if(map.has(f.id)||typeof f.text!=='string'||f.start!==offset||f.end!==offset+Array.from(f.text).length)fail();
   offset=f.end;map.set(f.id,f.text);
  }
  if(fragments.map(f=>f.text).join('')!==source)fail();
  const original=await makeOriginal(name,bytes);
  for(const [i,n] of output.nodes.entries()){
   if(nodes.has(n.id)||!Array.isArray(n.fragments)||(i===0?n.parent!==null:!nodes.has(n.parent)))fail();
   const tempId='@'+namespace+'-'+i;
   const text=n.fragments.map(id=>{if(!map.has(id)||used.has(id))fail();used.add(id);return map.get(id);}).join('');
   nodes.set(n.id,tempId);
   items.push({tempId,parent:i===0?parent:nodes.get(n.parent),position:null,title:i===0?title:n.title,original,method:text.trim()?'pdf-text':'manual',warning:'MVP-01: Markdown preprocesado; revisar procedencia y jerarquía.',blocks:splitImportMarkdown(text).blocks});
  }
  if(used.size!==map.size||!items.length||items.length>maxImportDocuments)fail();
  return items;
 }
