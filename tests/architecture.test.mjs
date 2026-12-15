import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {posix} from 'node:path';
import ts from 'typescript';
import {orderedCells,topicTitle,structuralMarker} from '../src/lib/xmind-cells.mjs';
import {renderEditorMarkdown} from '../src/lib/markdown-gfm.mjs';
import {semanticLabRows} from '../src/lib/pmd-rows.mjs';
import {reviewRange} from '../scripts/git-review.mjs';

const read=file=>readFileSync(file,'utf8');
const entries=dir=>readdirSync(dir,{recursive:true}).map(name=>dir+'/'+name.replaceAll('\\','/'));
const table='examples/astro-component-lab/src/components/';
const lab='experiments/phase1/calibration/';
const cache=new Map();
function dependencies(file){
  if(!cache.has(file)){
    const refs=ts.preProcessFile(read(file),true,true).importedFiles;
    cache.set(file,refs.map(ref=>ref.fileName).filter(name=>name.startsWith('.'))
      .map(name=>posix.join(posix.dirname(file),name)));
  }
  return cache.get(file);
}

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
  const files=[...entries('src'),...entries('examples/astro-component-lab/src')];
  for(const name of ['TreeTable.astro','tree-table-model.ts','tree-table.css']){
    assert.deepEqual(files.filter(f=>posix.basename(f)===name),[table+name]);
  }
  for(const file of ['wiki-editor','wiki-editor-transform','pmd-rows']){
    assert.ok(dependencies('src/lib/'+file+'.mjs').includes('src/lib/markdown-gfm.mjs'),file);
  }
  for(const file of ['scripts/tt05-bridge.mjs','scripts/tt-native-create.mjs','src/lib/semantic-lab-xmind.mjs',lab+'modern.mjs',lab+'native-contract.mjs']){
    const deps=dependencies(file);
    assert.ok(deps.includes('src/lib/xmind-cells.mjs'),file);
    assert.ok(!deps.includes('src/lib/wiki-editor.mjs')&&!deps.includes('src/lib/semantic-lab.mjs'),file);
  }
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
