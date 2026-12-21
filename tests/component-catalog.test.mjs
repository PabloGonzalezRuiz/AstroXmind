import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { test } from 'node:test';
import Ajv from 'ajv';
import { JSDOM } from 'jsdom';
import catalog from '../examples/astro-component-lab/src/catalog/components.json' with { type: 'json' };
import schema from '../examples/astro-component-lab/src/catalog/components.schema.json' with { type: 'json' };
import { buildTreeTableRows, treeReadingSegments, renderTreeTableHtml } from '../examples/astro-component-lab/src/components/tree-table-model.ts';
import { splitEditorMdx, treeProperties } from '../src/lib/wiki-editor-mdx.mjs';
import { renderEditorMarkdown } from '../src/lib/wiki-editor.mjs';
import {readTreeReadingPlan,treeReadingRange} from '../src/lib/tree-reading-plan.mjs';
import {diagnosticsFor,installDiagnostics,sanitizeDiagnosticReport} from '../src/lib/diagnostics.mjs';
import {installTreeTableReading} from '../src/lib/eco/tree-table-reading.mjs';
import {piperPlayer} from '../src/lib/eco/piper-player.mjs';

const root = new URL('../', import.meta.url);
const tree = catalog.components['tree-table'];
const read = path => readFileSync(new URL(path, root), 'utf8');
const rows = (html, props) => buildTreeTableRows(html, props).flat();
const single = label => `<ul><li>${label}</li></ul>`;

test('TT-06 Piper player sanitizes worker failures and does not play a cancelled inference',async()=>{
  const dom=new JSDOM('');try{const {window}=dom;let current,started=0;
    window.Worker=class{constructor(){current=this;}postMessage(message){this.message=message;}terminate(){}};
    window.AudioContext=class{state='running';resume(){return Promise.resolve();}decodeAudioData(){return Promise.resolve({});}createBufferSource(){return {connect(){},disconnect(){},start(){started++;},stop(){}};}};
    const player=piperPlayer(window,'/local-worker.js');await player.unlock();const errors=[];
    const first=player.play('PRIVATE',()=>{},code=>errors.push(code));current.onmessage({data:{id:current.message.id,code:'PRIVATE ERROR'}});await first;assert.deepEqual(errors,['TTS_PIPER_LOAD_FAILED']);
    const cancelled=player.play('PRIVATE',()=>{},code=>errors.push(code));player.stop();current.onmessage({data:{id:current.message.id,buffer:new window.ArrayBuffer(44)}});await cancelled;assert.equal(started,0);assert.equal(errors.length,1);
  }finally{dom.window.close();}
});

test('TT-06 reading controller uses semantic text, loop, cancellation, Piper and sanitized failures',async()=>{
  const model=buildTreeTableRows('<ul><li>Rama<ul><li>1. Original [numberingOrigin=original; numbering=none]</li><li>Editorial [numbering=arabic]</li><li>Secreto descriptor [role=descriptor]</li></ul></li></ul>',{profile:'study',numbering:'path'});
  const dom=new JSDOM(renderTreeTableHtml(model));
  try{
    const {window}=dom,table=window.document.querySelector('astro-xmind-tree-table');installDiagnostics(window);
    const spoken=[];let restored=0,cancels=0;
    const snapshot={folded:['0'],x:12,y:5};table.captureReadingState=()=>snapshot;table.restoreReadingState=s=>{assert.equal(s,snapshot);restored++;};table.setReadingTarget=()=>{};table.revealNode=key=>table.querySelector(`td[data-tree-key="${key}"]`);
    const player={unlock:()=>Promise.resolve(),play:(text,onend,onerror)=>spoken.push({text,onend,onerror}),stop:()=>cancels++};
    installTreeTableReading(table,table.querySelector('.tree-table-frame'),undefined,player);
    const click=mode=>table.querySelector(`[data-tree-read="${mode}"]`).click(), loop=table.querySelector('[data-tree-read-loop]');
    click('all');await Promise.resolve();assert.equal(spoken[0].text,'Rama');spoken[0].onend();assert.equal(spoken[1].text,'1. Original');assert.equal(table.querySelectorAll('[data-tree-reading-active]').length,2);spoken[1].onend();assert.equal(spoken[2].text,'Editorial');assert.equal(table.querySelectorAll('[data-tree-reading-active]').length,1);loop.checked=true;spoken[2].onend();assert.equal(spoken[3].text,'Rama');click('stop');assert.equal(restored,1);assert.equal(cancels,1);spoken[3].onend();assert.equal(spoken.length,4);assert.equal(table.querySelectorAll('[data-tree-reading-active]').length,0);
    loop.checked=false;const range=window.document.createRange();range.selectNodeContents(table.querySelector('td[data-tree-key="2"] .tree-label'));window.getSelection().addRange(range);click('selected');await Promise.resolve();assert.equal(spoken.at(-1).text,'Editorial');spoken.at(-1).onerror('TTS_PIPER_SYNTH_FAILED');assert.equal(restored,2);assert.ok(diagnosticsFor(window).report().events.some(e=>e.code==='TTS_PIPER_SYNTH_FAILED'));assert.doesNotMatch(JSON.stringify(diagnosticsFor(window).report()),/Secreto descriptor|Editorial/);
    click('all');await Promise.resolve();spoken.at(-1).onerror('TTS_PIPER_LOAD_FAILED');assert.ok(diagnosticsFor(window).report().events.some(e=>e.code==='TTS_PIPER_LOAD_FAILED'));
    const dock=table.querySelector('.tree-eco-dock'),pause=dock.querySelector('[data-eco-pause]');
    assert.equal(dock.hidden,false);assert.equal(dock.dataset.ecoState,'error');assert.equal(pause.disabled,true);click('all');await Promise.resolve();assert.equal(dock.hidden,false);assert.equal(dock.dataset.ecoState,'reading');
    const stale=spoken.at(-1);pause.click();assert.equal(pause.textContent,'Reanudar');stale.onend();assert.equal(spoken.at(-1),stale);
    pause.click();await Promise.resolve();assert.equal(spoken.at(-1).text,'Rama');assert.notEqual(spoken.at(-1),stale);
    dock.querySelector('[data-eco-next]').click();assert.equal(spoken.at(-1).text,'1. Original');
    dock.querySelector('[data-eco-prev]').click();assert.equal(spoken.at(-1).text,'Rama');
    dock.querySelector('[data-eco-stop]').click();assert.equal(dock.hidden,true);assert.equal(table.querySelectorAll('[data-tree-reading-active]').length,0);

  }finally{dom.window.close();}
});

test('TT-06 preparation: semantic plan survives detached cells, scopes keys and diagnoses invalid input',()=>{
  const model=buildTreeTableRows('<ul><li>Rama<ul><li>1. Original &amp; texto [numberingOrigin=original; numbering=none]</li><li>Editorial [numbering=arabic]</li><li>Descripción [role=descriptor]</li><li>Observación</li></ul></li></ul>',{profile:'study',numbering:'path'});
  const dom=new JSDOM(renderTreeTableHtml(model)+renderTreeTableHtml(model));
  try{
    const [table,other]=dom.window.document.querySelectorAll('astro-xmind-tree-table');
    const plan=readTreeReadingPlan(table);assert.deepEqual(plan,treeReadingSegments(model));
    assert.deepEqual(plan.map(s=>s.text),['Rama','1. Original & texto','Editorial','Observación']);
    table.querySelector('tbody').replaceChildren();assert.deepEqual(readTreeReadingPlan(table),plan);
    assert.deepEqual(treeReadingRange(plan,plan[1].key,plan[2].key).map(s=>s.text),['1. Original & texto','Editorial']);
    assert.deepEqual(treeReadingRange(plan,plan[2].key,plan[2].key,true).map(s=>s.text),['Editorial','Observación']);
    assert.deepEqual(treeReadingRange(plan,'missing'),[]);
    other.setAttribute('data-tree-reading-plan',JSON.stringify([{key:'1',text:'PRIVATE'},{key:'1',text:'PRIVATE'}]));
    assert.throws(()=>readTreeReadingPlan(other),/TTS_TREE_PLAN_INVALID/);
    const report=diagnosticsFor(dom.window).report();assert.ok(report.events.some(e=>e.phase==='lectura.audio'&&e.code==='TTS_TREE_PLAN_INVALID'));assert.doesNotMatch(JSON.stringify(report),/PRIVATE/);
    assert.deepEqual(readTreeReadingPlan(table),plan);
  }finally{dom.window.close();}
});

test('TT05: the explicit bound reference survives a missing annotation separator',()=>{
  const bound=rows(single('PATATA[numbering=none; id=ref-xm-abc]'))[0];
  assert.equal(bound.referenceId,'ref-xm-abc');assert.equal(bound.labelHtml,'PATATA');
  const ordinary=rows(single('PATATA[numbering=none; id=ref-normal]'))[0];
  assert.equal(ordinary.referenceId,undefined);assert.match(ordinary.labelHtml,/id=ref-normal/);
});

test('TT-04: editable article 159 projection reads the exact legal text, without editorial labels', () => {
  const path='src/examples/tree-table/articulo-159.mdx';
  const part=splitEditorMdx(read(path),path).parts.find(p=>p.tree);
  assert.ok(part);
  const model=buildTreeTableRows(renderEditorMarkdown(part.markdown),treeProperties(part.opening));
  const stem='src/content/docs/fuentes/legislacion/000_constitucion-1978/1830-articulo-159';
  const sources=['.md','.mdx'].map(ext=>stem+ext).filter(p=>existsSync(new URL(p,root)));
  assert.equal(sources.length,1,'Article 159 must have exactly one canonical source');
  const source=read(sources[0]);
  const literal=literalReviewSource(source.split('## Texto legal consolidado (BOE)')[1].split('## Elaboración de estudio')[0],'Artículo 159');
  const normalize=s=>s.replace(/\s+/gu,' ').trim();
  assert.equal(normalize(treeReadingSegments(model).map(s=>s.text).join(' ')),normalize(literal));
  assert.deepEqual(model.flat().filter(c=>c.numberingOrigin==='original').map(c=>c.numberLabel),['1.','2.','3.','4.','5.']);
  assert.equal(model.flat().filter(c=>c.enumerationDiagnostic).length,0);
});

test('catalog validates against versioned schema and rejects malformed descriptors', () => {
  const validate = new Ajv({ allErrors: true, allowUnionTypes: true }).compile(schema);
  assert.equal(validate(catalog), true, JSON.stringify(validate.errors));
  const invalid = structuredClone(catalog);
  delete invalid.components['tree-table'].properties.node.start.label;
  assert.equal(validate(invalid), false);
  invalid.schemaVersion = 2;
  assert.equal(validate(invalid), false);
});

test('catalog import, stylesheet, enum defaults and all rule references are consistent', () => {
  for (const component of Object.values(catalog.components)) {
    assert.ok(existsSync(new URL(component.import.path, root)));
    const allProperties = new Map(Object.entries(component.properties).flatMap(([scope, properties]) => Object.entries(properties).map(([key, value]) => [`${scope}.${key}`, value])));
    for (const descriptor of allProperties.values()) {
      if (descriptor.type === 'enum') {
        assert.ok(descriptor.values.includes(descriptor.default));
        assert.deepEqual(Object.keys(descriptor.valueLabels).sort(), [...descriptor.values].sort());
      }
      if (descriptor.constraints?.pattern) assert.doesNotThrow(() => new RegExp(descriptor.constraints.pattern));
    }
    assert.equal(new Set(component.rules.map(rule => rule.id)).size, component.rules.length);
    for (const rule of component.rules) {
      assert.ok(allProperties.has(rule.target), rule.target);
      const condition = allProperties.get(rule.condition.property);
      assert.ok(condition || rule.condition.property === 'node.hasChildren', rule.condition.property);
      if (condition?.type === 'enum') assert.ok(condition.values.includes(rule.condition.equals));
      if (condition?.type === 'boolean' || rule.condition.property === 'node.hasChildren') assert.equal(typeof rule.condition.equals, 'boolean');
    }
    for (const style of component.classes.known) assert.ok(read(style.stylesheet).includes(`td.${style.name}`));
  }
  assert.equal(tree.classes.allowCustom, true);
  assert.equal(tree.content.indentSpaces, 2);
});

test('TreeTable component properties match actual defaults and accepted values', () => {
  assert.deepEqual(Object.keys(tree.properties.component).sort(), ['collapsible', 'descriptorCase', 'enumerationCase', 'floating', 'foldMode', 'folded', 'levelClasses', 'numbering', 'numberingLayout', 'profile']);
  const html = '<ul><li>Raíz [numbering=arabic; tiered=true]<ul><li>Hijo</li></ul></li></ul>';
  assert.equal(rows(html)[0].numberLabel, undefined);
  assert.equal(rows(html)[0].collapsible, false);
  assert.equal(rows(html)[0].folded, false);
  for (const mode of tree.properties.component.numbering.values) assert.doesNotThrow(() => rows(html, { numbering: mode }));
  assert.equal(rows(html, { numbering: 'siblings' })[1].numberLabel, '1.');
  assert.equal(rows(html, { numbering: 'path' })[1].numberLabel, '1.1.');
  assert.throws(() => rows(html, { numbering: 'bad' }), /numbering/);
  for (const key of ['collapsible', 'folded']) assert.throws(() => rows(html, { [key]: 'bad' }), new RegExp(key));
  assert.throws(() => rows(html, { levelClasses: '1:A;1:B' }), /duplicado/);
  assert.throws(() => rows('<p>no es una lista</p>'), /exactamente una lista/);
});

test('node numbering dependencies, inheritance, cut and counter agree with the catalog', () => {
  assert.deepEqual(Object.keys(tree.properties.node).sort(), ['class', 'collapsible', 'foldMode', 'folded', 'id', 'numbering', 'numberingOrigin', 'readable', 'role', 'start', 'tiered']);
  assert.equal(tree.properties.node.start.inheritance, 'none');
  for (const annotation of ['start=2', 'tiered=true', 'tiered=false', 'numbering=none; start=2']) assert.throws(() => rows(single(`Raíz [${annotation}]`)), /requieren numeración activa/);
  for (const start of ['0', '-1', '1.5', '9007199254740992']) assert.throws(() => rows(single(`Raíz [numbering=arabic; start=${start}]`)), /entero mayor/);
  const html = '<ul><li>A [numbering=arabic; tiered=true; start=3]<ul><li>B [start=5]<ul><li>C</li></ul></li><li>D</li><li>Sin [numbering=none]<ul><li>Reactivar [numbering=arabic]</li></ul></li></ul></li></ul>';
  const cells = rows(html, { numbering: 'path' });
  const value = label => cells.find(cell => cell.labelHtml === label).numberLabel;
  assert.equal(value('A'), '3.');
  assert.equal(value('B'), '3.5.');
  assert.equal(value('C'), '3.5.1.');
  assert.equal(value('D'), '3.6.');
  assert.equal(value('Sin'), undefined);
  assert.equal(value('Reactivar'), '1.');
});

test('folded is inherited but only effective for collapsible branches, and classes follow precedence', () => {
  const html = '<ul><li>A [class=Custom]<ul><li>B [collapsible=false]<ul><li>C [collapsible=true]<ul><li>D</li></ul></li></ul></li><li>E [class=none]</li></ul></li></ul>';
  const cells = rows(html, { collapsible: true, folded: true, levelClasses: '1:ArticuloCabecera' });
  const cell = label => cells.find(item => item.labelHtml === label);
  assert.equal(cell('A').folded, true);
  assert.equal(cell('B').folded, false);
  assert.equal(cell('C').folded, true);
  assert.equal(cell('D').folded, false);
  assert.equal(cell('A').resolvedClass, 'Custom');
  assert.equal(cell('B').resolvedClass, 'ArticuloCabecera');
  assert.equal(cell('C').resolvedClass, 'ArticuloCabecera');
  assert.equal(cell('E').resolvedClass, 'none');
  assert.throws(() => rows(single('A [class=invalid!]')), /nombre CSS/);
});

test('reference IDs are local, validated and not inherited', () => {
  assert.equal(tree.properties.node.id.inheritance, 'none');
  const cells = rows('<ul><li>A [id=ref-a]<ul><li>B</li></ul></li></ul>');
  assert.equal(cells[0].referenceId, 'ref-a');
  assert.equal(cells[1].referenceId, undefined);
  assert.throws(() => rows(single('A [id=bad]')), /ref-nombre/);
  assert.throws(() => rows('<ul><li>A [id=ref-a]</li><li>B [id=ref-a]</li></ul>'), /id duplicado/);
});

test('TT-03.1: local reading semantics and structural numbering are independent of folding', () => {
  const html = '<ul><li>Rótulo [role=descriptor; id=ref-rotulo; collapsible=true; folded=true]<ul><li>Texto 159 [numbering=arabic; id=ref-texto]</li><li>Otro [readable=false]</li><li>Leer [role=descriptor; readable=true]</li></ul></li></ul>';
  const cells = buildTreeTableRows(html, { numbering: 'siblings' });
  assert.deepEqual(treeReadingSegments(cells).map(s => s.text), ['Texto 159', 'Leer']);
  assert.equal(cells.flat()[0].readable, false);
  assert.match(renderTreeTableHtml(cells), /data-tree-role="descriptor" data-tree-readable="false"/);
  assert.throws(() => rows(single('X [role=bad]')), /role/);
  assert.throws(() => rows(single('X [readable=bad]')), /readable/);
});

test('TT-03.7: original labels remain literal and readable; editorial numbers do not', () => {
  const html='<ul><li>Rama [role=heading]<ul><li>1. <strong>Original</strong> [numberingOrigin=original]</li><li>Editorial [numbering=arabic]</li><li>a) Alternativa [numberingOrigin=original]</li><li>IV. Romano [numberingOrigin=original; readable=false]</li><li>• Viñeta [numberingOrigin=original]</li><li>2024 es el año</li><li>Prefijo ambiguo [numberingOrigin=original]</li><li>Otra editorial [numbering=arabic]</li></ul></li></ul>';
  const table=buildTreeTableRows(html,{profile:'study',numbering:'siblings',collapsible:true});
  const cells=table.flat();
  assert.deepEqual(cells.map(c=>c.numberLabel),[undefined,'1.','1.','a)','IV.','•',undefined,undefined,'2.']);
  assert.deepEqual(treeReadingSegments(table).map(s=>s.text),['Rama','1. Original','Editorial','a) Alternativa','IV.','• Viñeta','2024 es el año','Prefijo ambiguo','Otra editorial']);
  const doc=new JSDOM(renderTreeTableHtml(table)).window.document;
  const labels=[...doc.querySelectorAll('td[data-tree-number-for]')];
  assert.deepEqual(labels.map(c=>[c.textContent,c.dataset.treeNumberOrigin,c.hasAttribute('aria-hidden')]),[['1.','original',false],['1.','editorial',true],['a)','original',false],['IV.','original',false],['•','original',false],['2.','editorial',true]]);
  assert.equal(doc.querySelector('[data-tree-key="1"]').textContent,'Original');
  assert.equal(doc.querySelector('[data-tree-key="7"]').dataset.treeEnumerationDiagnostic,'original-prefix-ambiguous');
  assert.throws(()=>rows(single('a) Original [numberingOrigin=original; numbering=arabic]')),/incompatible/);
  assert.equal(rows(single('a) Original [numberingOrigin=original]'),{profile:'study'})[0].numberLabel,'a)');
});

test('TT-03.2: separate numbering has no gaps or duplicate semantic cells', () => {
  const html = '<ul><li>Raíz<ul><li>A [numbering=arabic; tiered=true]<ul><li>B</li><li>C [numbering=none]</li></ul></li><li>Cola [numbering=none]</li></ul></li><li>Final</li></ul>';
  const classic = buildTreeTableRows(html, {numbering:'path'});
  const separate = buildTreeTableRows(html, {numbering:'path', numberingLayout:'separate'});
  assert.deepEqual(treeReadingSegments(classic), treeReadingSegments(separate));
  const doc = new JSDOM(renderTreeTableHtml(separate)).window.document;
  assert.equal(doc.querySelectorAll('td[data-tree-number-for]').length, 2);
  assert.equal(doc.querySelectorAll('td[data-tree-key]').length, 6);
  assert.equal(doc.querySelectorAll('td.tree-number-cell[aria-hidden="true"]').length, 2);
  const grid = [];
  for (const [r,tr] of [...doc.querySelectorAll('tr')].entries()) {
    grid[r] ??= [];
    let col = 0;
    for (const cell of tr.cells) {
      while(grid[r][col]) col++;
      for(let y=r;y<r+cell.rowSpan;y++) {
        grid[y] ??= [];
        for(let x=col;x<col+cell.colSpan;x++) {
          assert.equal(grid[y][x],undefined,'overlap');
          grid[y][x]=true;
        }
      }
      col+=cell.colSpan;
    }
  }
  assert.ok(grid.every(row=>row.length===5 && Array.from(row).every(Boolean)));
  assert.equal(new JSDOM(renderTreeTableHtml(classic)).window.document.querySelectorAll('.tree-number-cell').length,0);
  assert.throws(()=>buildTreeTableRows(html,{numberingLayout:'bad'}),/numberingLayout/);
});

test('TT-03.2: explicit single root heading spans the numbered content grid only in separate mode', () => {
  const html = '<ul><li>Artículo 159 [role=heading; id=ref-articulo; collapsible=true]<ul><li>A [numbering=arabic]<ul><li>B</li></ul></li><li>C [numbering=none]</li></ul></li></ul>';
  const separate = buildTreeTableRows(html,{numbering:'path',numberingLayout:'separate'});
  const doc = new JSDOM(renderTreeTableHtml(separate)).window.document;
  const header = doc.querySelector('td[data-tree-header]');
  assert.equal(header.id,'ref-articulo');
  assert.equal(header.colSpan,4);
  assert.equal(header.rowSpan,1);
  assert.equal(doc.querySelector('tr').cells.length,1);
  assert.equal(doc.querySelectorAll('td[data-tree-key]').length,4);
  assert.equal(treeReadingSegments(separate)[0].text,'Artículo 159');
  assert.equal(new JSDOM(renderTreeTableHtml(buildTreeTableRows(html,{numbering:'path'}))).window.document.querySelector('[data-tree-header]'),null);
});

test('TT-03.3: study presentation is opt-in and does not change readable text', () => {
  const html = '<ul><li>Rótulo [role=descriptor]<ul><li>ministros y secretarios de estado [numbering=arabic]</li><li>Literal<br> siguiente</li></ul></li></ul>';
  const classic = buildTreeTableRows(html,{numbering:'siblings'});
  const study = buildTreeTableRows(html,{numbering:'siblings',profile:'study'});
  assert.deepEqual(treeReadingSegments(classic),treeReadingSegments(study));
  const doc = new JSDOM(renderTreeTableHtml(study)).window.document;
  assert.ok(doc.querySelector('[data-tree-profile="study"][data-numbering-layout="separate"]'));
  assert.ok(doc.querySelector('[data-tree-role="descriptor"] .tree-uppercase'));
  assert.ok(doc.querySelector('[data-tree-role="descriptor"] .tree-sticky'));
  assert.ok(doc.querySelector('.tree-capitalize'));
  assert.match(doc.querySelector('.tree-capitalize').innerHTML,/ministros(?:&nbsp;|\u00a0)y secretarios de(?:&nbsp;|\u00a0)estado/);
  assert.equal(new JSDOM(renderTreeTableHtml(classic)).window.document.querySelector('.tree-sticky'),null);
  const override = new JSDOM(renderTreeTableHtml(buildTreeTableRows(html,{profile:'study',numberingLayout:'inline',descriptorCase:'original',floating:'false'}))).window.document;
  assert.equal(override.querySelector('.tree-uppercase,.tree-sticky,.tree-number-cell'),null);
  assert.throws(()=>buildTreeTableRows(html,{profile:'bad'}),/profile/);
});

test('TT-03.4: selective folding requires a visible dedicated number cell', () => {
  const html='<ul><li>Rama<ul><li>A [numbering=arabic]<ul><li>B</li></ul></li><li>Cola [numbering=none]</li></ul></li></ul>';
  const study=buildTreeTableRows(html,{profile:'study',collapsible:true,numbering:'none'});
  const cells=study.flat();
  assert.equal(cells[0].foldMode,'numbered');
  assert.equal(cells[0].hiddenCount,0);
  assert.equal(cells.find(c=>c.labelHtml==='A').enumerated,false);
  assert.equal(cells.find(c=>c.labelHtml==='Cola').enumerated,false);
  const doc=new JSDOM(renderTreeTableHtml(study)).window.document;
  assert.equal(doc.querySelector('[data-tree-key="0"]').querySelector('.tree-toggle'),null);
  assert.deepEqual(treeReadingSegments(study).map(s=>s.text),['Rama','A','B','Cola']);
  assert.equal(buildTreeTableRows(html,{collapsible:true}).flat()[0].foldMode,'branch');
  assert.equal(buildTreeTableRows(html,{profile:'study',collapsible:true,foldMode:'branch'}).flat()[0].hiddenCount,2);
  assert.throws(()=>buildTreeTableRows(html,{foldMode:'bad'}),/foldMode/);
});


test('TT05 editorial counters: roman, alphabetic, mixed paths and reading isolation',()=>{
 const html='<ul><li>Raíz [numbering=roman-upper; tiered=true; start=4]<ul><li>Primero [numbering=alpha-lower; start=26]</li><li>Segundo [numbering=alpha-lower]</li><li>Tercero [numbering=roman-lower]</li><li>Corte [numbering=none]<ul><li>Reinicio [numbering=alpha-upper]</li></ul></li></ul></li></ul>';
 const model=buildTreeTableRows(html,{numbering:'path',profile:'study'});
 assert.deepEqual(model.flat().map(c=>c.numberLabel),['IV.','IV.z.','IV.aa.','IV.xxviii.',undefined,'A.']);
 assert.deepEqual(treeReadingSegments(model).map(s=>s.text),['Raíz','Primero','Segundo','Tercero','Corte','Reinicio']);
 const dom=new JSDOM(renderTreeTableHtml(model));assert.equal(dom.window.document.querySelectorAll('td.tree-number-cell[aria-hidden="true"]').length,5);dom.window.close();
 assert.equal(rows(single('X [numbering=roman-upper; start=3999]'),{numbering:'siblings'})[0].numberLabel,'MMMCMXCIX.');
 assert.throws(()=>rows(single('X [numbering=roman-upper; start=4000]')),/TREE_NUMBER_RANGE/);
 assert.throws(()=>rows(single('X [numbering=invalid]')),/TREE_NUMBER_FORMAT_INVALID/);
 assert.throws(()=>rows(single('I. Original [numberingOrigin=original; numbering=roman-upper]')),/incompatible/);
});


test('TT05 acceptance fixture: expected numbering and literal reading',()=>{
 const path='src/examples/tree-table/estudio-enumeraciones.mdx';const part=splitEditorMdx(read(path),path).parts.find(p=>p.tree);assert.ok(part);const table=buildTreeTableRows(renderEditorMarkdown(part.markdown),treeProperties(part.opening));const cells=table.flat();assert.deepEqual(cells.filter(c=>c.numberLabel).map(c=>c.numberLabel),['IV.','IV.a.','IV.b.','V.','ix.','x.','Z.','AA.','a.','b.','IV.']);assert.ok(treeReadingSegments(table).some(s=>s.text==='IV. Epígrafe literal'));assert.ok(treeReadingSegments(table).some(s=>s.text==='Caso veintisiete'));assert.ok(!treeReadingSegments(table).some(s=>s.text.startsWith('AA.')));assert.ok(cells.some(c=>c.labelHtml==='Observación común'&&!c.enumerated));
});


test('TT05 mixed selective folding uses dedicated number cells, not provenance',()=>{
 const part=splitEditorMdx(read('src/examples/tree-table/estudio-enumeraciones.mdx'),'src/examples/tree-table/estudio-enumeraciones.mdx').parts.find(p=>p.tree);
 const cells=buildTreeTableRows(renderEditorMarkdown(part.markdown),treeProperties(part.opening)).flat();
 for(const name of ['Romano mayúscula','Romano minúscula','Letras mayúsculas','Letras minúsculas']){const c=cells.find(c=>c.labelHtml===name);assert.equal(c.foldMode,'numbered');assert.equal(c.hiddenCount,name==='Letras minúsculas'?3:2);}
 assert.equal(cells.find(c=>c.numberingOrigin==='original').enumerated,true);
 assert.equal(cells.find(c=>c.labelHtml==='Observación común').enumerated,false);
});

test('TT05: marked native counters share sequence and preserve raw title while reading the original number',()=>{
 const cells=buildTreeTableRows('<ul><li>Rama [numbering=none]<ul><li>Primero [numberingOrigin=original; numbering=arabic]</li><li>Segundo [numbering=arabic]</li><li>Tercero [numberingOrigin=original; numbering=arabic]</li><li>Observación [numbering=none]</li></ul></li></ul>',{profile:'study',numbering:'path',collapsible:true});
 assert.deepEqual(cells.flat().filter(c=>c.numberLabel).map(c=>[c.numberLabel,c.numberingOrigin,c.labelHtml]),[['1.','original','Primero'],['2.','editorial','Segundo'],['3.','original','Tercero']]);
 assert.equal(cells.flat()[0].hiddenCount,3);
 assert.deepEqual(treeReadingSegments(cells).map(s=>s.text),['Rama','1. Primero','Segundo','3. Tercero','Observación']);
});

import {installEcoReading} from '../src/lib/eco/eco-reading.mjs';

test('TT-06.1 Eco accepts a non-TreeTable adapter and cancels previous sessions',async()=>{
  const dom=new JSDOM('<main><section id="a"></section><section id="b"></section></main>');
  try{const {window}=dom,spoken=[],restored=[],events=[];let stops=0;
    window.addEventListener('astroxmind:component-diagnostic',event=>events.push(event.detail));
    const player={unlock:()=>Promise.resolve(),stop:()=>stops++,play:(text,end,error)=>spoken.push({text,end,error})};
    const setup=id=>{const frame=window.document.getElementById(id);const adapter={label:'Documento',allLabel:'Leer documento',plan:()=>[{key:id,text:'PRIVATE '+id}],capture:()=>id,restore:s=>restored.push(s),reveal:()=>true};return installEcoReading(adapter,frame,undefined,player);};
    const cleanA=setup('a'),cleanB=setup('b');const click=id=>window.document.querySelector('#'+id+' [data-tree-read="all"]').click();
    click('a');await Promise.resolve();assert.equal(spoken[0].text,'PRIVATE a');
    click('b');await Promise.resolve();assert.deepEqual(restored,['a']);assert.equal(spoken[1].text,'PRIVATE b');spoken[0].end();assert.equal(spoken.length,2);
    spoken[1].error('TTS_PIPER_SYNTH_FAILED');assert.deepEqual(restored,['a','b']);assert.ok(stops>=2);assert.ok(events.some(e=>e.code==='TTS_PIPER_SYNTH_FAILED'));assert.doesNotMatch(JSON.stringify(events),/PRIVATE/);cleanA();cleanB();
  }finally{dom.window.close();}
});

import {markdownReadingPlan,installMarkdownReading} from '../src/lib/eco/markdown-reading.mjs';
test('TT-06.1 Markdown: DOM order, nested lists, exact range and representation isolation',async()=>{
 const dom=new JSDOM('<main><div id="frame"></div><article><h2>Título</h2><p>Uno <em>dos</em> tres</p><ul><li>Padre<ul><li>Hijo</li></ul> Cola</li></ul><details><p>PRIVATE literal</p></details><div class="xmind-tree-table"><p>PRIVATE tabla</p></div><p data-reading-ignore>PRIVATE control</p></article></main>');
 try{const {window}=dom,root=window.document.querySelector('article'),frame=window.document.querySelector('#frame'),spoken=[];
 assert.deepEqual(markdownReadingPlan(root).map(s=>s.text),['Título','Uno dos tres','Padre','Hijo','Cola']);
 const range=window.document.createRange();range.setStart(root.querySelector('p').firstChild,1);range.setEnd(root.querySelector('em').firstChild,2);assert.equal(markdownReadingPlan(root,range)[0].text,'no do');window.getSelection().addRange(range);
 const cleanup=installMarkdownReading(root,frame,undefined,{unlock:()=>Promise.resolve(),stop(){},play:(text,end,error)=>spoken.push({text,end,error})});frame.querySelector('[data-tree-read="selected"]').click();await Promise.resolve();assert.equal(spoken[0].text,'no do');assert.equal(root.querySelectorAll('[data-eco-markdown-active]').length,1);spoken[0].error('TTS_PIPER_SYNTH_FAILED');assert.equal(root.querySelectorAll('[data-eco-markdown-active]').length,0);cleanup();
 }finally{dom.window.close();}
});

test('TT-06.2 Eco contextual menu retains range after focus loss and starts looping',async()=>{
 const dom=new JSDOM('<main><div id="frame"></div><article><p>Uno dos tres</p></article></main>');
 try{const {window}=dom,root=window.document.querySelector('article'),frame=window.document.querySelector('#frame'),spoken=[];
 const cleanup=installMarkdownReading(root,frame,undefined,{unlock:()=>Promise.resolve(),stop(){},play:(text,end,error)=>spoken.push({text,end,error})});
 const range=window.document.createRange();range.setStart(root.querySelector('p').firstChild,4);range.setEnd(root.querySelector('p').firstChild,7);window.getSelection().addRange(range);
 const context=new window.MouseEvent('contextmenu',{bubbles:true,cancelable:true,clientX:10,clientY:10});root.querySelector('p').dispatchEvent(context);assert.equal(context.defaultPrevented,true);
 const menu=frame.querySelector('.eco-selection-menu');assert.equal(menu.hidden,false);window.getSelection().removeAllRanges();menu.querySelector('[data-eco-choice="loop"]').click();await Promise.resolve();assert.equal(spoken[0].text,'dos');spoken[0].end();assert.equal(spoken[1].text,'dos');cleanup();assert.equal(frame.querySelector('.eco-selection-menu'),null);
 }finally{dom.window.close();}
});

import {treeSelectionPlan} from '../src/lib/eco/tree-table-reading.mjs';
import {installEcoSidebar} from '../src/lib/eco-sidebar.mjs';
test('TT-06.2 exact TreeTable range excludes editorial numbers and preserves continuation',()=>{
 const dom=new JSDOM('<astro-xmind-tree-table><table><tr><td data-tree-number-for="0" data-tree-number-origin="original"><span class="tree-number">1.</span></td><td data-tree-key="0"><span class="tree-label">Uno <em>dos</em> tres</span></td></tr><tr><td data-tree-number-for="1" data-tree-number-origin="editorial">2.</td><td data-tree-key="1"><span class="tree-label">Cuatro</span></td></tr></table></astro-xmind-tree-table>');try{const d=dom.window.document,t=d.querySelector('astro-xmind-tree-table'),p=[{key:'0',text:'1. Uno dos tres'},{key:'1',text:'Cuatro'}],r=d.createRange();r.setStart(t.querySelector('em').firstChild,1);r.setEnd(t.querySelector('em').firstChild,3);assert.deepEqual(treeSelectionPlan(t,p,r).map(s=>s.text),['os']);assert.deepEqual(treeSelectionPlan(t,p,r,true).map(s=>s.text),['os tres','Cuatro']);}finally{dom.window.close();}
});
test('TT-06.3 sidebar reading actions target current document and tables without navigation',()=>{
 const dom=new JSDOM('<nav data-sync-sidebar><a aria-current="page">Actual</a></nav><eco-markdown-reader><article class="sl-markdown-content"><h2>Parte</h2><astro-xmind-tree-table></astro-xmind-tree-table></article></eco-markdown-reader>');try{const d=dom.window.document;let requested;d.querySelector('astro-xmind-tree-table').addEventListener('astroxmind:eco-read',e=>requested=e.detail);installEcoSidebar(d);const list=d.querySelector('[data-eco-local-tree]');assert.equal(list.children.length,1);const button=[...list.querySelectorAll('button')].find(b=>b.textContent==='Tabla 1');assert.ok(button);const li=button.parentElement;assert.equal(li.parentElement.parentElement.querySelector(':scope > button').textContent,'Parte');button.dispatchEvent(new dom.window.MouseEvent('contextmenu',{bubbles:true,cancelable:true}));li.querySelector(':scope > div button:last-child').click();assert.equal(requested.mode,'all');assert.equal(requested.repeat,true);installEcoSidebar(d);assert.equal(d.querySelectorAll('[data-eco-local-tree]').length,1);}finally{dom.window.close();}
});

test('TT-06.4 Eco synchronizes active section, pause, failure and sidebar cleanup without moving focus',async()=>{
 const dom=new JSDOM('<nav data-sync-sidebar><a aria-current="page">Actual</a></nav><eco-markdown-reader><div id="frame"></div><article class="sl-markdown-content"><h2>Uno</h2><p>Texto</p><h3>Subparte</h3><p>Otro</p><h2>Dos</h2><p>Final</p></article></eco-markdown-reader>');try{const {window}=dom,d=window.document,root=d.querySelector('article'),frame=d.querySelector('#frame'),spoken=[];const cleanSide=installEcoSidebar(d);const clean=installMarkdownReading(root,frame,undefined,{unlock:()=>Promise.resolve(),stop(){},play:(text,end,error)=>spoken.push({text,end,error})});const active=()=>d.querySelector('[data-eco-active]');frame.querySelector('[data-tree-read="all"]').click();await Promise.resolve();assert.equal(active().textContent,'Uno');spoken.at(-1).end();assert.equal(active().textContent,'Uno');spoken.at(-1).end();assert.equal(active().textContent,'Subparte');assert.equal(root.querySelector('[data-eco-markdown-active]').textContent,'Subparte');frame.querySelector('[data-eco-pause]').click();assert.equal(active().dataset.ecoActive,'paused');frame.querySelector('[data-eco-pause]').click();await Promise.resolve();assert.equal(active().dataset.ecoActive,'reading');spoken.at(-1).error('TTS_PIPER_SYNTH_FAILED');assert.equal(active(),null);assert.equal(root.querySelector('[data-eco-markdown-active]'),null);clean();cleanSide();assert.equal(d.querySelector('[data-eco-local-tree]'),null);}finally{dom.window.close();}
});

import {mixedReadingPlan} from '../src/lib/eco/markdown-reading.mjs';
import {ecoTargetIdentity} from '../src/lib/eco/eco-target-identity.mjs';
test('TT-06.4 mixed plan orders prose and canonical table exactly once and restores table after failure',async()=>{
 const dom=new JSDOM('<main><div id="frame"></div><article><h2 id="parte">Parte</h2><p>Antes</p><astro-xmind-tree-table><table><tr><td>Texto duplicado</td></tr></table></astro-xmind-tree-table><p>Después</p></article></main>',{url:'https://example.test/doc/'});try{const {window}=dom,d=window.document,root=d.querySelector('article'),table=root.querySelector('astro-xmind-tree-table'),frame=d.querySelector('#frame'),spoken=[];let restored=0;table.setAttribute('data-tree-reading-plan',JSON.stringify([{key:'0',text:'Tabla canónica'}]));table.captureReadingState=()=>42;table.restoreReadingState=state=>{assert.equal(state,42);restored++;};table.setReadingTarget=()=>{};table.revealNode=()=>table.querySelector('td');assert.deepEqual(mixedReadingPlan(root).map(s=>s.text),['Parte','Antes','Tabla canónica','Después']);assert.equal(ecoTargetIdentity(root,root.querySelector('h2')).persistent,false);assert.equal(ecoTargetIdentity(root,table).persistent,false);const cleanup=installMarkdownReading(root,frame,undefined,{unlock:()=>Promise.resolve(),stop(){},play:(text,end,error)=>spoken.push({text,end,error})});frame.querySelector('[data-tree-read="all"]').click();await Promise.resolve();spoken.at(-1).end();spoken.at(-1).end();assert.equal(spoken.at(-1).text,'Tabla canónica');assert.ok(table.querySelector('[data-tree-reading-active]'));spoken.at(-1).error('TTS_PIPER_SYNTH_FAILED');assert.equal(restored,1);assert.equal(table.querySelector('[data-tree-reading-active]'),null);cleanup();}finally{dom.window.close();}
});

test('TT-06.4 XMind PMD root identity survives label, folding and render prefix; duplicate copies are not persistent',()=>{
 const rows=buildTreeTableRows('<ul><li>Raíz [id=ref-xm-a123]<ul><li>Hijo [id=ref-xm-b456]</li></ul></li></ul>',{});
 const dom=new JSDOM('<main data-eco-document-id="doc-test">'+renderTreeTableHtml(rows,'preview-')+'</main>');try{const root=dom.window.document.querySelector('main'),table=root.querySelector('astro-xmind-tree-table');assert.equal(table.dataset.ecoNativeRoot,'ref-xm-a123');assert.deepEqual(ecoTargetIdentity(root,table),{id:'doc-test#ref-xm-a123',persistent:true});table.querySelector('tbody').replaceChildren();assert.equal(ecoTargetIdentity(root,table).persistent,true);const copy=table.cloneNode(true);root.append(copy);assert.equal(ecoTargetIdentity(root,table).persistent,false);assert.notEqual(ecoTargetIdentity(root,table).id,ecoTargetIdentity(root,copy).id);}finally{dom.window.close();}
});


test('TT-06.5 loading dock, cancellation and correlated sanitized timings',async()=>{
 const dom=new JSDOM('<main></main>');try{const {window}=dom,frame=window.document.querySelector('main'),calls=[];const diag=installDiagnostics(window);const player={reportsPlayback:true,unlock:()=>Promise.resolve(),stop(){},play:(_text,end,error,stage)=>calls.push({end,error,stage})};const cleanup=installEcoReading({label:'Test',allLabel:'Leer',plan:()=>[{key:'0',text:'PRIVATE SAMPLE'}],capture:()=>0,restore(){},reveal:()=>true},frame,undefined,player);const start=()=>frame.querySelector('[data-tree-read="all"]').click(),dock=frame.querySelector('.tree-eco-dock');start();assert.equal(dock.hidden,false);assert.equal(dock.dataset.ecoState,'loading');assert.equal(dock.querySelector('[data-eco-pause]').disabled,true);assert.equal(dock.querySelector('[data-eco-stop]').disabled,false);await Promise.resolve();calls[0].stage('model-load',123);calls[0].stage('audio-start');assert.equal(dock.dataset.ecoState,'reading');calls[0].error('TTS_PIPER_SYNTH_FAILED');assert.equal(dock.dataset.ecoState,'error');start();await Promise.resolve();dock.querySelector('[data-eco-stop]').click();calls[1].stage('audio-start');assert.equal(dock.hidden,true);const report=sanitizeDiagnosticReport(diag.report());assert.ok(report);assert.ok(report.events.some(e=>e.phase==='lectura.audio.model-load'&&e.durationMs===123&&e.session===1));assert.ok(report.events.some(e=>e.phase==='lectura.audio.session'&&e.outcome==='error'&&e.session===1));assert.ok(report.events.some(e=>e.phase==='lectura.audio.session'&&e.outcome==='cancelled'&&e.session===2));assert.doesNotMatch(JSON.stringify(report),/PRIVATE SAMPLE/);cleanup();}finally{dom.window.close();}
});
test('TT-06.5 sidebar navigation and exclusive contextual menus',()=>{const dom=new JSDOM('<nav data-sync-sidebar><a aria-current="page">Actual</a></nav><eco-markdown-reader><article class="sl-markdown-content"><h2>Parte</h2><astro-xmind-tree-table></astro-xmind-tree-table><astro-xmind-tree-table hidden></astro-xmind-tree-table><astro-xmind-tree-table></astro-xmind-tree-table></article></eco-markdown-reader>');try{const d=dom.window.document;let visits=0;d.querySelector('astro-xmind-tree-table').scrollIntoView=()=>visits++;const clean=installEcoSidebar(d);const buttons=[...d.querySelectorAll('[data-eco-target-id]')].filter(b=>b.textContent.startsWith('Tabla'));assert.equal(buttons.length,2);buttons[0].click();assert.equal(visits,1);for(const b of buttons)b.dispatchEvent(new dom.window.MouseEvent('contextmenu',{bubbles:true,cancelable:true}));assert.equal(d.querySelectorAll('[data-eco-sidebar-menu]:not([hidden])').length,1);d.dispatchEvent(new dom.window.KeyboardEvent('keydown',{key:'Escape'}));assert.equal(d.querySelectorAll('[data-eco-sidebar-menu]:not([hidden])').length,0);clean();}finally{dom.window.close();}});

test('TT-06.5-R1 dock does not return to initial loading between nodes',async()=>{
 const dom=new JSDOM('<main></main>');try{const {window}=dom,frame=window.document.querySelector('main'),calls=[];const diag=installDiagnostics(window);const clean=installEcoReading({label:'Test',allLabel:'Leer',plan:()=>[{key:'0',text:'Uno'},{key:'1',text:'Dos'}],capture:()=>0,restore(){},reveal:()=>true},frame,undefined,{reportsPlayback:true,unlock:()=>Promise.resolve(),stop(){},play:(text,end,_error,stage,next)=>calls.push({text,end,stage,next})});const dock=frame.querySelector('.tree-eco-dock');frame.querySelector('[data-tree-read="all"]').click();await Promise.resolve();assert.equal(dock.dataset.ecoState,'loading');assert.equal(calls[0].next,'Dos');calls[0].stage('audio-start');calls[0].end();assert.equal(dock.dataset.ecoState,'reading');assert.equal(dock.hidden,false);assert.equal(dock.querySelector('[data-eco-pause]').disabled,false);calls[1].stage('audio-start');assert.ok(diag.report().events.some(e=>e.phase==='lectura.audio.gap'&&e.durationMs>=0));clean();}finally{dom.window.close();}
});
test('TT-06.5-R2 one-node prefetch is reused and cancellation discards it',async()=>{
 const dom=new JSDOM('');try{const {window}=dom;let worker,started=0;const messages=[],sources=[],stages=[];window.Worker=class{constructor(){worker=this;}postMessage(m){messages.push(m);}terminate(){}};window.AudioContext=class{state='running';resume(){return Promise.resolve();}decodeAudioData(){return Promise.resolve({});}createBufferSource(){const source={connect(){},disconnect(){},start(){started++;},stop(){}};sources.push(source);return source;}};const player=piperPlayer(window,'/local-worker.js');await player.unlock();const reply=m=>worker.onmessage({data:{id:m.id,buffer:new window.ArrayBuffer(44)}});const fail=code=>assert.fail(code);const first=player.play('Uno',()=>{},fail,(stage)=>stages.push(stage),'Dos');reply(messages[0]);await first;assert.equal(messages[1].text,'Dos');reply(messages[1]);await Promise.resolve();await Promise.resolve();await Promise.resolve();await player.play('Dos',()=>{},fail,stage=>stages.push(stage),'Tres');assert.equal(started,2);assert.equal(messages.length,3);assert.ok(stages.includes('prefetch-hit'));assert.equal(messages[2].text,'Tres');player.stop();reply(messages[2]);await Promise.resolve();const third=player.play('Tres',()=>{},fail);assert.equal(messages.length,4);player.stop();reply(messages[3]);await third;assert.equal(started,2);}finally{dom.window.close();}
});
test('TT-06.5-R3 semantic labels match visible table and fallback is editorial',()=>{
 const rows=buildTreeTableRows('<ul><li>Composición [id=ref-xm-a123]<ul><li>Miembros</li></ul></li></ul>',{});const dom=new JSDOM('<nav data-sync-sidebar><a aria-current="page">Actual</a></nav><eco-markdown-reader data-eco-document-id="doc"><article class="sl-markdown-content">'+renderTreeTableHtml(rows,'preview-')+'<astro-xmind-tree-table></astro-xmind-tree-table></article></eco-markdown-reader>');try{const d=dom.window.document,root=d.querySelector('article'),table=root.querySelector('astro-xmind-tree-table'),before=ecoTargetIdentity(root,table);const clean=installEcoSidebar(d);const entries=[...d.querySelectorAll('[data-eco-target-id]')];assert.ok(entries.some(e=>e.textContent==='Composición'));const fallback=root.querySelector('[data-eco-table-title]');assert.equal(fallback.textContent,'Tabla 2');assert.ok(fallback.hasAttribute('data-reading-ignore'));assert.ok(entries.some(e=>e.textContent===fallback.textContent));assert.deepEqual(ecoTargetIdentity(root,table),before);clean();assert.equal(root.querySelector('[data-eco-table-title]'),null);}finally{dom.window.close();}
});
test('TT-06.5-R4 selection menu appears on pointer release outside text and retains exact range',async()=>{
 const dom=new JSDOM('<main><div id="frame"></div><article><p>Uno dos tres</p></article><aside>Fuera</aside></main>');try{const {window}=dom,d=window.document,root=d.querySelector('article'),frame=d.querySelector('#frame'),spoken=[];const clean=installMarkdownReading(root,frame,undefined,{unlock:()=>Promise.resolve(),stop(){},play:(text)=>spoken.push(text)});const range=d.createRange();range.setStart(root.querySelector('p').firstChild,4);range.setEnd(root.querySelector('p').firstChild,7);window.getSelection().addRange(range);d.querySelector('aside').dispatchEvent(new window.MouseEvent('pointerup',{bubbles:true,button:0}));const menu=frame.querySelector('.eco-selection-menu');assert.equal(menu.hidden,false);menu.querySelector('[data-eco-choice="selected"]').click();await Promise.resolve();assert.deepEqual(spoken,['dos']);clean();}finally{dom.window.close();}
});

test('TT-06.5-R4.1 residual selection cannot open contextual menu on Eco controls',async()=>{
 const dom=new JSDOM('<main><div id="frame"></div><article><p>Uno dos tres</p></article></main>');try{const {window}=dom,d=window.document,root=d.querySelector('article'),frame=d.querySelector('#frame'),spoken=[];const clean=installMarkdownReading(root,frame,undefined,{unlock:()=>Promise.resolve(),stop(){},play:(text)=>spoken.push(text)});const range=d.createRange();range.setStart(root.querySelector('p').firstChild,4);range.setEnd(root.querySelector('p').firstChild,7);window.getSelection().addRange(range);const menu=frame.querySelector('.eco-selection-menu');const pointer=(target,type='pointerup')=>target.dispatchEvent(new window.MouseEvent(type,{bubbles:true,button:0,cancelable:true}));
 pointer(root.querySelector('p'));assert.equal(menu.hidden,false);
 for(const el of frame.querySelectorAll('.tree-eco-dock button,.tree-eco-dock select,.tree-eco-dock input,.tree-reading-controls button,.tree-reading-controls input')){pointer(el,'pointerdown');pointer(el);await new Promise(r=>setTimeout(r,0));assert.equal(menu.hidden,true);assert.equal(window.getSelection().toString(),'dos');}
 pointer(root.querySelector('p'));assert.equal(menu.hidden,false);menu.querySelector('[data-eco-choice="selected"]').click();await Promise.resolve();assert.deepEqual(spoken,['dos']);clean();}finally{dom.window.close();}
});

test('TT-06.5-R5 sends relative synthesis rate and invalidates prefetch without changing playback pitch',async()=>{
 const dom=new JSDOM('');try{const {window}=dom;let worker;const messages=[],sources=[];window.Worker=class{constructor(){worker=this;}postMessage(m){messages.push(m);}terminate(){}};window.AudioContext=class{state='running';resume(){return Promise.resolve();}decodeAudioData(){return Promise.resolve({});}createBufferSource(){const source={playbackRate:{value:1},connect(){},disconnect(){},start(){},stop(){}};sources.push(source);return source;}};const player=piperPlayer(window,'/local-worker.js');await player.unlock();const reply=m=>worker.onmessage({data:{id:m.id,buffer:new window.ArrayBuffer(44)}});const fail=code=>assert.fail(code);
 const first=player.play('Uno',()=>{},fail,undefined,'Dos');assert.equal(messages[0].rate,1);assert.equal(messages[0].baseSpeed,0.8);reply(messages[0]);await first;assert.equal(messages[1].rate,1);player.setRate(.75);assert.equal(sources[0].playbackRate.value,1);reply(messages[1]);const second=player.play('Dos',()=>{},fail,undefined,'Tres');assert.equal(messages[2].rate,.75);reply(messages[2]);await second;assert.equal(sources[1].playbackRate.value,1);assert.equal(messages[3].rate,.75);player.stop();reply(messages[3]);assert.equal(sources.length,2);
 assert.match(read('scripts/piper-worker.js'),/config\.inference\.length_scale\/\(baseSpeed\*rate\)/);
 }finally{dom.window.close();}
});

test('TT-06.5-R6 click seek preserves active session, pause, controls and excludes selection and non-readable targets',async()=>{
 const dom=new JSDOM('<main><astro-xmind-tree-table><div id="frame"><table><tbody><tr><td data-tree-key="0">Uno</td><td data-tree-key="1">Dos<button>Fold</button></td><td data-tree-key="2">Tres</td><td data-tree-key="3" data-tree-readable="false">Descriptor</td><td data-tree-number-for="2" aria-hidden="true">3.</td></tr></tbody></table></div></astro-xmind-tree-table></main>');try{
 const {window}=dom,d=window.document,table=d.querySelector('astro-xmind-tree-table'),frame=d.querySelector('#frame'),calls=[],rates=[];let stops=0,captures=0,restores=0;
 const plan=[{key:'0',text:'Uno'},{key:'1',text:'Dos'},{key:'2',text:'Tres'}];table.setAttribute('data-tree-reading-plan',JSON.stringify(plan));table.captureReadingState=()=>++captures;table.restoreReadingState=()=>restores++;table.setReadingTarget=()=>{};table.revealNode=k=>table.querySelector('[data-tree-key="'+k+'"]');
 const clean=installTreeTableReading(table,frame,undefined,{unlock:()=>Promise.resolve(),stop(){stops++;},setRate:r=>rates.push(r),play:(text,end,_error,_stage,next)=>calls.push({text,end,next})});
 const dock=frame.querySelector('.tree-eco-dock'),cell=k=>table.querySelector('[data-tree-key="'+k+'"]'),click=(target,dx=0)=>{target.dispatchEvent(new window.MouseEvent('pointerdown',{bubbles:true,button:0,clientX:10,clientY:10}));target.dispatchEvent(new window.MouseEvent('click',{bubbles:true,button:0,clientX:10+dx,clientY:10}));};
 click(cell(2));assert.equal(calls.length,0);frame.querySelector('[data-tree-read="all"]').click();await Promise.resolve();assert.equal(calls[0].text,'Uno');
 const rate=dock.querySelector('[data-eco-rate]'),loop=dock.querySelector('[data-eco-loop]'),follow=dock.querySelector('[data-eco-follow]'),sleep=dock.querySelector('[data-eco-sleep]');rate.value='0.75';rate.dispatchEvent(new window.Event('change'));loop.checked=true;loop.dispatchEvent(new window.Event('change'));follow.checked=false;sleep.value='5';sleep.dispatchEvent(new window.Event('change'));const countdown=dock.querySelector('[data-eco-countdown]').textContent;
 click(cell(2));assert.equal(calls.at(-1).text,'Tres');assert.equal(calls.at(-1).next,'Uno');assert.equal(captures,1);assert.equal(restores,0);assert.equal(rate.value,'0.75');assert.equal(loop.checked,true);assert.equal(follow.checked,false);assert.equal(sleep.value,'5');assert.equal(dock.querySelector('[data-eco-countdown]').textContent,countdown);assert.equal(cell(2).getAttribute('data-tree-reading-active'),'true');calls[0].end();assert.equal(calls.length,2);
 click(cell(1).querySelector('button'));click(cell(3));click(table.querySelector('[data-tree-number-for]'));click(cell(1),20);assert.equal(calls.length,2);
 const range=d.createRange();range.selectNodeContents(cell(0));window.getSelection().addRange(range);click(cell(0));assert.equal(calls.length,2);window.getSelection().removeAllRanges();
 dock.querySelector('[data-eco-pause]').click();click(cell(1));assert.equal(calls.length,2);assert.equal(dock.dataset.ecoState,'paused');assert.equal(cell(1).getAttribute('data-tree-reading-active'),'true');assert.equal(sleep.value,'5');dock.querySelector('[data-eco-pause]').click();await Promise.resolve();assert.equal(calls.at(-1).text,'Dos');assert.equal(captures,1);assert.equal(restores,0);assert.equal(rates.at(-1),.75);dock.querySelector('[data-eco-stop]').click();assert.equal(restores,1);assert.equal(sleep.value,'0');click(cell(0));assert.equal(calls.length,3);assert.ok(stops>=3);clean();
 }finally{dom.window.close();}
});

test('TT-06.5.11 classic and study selection spans partial cells, excludes editorial numbers and opens Eco menu',async()=>{
 for(const profile of ['classic','study']) for(const numberingLayout of ['inline','separate']){
  const model=buildTreeTableRows('<ul><li>1. Reinicio en uno [numberingOrigin=original; numbering=none]</li><li>Continúa desde dos [numbering=arabic]</li></ul>',{profile,numberingLayout,numbering:'siblings'});
  const dom=new JSDOM(renderTreeTableHtml(model));try{
   const {window}=dom,d=window.document,t=d.querySelector('astro-xmind-tree-table'),p=JSON.parse(t.getAttribute('data-tree-reading-plan'));
   const cells=[...t.querySelectorAll('td[data-tree-key]')];
   const labelNode=(cell,word)=>{const w=d.createTreeWalker(cell,4);while(w.nextNode())if(w.currentNode.data.includes(word))return w.currentNode;throw Error('missing label');};
   const a=labelNode(cells[0],'Reinicio'),b=labelNode(cells[1],'Continúa'),range=d.createRange();
   range.setStart(a,a.data.indexOf('Reinicio')+2);range.setEnd(b,b.data.indexOf('Continúa')+4);
   assert.deepEqual(treeSelectionPlan(t,p,range).map(x=>x.text),['inicio en uno','Cont']);
   assert.deepEqual(treeSelectionPlan(t,p,range,true).map(x=>x.text),['inicio en uno',p[1].text]);
   const number=t.querySelector('[data-tree-number-origin="original"] .tree-number,.tree-number[data-tree-number-origin="original"]');
   assert.ok(number);const nr=d.createRange();nr.selectNodeContents(number);assert.deepEqual(treeSelectionPlan(t,p,nr).map(x=>x.text),['1.']);
   const editorial=t.querySelector('[data-tree-number-origin="editorial"]');assert.ok(editorial);nr.selectNodeContents(editorial);assert.deepEqual(treeSelectionPlan(t,p,nr),[]);
   const spoken=[];t.captureReadingState=()=>({});t.restoreReadingState=()=>{};t.setReadingTarget=()=>{};t.revealNode=k=>t.querySelector('td[data-tree-key="'+k+'"]');
   const clean=installTreeTableReading(t,t.querySelector('.tree-table-frame'),undefined,{unlock:()=>Promise.resolve(),stop(){},play:(text,end)=>spoken.push({text,end})});
   window.getSelection().addRange(range);cells[1].dispatchEvent(new window.MouseEvent('pointerup',{bubbles:true,button:0}));const menu=d.querySelector('.eco-selection-menu');assert.equal(menu.hidden,false);menu.querySelector('[data-eco-choice="selected"]').click();await Promise.resolve();assert.equal(spoken[0].text,'inicio en uno');spoken[0].end();assert.equal(spoken[1].text,'Cont');clean();
  }finally{dom.window.close();}
 }
});

test('TT-06.5.15 keyboard Eco menu cycles focus, retains snapshot and activates correct choice',()=>{
 for(const tag of ['article','astro-xmind-tree-table']){
  const dom=new JSDOM('<main><button id="outside">Outside</button><'+tag+' tabindex="0"><p>Uno dos tres</p></'+tag+'><div id="frame"></div></main>');
  try{
   const {window}=dom,d=window.document,root=d.querySelector(tag),frame=d.querySelector('#frame'),calls=[];
   root.focus();const range=d.createRange();range.setStart(root.querySelector('p').firstChild,4);range.setEnd(root.querySelector('p').firstChild,7);window.getSelection().removeAllRanges();window.getSelection().addRange(range);
   const clean=installEcoSelectionMenu(root,frame,{plan:mode=>[{text:mode==='from'?'dos tres':'dos'}]},(...args)=>calls.push(args));
   assert.equal(window.getSelection().toString(),'dos');
   const key=(name,shiftKey=false)=>{const e=new window.KeyboardEvent('keydown',{key:name,shiftKey,bubbles:true,cancelable:true});(name==='F10'?root:d.activeElement).dispatchEvent(e);return e.defaultPrevented;};
   const choice=()=>d.activeElement.dataset.ecoChoice;
   assert.equal(key('F10',true),true);assert.equal(choice(),'selected');
   window.getSelection().removeAllRanges();d.dispatchEvent(new window.Event('selectionchange'));
   assert.equal(key('Tab'),true);assert.equal(choice(),'loop');
   assert.equal(key('Tab'),true);assert.equal(choice(),'from');
   assert.equal(key('Tab'),true);assert.equal(choice(),'close');
   assert.equal(key('Tab'),true);assert.equal(choice(),'selected');
   assert.equal(key('Tab',true),true);assert.equal(choice(),'close');
   assert.equal(key('Tab',true),true);assert.equal(choice(),'from');
   assert.equal(key('Enter'),true);assert.deepEqual(calls,[['from',[{text:'dos tres'}],false]]);assert.equal(d.activeElement,root);
   window.getSelection().removeAllRanges();window.getSelection().addRange(range);key('F10',true);key('Tab');key('Enter');assert.deepEqual(calls[1],['selected',[{text:'dos'}],true]);
   window.getSelection().removeAllRanges();window.getSelection().addRange(range);key('F10',true);assert.equal(key('Escape'),true);assert.equal(d.activeElement,root);assert.equal(calls.length,2);assert.equal(frame.querySelector('.eco-selection-menu').hidden,true);
   clean();
  }finally{dom.window.close();}
 }
});

import {installEcoSelectionMenu} from '../src/lib/eco/eco-selection-menu.mjs';

test('R6-MD click seeks during synthesis and across mixed representations',async()=>{
 const dom=new JSDOM('<main><div id="frame"></div><article><p>Uno</p><astro-xmind-tree-table><table><tr><td data-tree-key="0">Dos</td><td data-tree-key="1">Tres</td></tr></table></astro-xmind-tree-table><p>Cuatro</p></article></main>');
 try{
  const {window}=dom,d=window.document,root=d.querySelector('article'),frame=d.querySelector('#frame'),table=root.querySelector('astro-xmind-tree-table'),calls=[];
  table.setAttribute('data-tree-reading-plan',JSON.stringify([{key:'0',text:'Dos'},{key:'1',text:'Tres'}]));
  table.captureReadingState=()=>({});table.restoreReadingState=()=>{};table.setReadingTarget=()=>{};table.revealNode=k=>table.querySelector('[data-tree-key="'+k+'"]');
  const player={reportsPlayback:true,unlock:()=>Promise.resolve(),stop(){},play:(text,end,_error,stage)=>calls.push({text,end,stage})};
  const clean=installMarkdownReading(root,frame,undefined,player);
  frame.querySelector('[data-tree-read="all"]').click();await Promise.resolve();assert.equal(calls[0].text,'Uno');
  const click=target=>{target.dispatchEvent(new window.MouseEvent('pointerdown',{bubbles:true,button:0}));target.dispatchEvent(new window.MouseEvent('click',{bubbles:true,button:0}));};
  click(table.querySelector('[data-tree-key="1"]'));assert.equal(calls.at(-1).text,'Tres');calls[0].end();assert.equal(calls.length,2);
  calls[1].stage('audio-start');click(root.querySelectorAll('p')[1]);assert.equal(calls.at(-1).text,'Cuatro');assert.ok(root.querySelectorAll('p')[1].hasAttribute('data-eco-markdown-active'));
  calls.at(-1).stage('audio-start');frame.querySelector('[data-eco-pause]').click();const count=calls.length;click(root.querySelector('p'));assert.equal(calls.length,count);assert.ok(root.querySelector('p').hasAttribute('data-eco-markdown-active'));frame.querySelector('[data-eco-pause]').click();await Promise.resolve();assert.equal(calls.at(-1).text,'Uno');clean();
 }finally{dom.window.close();}
});

test('TT-06.5.15 every Eco selection opening focuses first action before Enter',()=>{
 for(const tag of ['article','astro-xmind-tree-table']) for(const method of ['pointerup','contextmenu','F10']){
  const dom=new JSDOM('<main><button>Outside</button><'+tag+' tabindex="0"><p>Uno dos tres</p></'+tag+'><div id="frame"></div></main>');
  try{
   const {window}=dom,d=window.document,root=d.querySelector(tag),frame=d.querySelector('#frame'),calls=[];
   root.focus();const range=d.createRange();range.setStart(root.querySelector('p').firstChild,4);range.setEnd(root.querySelector('p').firstChild,7);window.getSelection().removeAllRanges();window.getSelection().addRange(range);
   const clean=installEcoSelectionMenu(root,frame,{plan:mode=>[{text:mode==='from'?'dos tres':'dos'}]},(...args)=>calls.push(args));
   const target=root.querySelector('p');
   target.dispatchEvent(method==='F10'?new window.KeyboardEvent('keydown',{key:'F10',shiftKey:true,bubbles:true,cancelable:true}):new window.MouseEvent(method,{bubbles:true,cancelable:true,button:method==='contextmenu'?2:0}));
   const menu=frame.querySelector('.eco-selection-menu');assert.equal(menu.hidden,false);assert.equal(d.activeElement,menu.querySelector('[data-eco-choice="selected"]'));
   window.getSelection().removeAllRanges();d.dispatchEvent(new window.Event('selectionchange'));
   d.activeElement.dispatchEvent(new window.KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
   assert.deepEqual(calls,[['selected',[{text:'dos'}],false]]);assert.equal(menu.hidden,true);assert.equal(d.activeElement,root);clean();
  }finally{dom.window.close();}
 }
});

import {normalizeEcoSpeech} from '../src/lib/eco/piper-player.mjs';
test('NORM-01 Spanish legal references and hours are speech-only',()=>{
 for(const [a,b] of [['Art. 28.2','artículo 28, apartado 2'],['art. 55','artículo 55'],['ARTS. 17 y 18','artículos 17 y 18'],['72 H','72 horas'],['24h','24 horas'],['1 h','una hora'],['1,5 h','1,5 horas'],['smart. 55','smart. 55'],['x72h','x72h'],['72 hp','72 hp']])assert.equal(normalizeEcoSpeech(a),b);
});
test('KEY-01/02 and R6-MD preserve reading session when old selection remains',async()=>{
 const dom=new JSDOM('<main><div id="frame"></div><article><ol><li>Uno</li><li>Dos</li><li>Tres</li></ol></article><input></main>');
 try{
 const {window}=dom,d=window.document,root=d.querySelector('article'),frame=d.querySelector('#frame'),items=root.querySelectorAll('li'),calls=[];
 const clean=installMarkdownReading(root,frame,undefined,{unlock:()=>Promise.resolve(),stop(){},play:(text,end)=>calls.push({text,end})});
 const select=d.createRange();select.selectNodeContents(items[0]);window.getSelection().addRange(select);
 frame.querySelector('[data-tree-read="all"]').click();await Promise.resolve();
 const click=target=>{target.dispatchEvent(new window.MouseEvent('pointerdown',{bubbles:true,button:0}));target.dispatchEvent(new window.MouseEvent('click',{bubbles:true,button:0}));};
 click(items[1]);assert.equal(calls.at(-1).text,'Dos');calls[0].end();assert.equal(calls.length,2);
 window.getSelection().removeAllRanges();
 const key=(name,target=d.body)=>{const event=new window.KeyboardEvent('keydown',{key:name,bubbles:true,cancelable:true});target.dispatchEvent(event);return event.defaultPrevented;};
 assert.equal(key(' ',d.querySelector('input')),false);assert.equal(key(' '),true);assert.equal(frame.querySelector('.tree-eco-dock').dataset.ecoState,'paused');
 click(items[2]);assert.equal(calls.length,2);assert.equal(key(' '),true);await Promise.resolve();assert.equal(calls.at(-1).text,'Tres');assert.equal(key('Escape'),true);assert.equal(frame.querySelector('.tree-eco-dock').hidden,true);assert.equal(root.querySelector('[data-eco-markdown-active]'),null);clean();
 }finally{dom.window.close();}
});
test('UI-01 Eco distinguishes hover from actual focus',()=>{
 const css=read('examples/astro-component-lab/src/components/tree-table.css');
 assert.match(css,/button:hover:not\(:focus\)\{[^}]*outline:none/);
 assert.match(css,/button:focus\{[^}]*outline:2px solid/);
});

test('KEY-03 four arrows preserve playing and paused state in Markdown and TreeTable',async()=>{
 for(const kind of ['markdown','tree']){
  const dom=new JSDOM('<main><input id="edit"><div id="frame"></div>'+(kind==='markdown'?'<article><p>Uno</p><p>Dos</p><p>Tres</p></article>':'<astro-xmind-tree-table><table><tr><td data-tree-key="0">Uno</td><td data-tree-key="1">Dos</td><td data-tree-key="2">Tres</td></tr></table></astro-xmind-tree-table>')+'</main>');
  try{
   const {window}=dom,d=window.document,frame=d.querySelector('#frame'),root=d.querySelector(kind==='markdown'?'article':'astro-xmind-tree-table'),calls=[],rates=[],scrolls=[];let stops=0;
   const targets=[...root.querySelectorAll(kind==='markdown'?'p':'td')];targets.forEach((t,i)=>t.scrollIntoView=()=>scrolls.push(i));
   if(kind==='tree'){root.setAttribute('data-tree-reading-plan',JSON.stringify(targets.map((t,i)=>({key:String(i),text:t.textContent}))));root.captureReadingState=()=>({});root.restoreReadingState=()=>{};root.setReadingTarget=()=>{};root.revealNode=k=>targets[Number(k)];}
   const install=kind==='markdown'?installMarkdownReading:installTreeTableReading;
   const clean=install(root,frame,undefined,{unlock:()=>Promise.resolve(),stop(){stops++;},setRate:r=>rates.push(r),play:(text,end,_error,_stage,next)=>calls.push({text,end,next})});
   const dock=frame.querySelector('.tree-eco-dock'),key=(name,target=d.body,extra={})=>{const e=new window.KeyboardEvent('keydown',{key:name,bubbles:true,cancelable:true,...extra});target.dispatchEvent(e);return e.defaultPrevented;};
   const active=i=>assert.equal(targets[i].getAttribute(kind==='markdown'?'data-eco-markdown-active':'data-tree-reading-active'),'true');
   assert.equal(key('ArrowDown'),false);frame.querySelector('[data-tree-read="all"]').click();await Promise.resolve();active(0);
   const rate=dock.querySelector('[data-eco-rate]'),loop=dock.querySelector('[data-eco-loop]'),sleep=dock.querySelector('[data-eco-sleep]'),follow=dock.querySelector('[data-eco-follow]');
   rate.value='1.25';rate.dispatchEvent(new window.Event('change'));loop.checked=true;loop.dispatchEvent(new window.Event('change'));sleep.value='5';sleep.dispatchEvent(new window.Event('change'));
   assert.equal(key('ArrowUp'),true);assert.equal(calls.length,1);
   assert.equal(key('ArrowDown'),true);active(1);assert.equal(calls.at(-1).text,'Dos');assert.equal(dock.dataset.ecoState,'reading');
   calls[0].end();assert.equal(calls.length,2);
   key('ArrowRight');active(2);assert.equal(calls.at(-1).text,'Tres');assert.equal(calls.at(-1).next,'Uno');
   key('ArrowRight');assert.equal(calls.length,3);
   key('ArrowLeft');active(1);assert.equal(calls.at(-1).text,'Dos');
   key('ArrowUp');active(0);assert.equal(calls.at(-1).text,'Uno');
   assert.equal(key('ArrowDown',d.querySelector('#edit')),false);assert.equal(key('ArrowDown',d.body,{shiftKey:true}),false);assert.equal(calls.length,5);
   key(' ');assert.equal(dock.dataset.ecoState,'paused');const n=calls.length;
   key('ArrowRight');active(1);assert.equal(scrolls.at(-1),1);assert.equal(calls.length,n);assert.equal(dock.dataset.ecoState,'paused');
   follow.checked=false;const scrollCount=scrolls.length;key('ArrowDown');active(2);assert.equal(scrolls.length,scrollCount);key('ArrowLeft');active(1);key('ArrowUp');active(0);assert.equal(calls.length,n);assert.equal(dock.dataset.ecoState,'paused');
   assert.equal(rate.value,'1.25');assert.equal(rates.at(-1),1.25);assert.equal(loop.checked,true);assert.equal(sleep.value,'5');assert.equal(follow.checked,false);
   key(' ');await Promise.resolve();assert.equal(calls.at(-1).text,'Uno');assert.equal(calls.length,n+1);assert.equal(dock.dataset.ecoState,'reading');
   key('Escape');assert.equal(dock.hidden,true);assert.equal(key('ArrowRight'),false);assert.ok(stops>0);clean();
  }finally{dom.window.close();}
 }
});


test('NORM-01 expands legal references before terminal punctuation without consuming it',()=>{
 for(const [input,expected] of [
 ['Art. 28.2.','artículo 28, apartado 2.'],['art. 55.','artículo 55.'],
 ['Art. 28.2,','artículo 28, apartado 2,'],['Art. 28.2;','artículo 28, apartado 2;'],
 ['(Art. 28.2)','(artículo 28, apartado 2)'],['Art. 28.2.3','artículo 28.2.3'],
 ['art. 55abc','artículo 55abc'],['smart. 55.','smart. 55.'],
 ['Antes: art. 55, arts. 17 y 18; Art. 28.2.','Antes: artículo 55, artículos 17 y 18; artículo 28, apartado 2.'],
 ['Plazo de 72 h.','Plazo de 72 horas.'],['Plazo de 24h.','Plazo de 24 horas.'],['1 h.','una hora.']
 ])assert.equal(normalizeEcoSpeech(input),expected);
});

test('ECO-LOAD-SEEK manual navigation exposes preparation without flashing on automatic transitions',async()=>{
 const dom=new JSDOM('<main><div id="frame"></div><article><p>Uno</p><p>Dos</p><p>Tres</p></article></main>');
 try{
 const {window}=dom,d=window.document,root=d.querySelector('article'),frame=d.querySelector('#frame'),calls=[];
 const clean=installMarkdownReading(root,frame,undefined,{reportsPlayback:true,unlock:()=>Promise.resolve(),stop(){},play:(text,end,error,stage)=>calls.push({text,end,error,stage})});
 const dock=frame.querySelector('.tree-eco-dock'),status=dock.querySelector('[data-eco-status]'),spinner=dock.querySelector('.eco-dock-brand .eco-load-spinner');
 const state=(expected,busy)=>{assert.equal(dock.dataset.ecoState,expected);assert.equal(dock.getAttribute('aria-busy'),String(busy));assert.equal(dock.querySelector('.eco-load-spinner'),spinner);};
 assert.ok(spinner);frame.querySelector('[data-tree-read="all"]').click();await Promise.resolve();state('loading',true);
 calls[0].stage('audio-start');state('reading',false);calls[0].end();state('reading',false);calls[1].stage('audio-start');
 dock.querySelector('[data-eco-next]').click();state('seeking',true);assert.equal(status.textContent,'Preparando audio…');assert.equal(dock.hidden,false);assert.equal(dock.querySelector('[data-eco-prev]').disabled,false);
 calls[1].stage('audio-start');state('seeking',true);calls[1].end();assert.equal(calls.length,3);
 dock.querySelector('[data-eco-prev]').click();state('seeking',true);calls[2].stage('audio-start');state('seeking',true);calls[3].stage('audio-start');state('reading',false);
 dock.querySelector('[data-eco-pause]').click();state('paused',false);dock.querySelector('[data-eco-next]').click();state('paused',false);assert.equal(calls.length,4);
 dock.querySelector('[data-eco-pause]').click();await Promise.resolve();state('seeking',true);dock.querySelector('[data-eco-stop]').click();state('idle',false);assert.equal(dock.hidden,true);calls[4].stage('audio-start');state('idle',false);
 frame.querySelector('[data-tree-read="all"]').click();await Promise.resolve();calls[5].stage('audio-start');dock.querySelector('[data-eco-next]').click();calls[6].error('TTS_PLAY_FAILED');state('error',false);clean();
 }finally{dom.window.close();}
 const css=read('examples/astro-component-lab/src/components/tree-table.css');assert.match(css,/eco-load-spinner[^}]*visibility:hidden/);assert.match(css,/@keyframes eco-load-spin/);assert.match(css,/prefers-reduced-motion:reduce/);
});

import {installDesktopTreeToggle} from '../src/lib/desktop-tree-toggle.mjs';
test('VIS-01 desktop tree can be hidden and recovered without affecting mobile menu',()=>{
 const dom=new JSDOM('<button data-desktop-tree-toggle></button><aside id="starlight__sidebar"></aside><button id="mobile" aria-expanded="false"></button>');
 try{
 const w=dom.window,d=w.document;let listener;const media={matches:true,addEventListener(_,fn){listener=fn;},removeEventListener(){listener=null;}};
 w.matchMedia=()=>media;w.requestAnimationFrame=fn=>{fn();return 1;};
 const clean=installDesktopTreeToggle(d),button=d.querySelector('[data-desktop-tree-toggle]');let reveals=0;d.addEventListener('astroxmind:desktop-tree-revealed',()=>reveals++);
 button.click();assert.equal(button.getAttribute('aria-expanded'),'false');assert.ok(d.documentElement.hasAttribute('data-desktop-tree-hidden'));
 media.matches=false;listener();assert.equal(button.getAttribute('aria-expanded'),'true');assert.ok(!d.documentElement.hasAttribute('data-desktop-tree-hidden'));button.click();assert.equal(d.querySelector('#mobile').getAttribute('aria-expanded'),'false');
 media.matches=true;listener();assert.ok(d.documentElement.hasAttribute('data-desktop-tree-hidden'));button.click();assert.equal(reveals,1);assert.equal(button.title,'Ocultar árbol lateral');clean();
 d.querySelector('aside').remove();installDesktopTreeToggle(d);assert.equal(button.hidden,true);
 }finally{dom.window.close();}
});
test('VIS-02/03/04 preserve compact sidebar rows and single table scrollport in both profiles',()=>{
 const css=read('examples/astro-component-lab/src/components/tree-table.css'),sidebar=read('src/components/navigation/Sidebar.astro'),title=read('src/components/navigation/SiteTitle.astro');
 assert.match(sidebar,/grid-template-columns:minmax\(0,1fr\) auto/);assert.match(sidebar,/grid-column:2; grid-row:1/);assert.match(title,/@media \(min-width:50rem\)/);
 assert.match(css,/\.tree-table-scroll > table\.xmind-tree-table \{ display:table; overflow:visible/);
 assert.match(css,/tbody > tr:only-child\) \{ min-width:0/);
 for(const profile of ['study','classic']){
 const html='<ul><li>Raíz [folded=true; foldMode=branch]<ul><li>Uno</li><li>Dos</li></ul></li></ul>';
 const cells=buildTreeTableRows(html,{profile,collapsible:true}).flat();assert.equal(cells[0].folded,true);assert.equal(cells[0].hiddenCount,2);
 }
});

test('VIS-01 resolves sidebar pane even when its ID differs from Starlight fallback',()=>{
 const dom=new JSDOM('<button data-desktop-tree-toggle></button><aside class="sidebar-pane" id="actual-pane"><nav data-sync-sidebar><a aria-current="page">Current</a></nav></aside><main class="main-frame"></main>');try{const d=dom.window.document;dom.window.matchMedia=()=>({matches:true,addEventListener(){},removeEventListener(){}});dom.window.requestAnimationFrame=fn=>fn();const clean=installDesktopTreeToggle(d),button=d.querySelector('button');assert.equal(button.getAttribute('aria-controls'),'actual-pane');assert.ok(d.querySelector('aside').hasAttribute('data-desktop-tree-panel'));button.click();assert.ok(d.documentElement.hasAttribute('data-desktop-tree-hidden'));button.click();assert.ok(!d.documentElement.hasAttribute('data-desktop-tree-hidden'));assert.equal(d.querySelector('[aria-current="page"]').textContent,'Current');clean();}finally{dom.window.close();}
});

test('KEY-01 Space on focused fold controls pauses without native activation or autorepeat',async()=>{
 const dom=new JSDOM('<main><div id="frame"></div><astro-xmind-tree-table><button class="tree-toggle-all">All</button><table><tr><td data-tree-key="0"><button class="tree-toggle">Fold</button>Uno</td></tr><tr><td data-tree-key="1">Dos</td></tr></table></astro-xmind-tree-table><input></main>');
 try{
 const {window}=dom,d=window.document,root=d.querySelector('astro-xmind-tree-table'),frame=d.querySelector('#frame'),calls=[];let folded=true,restored=0,foldClicks=0;
 root.setAttribute('data-tree-reading-plan',JSON.stringify([{key:'0',text:'Uno'},{key:'1',text:'Dos'}]));root.captureReadingState=()=>({folded});root.restoreReadingState=s=>{folded=s.folded;restored++;};root.setReadingTarget=()=>{};root.revealNode=k=>{folded=false;return root.querySelector('td[data-tree-key="'+k+'"]');};
 for(const btn of root.querySelectorAll('button'))btn.addEventListener('click',()=>{foldClicks++;folded=!folded;});
 const clean=installTreeTableReading(root,frame,undefined,{unlock:()=>Promise.resolve(),stop(){},play:(text,end)=>calls.push({text,end})});
 const dock=frame.querySelector('.tree-eco-dock'),space=(target,repeat=false)=>{target.focus();const e=new window.KeyboardEvent('keydown',{key:' ',bubbles:true,cancelable:true,repeat});target.dispatchEvent(e);if(!e.defaultPrevented&&target.matches('button'))target.click();return e.defaultPrevented;};
 frame.querySelector('[data-tree-read="all"]').click();await Promise.resolve();assert.equal(folded,false);
 for(const btn of [root.querySelector('.tree-toggle'),root.querySelector('.tree-toggle-all'),frame.querySelector('[data-tree-read="all"]'),dock.querySelector('[data-eco-pause]')]){
 assert.equal(space(btn),true);assert.equal(dock.dataset.ecoState,'paused');assert.equal(folded,false);
 assert.equal(space(btn,true),true);assert.equal(dock.dataset.ecoState,'paused');assert.equal(foldClicks,0);
 assert.equal(space(btn),true);await Promise.resolve();assert.equal(dock.dataset.ecoState,'reading');assert.equal(folded,false);
 }
 assert.equal(space(d.querySelector('input')),false);
 dock.querySelector('[data-eco-stop]').click();assert.equal(folded,true);assert.equal(restored,1);assert.equal(space(root.querySelector('.tree-toggle')),false);assert.equal(foldClicks,1);clean();
 }finally{dom.window.close();}
});

test('VIS-02 contextual hierarchy preserves complete labels and adapts options to available width',()=>{
 const dom=new JSDOM('<nav data-sync-sidebar><ul><li><ul><li><ul><li><a aria-current="page">Artículo 55</a></li></ul></li></ul></li></ul></nav><eco-markdown-reader><article class="sl-markdown-content"><h2>Documento de ensayo</h2><h3>Subapartado</h3><h4>Art. 55: SUSPENSIÓN DE LOS DERECHOS</h4><h5>Nivel cuatro</h5><h6>Nivel cinco</h6></article></eco-markdown-reader>');
 try{const d=dom.window.document;const clean=installEcoSidebar(d);const list=d.querySelector('[data-eco-local-tree]'),buttons=[...list.querySelectorAll('[data-eco-target-id]')];assert.equal(buttons.length,5);assert.ok(buttons.some(b=>b.textContent==='Art. 55: SUSPENSIÓN DE LOS DERECHOS'));assert.equal(list.querySelectorAll('.eco-sidebar-more').length,5);for(const button of buttons){const more=button.parentElement.querySelector(':scope > .eco-sidebar-more');assert.ok(more);more.click();assert.equal(list.querySelectorAll('[data-eco-sidebar-menu]:not([hidden])').length,1);}clean();}finally{dom.window.close();}
 const css=read('src/components/navigation/Sidebar.astro');assert.match(css,/ul:has\(\[data-eco-local-tree\]\).*padding-inline-start:0/);assert.match(css,/word-break:normal; overflow-wrap:normal/);assert.match(css,/@container \(max-width:14rem\)/);assert.match(css,/grid-column:1; grid-row:2; justify-self:end/);assert.match(read('src/components/navigation/TreeBranch.astro'),/padding-inline-start: \.5rem/);
});

test('VIS-03 document options preserve link, reading and accessible expanded state',()=>{
 const dom=new JSDOM('<nav data-sync-sidebar><ul><li><a href="/art56/" aria-current="page">Artículo 56</a></li></ul></nav><eco-markdown-reader><article class="sl-markdown-content"><p>Texto</p></article></eco-markdown-reader>');
 try{const d=dom.window.document,root=d.querySelector('article'),link=d.querySelector('a'),calls=[];root.addEventListener('astroxmind:eco-read',e=>calls.push(e.detail));const cleanup=installEcoSidebar(d);
 assert.ok(!d.querySelector('[data-eco-local-tree]').textContent.includes('Documento actual'));
 const actions=d.querySelector('[data-eco-document-actions]'),more=actions.querySelector('.eco-sidebar-more');
 assert.equal(link.getAttribute('href'),'/art56/');assert.equal(link.getAttribute('aria-current'),'page');
 assert.equal(more.getAttribute('aria-label'),'Opciones de lectura: Artículo 56');
 more.click();assert.equal(more.getAttribute('aria-expanded'),'true');actions.querySelector('[data-eco-choice="loop"]').click();
 assert.equal(calls.length,1);assert.equal(calls[0].target,root);assert.equal(calls[0].mode,'all');assert.equal(calls[0].repeat,true);
 assert.equal(more.getAttribute('aria-expanded'),'false');
 d.dispatchEvent(new dom.window.CustomEvent('astroxmind:eco-state',{detail:{root,target:root,state:'reading'}}));
 assert.equal(link.dataset.ecoActive,'reading');assert.equal(link.getAttribute('aria-current'),'page');
 d.dispatchEvent(new dom.window.CustomEvent('astroxmind:eco-state',{detail:{root,state:'idle'}}));
 assert.equal(link.getAttribute('aria-current'),'page');cleanup();assert.equal(d.querySelector('[data-eco-document-actions]'),null);
 }finally{dom.window.close();}
});
test('VIS-03 independent semantic table titles suppress duplicate fallback labels',()=>{
 for(const marker of ['data-tree-role="heading"','class="ArticuloCabecera"','data-tree-header="true"']){
 const dom=new JSDOM('<nav data-sync-sidebar><a aria-current="page">Actual</a></nav><eco-markdown-reader><article class="sl-markdown-content"><astro-xmind-tree-table><table><tbody><tr><td data-tree-key="0" data-tree-parent="" '+marker+'><span class="tree-label">Título real</span></td></tr><tr><td data-tree-key="1" data-tree-parent="">Apartado</td><td data-tree-key="2" data-tree-parent="1">Contenido</td></tr></tbody></table></astro-xmind-tree-table></article></eco-markdown-reader>');
 try{const d=dom.window.document;const cleanup=installEcoSidebar(d);assert.equal(d.querySelector('[data-eco-local-tree] [data-eco-target-id]').textContent,'Título real');assert.equal(d.querySelector('[data-eco-table-title]'),null);cleanup();}finally{dom.window.close();}
 }
});

test('ECO-RHYTHM-01 linguistic boundaries and original enumeration take precedence',async()=>{
 const {ecoTransitionMs,pcmEdges,residualPauseMs}=await import('../src/lib/eco/eco-rhythm.mjs');
 const a={key:'1',treeParent:'0',text:'El Rey es el'};
 assert.equal(ecoTransitionMs(a,{key:'2',treeParent:'1',text:'Jefe del Estado'}),0);
 assert.equal(ecoTransitionMs(a,{key:'2',treeParent:'0',text:'símbolo de su unidad'}),0);
 assert.equal(ecoTransitionMs({...a,text:'Comprende:'},{key:'2',treeParent:'0',text:'Unidad',originalEnumeration:false}),0);
 assert.equal(ecoTransitionMs(a,{key:'2',treeParent:'1',text:'1. Primero',originalEnumeration:true}),150);
 assert.equal(ecoTransitionMs({...a,text:'Termina.'},{key:'2',treeParent:'1',text:'Otra frase'}),200);
 assert.equal(ecoTransitionMs(a,{key:'2',treeParent:'0',text:'Otro elemento'}),60);
 assert.equal(ecoTransitionMs({key:'0',text:'Anterior'},{key:'1',text:'Siguiente'}),0);
 const samples=new Float32Array(1000);samples.fill(.1,100,900);
 const edges=pcmEdges({length:1000,sampleRate:1000,numberOfChannels:1,getChannelData:()=>samples});
 assert.deepEqual(edges,{start:75,end:925,leadingMs:100,trailingMs:100});
 assert.equal(residualPauseMs(150,30,25,25),70);
 assert.equal(residualPauseMs(0,30,25,25),0);
 samples.fill(0);assert.equal(pcmEdges({length:1000,sampleRate:1000,numberOfChannels:1,getChannelData:()=>samples}).end,1000);
 const {parseTreeReadingPlan}=await import('../src/lib/eco/tree-reading-core.mjs');
 assert.equal(parseTreeReadingPlan(JSON.stringify([a]))[0].treeParent,'0');
 assert.equal(parseTreeReadingPlan(JSON.stringify([{key:'0',text:'Legado'}]))[0].treeParent,undefined);
 assert.throws(()=>parseTreeReadingPlan(JSON.stringify([{...a,originalEnumeration:'true'}])));
});
test('ECO-RHYTHM-01 cancellation during residual pause preserves prefetch and prevents stale audio',async()=>{
 const dom=new JSDOM('');try{
 const {window}=dom;let worker,started=0,ended=0;const messages=[],sources=[],stages=[];
 window.Worker=class{constructor(){worker=this;}postMessage(m){messages.push(m);}terminate(){}};
 window.AudioContext=class{state='running';resume(){return Promise.resolve();}decodeAudioData(){const samples=new Float32Array(1000).fill(.1);return Promise.resolve({length:1000,sampleRate:1000,numberOfChannels:1,getChannelData:()=>samples});}createBufferSource(){const s={connect(){},disconnect(){},start(){started++;},stop(){}};sources.push(s);return s;}};
 const player=piperPlayer(window,'/local-worker.js');await player.unlock();
 const reply=m=>worker.onmessage({data:{id:m.id,buffer:new window.ArrayBuffer(44)}});
 const fail=code=>assert.fail(code);
 const first=player.play('Uno',()=>ended++,fail,()=>{},'Dos',0);reply(messages[0]);await first;
 reply(messages[1]);await Promise.resolve();await Promise.resolve();await Promise.resolve();
 sources[0].onended();assert.equal(ended,1);
 await player.play('Dos',()=>ended++,fail,s=>stages.push(s),undefined,400);
 assert.equal(messages.length,2);assert.ok(stages.includes('prefetch-hit'));assert.equal(started,1);
 player.stop();await new Promise(r=>window.setTimeout(r,430));assert.equal(started,1);assert.equal(ended,1);
 }finally{dom.window.close();}
});

test('CONFIG-01 validates registry, resolved profiles, assignments and local precedence',async()=>{
 const {readingProfiles,readingFor,assignReading}=await import('../config/reading-runtime.mjs');
 const {resolveProfile}=await import('../config/profile-resolver.mjs');
 const schema=JSON.parse(read('config/schemas/reading.schema.json'));
 const validate=new Ajv({allErrors:true}).compile(schema);
 assert.ok(validate(readingProfiles),JSON.stringify(validate.errors));
 const required=structuredClone(schema.properties.profiles.additionalProperties);
 required.required=['label','voice','rhythm','silence'];
 for(const key of ['voice','rhythm','silence'])required.properties[key].required=Object.keys(required.properties[key].properties);
 const full=new Ajv().compile(required);
 for(const id of Object.keys(readingProfiles.profiles))assert.ok(full(resolveProfile(readingProfiles,id)),JSON.stringify(full.errors));
 assert.equal(resolveProfile(readingProfiles,'table-fast').voice.baseSpeed,1);
 assert.equal(resolveProfile(readingProfiles,'table-fast').rhythm.continuationMs,0);
 assert.throws(()=>resolveProfile({profiles:{a:{extends:'b'},b:{extends:'a'}}},'a'),/CYCLE/);
 assert.throws(()=>resolveProfile(readingProfiles,'missing'),/UNKNOWN/);
 const broken=structuredClone(readingProfiles);broken.profiles['table-natural'].voice.baseSpeed=-1;assert.equal(validate(broken),false);
 const published=JSON.parse(read('config/assignments.json'));assert.equal(published.schemaVersion,1);
 for(const [scope,map] of Object.entries(published.reading)){
 assert.ok(['elements','documents','representations','global'].includes(scope));
 for(const [key,id] of Object.entries(map)){assert.ok(key);assert.ok(Object.hasOwn(readingProfiles.profiles,id));}
 }
 const dom=new JSDOM('',{url:'https://example.test/'});try{
 const w=dom.window,ctx={elementId:'doc#ref-xm-a',documentId:'doc',representation:'treetable'};
 assignReading(w,'documents','doc','table-fast');assert.equal(readingFor(w,ctx).id,'table-fast');
 assignReading(w,'elements',ctx.elementId,'table-memorization');assert.equal(readingFor(w,ctx).id,'table-memorization');
 assert.equal(readingFor(w,{...ctx,sessionProfile:'table-natural'}).id,'table-natural');
 assignReading(w,'elements',ctx.elementId,null);assert.equal(readingFor(w,ctx).id,'table-fast');
 assert.equal(readingFor(w,{...ctx,documentId:'other'}).id,'table-natural');
 assignReading(w,'global','default','table-fast');assert.equal(readingFor(w,{representation:'tree'}).id,'table-fast');
 assert.throws(()=>assignReading(w,'elements','__proto__','table-fast'));
 assert.throws(()=>assignReading(w,'documents','doc','missing'));
 w.localStorage.setItem('astroxmind:reading-assignments:v1','{"documents":{"doc":"deleted"}}');
 assert.equal(readingFor(w,ctx).id,'table-natural');
 }finally{dom.window.close();}
});

test('CONFIG-01 dynamic profile changes reuse cadence-only prefetch and invalidate synthesis changes',async()=>{
 const {readingProfiles}=await import('../config/reading-runtime.mjs');
 const {resolveProfile}=await import('../config/profile-resolver.mjs');
 const dom=new JSDOM('');try{
 const w=dom.window,messages=[],sources=[];let worker;
 w.Worker=class{constructor(){worker=this;}postMessage(m){messages.push(m);}terminate(){}};
 w.AudioContext=class{state='running';resume(){return Promise.resolve();}decodeAudioData(){return Promise.resolve({});}createBufferSource(){const s={connect(){},disconnect(){},start(){},stop(){}};sources.push(s);return s;}};
 const p=piperPlayer(w,'/worker');await p.unlock();
 const reply=m=>worker.onmessage({data:{id:m.id,buffer:new w.ArrayBuffer(44)}});
 const fail=code=>assert.fail(code);
 p.setProfile(resolveProfile(readingProfiles,'table-natural'));
 const first=p.play('Uno',()=>{},fail,undefined,'Dos');reply(messages[0]);await first;
 reply(messages[1]);p.setProfile(resolveProfile(readingProfiles,'table-memorization'));
 await p.play('Dos',()=>{},fail,undefined,'Tres');
 assert.equal(messages.length,3);assert.equal(messages[2].baseSpeed,.8);
 p.setProfile(resolveProfile(readingProfiles,'table-fast'));reply(messages[2]);
 const third=p.play('Tres',()=>{},fail);
 assert.equal(messages.length,4);assert.equal(messages[3].baseSpeed,1);reply(messages[3]);await third;
 p.stop();
 }finally{dom.window.close();}
});

test('CONFIG-01 mixed reading resolves stable table identity without leaking profile to prose',async()=>{
 const {installMarkdownReading}=await import('../src/lib/eco/markdown-reading.mjs');
 const {ecoTargetIdentity}=await import('../src/lib/eco/eco-target-identity.mjs');
 const {assignReading}=await import('../config/reading-runtime.mjs');
 const dom=new JSDOM('<main data-eco-document-id="Doc"><div class="sl-markdown-content"><p>Antes</p><astro-xmind-tree-table data-eco-native-root="ref-xm-a"></astro-xmind-tree-table><p>Después</p></div><div id="frame"></div></main>',{url:'https://example.test/'});try{
 const w=dom.window,d=w.document,root=d.querySelector('.sl-markdown-content'),table=root.querySelector('astro-xmind-tree-table'),frame=d.querySelector('#frame'),calls=[];let profile;
 table.setAttribute('data-tree-reading-plan',JSON.stringify([{key:'0',text:'Tabla',treeParent:'',originalEnumeration:false}]));
 const cell=d.createElement('span');table.append(cell);table.captureReadingState=()=>null;table.restoreReadingState=()=>{};table.setReadingTarget=()=>{};table.revealNode=()=>cell;
 const identity=ecoTargetIdentity(root,table);assert.deepEqual(identity,{id:'Doc#ref-xm-a',persistent:true});
 root.prepend(d.createElement('h2'));assert.deepEqual(ecoTargetIdentity(root,table),identity);
 const clone=table.cloneNode(true);root.append(clone);assert.equal(ecoTargetIdentity(root,table).persistent,false);clone.remove();
 assignReading(w,'elements',identity.id,'table-fast');
 const cleanup=installMarkdownReading(root,frame,undefined,{unlock:()=>Promise.resolve(),stop(){},setProfile(p){profile=p;},play(text,end){calls.push({text,end,speed:profile.voice.baseSpeed});}});
 frame.querySelector('[data-tree-read="all"]').click();await Promise.resolve();
 assert.equal(calls[0].text,'Antes');assert.equal(calls[0].speed,.8);
 calls[0].end();assert.equal(calls[1].text,'Tabla');assert.equal(calls[1].speed,1);
 calls[1].end();assert.equal(calls[2].text,'Después');assert.equal(calls[2].speed,.8);cleanup();
 }finally{dom.window.close();}
});

test('TT-HEADER-02 independent article 56 preserves literal text in both profiles and numbered folding',()=>{
 const path='src/content/docs/fuentes/piloto-articulo-056.mdx';
 const source=read(path);
 const original=read('src/content/docs/fuentes/legislacion/000_constitucion-1978/0670-articulo-056.mdx');
 const legal=s=>s.split('## Texto legal consolidado (BOE)')[1].split('## Elaboración de estudio')[0].trim().replace(/\s+/g,' ');
 assert.equal(legal(source),legal(original));
 const part=splitEditorMdx(source,path).parts.find(p=>p.tree);assert.ok(part);
 for(const profile of ['classic','study']){
 const rows=buildTreeTableRows(renderEditorMarkdown(part.markdown),{...treeProperties(part.opening),profile});
 const cells=rows.flat(),plan=treeReadingSegments(rows);
 assert.equal(plan.map(s=>s.text).join(' ').replace(/\s+/g,' '),legal(original));
 const header=cells.find(c=>c.role==='heading');assert.ok(header);assert.equal(header.parent,'');assert.equal(header.readable,false);assert.ok(!cells.some(c=>c.parent===header.key));
 assert.deepEqual(cells.filter(c=>c.numberingOrigin==='original'&&c.numberLabel).map(c=>c.numberLabel),['1.','2.','3.']);
 assert.ok(cells.some(c=>c.role==='descriptor'&&!c.readable));
 assert.ok(cells.some(c=>c.numberingOrigin==='editorial'&&c.numberLabel));
 if(profile==='study'){const first=cells.find(c=>c.numberingOrigin==='original'&&c.numberLabel==='1.');assert.equal(first.foldMode,'numbered');assert.ok(first.hiddenCount>0);assert.ok(first.collapsible);}
 }
});

test('VIS-LAYOUT-02 separates left offset from right inner container width',()=>{
 const css=read('src/components/navigation/SiteTitle.astro');
 assert.match(css,/--sl-content-inline-start:0rem/);
 assert.doesNotMatch(css,/--sl-sidebar-width:0rem/);
 assert.match(css,/flex:0 0 192px/);
 assert.match(css,/right-sidebar-panel \.sl-container/);
 assert.match(css,/data-desktop-toc-hidden/);
});
test('TT-HEADER-02 pilot respects trailing conjunctions and uniform visual typography without changing reading',()=>{
 const path='src/content/docs/fuentes/piloto-articulo-056.mdx';
 const part=splitEditorMdx(read(path),path).parts.find(p=>p.tree);
 for(const profile of ['classic','study']){
 const rows=buildTreeTableRows(renderEditorMarkdown(part.markdown),{...treeProperties(part.opening),profile});
 const cells=rows.flat(),plan=treeReadingSegments(rows);
 assert.ok(plan.every(s=>!/^(?:y|o|e|u)\s/iu.test(s.text)));
 assert.ok(plan.some(s=>s.text==='arbitra y'));
 assert.ok(plan.some(s=>s.text==='unidad y'));
 assert.ok(cells.filter(c=>c.readable).every(c=>c.resolvedClass==='PilotUniform'));
 const doc=new JSDOM(renderTreeTableHtml(rows)).window.document;
 assert.ok([...doc.querySelectorAll('.tree-capitalize')].some(el=>el.textContent==='arbitra y'));
 }
 const css=read('examples/astro-component-lab/src/components/tree-table.css');
 assert.match(css,/\.tree-capitalize::first-letter \{ text-transform:uppercase/);
 assert.doesNotMatch(css,/\.tree-capitalize \{[^}]*text-transform: capitalize/);
});

test('VIS-LAYOUT-02 independent persisted desktop panel state',()=>{
 const dom=new JSDOM('<button data-desktop-tree-toggle></button><button data-desktop-toc-toggle></button><aside id="starlight__sidebar"></aside><aside class="right-sidebar-container"></aside>',{url:'https://example.test/'});try{
 const w=dom.window,d=w.document;w.matchMedia=()=>({matches:true,addEventListener(){},removeEventListener(){}});w.requestAnimationFrame=fn=>fn();
 const a=d.querySelector('[data-desktop-tree-toggle]'),b=d.querySelector('[data-desktop-toc-toggle]');
 let cleanup=installDesktopTreeToggle(d);a.click();b.click();assert.ok(d.documentElement.hasAttribute('data-desktop-tree-hidden'));assert.ok(d.documentElement.hasAttribute('data-desktop-toc-hidden'));cleanup();
 cleanup=installDesktopTreeToggle(d);assert.equal(a.getAttribute('aria-expanded'),'false');assert.equal(b.getAttribute('aria-expanded'),'false');a.click();assert.equal(b.getAttribute('aria-expanded'),'false');cleanup();
 }finally{dom.window.close();}
});

import {installMobileIndexMenus} from '../src/lib/mobile-index-menus.mjs';
test('VIS-LAYOUT-03 mobile index menus are independent and mutually exclusive',()=>{
 const dom=new JSDOM('<details data-header-menu open><summary>Menu</summary></details><nav data-ax-mobile-index><details data-ax-mobile-menu data-source-tree open><summary>Norma</summary></details><details data-ax-mobile-menu data-ax-mobile-toc><summary>En esta página</summary><a href="#x">X</a></details></nav>');
 try{const d=dom.window.document;dom.window.matchMedia=()=>({matches:true,addEventListener(){},removeEventListener(){}});const clean=installMobileIndexMenus(d);const toc=d.querySelector('[data-ax-mobile-toc]');toc.querySelector('summary').click();assert.equal(d.querySelector('[data-source-tree]').open,false);assert.equal(d.querySelector('[data-header-menu]').open,false);toc.open=true;d.dispatchEvent(new dom.window.KeyboardEvent('keydown',{key:'Escape'}));assert.equal(toc.open,false);clean();}finally{dom.window.close();}
});

test('ECO-TOUCH-01 preserves native context menu, focus and captured plan on touch',()=>{
 const dom=new JSDOM('<main><article tabindex="0">Uno dos tres</article><div id="frame"></div></main>');
 try{const w=dom.window,d=w.document,root=d.querySelector('article'),frame=d.querySelector('#frame'),calls=[];w.matchMedia=()=>({matches:true});root.focus();const clean=installEcoSelectionMenu(root,frame,{plan:()=>[{text:w.getSelection().toString()}]},(...args)=>calls.push(args));
 const range=d.createRange();range.setStart(root.firstChild,4);range.setEnd(root.firstChild,7);w.getSelection().removeAllRanges();w.getSelection().addRange(range);assert.equal(w.getSelection().toString(),'dos');d.dispatchEvent(new w.Event('selectionchange'));const menu=d.querySelector('.eco-selection-menu');assert.equal(menu.hidden,false);assert.equal(menu.hasAttribute('data-eco-touch'),true);assert.equal(d.activeElement,root);
 const native=new w.MouseEvent('contextmenu',{bubbles:true,cancelable:true});root.dispatchEvent(native);assert.equal(native.defaultPrevented,false);
 const button=menu.querySelector('[data-eco-choice="loop"]');button.dispatchEvent(new w.MouseEvent('pointerdown',{bubbles:true,cancelable:true}));w.getSelection().removeAllRanges();d.dispatchEvent(new w.Event('selectionchange'));assert.equal(menu.hidden,false);button.click();assert.equal(calls[0][1][0].text,'dos');assert.equal(calls[0][2],true);assert.equal(menu.hidden,true);clean();
 }finally{dom.window.close();}
});

import {measureDevice,installDeviceLab} from '../src/lib/device-lab.mjs';
test('DEVICE-TCL-01 measures actual CSS geometry and excludes sensitive fields; supports voluntary Piper failure and cancellation',async()=>{
 const dom=new JSDOM('<section><button data-device-input></button><p data-device-selection>PRIVATE SAMPLE</p><button data-device-piper></button><button data-device-stop disabled></button><button data-device-export></button><button data-device-fullscreen></button><p data-device-status></p><pre data-device-report></pre></section>');
 try{const w=dom.window,d=w.document;w.matchMedia=q=>({matches:q.includes('coarse')||q.includes('landscape')});Object.defineProperty(w,'innerWidth',{value:1200,writable:true});Object.defineProperty(w,'innerHeight',{value:800});const m=measureDevice(w);assert.equal(m.viewport.width,1200);assert.equal(m.orientation,'landscape');assert.equal(m.coarse,true);assert.equal(m.memoryGiB,null);let calls=0,stops=0;const lab=installDeviceLab(d.querySelector('section'),w,{unlock:()=>Promise.resolve(),play:()=>{calls++;},stop:()=>{stops++;}});assert.equal(calls,0);d.querySelector('[data-device-piper]').click();await Promise.resolve();assert.equal(calls,1);d.querySelector('[data-device-stop]').click();assert.equal(stops,1);assert.equal(lab.report.piper.outcome,'cancelled');w.innerWidth=800;w.dispatchEvent(new w.Event('resize'));assert.equal(lab.report.capabilities.viewport.width,800);assert.doesNotMatch(JSON.stringify(lab.report),/PRIVATE SAMPLE|userAgent|token/);
 }finally{dom.window.close();}
});

import {literalReviewSource} from '../scripts/semantic-review-sources.mjs';

test('Eco usa solo voces españolas locales como respaldo y cancela el audio pendiente',async()=>{
 const dom=new JSDOM('');
 try{
  const {window}=dom;
  const remote={lang:'es-ES',localService:false},local={lang:'es-MX',localService:true};
  const voices=[remote];
  let speech,cancelled=0,ended=0;
  window.SpeechSynthesisUtterance=class{constructor(text){this.text=text;}};
  window.speechSynthesis={getVoices:()=>voices,speak:s=>speech=s,cancel:()=>cancelled++};
  const player=piperPlayer(window,'/local-worker.js');
  assert.throws(()=>player.unlock(),/TTS_TREE_UNAVAILABLE/);
  voices.push(local);
  await player.unlock();
  await player.play('art. 2',()=>ended++,assert.fail);
  assert.equal(speech.voice,local);
  assert.equal(speech.text,'artículo 2');
  player.stop();speech.onend();
  assert.equal(cancelled,1);assert.equal(ended,0);
 }finally{dom.window.close();}
});

test('Eco comparte el rango de Aurora, el bucle y el temporizador sin duplicar menús',async()=>{
 const dom=new JSDOM('<div data-reading-scope><study-reader><div class="eco-sleep"><select data-sleep-select></select></div></study-reader><div id="frame"></div><article><p>Una <em>palabra</em> final.</p><p>Otra frase.</p></article></div>');
 try{
  const {window}=dom,d=window.document,root=d.querySelector('article'),frame=d.querySelector('#frame');
  const calls=[];
  const cleanup=installMarkdownReading(root,frame,'',{unlock(){},stop(){},play(text,end){calls.push({text,end});}});
  const range=d.createRange();range.selectNodeContents(root.querySelector('em'));
  const read=detail=>root.dispatchEvent(new window.CustomEvent('astroxmind:eco-read',{detail:{mode:'range',range,...detail}}));
  read({repeat:true});await Promise.resolve();
  assert.equal(calls[0].text,'palabra');calls[0].end();assert.equal(calls[1].text,'palabra');
  assert.equal(d.querySelectorAll('.eco-selection-menu').length,0);
  assert.ok(d.querySelector('.tree-eco-dock [data-sleep-select]'));
  read({following:true});await Promise.resolve();
  assert.equal(calls[2].text,'palabra final.');calls[2].end();assert.equal(calls[3].text,'Otra frase.');
  calls[3].end();assert.ok(d.querySelector('study-reader [data-sleep-select]'));
  cleanup();
 }finally{dom.window.close();}
});

test('Eco conserva la cabecera prioritaria de la tabla frente a la raíz nativa',()=>{
 const dom=new JSDOM('<nav data-sync-sidebar><a aria-current="page">Actual</a></nav><eco-markdown-reader><article class="sl-markdown-content"><astro-xmind-tree-table data-eco-native-root="old"><table><tr><td id="old" data-tree-key="0">Raíz</td><td data-tree-key="1" data-tree-header="true"><span class="tree-label">Cabecera</span></td></tr></table></astro-xmind-tree-table></article></eco-markdown-reader>');
 try{
  const d=dom.window.document;
  const cleanup=installEcoSidebar(d);
  assert.match(d.querySelector('[data-eco-local-tree]').textContent,/Cabecera/);
  cleanup();
 }finally{dom.window.close();}
});
test('VIS-02 Eco container query measures the contextual lane itself',()=>{
 const css=read('src/components/navigation/Sidebar.astro');
 assert.match(css,/\[data-sync-sidebar\] \[data-eco-local-tree\] \{ container-type:inline-size; inline-size:100%; max-inline-size:100%;/);
 assert.match(css,/li:has\(\[data-eco-local-tree\]\).*min-inline-size:0/);
});

test('Eco usa las mismas versiones de voz en la wiki y el laboratorio',()=>{
 const wiki=JSON.parse(read('package-lock.json')),lab=JSON.parse(read('examples/astro-component-lab/package-lock.json'));
 for(const dep of ['@diffusionstudio/piper-wasm','onnxruntime-web']){
  assert.equal(lab.packages['node_modules/'+dep].integrity,wiki.packages['node_modules/'+dep].integrity);
 }
});

test('Eco Android comparte estado multimedia y no revela el título del documento',async()=>{
 const {mediaState}=await import('../src/lib/eco/eco-reading.mjs');
 const session={};
 const win={navigator:{userAgent:'Android',mediaSession:session},MediaMetadata:class{constructor(data){Object.assign(this,data);}}};
 mediaState(win,'playing');
 assert.deepEqual({...session.metadata},{title:'Eco · AstroXmind'});
 assert.equal(session.playbackState,'playing');
 mediaState(win,'paused');assert.equal(session.playbackState,'paused');
 mediaState(win,'none');assert.equal(session.metadata,null);
 win.navigator.userAgent='Safari';mediaState(win,'playing');assert.equal(session.metadata,null);
 win.navigator.userAgent='Android';
 Object.defineProperty(win.navigator,'mediaSession',{get(){throw Error('disabled');}});
 assert.doesNotThrow(()=>mediaState(win,'playing'));
});

test('HYBRID-EDIT-01: las opciones XMind del menú lateral se vinculan a la tabla concreta',()=>{
 const dom=new JSDOM('<nav data-sync-sidebar><a aria-current="page">Actual</a></nav><eco-markdown-reader><article class="sl-markdown-content"><astro-xmind-tree-table></astro-xmind-tree-table><astro-xmind-tree-table></astro-xmind-tree-table></article></eco-markdown-reader>');
 try{
  const d=dom.window.document,tables=d.querySelectorAll('astro-xmind-tree-table'),calls=[];
  installEcoSidebar(d);
  // The canonical editor may register actions after the sidebar has initialized.
  for(const name of ['download','upload']){
   const b=d.createElement('button');b.setAttribute('data-semantic-xmind-'+name,'');b.addEventListener('click',()=>calls.push(name));tables[0].append(b);
  }
  const button=n=>[...d.querySelectorAll('[data-eco-local-tree] button')].find(b=>b.textContent==='Tabla '+n);
  button(1).parentElement.querySelector('.eco-sidebar-more').click();
  const options=button(1).parentElement.querySelectorAll('[data-eco-xmind-action]');
  assert.equal(options.length,2);options[0].click();options[1].click();assert.deepEqual(calls,['download','upload']);
  button(2).parentElement.querySelector('.eco-sidebar-more').click();
  assert.equal(button(2).parentElement.querySelectorAll('[data-eco-xmind-action]').length,0);
 }finally{dom.window.close();}
});
