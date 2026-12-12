// Isolated transport/presentation experiment. Never use as production reader.
import assert from 'node:assert/strict';
const provider='org.astroxmind.legislative.v1';
const prefix='ASTROXMIND-LEGISLATIVE-1\n';
const marker='ax-original-marker';
const clone=x=>JSON.parse(JSON.stringify(x));
export function variants(bytes,core,zip){
 const input=core.readNativeXMind(bytes);
 const original=JSON.stringify(input.content);
 const results=[];
 for(const [id,meta,style,literal] of [
  ['A-meta-extension','extension',false,false],
  ['B-style',null,true,false],
  ['C-literal',null,false,true],
  ['D-combined-extension','extension',true,true],
  ['E-combined-archive','archive',true,true]
 ]){
  const doc=core.readNativeXMind(bytes),sheet=doc.sheets[0],stored={};
  for(const [i,t] of sheet.topics.entries()){
   const raw=t.raw,note=raw.notes?.plain?.content;
   assert.ok(note?.startsWith(prefix));
   const semantic=JSON.parse(note.slice(prefix.length));
   const structural=semantic.attributes.numberingOrigin==='original'&&/^\d+[.)]$/.test(t.title)&&sheet.topics.some(x=>x.parentIndex===i);
   const payload={schema:1,semantic,numberRole:structural?'structural':semantic.attributes.numbering==='arabic'?'enumerative':null,notes:clone(raw.notes)};
   if(meta){
    if(meta==='extension')raw.extensions=[...(raw.extensions??[]),{provider,content:payload}];
    else stored[t.id]=payload;
    delete raw.notes;
   }
   if(style)raw.style={...(raw.style??{}),properties:{...(raw.style?.properties??{}),'fo:font-size':i===0?20:18,'fo:font-weight':i===0?'bold':'normal','fo:text-align':'left'}};
   if(literal&&structural){
    assert.ok(raw.markers?.some(m=>m.markerId===marker));
    raw.markers=raw.markers.filter(m=>m.markerId!==marker);
    if(!raw.markers.length)delete raw.markers;
   }
  }
  const files=Object.fromEntries(doc.entries.map(e=>[e.name,e.readBytes()]));
  files['content.json']=zip.strToU8(JSON.stringify(doc.content));
  if(meta==='archive')files['metadata.json']=zip.strToU8(JSON.stringify({...JSON.parse(zip.strFromU8(files['metadata.json'])),astroxmindLegislativeV1:stored}));
  const variant=zip.zipSync(files);
  const reopened=core.readNativeXMind(variant);
  assert.deepEqual(reopened.diagnostics,[]);
  const actual=reopened.sheets[0];
  assert.deepEqual(actual.topics.map(t=>[t.id,t.parentIndex,t.title]),input.sheets[0].topics.map(t=>[t.id,t.parentIndex,t.title]));
  const archiveMeta=JSON.parse(zip.strFromU8(files['metadata.json'])).astroxmindLegislativeV1??{};
  let notes=0,hidden=0,originals=0,editorial=0,breaks=0,visibleMarkers=0;
  // Reverse only the fields deliberately changed, from the reopened transport.
  for(const [i,t] of actual.topics.entries()){
   const raw=t.raw,base=input.sheets[0].topics[i].raw;
   const ext=raw.extensions?.find(e=>e.provider===provider);
   const payload=meta==='extension'?ext?.content:meta==='archive'?archiveMeta[t.id]:null;
   if(meta){
    assert.ok(payload);
    assert.equal(raw.notes,undefined);
    assert.deepEqual(payload.notes,base.notes);
    assert.deepEqual(payload.semantic,JSON.parse(base.notes.plain.content.slice(prefix.length)));
    hidden++;
    // A user note is independent from the payload (synthetic model check).
    const userNote={plain:{content:'Nota del usuario'}};
    raw.notes=userNote;
    assert.equal(raw.notes.plain.content,'Nota del usuario');
    assert.equal(payload.notes.plain.content,base.notes.plain.content);
    raw.notes=clone(payload.notes);
    if(ext){raw.extensions=raw.extensions.filter(e=>e.provider!==provider);if(!raw.extensions.length)delete raw.extensions;}
   }else{assert.deepEqual(raw.notes,base.notes);notes++;}
   const a=JSON.parse(raw.notes.plain.content.slice(prefix.length)).attributes;
   if(a.numberingOrigin==='original'){
    originals++;
    if(literal){assert.equal(raw.markers?.some(m=>m.markerId===marker)??false,false);assert.ok(/^\d+[.)]$/.test(t.title));assert.ok(actual.topics.some(x=>x.parentIndex===i));raw.markers=clone(base.markers);}
    else assert.deepEqual(raw.markers,base.markers);
   }
   visibleMarkers+=literal?0:(base.markers??[]).filter(m=>m.markerId===marker).length;
   if(a.numbering==='arabic')editorial++;
   assert.deepEqual(raw.extensions,base.extensions);
   breaks+=t.title.split('\n').length-1;
   if(style){assert.equal(raw.style.properties['fo:font-size'],i===0?20:18);delete raw.style;}
  }
  assert.deepEqual(reopened.content,input.content);
  assert.deepEqual({originals,editorial,breaks},{originals:2,editorial:16,breaks:20});
  assert.equal(actual.topics.length,26);
  const restoredFiles={...files,'content.json':zip.strToU8(JSON.stringify(reopened.content))};
  if(meta==='archive')restoredFiles['metadata.json']=input.entries.find(e=>e.name==='metadata.json').readBytes();
  const normalized=zip.zipSync(restoredFiles);
  const restored=core.readNativeXMind(normalized);
  assert.equal(JSON.stringify(restored.content),original);
  results.push({id,variant,normalized,metrics:{nodes:26,originals,editorial,breaks,visibleNotes:notes,hiddenMetadata:hidden,visibleOriginalMarkers:visibleMarkers,style:style?[20,18]:null,roundtrip:true}});
 }
 return results;
}
