import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync,spawn} from 'node:child_process';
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

import {micromark} from 'micromark';
import {gfm,gfmHtml} from 'micromark-extension-gfm';
import {treeBreakMarkdown} from '../src/lib/tree-break-markdown.mjs';
import {buildTreeTableRows,treeReadingSegments} from '../examples/astro-component-lab/src/components/tree-table-model.ts';
import {createNative,recoverNative} from '../experiments/pmd-ai-consumer-04/native-bridge.mjs';
import {variants} from '../experiments/xm-native-presentation-01/variants.mjs';
const hash=s=>createHash('sha256').update(s).digest('hex');
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),'utf8'));
const plan=(pmd,source,title)=>JSON.parse(parseHtml(renderLab(pmd,source,{profile:'compact-legislative-root-01',title}).html).querySelector('astro-xmind-tree-table').getAttribute('data-tree-reading-plan'));
test('PMD-AI-NUM-LITERAL-04 Chromium integration',{timeout:240000},async()=>{
 assert.ok(process.env.AX_PLAYWRIGHT,'Playwright required');
 const {chromium}=await import(pathToFileURL(process.env.AX_PLAYWRIGHT).href);
 const dir=mkdtempSync(join(tmpdir(),'ax-native-'));
 const run=(cmd,args)=>execFileSync(cmd,args,{cwd:dir,encoding:'utf8',timeout:240000});
 try{
  assert.equal(tt05CoreCommit,'da322a39c85a583df1020c8d2f07d68e88767965');
  run('git',['init','-q']);run('git',['fetch','--depth=1','https://github.com/PabloGonzalezRuiz/xmind-md-ts.git',tt05CoreCommit]);run('git',['checkout','--detach','FETCH_HEAD']);
  assert.equal(run('git',['rev-parse','HEAD']).trim(),tt05CoreCommit);
  run('npm',['ci','--ignore-scripts','--no-audit','--no-fund']);run('npm',['run','build']);
  const core=await import(pathToFileURL(join(dir,'dist/src/core-api.js')).href);
  const zip=await import(pathToFileURL(join(dir,'node_modules/fflate/esm/index.mjs')).href);
  // Load baseline in this process, then compile patched checkout in a different directory
  // to avoid module cache reuse.
  const patchedDir=mkdtempSync(join(tmpdir(),'ax-num-literal-'));
  try{
  const revision='fe49038168a259ac50197ea6b0cba40c20b5ddc3';
  const next=(cmd,args)=>execFileSync(cmd,args,{cwd:patchedDir,encoding:'utf8',timeout:240000});
  next('git',['init','-q']);next('git',['fetch','--depth=1','https://github.com/PabloGonzalezRuiz/xmind-md-ts.git',revision]);next('git',['checkout','--detach','FETCH_HEAD']);
  assert.equal(next('git',['rev-parse','HEAD']).trim(),revision);
  next('npm',['ci','--ignore-scripts','--no-audit','--no-fund']);next('npm',['run','build']);
  const patched=await import(pathToFileURL(join(patchedDir,'dist/src/core-api.js')).href);
  assert.equal(patched.coreApiVersion,'0.2.0');
  const bridgeZip=await import(pathToFileURL(join(patchedDir,'node_modules/fflate/esm/index.mjs')).href);
  // Reuse the production bundler's exact static options, changing only checkout and output path.
  const prepare=readFileSync(new URL('../scripts/prepare-tt05-core.mjs',import.meta.url),'utf8');
  const match=prepare.match(/stdin:\{contents:'([^']+)',resolveDir:repo\}/);
  assert.ok(match,'production browser bridge entry not found');
  const {build}=await import(pathToFileURL(join(patchedDir,'node_modules/esbuild/lib/main.js')).href);
  const target=join(patchedDir,'experimental-browser.mjs');
  const bundle=await build({absWorkingDir:patchedDir,stdin:{contents:match[1],resolveDir:patchedDir},outfile:target,bundle:true,format:'esm',platform:'browser',target:'es2022',minify:true,legalComments:'linked',metafile:true});
  const browser=await import(pathToFileURL(target).href);
  const server=spawn('node',['node_modules/astro/astro.js','preview','--host','127.0.0.1','--port','4334'],{stdio:'ignore'});
  let chrome;
  try{
   let ready=false;
   for(let i=0;i<80;i++){try{if((await fetch('http://127.0.0.1:4334/AstroXmind/')).ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,250));}
   assert.ok(ready,'preview ready');
   chrome=await chromium.launch();
   const page=await chrome.newPage({viewport:{width:1049,height:699}});
   const errors=[];
   page.on('pageerror',e=>errors.push(String(e)));
   page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
   await page.route('**/experimental-num-literal-core.mjs',route=>route.fulfill({contentType:'text/javascript',body:readFileSync(target)}));

  for(const name of ['zipSync','strToU8','originalEnumerationMarkerPng','ORIGINAL_ENUMERATION_MARKER_SHA256','projectNativeEnumerationTreeTable','descriptiveMarkerPng','DESCRIPTIVE_MARKER_SHA256','readNativeXMind','exportNativeTreeTablePmd','editNativeTreeTablePmd','restoreNativeTreeTablePmd'])assert.ok(name in browser,name);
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
   const fixed=recoverNative(bytes,context,patched);
   const before=out.projection,after=fixed.projection;
   assert.equal(before.diagnostics.length,original);
   assert.ok(before.diagnostics.every(d=>d.code==='ENUM_AMBIGUOUS_PREFIX'));
   assert.deepEqual(after.diagnostics,[]);
   assert.deepEqual(after.topics,before.topics);
   assert.deepEqual(readCompact(fixed.compact,context),nodes);
   assert.deepEqual(plan(fixed.compact,source,title),plan(pmd,source,title));
   const nativeRows=buildTreeTableRows(micromark(treeBreakMarkdown(after.markdown),{extensions:[gfm()],htmlExtensions:[gfmHtml()]}),{numbering:'siblings',profile:'study',collapsible:'true',numberingLayout:'separate'}).flat();
   const expectedRows=buildTreeTableRows(micromark(treeBreakMarkdown(pmd),{extensions:[gfm()],htmlExtensions:[gfmHtml()]}),{numbering:'siblings',profile:'study',collapsible:'true',numberingLayout:'separate'}).flat();
   for(const topic of after.topics.filter(t=>t.original)){
    const index=after.topics.findIndex(t=>t.id===topic.id);
    const actual=nativeRows.find(c=>c.key===String(index)),expected=expectedRows.find(c=>c.key===String(index));
    for(const key of ['numberLabel','numberingOrigin','parent','enumerated','hiddenCount','collapsible'])assert.equal(actual[key],expected[key],id+':'+key);
   }
   const actualEco=treeReadingSegments([nativeRows]).filter(s=>s.originalEnumeration),expectedEco=treeReadingSegments([expectedRows]).filter(s=>s.originalEnumeration);
   assert.deepEqual(actualEco,expectedEco);
   const restored=patched.restoreNativeTreeTablePmd(bytes,patched.exportNativeTreeTablePmd(bytes,fixed.doc.sheets[0].id,fixed.doc.sheets[0].topics[0].id).pmd);
   assert.equal(hash(restored),hash(bytes));
   console.log('PMDAINUM_LITERAL03 '+JSON.stringify({id,before:before.diagnostics,after:after.diagnostics,original,treeEqual:true,ecoEqual:true,foldEqual:true,boundRestore:true}));
   const newer=patched.parsePmdConvergent(document,'maps/'+id+'.pmd.md');
   assert.equal(patched.validatePmdConvergentCandidate(newer.candidate).valid,true);
   const newBytes=createNative(newer.candidate,context,patched,bridgeZip);
   const newOut=recoverNative(newBytes,context,patched);
   assert.deepEqual(newOut.projection.diagnostics,[]);
   assert.deepEqual(readCompact(newOut.compact,context),nodes);
   assert.deepEqual(plan(newOut.compact,source,title),plan(pmd,source,title));
   assert.equal(toDocument(readCompact(newOut.compact,context),context),document);
   const sheet=fixed.doc.sheets[0],root=sheet.topics[0];
   assert.deepEqual(browser.projectNativeEnumerationTreeTable(bytes,sheet.id,root.id),after);
   assert.deepEqual(browser.readNativeXMind(bytes).sheets[0].topics.map(t=>[t.id,t.title,t.parentIndex]),sheet.topics.map(t=>[t.id,t.title,t.parentIndex]));
   const bp=browser.exportNativeTreeTablePmd(bytes,sheet.id,root.id);
   assert.equal(hash(browser.restoreNativeTreeTablePmd(bytes,bp.pmd)),hash(bytes));
   console.log('PMDAINUM_LITERAL03_BROWSER '+JSON.stringify({id,revision,api:patched.coreApiVersion,bundleBytes:readFileSync(target).length,inputs:Object.keys(bundle.metafile.inputs).length,nativeNew:true,browserEqual:true,browserRestore:true}));
   await page.goto('http://127.0.0.1:4334/AstroXmind/sem-lab/');
   const real=await page.evaluate(async({data,sheetId,rootId})=>{
    const core=await import('/AstroXmind/experimental-num-literal-core.mjs');
    const bytes=Uint8Array.from(data),projection=core.projectNativeEnumerationTreeTable(bytes,sheetId,rootId);
    const exported=core.exportNativeTreeTablePmd(bytes,sheetId,rootId);
    const restored=core.restoreNativeTreeTablePmd(bytes,exported.pmd);
    return {projection,restored:Array.from(restored),topics:core.readNativeXMind(bytes).sheets[0].topics.map(t=>[t.id,t.title,t.parentIndex])};
   },{data:Array.from(newBytes),sheetId:newOut.doc.sheets[0].id,rootId:newOut.doc.sheets[0].topics[0].id});
   assert.deepEqual(real.projection,newOut.projection);
   assert.equal(hash(Uint8Array.from(real.restored)),hash(newBytes));
   assert.deepEqual(real.topics,newOut.doc.sheets[0].topics.map(t=>[t.id,t.title,t.parentIndex]));
   // Render the actual consumer's recovered compact source in the real lab.
   // Inject server-rendered production TreeTable HTML only into the local preview.
   const html=renderLab(newOut.compact,source,{profile:'compact-legislative-root-01',title}).html;
   await page.locator('[data-lab-preview]').evaluate((el,html)=>{el.innerHTML=html;},html);
   const table=page.locator('[data-lab-preview] astro-xmind-tree-table');
   await table.waitFor();await page.waitForSelector('[data-lab-preview] astro-xmind-tree-table[data-ready="true"]');
   const reading=JSON.parse(await table.getAttribute('data-tree-reading-plan'));
   assert.deepEqual(reading,plan(pmd,source,title));
   const labels=await table.locator('[data-tree-number-origin="original"] .tree-number').allTextContents();
   assert.deepEqual(labels,expectedRows.filter(c=>c.numberingOrigin==='original'&&c.numberLabel).map(c=>c.numberLabel));
   const toggle=table.locator('.tree-toggle:visible').first();
   await toggle.waitFor();
   const expanded=await toggle.getAttribute('aria-expanded');
   assert.equal(expanded,'true');
   await toggle.click();assert.equal(await toggle.getAttribute('aria-expanded'),'false');
   await toggle.click();assert.equal(await toggle.getAttribute('aria-expanded'),'true');
   assert.deepEqual(JSON.parse(await table.getAttribute('data-tree-reading-plan')),reading);
   assert.deepEqual(errors,[]);
   console.log('PMDAINUM_LITERAL04_CHROMIUM '+JSON.stringify({id,revision,diagnostics:real.projection.diagnostics,restore:true,identity:true,originalLabels:labels,ecoPlan:true,foldToggle:true,consoleErrors:errors}));
   if(id==='Art40'){
    sample={bytes,context};
    const s=newOut.doc.sheets[0],projections=new Map(newOut.projection.topics.map(t=>[t.id,t]));
    const topics=s.topics.map(t=>{
     const p=projections.get(t.id),note=t.raw.notes?.plain?.content;
     assert.equal(typeof note,'string');
     assert.ok(note.startsWith('ASTROXMIND-LEGISLATIVE-1\n'));
     return {id:t.id,parent:t.parentIndex===null?null:s.topics[t.parentIndex].id,title:t.title,structureClass:t.structureClass??null,original:p.original,descriptor:p.descriptive,numbering:p.numbering??null,markers:t.raw.markers??[],note,noteSha256:hash(note),lineBreaks:t.title.split('\n').length-1};
    });
    const manifest={schema:1,profile:'PMD-AI-NUM-LITERAL-05',coreCommit:revision,coreApi:patched.coreApiVersion,productionPin:tt05CoreCommit,context,sourceSha256:hash(source),compactSha256:hash(pmd),recoveredSha256:hash(newOut.compact),documentSha256:hash(document),archiveSha256:hash(newBytes),archiveBytes:newBytes.length,sheetId:s.id,rootId:s.topics[0].id,entries:newOut.doc.entries.map(e=>({name:e.name,sha256:e.sha256})),counts:{nodes:topics.length,original:topics.filter(t=>t.original).length,editorial:topics.filter(t=>t.numbering&&!t.original).length,descriptors:topics.filter(t=>t.descriptor).length,notes:topics.length,lineBreaks:topics.reduce((n,t)=>n+t.lineBreaks,0)},readerDiagnostics:newOut.doc.diagnostics,projectionDiagnostics:newOut.projection.diagnostics,ecoPlan:reading,topics};
    assert.deepEqual(manifest.counts,{nodes:26,original:2,editorial:16,descriptors:0,notes:26,lineBreaks:20});
    assert.deepEqual(manifest.readerDiagnostics,[]);
    assert.deepEqual(manifest.projectionDiagnostics,[]);
    physical={bytes:newBytes,manifest};
   }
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
   assert.throws(()=>recoverNative(zip.zipSync(files),sample.context,patched));
   console.log('PMDAICONSUMER04_NEGATIVE '+JSON.stringify({id,rejected:true}));
  }
  // Exercise actual projector on malformed and counter-conflicting titles.
  for(const [id,title,counter,expected] of [
   ['unmarked-text','Texto',false,'ENUM_AMBIGUOUS_PREFIX'],
   ['bare-number','1',false,'ENUM_AMBIGUOUS_PREFIX'],
   ['roman','IV.',false,null],
   ['prefixed','1. Texto',false,null],
   ['counter-conflict','1.',true,'ENUM_MARKER_COUNTER_CONFLICT']
  ]){
   const d=core.readNativeXMind(sample.bytes),t=d.sheets[0].topics[1];
   t.raw.title=title;
   if(counter)t.raw.extensions=[{provider:'org.xmind.ui.numbering',content:{pattern:'numeral-arabic'}}];
   const files=Object.fromEntries(d.entries.map(e=>[e.name,e.readBytes()]));
   files['content.json']=zip.strToU8(JSON.stringify(d.content));
   const bytes=zip.zipSync(files),v=patched.projectNativeEnumerationTreeTable(bytes,d.sheets[0].id,d.sheets[0].topics[0].id);
   assert.deepEqual(v.diagnostics.filter(x=>x.id===t.id).map(x=>x.code),expected?[expected]:[]);
   console.log('PMDAINUM_LITERAL03_BOUNDARY '+JSON.stringify({id,expected,actual:v.diagnostics.filter(x=>x.id===t.id)}));
  }
  if(process.env.AX_LITERAL05_PHYSICAL_DIR){
   assert.ok(physical,'candidate archive was verified');
   const target=process.env.AX_LITERAL05_PHYSICAL_DIR;
   mkdirSync(target,{recursive:true});
   writeFileSync(join(target,'Art40.xmind'),physical.bytes,{flag:'wx'});
   writeFileSync(join(target,'manifest.json'),JSON.stringify(physical.manifest,null,2)+'\n',{flag:'wx'});
   assert.equal(hash(readFileSync(join(target,'Art40.xmind'))),physical.manifest.archiveSha256);
   console.log('PMDAINUM_LITERAL05_PHYSICAL '+JSON.stringify({revision,archiveSha256:physical.manifest.archiveSha256,archiveBytes:physical.manifest.archiveBytes,manifestSha256:hash(readFileSync(join(target,'manifest.json'))),counts:physical.manifest.counts,diagnostics:physical.manifest.projectionDiagnostics,files:['Art40.xmind','manifest.json']}));
  }
  if(process.env.AX_NATIVE_PRESENTATION_DIR){
   assert.ok(physical);
   const target=process.env.AX_NATIVE_PRESENTATION_DIR;
   mkdirSync(target,{recursive:true});
   const evidence=[];
   for(const v of variants(physical.bytes,patched,bridgeZip)){
    const recovered=recoverNative(v.normalized,physical.manifest.context,patched);
    assert.equal(hash(recovered.compact),physical.manifest.recoveredSha256);
    assert.deepEqual(recovered.projection.diagnostics,[]);
    const file='Art40-'+v.id+'.xmind';
    writeFileSync(join(target,file),v.variant,{flag:'wx'});
    const result={file,sha256:hash(v.variant),...v.metrics,compactEqual:true};
    evidence.push(result);
    console.log('XMNATIVE_PRESENTATION01 '+JSON.stringify(result));
   }
   writeFileSync(join(target,'evidence.json'),JSON.stringify(evidence,null,2)+'\n');
   writeFileSync(join(target,'original-manifest.json'),JSON.stringify(physical.manifest,null,2)+'\n');
  }
  }finally{await chrome?.close();server.kill();}
  }finally{rmSync(patchedDir,{recursive:true,force:true});}
 }finally{rmSync(dir,{recursive:true,force:true});}
});
