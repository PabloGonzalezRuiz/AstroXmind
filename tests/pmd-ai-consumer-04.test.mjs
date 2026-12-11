import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,readFileSync,rmSync,mkdirSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {parse as parseHtml} from 'node-html-parser';
import {tt05CoreCommit} from '../src/lib/tt05-core-pin.mjs';
import {inspectProposal} from '../src/lib/semantic-batch-review.mjs';
import {renderLab} from '../src/lib/semantic-lab.mjs';
import {readCompact,toDocument} from '../experiments/pmd-ai-consumer-03/bridge.mjs';
import {createNative,recoverNative} from '../experiments/pmd-ai-consumer-04/native-bridge.mjs';
const hash=s=>createHash('sha256').update(s).digest('hex');
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
const plan=(pmd,source,title)=>JSON.parse(parseHtml(renderLab(pmd,source,{profile:'compact-legislative-root-01',title}).html).querySelector('astro-xmind-tree-table').getAttribute('data-tree-reading-plan'));
test('PMD-AI-CONSUMER-04 native synthetic archive roundtrip',async()=>{
 const dir=mkdtempSync(join(tmpdir(),'ax-native-'));
 const run=(cmd,args)=>execFileSync(cmd,args,{cwd:dir,encoding:'utf8',timeout:240000});
 try{
  assert.equal(tt05CoreCommit,'da322a39c85a583df1020c8d2f07d68e88767965');
  run('git',['init','-q']);run('git',['fetch','--depth=1','https://github.com/PabloGonzalezRuiz/xmind-md-ts.git',tt05CoreCommit]);run('git',['checkout','--detach','FETCH_HEAD']);
  assert.equal(run('git',['rev-parse','HEAD']).trim(),tt05CoreCommit);
  run('npm',['ci','--ignore-scripts','--no-audit','--no-fund']);run('npm',['run','build']);
  const core=await import(pathToFileURL(join(dir,'dist/src/core-api.js')).href);
  const zip=await import(pathToFileURL(join(dir,'node_modules/fflate/esm/index.mjs')).href);
  const a40=read('../src/lib/fixtures/pmd-editor-art40.json'),a13=read('../experiments/pmd-ai-consumer-02/art13-frozen.json');
  assert.equal(hash(a40.pmd),'4a9062b776bdca0bf545186aaeffe9dcbd4fb6b994a9c38096f87ff43855730a');
  assert.equal(hash(a40.pmd+'\n'),'8d13ae5f3673dc93f0cf41b3b6504f47809c06c85acdcc50e433795b095bcf10');
  console.log('PMDAICONSUMER04_LF '+JSON.stringify({before:hash(a40.pmd),after:hash(a40.pmd+'\n'),bytes:Buffer.byteLength(a40.pmd),delta:1}));
  assert.equal(hash(a40.source),'25968183a0c7ccd7c0ff06b643b45d8add81b2cc3c88da8b3f6fee53c56c391f');
  assert.equal(hash(a13.source),a13.sourceHash);for(const c of a13.cases)assert.equal(hash(c.pmd),c.sha);
  let sample,physical;
  for(const [id,title,source,pmd] of [['Art40','Artículo 40',a40.source,a40.pmd],...a13.cases.map(c=>['Art13-'+c.id,'Artículo 13',a13.source,c.pmd])]){
   const context='consumer04:'+id+':rev1',nodes=readCompact(pmd,context);
   const document=toDocument(nodes,context),parsed=core.parsePmdConvergent(document,'maps/'+id+'.pmd.md');
   const bytes=createNative(parsed.candidate,context,core,zip);
   const out=recoverNative(bytes,context,core);
   assert.deepEqual(readCompact(out.compact,context),nodes);
   assert.deepEqual(plan(out.compact,source,title),plan(pmd,source,title));
   assert.equal(toDocument(readCompact(out.compact,context),context),document);
   assert.deepEqual(out.doc.sheets[0].topics.map(t=>[t.id,t.parentIndex===null?null:out.doc.sheets[0].topics[t.parentIndex].id]),nodes.map(n=>[n.id,n.parent]));
   assert.equal(out.doc.sheets[0].topics.length,nodes.length);
   for(const input of [pmd,out.compact]){const v=await inspectProposal(source,input,{title,profile:'compact-legislative-root-01'});for(const k of ['structure','header','faithful','numbering'])assert.equal(v[k],true,id+':'+k);}
   const expectedBr=nodes.reduce((n,x)=>n+x.fragments.length-1,0);
   assert.equal(out.doc.sheets[0].topics.reduce((n,t)=>n+t.title.split('\n').length-1,0),expectedBr);
   const original=nodes.filter(n=>n.attributes.numberingOrigin==='original').length,desc=nodes.filter(n=>n.attributes.role==='descriptor').length;
   assert.equal(out.projection.topics.filter(n=>n.original).length,original);
   assert.equal(out.projection.topics.filter(n=>n.descriptive).length,desc);
   console.log('PMDAICONSUMER04_NATIVE '+JSON.stringify({id,nodes:nodes.length,archiveHash:hash(bytes),bytes:bytes.length,entries:out.doc.entries.map(e=>({name:e.name,sha:e.sha256})),original,desc,editorial:out.projection.topics.filter(n=>n.numbering).length,br:expectedBr,treeEqual:true,ecoEqual:true,legal:true,documentEqual:true,byteEqual:out.compact===pmd,readerDiagnostics:out.doc.diagnostics,projectionDiagnostics:out.projection.diagnostics}));
   if(id==='Art40'){sample={bytes,context};physical={bytes,manifest:{schema:1,profile:'PMD-AI-CONSUMER-04',context,pin:tt05CoreCommit,sourceHash:hash(source),compactHash:hash(pmd),recoveredHash:hash(out.compact),archiveHash:hash(bytes),nodes:nodes.length,original,editorial:out.projection.topics.filter(n=>n.numbering).length,br:expectedBr,diagnostics:out.projection.diagnostics,topics:out.doc.sheets[0].topics.map(t=>({id:t.id,title:t.title,parent:t.parentIndex===null?null:out.doc.sheets[0].topics[t.parentIndex].id}))}};}
  }
  for(const [id,mutate] of [
   ['title',d=>{d.sheets[0].topics[1].raw.title+=' alterado'}],
   ['missing-note',d=>{delete d.sheets[0].topics[1].raw.notes}],
   ['marker',d=>{delete d.sheets[0].topics[1].raw.markers}],
   ['tree-structure',d=>{delete d.sheets[0].topics[0].raw.structureClass}],
   ['numbering',d=>{const t=d.sheets[0].topics.find(t=>t.raw.extensions?.some(e=>e.provider==='org.xmind.ui.numbering'));delete t.raw.extensions}],
   ['order',d=>{d.sheets[0].topics[0].raw.children.attached.reverse()}]
  ]){
   const d=core.readNativeXMind(sample.bytes),files=Object.fromEntries(d.entries.map(e=>[e.name,e.readBytes()]));
   mutate(d);files['content.json']=zip.strToU8(JSON.stringify(d.content));
   assert.throws(()=>recoverNative(zip.zipSync(files),sample.context,core));
   console.log('PMDAICONSUMER04_NEGATIVE '+JSON.stringify({id,rejected:true}));
  }
  if(process.env.AX_NATIVE_PHYSICAL_DIR){
   const target=process.env.AX_NATIVE_PHYSICAL_DIR;
   mkdirSync(target,{recursive:true});
   writeFileSync(join(target,'Art40.xmind'),physical.bytes,{flag:'wx'});
   writeFileSync(join(target,'manifest.json'),JSON.stringify(physical.manifest,null,2)+'\n',{flag:'wx'});
   console.log('PMDAICONSUMER04_PHYSICAL '+JSON.stringify({archiveHash:physical.manifest.archiveHash,files:['Art40.xmind','manifest.json']}));
  }
 }finally{rmSync(dir,{recursive:true,force:true});}
});
