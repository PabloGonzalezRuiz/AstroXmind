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

test('TT05 UI: editable save name, explicit download, validation and cancellation',async()=>{
  const core=await import(new URL('../dist/'+tt05CoreAsset,import.meta.url));
  const dom=new JSDOM(readFileSync(new URL('../dist/xmind/index.html',import.meta.url),'utf8'),{url:'https://example.test/AstroXmind/xmind/'});
  try{
    const root=dom.window.document.querySelector('[data-tt05-root]'),editor=root.querySelector('[data-practice-editor]');
    installWikiEditor(editor);const logs=[],revoked=[],blobs=[];
    dom.window.console.info=(...args)=>logs.push(args);dom.window.console.error=(...args)=>logs.push(args);
    dom.window.URL.createObjectURL=blob=>{blobs.push(blob);return `blob:https://example.test/${blobs.length}`;};
    dom.window.URL.revokeObjectURL=url=>revoked.push(url);
    const panel=root.querySelector('[data-tt05-download]'),link=panel.querySelector('a');
    const name=panel.querySelector('[data-tt05-filename]');
    const lab=installTT05Workspace(root,{loadCore:async()=>core});
    await lab.openFile({name:'fixture.xmind',size:fixture.length,arrayBuffer:async()=>Uint8Array.from(fixture).buffer});lab.choose(0);lab.exportFile('xmind');
    assert.equal(panel.hidden,false);assert.equal(link.getAttribute('href'),'blob:https://example.test/1');assert.equal(link.download,'fixture-AstroXmind.xmind');
    assert.equal(blobs[0].size,fixture.length);assert.equal(revoked.length,0);
    assert.ok(logs.some(args=>args[0]==='[TT05] Reconstrucción verificada'));
    assert.match(root.querySelector('[data-tt05-status]').textContent,/Elige el nombre/);
    assert.equal(name.value,'fixture-AstroXmind');
    name.value='PRIVADO/invalid';name.dispatchEvent(new dom.window.Event('input'));assert.equal(link.hasAttribute('href'),false);link.click();
    assert.ok(diagnosticsFor(dom.window).report().events.some(e=>e.phase==='xmind.download'&&e.code==='DOWNLOAD_NAME_INVALID'));
    assert.doesNotMatch(JSON.stringify(diagnosticsFor(dom.window).report()),/PRIVADO/);
    name.value='Mi copia';name.dispatchEvent(new dom.window.Event('input'));assert.equal(link.download,'Mi copia.xmind');
    link.addEventListener('click',event=>event.preventDefault());link.click();assert.ok(diagnosticsFor(dom.window).report().events.some(e=>e.phase==='xmind.download'&&e.outcome==='ok'));
    editor.querySelector('textarea').dispatchEvent(new dom.window.Event('input'));assert.equal(panel.hidden,true);assert.deepEqual(revoked,['blob:https://example.test/1']);
    lab.exportFile('pmd');assert.equal(link.download,'fixture-AstroXmind.pmd.md');panel.querySelector('[data-tt05-cancel]').click();assert.equal(panel.hidden,true);assert.equal(revoked.length,2);
    assert.ok(diagnosticsFor(dom.window).report().events.some(e=>e.phase==='xmind.download'&&e.outcome==='cancelled'));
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

/* Reduced bank derived from the Desktop-saved 06-12-2026 archive: original
 * hierarchy, titles, native extensions and exact PNG; IDs anonymized,
 * unrelated sheets, resources, styles and metadata not published. */
const nativeBank=Buffer.from('UEsDBBQAAAAIAHF7hl1owt7DfgIAAEkMAAAMAAAAY29udGVudC5qc29u1VZLbtswEL2KoHXqmvrZyk7+IDDQOGjrdhNkQVFjh6hEChRlGCgC9ALd9QI9Qxbd1zfpSUpRSiu2sGwjgOvuTHPmzXvDNwPdfrRpYl9admFfWLbgXC54Ton65+mCoepGUplCdVwIgAWOU7C+f7PmZQYCE7p9ZBbDkq5xFVtIURJZChinuCiqJC5WvU1GWdIraU8qBFkh9CTPa1yVRO5pmghgujKWEpN7qOrf/uLhGDyiqv6NoCvKcNoqvh/HNXBu3syuZvPolfXj0xcrEtuvMV1pINhIYAXlrKizc8HXNAHxlx5WZjEIyla6PGcqTerquSoPgumiulHpCyxwrLr78HCnYjMsPoBo4OvDLKnha1m2DtuvyNut6G0ZM7qG9HwUPVz8tpZvEJ8oW6TKWAVVbtLwoopvJwQdSmFVsoRbkEKm+PLzVDwwBcQFiHUzQEvt5A7xQyN3VA3ANKFSVTpyAkIDaDqZLVQn/8kI7OeK+h1kT+ju9kMgdKxvkdOl4vTONbi5z/AkMnfPuDLlNd1IfJQhkb97rjXaeQ4zCjpe9VS8DUKD/7OPw+c40Nxmk8qBUZ5SgkWTUgPhZrE1xrSi1++2nw/88jB30DxazN5HuqnTZmSt6ECkHZujjLlIlFK1BTqkOs5eHqMTO85x91Ian4LSH40yt9K08sRYYQnetpL2xYHvZi6ohZLDrQQs0oBGtlE+6I4e6YfVlG1SFpJn13pIrgQv86JdWHfBGCdqDpK6ZjirVbbd3g4QUPBSEB20wfnl07l46Sb+krh9D7x+sATiBwMPXKePYhcNSTh00SAJfez5HvLV734YIvDcZIj8wAnDeBn0cvVOuvt3PwFQSwMEFAAAAAgAcXuGXbs0+IRrAAAAfAAAAA0AAABtYW5pZmVzdC5qc29uHYxBDsIgEAC/0nDWynZ3KetvLCymxoCB9tTwd6u3mTnMYdL61qvmra7azH04TCh5O318tZJ/oV8GU7WVvQZtN4ycAlpSsi5pYDeT4mRhQfBBPMIchR/EBHyyFQEljB7YTSJLcuMnP//X3r9QSwMEFAAAAAgAcXuGXXjSpy4BAQAAFAEAAE4AAAByZXNvdXJjZXMvM2Q1ZmMzMDRlNDA2ZmVjNTY3NGUzMjAxYjMxOGM5ODMxN2Q5NWE0NTQxNTMxNzA5OTFlNDNkODE1NjI5OWJmNi5wbmfrDPBz5+WS4mJgYOD19HAJAtIpIMzBBiQLHk0NAVK3PV0cQyrmvL11kK/JQMD14sX/aUfbX586MiGjadqHtnmbp7q+fbshYwUTAwroKLOuZvwfMe3px5fbS2Oj/22f1v1PLGl19IzfN7lvZPv3xM+zj5592Tgp2drHezfnzl1ijm57y6z27HvU3HPvyBeNj45pwrJPVlyeY6N60TFNxUPC8RCHkNsEg6aWTr6iK3eDP80NK5kgeZRdsnbW5OWLVzlOWFU4e4bc4lWeE2YemT9jbfy7hVY+x4AG39y9c25SiOmcCeXhf16xoDrxRhVT+AkTrZitfqUgrqern8s6p4QmAFBLAQIUAxQAAAAIAHF7hl1owt7DfgIAAEkMAAAMAAAAAAAAAAAAAACAAQAAAABjb250ZW50Lmpzb25QSwECFAMUAAAACABxe4ZduzT4hGsAAAB8AAAADQAAAAAAAAAAAAAAgAGoAgAAbWFuaWZlc3QuanNvblBLAQIUAxQAAAAIAHF7hl140qcuAQEAABQBAABOAAAAAAAAAAAAAACAAT4DAAByZXNvdXJjZXMvM2Q1ZmMzMDRlNDA2ZmVjNTY3NGUzMjAxYjMxOGM5ODMxN2Q5NWE0NTQxNTMxNzA5OTFlNDNkODE1NjI5OWJmNi5wbmdQSwUGAAAAAAMAAwDxAAAAqwQAAAAA','base64');

test('TT05: Desktop-derived native bank imports 5 originals and 6 editorials; mixed counters, edit, marker toggle and roundtrip',async()=>{
 const core=await import(new URL('../dist/'+tt05CoreAsset,import.meta.url));
 const {projectTreeTableForAstro,restoreTreeTableFromAstro}=await import('../scripts/tt05-bridge.mjs');
 const {buildTreeTableRows,treeReadingSegments}=await import('../examples/astro-component-lab/src/components/tree-table-model.ts');
 const {splitEditorMdx,treeProperties}=await import('../src/lib/wiki-editor-mdx.mjs');
 const {renderEditorMarkdown}=await import('../src/lib/wiki-editor.mjs');
 const before=core.readNativeXMind(nativeBank),p=projectTreeTableForAstro(core,nativeBank,'s','n1');
 assert.deepEqual(p.diagnostics,[]);
 const part=splitEditorMdx(p.mdx,'src/examples/tree-table/tt05-private.mdx').parts.find(p=>p.tree);
 const rows=buildTreeTableRows(renderEditorMarkdown(part.markdown),treeProperties(part.opening)),cells=rows.flat();
 assert.equal(cells.filter(c=>c.numberLabel&&c.numberingOrigin==='original').length,5);
 assert.equal(cells.filter(c=>c.numberLabel&&c.numberingOrigin==='editorial').length,6);
 assert.deepEqual(cells.filter(c=>c.labelHtml.includes('Mixta')&&c.numberLabel).map(c=>[c.numberLabel,c.numberingOrigin]),[['1.','original'],['2.','editorial'],['3.','original']]);
 assert.equal(cells.find(c=>c.labelHtml.includes('Elemento A')).numberLabel,undefined);
 assert.ok(treeReadingSegments(rows).some(s=>s.text==='3. ORIGINAL — Mixta'));
 assert.ok(treeReadingSegments(rows).some(s=>s.text==='EDITORIAL — Mixta'));
 assert.deepEqual(Buffer.from(restoreTreeTableFromAstro(core,nativeBank,'s','n1',p.mdx).bytes),nativeBank);
 const edited=p.mdx.replace('ORIGINAL — Arábiga [','ORIGINAL — Editada [').replace('EDITORIAL — Mixta [numbering=arabic','EDITORIAL — Mixta [numberingOrigin=original; numbering=arabic');
 const restored=restoreTreeTableFromAstro(core,nativeBank,'s','n1',edited);
 assert.equal(restored.edits.length,2);
 const after=core.readNativeXMind(restored.bytes);
 assert.equal(after.sheets[0].topics.find(t=>t.title==='ORIGINAL — Editada').title,'ORIGINAL — Editada');
 assert.deepEqual(after.sheets[0].topics.map(t=>[t.id,t.path,t.raw.extensions]),before.sheets[0].topics.map(t=>[t.id,t.path,t.raw.extensions]));
 for(const e of before.entries.filter(e=>e.name!=='content.json'))assert.equal(after.entries.find(x=>x.name===e.name).sha256,e.sha256);
 const next=projectTreeTableForAstro(core,restored.bytes,'s','n1');assert.deepEqual(next.nodes,p.nodes);assert.deepEqual(next.diagnostics,[]);
 assert.throws(()=>restoreTreeTableFromAstro(core,nativeBank,'s','n1',p.mdx.replace('EDITORIAL — Mixta [numbering=arabic','EDITORIAL — Mixta [numbering=none')),/UNSUPPORTED_EDIT|requieren numeración activa/);
});

test('TT-NATIVE-CREATE-01 generated article 56 is deterministic and survives real native PMD roundtrip',async()=>{
 const core=await import(new URL('../dist/'+tt05CoreAsset,import.meta.url));
 const {createNativeTreeTable}=await import('../scripts/tt-native-create.mjs');
 const path='src/content/docs/fuentes/piloto-articulo-056.mdx';
 const source=readFileSync(new URL('../'+path,import.meta.url),'utf8');
 const result=createNativeTreeTable(core,source,path,'doc-000230');
 const file=readFileSync(new URL('../dist/generated/pilotos/articulo-056.xmind',import.meta.url));
 assert.deepEqual(Buffer.from(result.bytes),file);
 const native=core.readNativeXMind(file);
 const sheet=native.sheets[0],root=sheet.topics[0];
 assert.equal(root.structureClass,'org.xmind.ui.treetable');
 assert.equal(sheet.topics.length,31);
 const top=sheet.topics.filter(t=>t.parentIndex===0);
 assert.equal(top.length,4);
 assert.equal(top[0].title,'Artículo 56 — Figura del Rey y funciones');
 assert.deepEqual(result.projection.topics.filter(t=>t.original).map(t=>t.title),['El Rey','Su título es el de','La persona del Rey']);
 const {buildTreeTableRows,treeReadingSegments}=await import('../examples/astro-component-lab/src/components/tree-table-model.ts');
 const {renderEditorMarkdown}=await import('../src/lib/wiki-editor.mjs');
 const projected=buildTreeTableRows(renderEditorMarkdown(result.projection.markdown),{numbering:'siblings'});
 const actual=treeReadingSegments(projected).map(s=>s.text).join(' ');
 // The synthetic native container is not a legal cell.
 assert.equal(actual.replace(/^Artículo 56 /,''),result.reading);
 assert.throws(()=>createNativeTreeTable(core,source.replace('; id=ref-xm-art56-002',''),path,'doc-000230'),/IDENTITY/);
 const restored=core.restoreNativeTreeTablePmd(file,result.pmd.pmd);
 assert.deepEqual(Buffer.from(restored),file);
});

test('Laboratory native ZIP preserves selected PMD identity, structural numbering, line breaks and styles',async()=>{
  const core=await import(new URL('../dist/'+tt05CoreAsset,import.meta.url));
  const {exportSemanticTreeTable}=await import('../src/lib/semantic-lab-xmind.mjs');
  const {createHash}=await import('node:crypto');
  const a='- **Artículo 901 — PRUEBA** [role=heading; readable=true; numbering=none]\n  - 1\\. [numberingOrigin=original; numbering=none]\n    - Texto<br />literal. [numbering=none]';
  const b=a.replace('Texto<br />literal.','Otro texto.');
  const styles=new Map([['0',{'fo:color':'#FFFFFFFF','svg:fill':'#263544FF','fo:font-size':'18'}]]);
  for(const pmd of [a,b]){
    const hash=createHash('sha256').update(pmd).digest('hex');
    const bytes=exportSemanticTreeTable(core,pmd,'Artículo 901','test',styles,hash);
    const doc=core.readNativeXMind(bytes),sheet=doc.sheets[0],root=sheet.topics[0];
    assert.equal(sheet.raw.theme.map.properties['svg:fill'],'#000000');
    assert.deepEqual(root.raw.style.properties,styles.get('0'));
    assert.equal(root.title,'Artículo 901 — PRUEBA');
    const projected=core.projectNativeEnumerationTreeTable(bytes,sheet.id,root.id);
    assert.deepEqual(projected.topics.filter(t=>t.original).map(t=>t.title),['1.']);
    assert.equal(sheet.topics.find(t=>t.title==='1.').raw.markers,undefined);
    assert.ok(projected.topics.some(t=>t.title===(pmd===a?'Texto\nliteral.':'Otro texto.')));
    const metadata=JSON.parse(new TextDecoder().decode(doc.entries.find(e=>e.name==='metadata.json').readBytes()));
    assert.equal(metadata.pmdSha256,hash);
  }
});

test('XM-NATIVE-STYLE-03 preserves descriptor and original number appearance through real ZIP export',async()=>{
 const core=await import(new URL('../dist/'+tt05CoreAsset,import.meta.url));
 const {exportSemanticTreeTable,previewTopicStyles}=await import('../src/lib/semantic-lab-xmind.mjs');
 const {renderLab}=await import('../src/lib/semantic-lab.mjs');
 const pmd='- **Artículo 901** [role=heading; readable=true; numbering=none]\n  - 1\\. [numberingOrigin=original; numbering=none]\n    - **DESCRIPTOR<br />DE PRUEBA** [role=descriptor; readable=false; numbering=none]\n    - Texto. [numbering=none]';
 const html=renderLab(pmd,'1. Texto.','Artículo 901').html;
 const dom=new JSDOM(html);
 try{
  const cells=[...dom.window.document.querySelectorAll('td[data-tree-key]')];
  assert.equal(cells.length,4);
  const number=cells.find(c=>c.matches('.tree-number-cell[data-tree-number-origin="original"]'));
  const descriptor=cells.find(c=>c.dataset.treeRole==='descriptor');
  assert.ok(number);assert.ok(descriptor);
  for(const [name,fill,fg,size] of [['classic','rgb(30, 41, 59)','rgb(255, 255, 255)','16px'],['contrast','rgb(8, 8, 8)','rgb(255, 255, 255)','18px'],['color','rgb(83, 98, 116)','rgb(240, 243, 247)','20px']]){
   for(const cell of cells){
    Object.assign(cell.style,{backgroundColor:fill,color:fg,fontFamily:'Roboto',fontSize:size,fontWeight:'700',fontStyle:'normal',textAlign:'center',borderRight:'2px solid rgb(0, 0, 0)'});
    for(const label of cell.querySelectorAll('.tree-label,.tree-number,strong')){
     label.style.cssText='color:'+fg+';font-family:Roboto;font-size:'+size+';font-weight:700;font-style:normal';
    }
   }
   const styles=previewTopicStyles(dom.window.document.body);
   assert.ok(styles.has(number.dataset.treeKey),name);
   assert.equal(styles.get(descriptor.dataset.treeKey)['fo:font-size'],String(parseInt(size)),name);
   const bytes=exportSemanticTreeTable(core,pmd,'Artículo 901','test',styles,'fixture-hash');
   const doc=core.readNativeXMind(bytes),sheet=doc.sheets[0],root=sheet.topics[0];
   assert.equal(sheet.raw.theme.map.properties['svg:fill'],'#000000',name);
   for(const [cell,title] of [[number,'1.'],[descriptor,'DESCRIPTOR\nDE PRUEBA']]){
    const node=sheet.topics.find(t=>t.title===title);
    assert.ok(node,name+': '+title);
    assert.deepEqual(node.raw.style.properties,JSON.parse(JSON.stringify(styles.get(cell.dataset.treeKey))),name);
    assert.equal(node.raw.style.properties['fill-pattern'],'solid',name);
   }
   const projection=core.projectNativeEnumerationTreeTable(bytes,sheet.id,root.id);
   assert.equal(projection.topics.find(t=>t.title==='1.').original,true,name);
   assert.equal(projection.topics.find(t=>t.title==='DESCRIPTOR\nDE PRUEBA').descriptive,true,name);
   assert.ok(doc.entries.some(e=>e.name.startsWith('resources/')&&e.name.endsWith('.png')),name);
   const metadata=JSON.parse(new TextDecoder().decode(doc.entries.find(e=>e.name==='metadata.json').readBytes()));
   assert.equal(metadata.pmdSha256,'fixture-hash',name);
  }
 }finally{dom.window.close();}
});

test('HYBRID-EDIT-01: artículo 59 XMind con identidad raíz, edición de ramas y sustitución localizada',async()=>{
 const {exportArticleXmind,importArticleXmind,readArticleXmindIdentity}=await import('../src/lib/article-xmind-roundtrip.mjs');
 const {mirrorArticle,transitionMirror}=await import('../src/lib/leg-approval.mjs');
 const core=await import(new URL('../dist/'+tt05CoreAsset,import.meta.url));
 const path='src/content/docs/fuentes/legislacion/000_constitucion-1978/0700-articulo-059.mdx';
 // Frozen public pre-edit article; this regression must not constrain the live wiki.
 const source=readFileSync(new URL('./fixtures/hybrid-edit-art59.mdx',import.meta.url),'utf8');
 const id='Constitucion1978.TituloII.Articulo059';
 const article=mirrorArticle(source,path,id);
 assert.ok(article?.item.record);
 const {bytes,filename}=await exportArticleXmind(core,source,path,id);
 assert.equal(filename,'Artículo 59.xmind');
 const identity=readArticleXmindIdentity(core,bytes);
 assert.equal(identity.documentId,id);
 assert.equal(identity.path,path);
 assert.equal(identity.revision,article.item.record.revision);
 assert.ok((await importArticleXmind(core,bytes,source,path,id)).unchanged);
 const native=core.readNativeXMind(bytes),root=native.sheets[0].topics[0].raw;
 assert.equal(native.metadata.dataStructureVersion,'3');
 assert.equal(native.metadata.layoutEngineVersion,'5');
 assert.equal(native.metadata.creator.name,'AstroXmind');
 for(const category of ['mainTopic','subTopic','level3'])
  assert.equal(native.sheets[0].raw.theme[category].properties['fo:text-align'],'left',category);
 assert.equal(native.sheets[0].raw.theme.map.properties['svg:fill'],'#000000');
 const {semanticLabRows}=await import('../src/lib/pmd-rows.mjs');
 const cell=semanticLabRows(article.item.body).flat().find(c=>c.labelHtml.includes('es preciso ser'));
 assert.ok(cell);
 const styled=await exportArticleXmind(core,source,path,id,new Map([[cell.key,{'fo:text-align':'right'}]]));
 const styledNative=core.readNativeXMind(styled.bytes);
 const partial=styledNative.sheets[0].topics.find(p=>p.title==='es preciso ser').raw.style.properties;
 assert.equal(partial['fo:text-align'],'right');
 assert.equal(partial['fo:color'],'#FFFFFFFF');
 assert.match(partial['svg:fill'],/^#[0-9A-F]{8}$/);
 const zip=()=>core.zipSync(Object.fromEntries(native.entries.map(e=>[e.name,e.name==='content.json'?core.strToU8(JSON.stringify(native.content)):e.readBytes()])));
 // Remove one editorial group, lifting its children in the same legal order.
 const first=root.children.attached[0].children.attached;
 const index=first.findIndex(t=>t.title==='PERSONAS LLAMADAS');
 assert.ok(index>=0);
 const group=first[index];first.splice(index,1,...group.children.attached);
 // Desktop 27 writes a disabled counter even on descriptor and plain nodes.
 const descriptor=native.sheets[0].topics.find(t=>t.title==='PROGENITORES').raw;
 const plain=first[0];
 for(const topic of [descriptor,plain]){
  assert.ok(!(topic.extensions??[]).some(e=>e.provider==='org.xmind.ui.numbering'));
  (topic.extensions??=[]).push({provider:'org.xmind.ui.numbering',content:{tiered:false}});
 }
 const edited=zip();
 const invalidCounter=descriptor.extensions.at(-1);
 invalidCounter.content.pattern='unsupported';
 await assert.rejects(importArticleXmind(core,zip(),source,path,id),/Numeración XMind no compatible/);
 delete invalidCounter.content.pattern;
 const result=await importArticleXmind(core,edited,source,path,id);
 assert.equal(result.unchanged,false);assert.doesNotMatch(result.body,/PERSONAS LLAMADAS/);
 const next=await transitionMirror(source,{path,id,state:'draft',body:result.body,expectedSource:source});
 const updated=mirrorArticle(next,path,id);
 assert.equal(updated.legal,article.legal);assert.equal(updated.item.record.revision,article.item.record.revision+1);
 assert.equal(updated.item.record.history.at(-1).body,article.item.body);
 await assert.rejects(importArticleXmind(core,edited,next,path,id),/revisión anterior/);
 // Browser event path: sidebar delegates to this upload button. A hidden table
 // must not hide import status. No persistence until the explicit save click.
 const {installSemanticEditor}=await import('../src/lib/semantic-editor.mjs');
 const dom=new JSDOM(`<eco-markdown-reader><div class="sl-markdown-content"><astro-xmind-tree-table><div class="tree-table-frame"></div></astro-xmind-tree-table></div></eco-markdown-reader>
 <div data-root><textarea></textarea><div data-preview></div><button data-pat-save></button>
 <section data-semantic-panel hidden><span data-semantic-status></span><select data-semantic-review><option>draft</option></select><span data-semantic-revision></span><pre data-semantic-comparison></pre><div data-semantic-lab><textarea data-semantic-original></textarea><textarea data-semantic-pmd></textarea><div data-semantic-live></div><span data-semantic-fidelity></span></div>
 ${['save-pmd','close','apply','copy','generate','mark','restore'].map(s=>'<button data-semantic-'+s+'></button>').join('')}</section></div>`);
 try{
  const {window}=dom,doc=window.document,editor=doc.querySelector('[data-root]'),input=editor.querySelector('textarea');
  editor.dataset.sourcePath=path;editor.dataset.documentId=id;input.defaultValue=source;window.confirm=()=>true;
  let applied=0,writes=0;
  editor.semanticOpenEditor=async()=>{input.value=source;return true;};
  editor.querySelector('[data-pat-save]').addEventListener('click',()=>writes++);
  installSemanticEditor(editor,input,editor.querySelector('[data-preview]'),{apply(p){applied++;input.value=p.after.value;return true;}},{loadCore:async()=>core});
  const picker=doc.querySelector('input[type=file]'),upload=doc.querySelector('[data-semantic-xmind-upload]');
  const select=chosen=>{Object.defineProperty(picker,'files',{configurable:true,value:[chosen]});picker.dispatchEvent(new window.Event('change'));};
  const until=async predicate=>{for(let i=0;i<200&&!predicate();i++)await new Promise(r=>setTimeout(r,10));assert.ok(predicate(),'async operation completed');};
  // Invalid selection produces a persistent, viewport-level error.
  select({name:'invalid.txt',size:1});
  const notice=doc.querySelector('[data-semantic-xmind-notice]');
  assert.equal(notice.parentNode,doc.body);
  assert.equal(notice.dataset.state,'error');assert.match(notice.textContent,/Importación no aplicada/);
  assert.equal(notice.querySelector('progress').hidden,true);
  let deliver;const reading=new Promise(resolve=>{deliver=resolve;});
  select({name:'edited.xmind',size:edited.length,arrayBuffer:()=>reading});
  assert.equal(notice.dataset.state,'progress');assert.equal(notice.querySelector('progress').hidden,false);assert.equal(upload.disabled,true);
  deliver(Uint8Array.from(edited).buffer);await until(()=>!upload.disabled);
  assert.equal(notice.dataset.state,'done');assert.match(notice.textContent,/Todavía no se ha guardado/);
  assert.equal(editor.querySelector('[data-semantic-fidelity]').textContent,'Literal coincide');
  assert.equal(editor.querySelector('[data-semantic-pmd]').value,result.body);
  assert.equal(applied,0);assert.equal(writes,0);assert.equal(input.value,source);
  editor.querySelector('[data-semantic-save-pmd]').click();await until(()=>writes===1);
  assert.equal(applied,1);
  const saved=mirrorArticle(input.value,path,id);
  assert.equal(saved.legal,article.legal);assert.equal(saved.item.record.revision,article.item.record.revision+1);
  assert.equal(saved.item.record.history.at(-1).body,article.item.body);
 }finally{dom.window.close();}

 const previous=root.notes;delete root.notes;
 await assert.rejects(importArticleXmind(core,zip(),source,path,id),/identidad AstroXmind/);
 root.notes=previous;
 first[0].title='Texto alterado.';
 await assert.rejects(importArticleXmind(core,zip(),source,path,id),/literal/);
});


