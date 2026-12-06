import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';
import {installWikiEditor} from '../src/lib/wiki-editor.mjs';
import {installTT05Workspace} from '../src/lib/tt05-workspace.mjs';
import {tt05CoreAsset} from '../src/lib/tt05-core-pin.mjs';
import {diagnosticsFor} from '../src/lib/diagnostics.mjs';

// Synthetic XMind JSON ZIP: two TreeTables, one opaque resource, no private data.
const fixture=Buffer.from('UEsDBBQAAAAIAOdZhl3ceVKI9wAAADcCAAAMAAAAY29udGVudC5qc29unZAxa8MwEIX/itCcGNIxayl0KS00W8hwsg77iq0Tp1MJFP/3SjYpFV1Ckaan9+4+vfOXJW+PxqYRUe3OWCWdsCrP/AFVEGY9caS+iDd31RrzC8TV3I80ecGwekEV+hFr4nxLKrgJ99CE34RmFDD1bX1JKrnXLPg4QUrVwjJ015mC7zJ1KoW1zumU4zblntVwaLYeOnPCq7LxaKJkdGCX3c8P4aExP3lSFoKpqiWFIRGHtI2Pwp/kUf6Ahjw7FArDysehxHTFi4UPpaLa4il/n/Yg4ErHy3Ip5xfIVphraN5xyMH/o7C7enJtT68qbLQ2ZStZucvlG1BLAwQUAAAACADnWYZd7KrZzCQAAAAmAAAADQAAAG1hbmlmZXN0Lmpzb26rVkrLzEnVTc0rKcpMLVayUqhWSs7PKwHy9bKK8/NAArW1tQBQSwMEFAAAAAgA51mGXe5A5QUJAAAABwAAABUAAAByZXNvdXJjZXMvZXhhbXBsZS5iaW5Ly6woKS1KBQBQSwECFAMUAAAACADnWYZd3HlSiPcAAAA3AgAADAAAAAAAAAAAAAAAgAEAAAAAY29udGVudC5qc29uUEsBAhQDFAAAAAgA51mGXeyq2cwkAAAAJgAAAA0AAAAAAAAAAAAAAIABIQEAAG1hbmlmZXN0Lmpzb25QSwECFAMUAAAACADnWYZd7kDlBQkAAAAHAAAAFQAAAAAAAAAAAAAAgAFwAQAAcmVzb3VyY2VzL2V4YW1wbGUuYmluUEsFBgAAAAADAAMAuAAAAKwBAAAAAA==','base64');

test('TT05 UI: actual browser bundle imports multiple tables, edits and exports bound PMD/XMind locally',async()=>{
  const core=await import(new URL('../dist/'+tt05CoreAsset,import.meta.url));
  assert.match(readFileSync(new URL('../dist/'+tt05CoreAsset+'.LICENSE.txt',import.meta.url),'utf8'),/fflate/);
  const dom=new JSDOM(readFileSync(new URL('../dist/xmind/index.html',import.meta.url),'utf8'),{url:'https://example.test/AstroXmind/xmind/'});
  try{
    const root=dom.window.document.querySelector('[data-tt05-root]'),editor=root.querySelector('[data-practice-editor]');
    assert.ok(root.dataset.coreUrl.endsWith(tt05CoreAsset));assert.equal(editor.querySelector('[data-pat-save]'),null);
    installWikiEditor(editor);const downloads=[];let loads=0,network=0;
    dom.window.fetch=()=>{network++;throw Error('Network forbidden');};
    const lab=installTT05Workspace(root,{loadCore:async()=>{loads++;return core;},download:(name,value,type)=>downloads.push({name,value,type})});
    const file={name:'fixture.xmind',size:fixture.length,arrayBuffer:async()=>Uint8Array.from(fixture).buffer};
    await lab.openFile(file);
    const select=root.querySelector('[data-tt05-table]'),input=editor.querySelector('textarea');
    assert.equal(select.options.length,3);assert.equal(root.querySelector('[data-tt05-editor]').hidden,true);
    lab.choose(0);assert.match(input.value,/Primera tabla/);assert.ok(editor.querySelector('[data-editor-result] astro-xmind-tree-table'));
    assert.match(input.value,/ref-xm-/);lab.exportFile('xmind');assert.deepEqual(Buffer.from(downloads[0].value),fixture);
    const titleCell=[...editor.querySelectorAll('[data-editor-result] td[data-tree-key]')].find(cell=>cell.textContent.replace(/\s+/g,' ').includes('Texto de prueba'));
    assert.ok(titleCell);titleCell.click();
    assert.equal(input.value.slice(input.selectionStart,input.selectionEnd),'1\\. Texto de prueba');
    input.setRangeText('1\\. Texto editado',input.selectionStart,input.selectionEnd,'end');
    assert.match(input.value,/Texto editado \[numbering=none; id=ref-xm-/);
    input.value=input.value.replace('Texto editado [numbering=none','Texto editado [numberingOrigin=original; numbering=none');
    input.dispatchEvent(new dom.window.Event('input'));await new Promise(r=>setTimeout(r,180));
    const markedCell=[...editor.querySelectorAll('[data-editor-result] td[data-tree-key]')].find(cell=>cell.textContent.replace(/\s+/g,' ').includes('Texto editado'));
    markedCell.click();assert.equal(input.value.slice(input.selectionStart,input.selectionEnd),'Texto editado');
    input.value=input.value.replace('Texto editado [numberingOrigin','Texto editado[numberingOrigin');
    lab.exportFile('pmd');lab.exportFile('xmind');assert.equal(downloads.length,3);assert.match(downloads[1].value,/Texto editado/);
    const after=core.readNativeXMind(downloads[2].value),before=core.readNativeXMind(fixture);
    assert.equal(after.sheets[0].topics.find(t=>t.id==='a1').title,'1. Texto editado');
    assert.equal(after.sheets[0].topics.find(t=>t.id==='b1').title,'Otro texto');
    assert.equal(after.entries.find(e=>e.name==='resources/example.bin').sha256,before.entries.find(e=>e.name==='resources/example.bin').sha256);
    const good=input.value;input.value=good.replace(/; id=ref-xm-[a-z0-9-]+(?=\])/,'');lab.exportFile('xmind');
    assert.equal(downloads.length,3);assert.match(root.querySelector('[data-tt05-status]').textContent,/referencia ausente/);input.value=good;
    input.value=input.value.replace('Editorial [numbering=arabic','Editorial [numbering=none');lab.exportFile('xmind');assert.equal(downloads.length,3);assert.equal(root.querySelector('[data-tt05-status]').dataset.state,'error');
    dom.window.confirm=()=>false;lab.choose(1);assert.equal(select.value,'0');assert.match(input.value,/Texto editado/);
    dom.window.confirm=()=>true;lab.choose(1);assert.match(input.value,/Segunda tabla/);lab.exportFile('xmind');assert.deepEqual(Buffer.from(downloads.at(-1).value),fixture);
    root.querySelector('[data-tt05-close]').click();assert.equal(root.querySelector('[data-tt05-editor]').hidden,true);
    assert.equal(loads,1);assert.equal(network,0);
    const report=diagnosticsFor(dom.window).report();
    const identity=report.events.find(e=>e.phase==='xmind.export'&&e.code==='TT05_ASTRO_IDENTITY');assert.ok(identity);assert.equal(identity.kind,'expected');assert.ok(report.events.some(e=>e.operation===identity.operation&&e.phase==='xmind.export'&&e.outcome==='start'));assert.ok(report.events.some(e=>e.phase==='xmind.project'&&e.outcome==='cancelled'&&e.code==='USER_CANCELLED'));
    assert.ok(report.events.some(e=>e.phase==='xmind.read'&&e.outcome==='ok'));
    assert.doesNotMatch(JSON.stringify(report),/fixture\.xmind|ref-xm-|Texto editado/);
    assert.ok(dom.window.document.querySelector('[data-ax-diagnostics]'));
  }finally{dom.window.close();}
});

test('TT05 UI: keep a real download link when the automatic browser click is suppressed',async()=>{
  const core=await import(new URL('../dist/'+tt05CoreAsset,import.meta.url));
  const dom=new JSDOM(readFileSync(new URL('../dist/xmind/index.html',import.meta.url),'utf8'),{url:'https://example.test/AstroXmind/xmind/'});
  try{
    const root=dom.window.document.querySelector('[data-tt05-root]'),editor=root.querySelector('[data-practice-editor]');
    installWikiEditor(editor);const logs=[],revoked=[],blobs=[];
    dom.window.console.info=(...args)=>logs.push(args);dom.window.console.error=(...args)=>logs.push(args);
    dom.window.URL.createObjectURL=blob=>{blobs.push(blob);return `blob:https://example.test/${blobs.length}`;};
    dom.window.URL.revokeObjectURL=url=>revoked.push(url);
    const panel=root.querySelector('[data-tt05-download]'),link=panel.querySelector('a');
    link.click=()=>{throw Error('Simulated browser suppression');};
    const lab=installTT05Workspace(root,{loadCore:async()=>core});
    await lab.openFile({name:'fixture.xmind',size:fixture.length,arrayBuffer:async()=>Uint8Array.from(fixture).buffer});lab.choose(0);lab.exportFile('xmind');
    assert.equal(panel.hidden,false);assert.equal(link.getAttribute('href'),'blob:https://example.test/1');assert.equal(link.download,'fixture-AstroXmind.xmind');
    assert.equal(blobs[0].size,fixture.length);assert.equal(revoked.length,0);
    assert.ok(logs.some(args=>args[0]==='[TT05] Reconstrucción verificada'));assert.ok(logs.some(args=>args[0]==='[TT05] Descarga automática no disponible; usar enlace'));
    assert.match(root.querySelector('[data-tt05-status]').textContent,/pulsa el enlace inferior/);
    assert.ok(diagnosticsFor(dom.window).report().events.some(e=>e.phase==='xmind.download'&&e.code==='DOWNLOAD_FALLBACK'));
    editor.querySelector('textarea').dispatchEvent(new dom.window.Event('input'));assert.equal(panel.hidden,true);assert.deepEqual(revoked,['blob:https://example.test/1']);
  }finally{dom.window.close();}
});


test('OBS-01.4: TT05 size, core load and file read failures retain diagnostic correlation',async()=>{
 const dom=new JSDOM(readFileSync(new URL('../dist/xmind/index.html',import.meta.url),'utf8'),{url:'https://example.test/AstroXmind/xmind/'});
 try{
 const root=dom.window.document.querySelector('[data-tt05-root]');
 let fail=true,downloads=0;
 const lab=installTT05Workspace(root,{loadCore:async()=>{if(fail)throw Error('SECRET');return {};},download:()=>{downloads++;}});
 await lab.openFile({name:'SECRET.xmind',size:1});
 await lab.openFile({name:'SECRET.xmind',size:100,arrayBuffer:async()=>{throw Error('SECRET');}});
 fail=false;
 await lab.openFile({name:'SECRET.xmind',size:100,arrayBuffer:async()=>{throw Error('SECRET');}});
 const r=diagnosticsFor(dom.window).report();
 assert.ok(r.events.some(e=>e.phase==='xmind.open'&&e.code==='SIZE_LIMIT'&&e.kind==='expected'));
 for(const [phase,code] of [['xmind.core','CORE_LOAD_FAILED'],['xmind.read','FILE_READ_FAILED']]){
 const failure=r.events.find(e=>e.phase===phase&&e.code===code);assert.ok(failure);assert.equal(failure.kind,'unexpected');
 assert.ok(r.events.some(e=>e.operation===failure.operation&&e.phase==='xmind.open'&&e.outcome==='error'&&e.code===code));
 }
 assert.equal(downloads,0);assert.doesNotMatch(JSON.stringify(r),/SECRET/);
 }finally{dom.window.close();}
});


test('TT05: reimport edited archive, preserve all untouched native topics and resources, reject stale PMD',async()=>{
 const core=await import(new URL('../dist/'+tt05CoreAsset,import.meta.url));
 const before=core.readNativeXMind(fixture),sheet=before.sheets.find(s=>s.topics.some(t=>t.id==='a1')),root=sheet.topics.find(t=>t.structureClass==='org.xmind.ui.treetable.toptitle'||t.structureClass==='org.xmind.ui.treetable');const p=core.exportNativeTreeTablePmd(fixture,sheet.id,root.id);
 const target=p.nodes.find(n=>n.id==='a1');assert.ok(target);
 const edited=core.editNativeTreeTablePmd(p.pmd,[{id:target.id,title:'1. Texto reimportado'}]);
 const out=core.restoreNativeTreeTablePmd(fixture,edited),after=core.readNativeXMind(out);
 assert.equal(after.sheets.length,before.sheets.length);
 for(const [i,sheet] of before.sheets.entries()){
  const actual=after.sheets[i];assert.deepEqual(actual.topics.map(t=>[t.id,t.path]),sheet.topics.map(t=>[t.id,t.path]));
 }
 const expected=structuredClone(before.content);function walk(node){if(node.id==='a1'){node.title='1. Texto reimportado';if(node.titleUnedited!==undefined)node.titleUnedited=false;}for(const children of Object.values(node.children??{}))if(Array.isArray(children))children.forEach(walk);}
 expected.forEach(s=>walk(s.rootTopic));assert.deepEqual(after.content,expected);
 for(const entry of before.entries.filter(e=>e.name!=='content.json'))assert.equal(after.entries.find(e=>e.name===entry.name).sha256,entry.sha256);
 const next=core.exportNativeTreeTablePmd(out,sheet.id,root.id);assert.deepEqual(next.nodes,p.nodes);assert.deepEqual(core.restoreNativeTreeTablePmd(out,next.pmd),out);assert.throws(()=>core.restoreNativeTreeTablePmd(out,p.pmd),/TT05_SOURCE/);
});
