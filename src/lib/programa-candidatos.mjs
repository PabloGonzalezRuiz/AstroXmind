// DEV-02 supplies candidates only; official programme remains authoritative.
const norm=s=>s.normalize('NFC').replace(/\s+/gu,' ').trim();
export function vincularCandidatos(modelo,versionId,dev){
 if(dev?.schema!==1||!Array.isArray(dev.blocks)||!dev.catalog)throw Error('Catálogo DEV-02 inválido.');
 const version=modelo.versions.find(v=>v.id===versionId);
 if(!version)throw Error('Versión desconocida.');
 const calls=modelo.calls.filter(c=>c.versionId===versionId);
 if(!calls.some(c=>dev.id==='TAI.'+(c.modalidad==='LIBRE'?'LBR':'PI')+'.'+c.year))throw Error('Convocatoria distinta.');
 const topics=modelo.nodes.filter(n=>n.versionId===versionId&&n.kind==='topic');
 const seen=new Set(),links=[],unmatched=[];
 for(const b of dev.blocks)for(const t of b.topics){
  if(seen.has(t.id)||!t.id.startsWith(b.id+'.')||!Array.isArray(t.references))throw Error('Tema candidato inválido.');
  seen.add(t.id);
  const number=t.id.slice(b.id.length+1);
  const matches=topics.filter(n=>n.evidence.some(e=>{
   const f=modelo.fragments.find(f=>f.id===e.fragmentId&&f.versionId===versionId);
   return f?.section==='Bloque '+b.id+' · Tema '+number&&norm(f.text.replace(/^\d+\.\s+/u,''))===norm(t.title);
  }));
  if(matches.length!==1){unmatched.push(t.id);continue;}
  for(const key of new Set(t.references)){
   const d=Object.hasOwn(dev.catalog,key)?dev.catalog[key]:null;
   if(!d||d.source_ref!=='MVP-01:'+key||! /^[a-f0-9]{64}$/.test(d.source_sha256))throw Error('Referencia candidata inválida.');
   links.push({nodeId:matches[0].id,sourceRef:d.source_ref,sourceSha256:d.source_sha256,title:d.title,status:'pending_review'});
  }
 }
 return {versionId,links,unmatched,confirmedCoverage:null};
}
