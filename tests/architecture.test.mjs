import test from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync} from 'node:fs';
import {posix} from 'node:path';
import {dependencies,reachable} from '../scripts/architecture.mjs';
import {orderedCells,topicTitle,structuralMarker} from '../src/lib/xmind-cells.mjs';
import {renderEditorMarkdown} from '../src/lib/markdown-gfm.mjs';
import {semanticLabRows} from '../src/lib/pmd-rows.mjs';
import {reviewRange} from '../scripts/git-review.mjs';

const entries=dir=>readdirSync(dir,{recursive:true}).map(name=>dir+'/'+name.replaceAll('\\','/'));
const table='examples/astro-component-lab/src/components/';
const lab='experiments/phase1/calibration/';
test('Los módulos compartidos no importan experimentos ni forman ciclos en src/lib',()=>{
  const done=new Set(),stack=new Set();
  function visit(file){
    if(done.has(file))return;
    assert.ok(!stack.has(file),[...stack,file].join(' → '));
    stack.add(file);
    for(const to of dependencies(file)){
      assert.ok(!to.startsWith('experiments/'),file+' → '+to);
      if(to.startsWith('src/lib/') && /\.(mjs|js|ts)$/.test(to))visit(to);
    }
    stack.delete(file);
    done.add(file);
  }
  for(const file of entries('src/lib').filter(f=>/\.(mjs|js|ts)$/.test(f)))visit(file);
});

test('TreeTable, GFM, orden de celdas y núcleo verificado conservan una implementación compartida',()=>{
  for(const file of ['src/lib/xmind-pmd.mjs','scripts/tt-native-create.mjs','src/lib/wiki-editor-mdx.mjs',
    'src/lib/wiki-editor-inspector.mjs','src/lib/wiki-editor-node-inspector.mjs','src/lib/wiki-editor-transform.mjs'])
    assert.ok(dependencies(file).includes('src/lib/pmd-rows.mjs'),file);
  const files=[...entries('src'),...entries('examples/astro-component-lab/src')];
  for(const name of ['TreeTable.astro','tree-table-model.ts','tree-table.css']){
    assert.deepEqual(files.filter(f=>posix.basename(f)===name),[table+name]);
  }
  for(const file of ['wiki-editor','pmd-rows']){
    assert.ok(dependencies('src/lib/'+file+'.mjs').includes('src/lib/markdown-gfm.mjs'),file);
  }
  for(const file of ['scripts/tt05-bridge.mjs','scripts/tt-native-create.mjs','src/lib/semantic-lab-xmind.mjs',lab+'modern.mjs',lab+'native-contract.mjs']){
    const modules=reachable(file);
    assert.ok(modules.has('src/lib/xmind-cells.mjs')&&modules.has('src/lib/pmd-rows.mjs'),file);
    assert.ok(!modules.has('src/lib/wiki-editor.mjs')&&!modules.has('src/lib/semantic-lab.mjs'),file);
  }
  for(const file of ['scripts/tt05-bridge.mjs','src/lib/semantic-lab-xmind.mjs','src/lib/tt05-workspace.mjs',lab+'modern.mjs'])
    assert.ok(dependencies(file).includes('src/lib/xmind-pmd.mjs'),file);
  for(const name of ['modern-cli','modern-pack','windows-pack','modern.test','windows.test','source-recovery.test']){
    assert.ok(dependencies(lab+name+'.mjs').includes(lab+'verified-lab-core.mjs'),name);
  }
});

test('PMD conserva orden numérico, texto, saltos y etiquetas completas',()=>{
  const rows=[[{key:'10'}],[{key:'2'}]];
  assert.deepEqual(orderedCells(rows).map(c=>c.key),['2','10']);
  assert.equal(rows[0][0].key,'10');
  assert.equal(topicTitle('<strong>Á &amp; B</strong><br />\r\nC'),'Á & B\nC');
  for(const label of ['Ñ)','iv.','1.2.','9.ª','10.º'])assert.ok(structuralMarker(label));
  for(const label of ['01.º','a) texto','1.°',' 1.º'])assert.ok(!structuralMarker(label));
  assert.doesNotMatch(renderEditorMarkdown('<script>alert(1)</script>'),/<script>/);
  const pmd='- **Título** [role=heading; readable=true; numbering=none]\n  - Uno<br />dos [numbering=none]';
  assert.deepEqual(semanticLabRows('```pmd\n'+pmd+'\n```'),semanticLabRows(pmd));
});

test('La revisión de cambios rechaza bases Git ambiguas antes de leer el diff',()=>{
  for(const ref of ['main','--all','HEAD~2','123abc'])assert.throws(()=>reviewRange(ref),/Base Git inválida/);
});

test('El archivo y el contrato conservan ordinales separados y saltos explícitos',async()=>{
  const {createSemanticArchive}=await import('../src/lib/xmind-pmd.mjs');
  const {deriveCells}=await import('../experiments/phase1/calibration/native-contract.mjs');
  const core={zipSync:entries=>entries,strToU8:s=>s};
  const pmd='- **Raíz** [role=heading; readable=true; numbering=none]\n  - 1.º [numberingOrigin=original; numbering=none]\n    - Uno<br />dos [numbering=none]';
  const {archive}=createSemanticArchive(core,pmd,'Prueba');
  const root=JSON.parse(archive['content.json'])[0].rootTopic;
  const marker=root.children.attached[0];
  const titles=[root.title,marker.title,marker.children.attached[0].title];
  assert.deepEqual(titles,['Raíz','1.º','Uno\ndos']);
  assert.deepEqual(deriveCells(pmd).map(c=>c.title),titles);
  const invalid=pmd.replace('1.º','1.º texto');
  assert.throws(()=>deriveCells(invalid),/BIND_MARKER/);
  assert.throws(()=>createSemanticArchive(core,invalid,'Prueba'),/celda propia/);
});
