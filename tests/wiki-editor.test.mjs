import {evalCompiledModule} from './compiled-module-helper.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { JSDOM } from 'jsdom';
import { parse } from 'node-html-parser';
import { installWikiEditor, renderEditorMarkdown, positionPageActions } from '../src/lib/wiki-editor.mjs';
import { createMdxPreview, splitEditorMdx } from '../src/lib/wiki-editor-mdx.mjs';
import { annotateMarkdown, interpolateScroll } from '../src/lib/wiki-editor-sync.mjs';
import { editIndentation, installEditorKeys } from '../src/lib/wiki-editor-keys.mjs';
import { planComponentTransformation } from '../src/lib/wiki-editor-transform.mjs';
import { inspectorBounds, openingAt, planOpeningEdit, effectiveOpeningValue } from '../src/lib/wiki-editor-inspector.mjs';
import { nodeAt, planNodeEdit } from '../src/lib/wiki-editor-node-inspector.mjs';
import { matchesPublishedSource, waitForPublication } from '../src/lib/wiki-editor-publication.mjs';
import { installGitHubSettings } from '../src/lib/github-settings.mjs';
import { tokenKey } from '../src/lib/github-connection.mjs';
import { saveToken, forgetToken } from '../src/lib/github-connection.mjs';
import { installPrivateAccess } from '../src/lib/private-access.mjs';
import {validateGate} from '../scripts/obs-gate.mjs';
import { validatePageSource } from '../src/lib/wiki-editor-pat.mjs';

const fakeToken = 'github_pat_' + 'test_only';
const sha = 'a'.repeat(40);
const commit = 'b'.repeat(40);
const settle = () => new Promise(resolve => setTimeout(resolve, 0));
const renderPage = path => readFileSync(new URL(`../dist/${path}/index.html`, import.meta.url), 'utf8');

test('menú privado: oculto sin sesión, identidad autorizada y revocación', async () => {
  const dom = new JSDOM(renderPage(''), {url: 'https://example.test/AstroXmind/'});
  const {window} = dom;
  try {
    const menus = [...window.document.querySelectorAll('[data-private-menu]')];
    assert.ok(menus.length);
    assert.ok(menus.every(menu => menu.hidden));
    const hamburger = window.document.querySelector('[data-header-menu]');
    const menuStatus = hamburger.querySelector('[data-private-menu-status]');
    assert.equal(hamburger.parentElement.firstElementChild, hamburger);
    assert.equal(hamburger.hidden, false);
    assert.ok(hamburger.querySelector('summary'));
    let status = 200, account = 4293401, requests = 0;
    window.fetch = async (url, options) => {
      assert.equal(url, 'https://api.github.com/user');
      assert.equal(options.headers.Authorization, `Bearer ${fakeToken}`);
      assert.equal(options.redirect, 'error');
      requests++;
      return {status, ok: status === 200, json: async () => ({id: account})};
    };
    installPrivateAccess(window.document);
    assert.equal(requests, 0);
    assert.match(menuStatus.textContent, /Configura tu token/);
    saveToken(window, fakeToken);
    await settle();
    assert.ok(menus.every(menu => !menu.hidden));
    assert.ok(menuStatus.hidden);
    assert.equal(menuStatus.textContent, '');
    assert.equal(hamburger.querySelector('[data-private-menu] a').textContent.trim(), 'Procesado de Temarios');
    assert.equal(hamburger.querySelectorAll('nav a').length, 1);
    account = 123;
    window.dispatchEvent(new window.Event('focus'));
    await settle();
    assert.ok(menus.every(menu => menu.hidden));
    assert.match(menuStatus.textContent, /cuenta distinta/);
    assert.equal(menuStatus.hidden, false);
    account = 4293401; status = 401;
    window.dispatchEvent(new window.Event('focus'));
    await settle();
    assert.ok(menus.every(menu => menu.hidden));
    assert.match(menuStatus.textContent, /caducado/);
    status = 200;
    window.dispatchEvent(new window.Event('focus'));
    await settle();
    assert.ok(menus.every(menu => !menu.hidden));
    forgetToken(window);
    assert.ok(menus.every(menu => menu.hidden));
  } finally { window.close(); }
});

test('entrada directa al área privada: sin datos privados ni autorización obsoleta', async () => {
  const dom = new JSDOM(renderPage('privado'), {url: 'https://example.test/AstroXmind/privado/'});
  const {window} = dom;
  try {
    const panel = window.document.querySelector('[data-private-authorized]');
    const status = window.document.querySelector('[data-private-status]');
    assert.ok(panel.hidden);
    assert.ok(!status.hidden);
    assert.equal(window.document.querySelector('[data-wiki-editor]'), null);
    let release;
    window.fetch = () => new Promise(resolve => { release = resolve; });
    saveToken(window, fakeToken);
    installPrivateAccess(window.document);
    forgetToken(window);
    release({ok: true, json: async () => ({id: 4293401})});
    await settle();
    assert.ok(panel.hidden);
    assert.ok(!status.hidden);
    window.fetch = async () => ({ok: true, json: async () => ({id: 4293401})});
    saveToken(window, fakeToken);
    await settle();
    assert.ok(!panel.hidden);
    window.fetch = async () => { throw Error('sin conexión'); };
    window.dispatchEvent(new window.Event('focus'));
    await settle();
    assert.ok(panel.hidden);
  } finally { window.close(); }
});

test('volver a la pestaña conserva el asistente y agrupa controles simultáneos de acceso', async () => {
  const dom = new JSDOM(renderPage('privado'), {url: 'https://example.test/AstroXmind/privado/', pretendToBeVisual: true});
  const {window} = dom;
  try {
    const doc = window.document;
    const panel = doc.querySelector('[data-private-authorized]');
    let requests = 0, revoked = 0, release;
    window.addEventListener('astroxmind:private-access-revoked', () => revoked++);
    window.fetch = async () => { requests++; return {ok: true, json: async () => ({id: 4293401})}; };
    saveToken(window, fakeToken);
    installPrivateAccess(doc);
    await settle();
    assert.equal(panel.hidden, false);
    const baseline = revoked;
    window.fetch = () => { requests++; return new Promise(resolve => { release = resolve; }); };
    Object.defineProperty(doc, 'visibilityState', { configurable: true, value: 'hidden' });
    doc.dispatchEvent(new window.Event('visibilitychange'));
    Object.defineProperty(doc, 'visibilityState', { configurable: true, value: 'visible' });
    doc.dispatchEvent(new window.Event('visibilitychange'));
    window.dispatchEvent(new window.Event('focus'));
    assert.equal(requests, 2);
    assert.equal(panel.hidden, false);
    release({ok: true, json: async () => ({id: 4293401})});
    await settle();
    assert.equal(panel.hidden, false);
    assert.equal(revoked, baseline);
    window.dispatchEvent(new window.Event('focus'));
    release({ok: false, status: 401});
    await settle();
    assert.equal(panel.hidden, true);
    assert.equal(revoked, baseline + 1);
  } finally { window.close(); }
});

test('inspector stays inside the editor and viewport even beside the right sidebar', () => {
  const bounds = inspectorBounds({left:605,bottom:65}, {left:43,right:836}, {left:0,top:0,right:1084,bottom:708});
  assert.ok(bounds.left >= 43 && bounds.left + bounds.width <= 836);
  assert.ok(bounds.top + bounds.height <= 708);
  const mobile = inspectorBounds({left:280,bottom:610}, {left:12,right:378}, {left:0,top:0,right:390,bottom:650});
  assert.ok(mobile.left >= 12 && mobile.left + mobile.width <= 378);
  assert.ok(mobile.height >= 320 && mobile.top + mobile.height <= 650);
});

test('standalone FrameEjemplo has one visible practice, all examples and a compact document preview', () => {
  const dom = new JSDOM(renderPage('frame-ejemplo'), { url: 'https://example.test/AstroXmind/frame-ejemplo/' });
  try {
    const doc = dom.window.document;
    assert.equal(doc.querySelectorAll('[data-frame-ejemplo]').length, 1);
    const frame = doc.querySelector('[data-frame-ejemplo]');
    assert.equal(frame.tagName, 'SECTION');
    assert.equal(frame.querySelectorAll('[data-practice-select] option').length, 12);
    assert.equal(frame.querySelector('[data-pat-save]'), null);
    const practice = frame.querySelector('[data-practice-editor]');
    installWikiEditor(practice);
    assert.ok(practice.querySelector('[data-editor-result] table'));
    const page = doc.querySelector('[data-wiki-editor]');
    const source = page.querySelector('textarea').value;
    assert.match(source, /<FrameEjemplo example="tree-table\/base" \/>/);
    const target = doc.createElement('div');
    createMdxPreview(page, source, renderEditorMarkdown)(source, target);
    assert.match(target.textContent, /FrameEjemplo · tree-table\/base/);
    assert.equal(target.querySelector('textarea'), null);
  } finally { dom.window.close(); }
});

test('floating document actions stay inside the main pane when sidebar width changes', () => {
  const dom = new JSDOM(renderPage('editar-prueba'));
  const {window}=dom;
  try {
    const menu=window.document.querySelector('[data-page-actions]');
    const main=menu.closest('main');
    Object.defineProperty(window,'innerWidth',{value:1360,configurable:true});
    let right=1030;
    main.getBoundingClientRect=()=>({width:730,right});
    positionPageActions(menu);
    assert.equal(menu.style.getPropertyValue('--editor-actions-right'),'346px');
    right=1360;window.dispatchEvent(new window.Event('resize'));
    assert.equal(menu.style.getPropertyValue('--editor-actions-right'),'16px');
  } finally {window.close();}
});

test('learning examples are read-only and independent practice copies reset without GitHub', async () => {
  const dom=new JSDOM(renderPage('componentes/tree-table'),{url:'https://example.test/AstroXmind/componentes/tree-table/'});
  const {window}=dom;
  try {
    const reference=window.document.querySelector('.sl-markdown-content [data-example-file="base.mdx"]');
    const practice=reference.nextElementSibling.querySelector('[data-practice-editor]');
    assert.ok(practice);assert.equal(reference.querySelector('textarea'),null);
    assert.equal(practice.querySelector('[data-pat-save]'),null);
    const preserved=reference.innerHTML;let calls=0;window.fetch=async()=>{calls++;throw Error('Unexpected fetch');};
    const input=practice.querySelector('textarea'),original=input.value;
    installWikiEditor(practice);
    assert.ok(practice.querySelector('[data-editor-result] table'));
    input.value=input.value.replace('TablaArbol','Mi práctica');input.dispatchEvent(new window.Event('input'));
    await new Promise(resolve=>setTimeout(resolve,180));assert.match(practice.querySelector('[data-editor-result]').textContent,/Mi práctica/);
    practice.querySelector('[data-practice-reset]').click();assert.equal(input.value,original);assert.match(practice.querySelector('[data-editor-result]').textContent,/TablaArbol/);
    const picker=practice.querySelector('[data-practice-select]');
    assert.equal(picker.value,'tree-table/base');assert.equal(picker.options.length,12);
    assert.equal(picker.querySelector('optgroup').label,'Tablas / TreeTable');
    const change=key=>{picker.value=key;picker.dispatchEvent(new window.Event('change'));};
    change('tree-table/plegado');assert.equal(practice.dataset.sourcePath,'src/examples/tree-table/plegado.mdx');
    const selected=input.value;assert.notEqual(selected,original);assert.ok(practice.querySelector('[data-editor-result] table'));
    input.value+='\nPrueba';input.dispatchEvent(new window.Event('input'));
    window.confirm=()=>false;change('tree-table/base');assert.equal(picker.value,'tree-table/plegado');assert.match(input.value,/Prueba$/);
    practice.querySelector('[data-practice-reset]').click();assert.equal(input.value,selected);
    input.value+='\nOtro cambio';window.confirm=()=>true;change('tree-table/base');assert.equal(input.value,original);
    change('tree-table/articulo-159');assert.equal(practice.dataset.sourcePath,'src/examples/tree-table/articulo-159.mdx');
    assert.equal(practice.querySelectorAll('[data-editor-result] td[data-tree-number-for][data-tree-number-origin="original"]').length,5);
    change('tree-table/estudio-enumeraciones');assert.ok(practice.querySelector('[data-editor-result] [data-tree-number-origin="editorial"][data-tree-number-for]'));
    assert.equal(reference.innerHTML,preserved);assert.equal(calls,0);
    const ids=[...window.document.querySelectorAll('[data-practice-editor] textarea')].map(el=>el.id);assert.equal(ids.length,new Set(ids).size);
  } finally {window.close();}
});

test('TT-03.8: a separate number cell selects the same authored node and highlights both cells', () => {
  const dom=new JSDOM(renderPage('componentes/tree-table'),{url:'https://example.test/AstroXmind/componentes/tree-table/'});
  try {
    const root=dom.window.document.querySelector('[data-wiki-editor]');
    const input=root.querySelector('textarea');
    installWikiEditor(root);root.querySelector('[data-editor-open]').click();
    const target=root.querySelector('[data-editor-result]');
    const number=target.querySelector('td[data-tree-number-for][data-tree-number-origin="original"]');
    const table=number.closest('astro-xmind-tree-table');
    const content=table.querySelector(`td[data-tree-key="${number.dataset.treeNumberFor}"]`);
    number.click();
    assert.match(input.value.slice(input.selectionStart,input.selectionEnd),/1\\\. Primer apartado literal.*numberingOrigin=original/);
    assert.ok(number.classList.contains('editor-source-highlight'));assert.ok(content.classList.contains('editor-source-highlight'));
    const editorial=table.querySelector('td[data-tree-number-for][data-tree-number-origin="editorial"]');
    editorial.click();
    assert.match(input.value.slice(input.selectionStart,input.selectionEnd),/Segmento editorial añadido/);
    assert.ok(editorial.classList.contains('editor-source-highlight'));
    assert.equal(number.classList.contains('editor-source-highlight'),false);
    assert.equal(content.classList.contains('editor-source-highlight'),false);
  } finally {dom.window.close();}
});

test('node numbering automatically enables hidden table presentation in one transaction', async () => {
  const dom = new JSDOM(renderPage('editar-prueba'), {url:'https://example.test/AstroXmind/editar-prueba/'});
  const {window}=dom;
  try {
    const root=window.document.querySelector('[data-wiki-editor]'), input=root.querySelector('textarea'), path=root.dataset.sourcePath;
    const source='---\ntitle: Prueba\nnavigation:\n  id: doc-000011\n---\nimport TT from "../../../examples/astro-component-lab/src/components/TreeTable.astro";\n\n<TT collapsible="true">\n\n- Raíz\n  - Hijo\n\n</TT>\n';
    const plan=(text,values)=>{const start=text.indexOf('Raíz');return planNodeEdit({source:text,path,start,end:start,values,renderMarkdown:renderEditorMarkdown});};
    for(const text of [source,source.replace('<TT collapsible','<TT numbering=\'none\' collapsible')]) {
      const tx=plan(text,{numbering:'arabic',start:'2'});assert.ok(tx.ok,tx.reason);
      assert.match(tx.after.value,/<TT[^>]*numbering=["']path["']/);
      assert.match(tx.after.value,/- Raíz \[numbering=arabic; start=2\]\n  - Hijo/);
      assert.match(tx.after.value.slice(tx.after.start,tx.after.end),/Raíz \[numbering=arabic; start=2\]/);
    }
    assert.match(plan(source.replace('<TT collapsible','<TT numbering="siblings" collapsible'),{numbering:'arabic'}).after.value,/numbering="siblings"/);
    assert.match(plan(source,{class:'ArticuloCabecera'}).after.value,/<TT collapsible="true">/);
    input.defaultValue=source;input.value=source;installWikiEditor(root);root.querySelector('[data-editor-open]').click();await settle();
    const at=source.indexOf('Raíz');input.setSelectionRange(at,at);input.dispatchEvent(new window.MouseEvent('click',{bubbles:true}));
    const panel=root.querySelector('[data-inspector-panel]');panel.querySelector('[data-inspector-explicit="numbering"]').click();
    const numbering=panel.querySelector('[data-inspector-value="numbering"]');numbering.value='arabic';numbering.dispatchEvent(new window.Event('change',{bubbles:true}));
    panel.querySelector('[data-inspector-apply]').click();
    assert.match(input.value,/<TT collapsible="true" numbering="path">/);
    await new Promise(resolve=>setTimeout(resolve,180));
    assert.match(root.querySelector('[data-editor-result] td[data-tree-key="0"]').textContent,/1\. Raíz/);
    input.dispatchEvent(new window.KeyboardEvent('keydown',{key:'z',ctrlKey:true,bubbles:true,cancelable:true}));assert.equal(input.value,source);
  } finally {window.close();}
});

test('node inspector traces real inheritance, validates exceptions and changes only one annotation', async () => {
  const dom = new JSDOM(renderPage('editar-prueba'), { url: 'https://example.test/AstroXmind/editar-prueba/' });
  const {window}=dom;
  try {
    const root=window.document.querySelector('[data-wiki-editor]'), input=root.querySelector('textarea'), path=root.dataset.sourcePath;
    const source='---\ntitle: Prueba\nnavigation:\n  id: doc-000011\n---\nimport TT from "../../../examples/astro-component-lab/src/components/TreeTable.astro";\n\n<TT numbering="path" collapsible="true" folded="true" levelClasses="1:ArticuloCabecera">\n\n- Raíz [numbering=arabic; tiered=true]\n  - Padre\n    - Hijo\n    - Excepción [class=ArticuloPunto; start=5]\n  - Sin número [numbering=none]\n    - Reactiva [numbering=arabic]\n\n</TT>\n';
    input.defaultValue=source;input.value=source;
    const start=source.indexOf('Hijo'), get=(label)=>nodeAt(source,path,source.indexOf(label),source.indexOf(label),renderEditorMarkdown);
    const node=get('Hijo');
    assert.equal(node.node.properties.numbering.origin.key,'0');
    assert.equal(node.node.properties.class.origin.kind,'level'); assert.equal(node.node.properties.class.origin.level,1);
    assert.equal(node.node.properties.collapsible.origin.kind,'component'); assert.equal(node.node.properties.folded.effective,false);
    assert.equal(node.node.properties.start.origin.kind,'counter');
    assert.equal(get('Excepción').node.properties.class.fallback.value,'ArticuloCabecera');
    assert.equal(get('Reactiva').node.properties.numbering.value,'arabic');
    assert.equal(get('Reactiva').node.properties.start.value,1);
    const invalid=planNodeEdit({source,path,start,end:start,values:{numbering:'none',start:'3'},renderMarkdown:renderEditorMarkdown});assert.equal(invalid.ok,false);
    const restore=planNodeEdit({source,path,start:source.indexOf('Excepción'),end:source.indexOf('Excepción'),values:{start:'5'},renderMarkdown:renderEditorMarkdown});assert.ok(restore.ok);assert.ok(restore.after.value.includes('Excepción [start=5]'));
    installWikiEditor(root);root.querySelector('[data-editor-open]').click();await settle();
    input.setSelectionRange(start,start);input.dispatchEvent(new window.MouseEvent('click',{bubbles:true}));
    const panel=root.querySelector('[data-inspector-panel]');assert.equal(panel.hidden,false);
    const explicit=name=>panel.querySelector(`[data-inspector-explicit="${name}"]`), value=name=>panel.querySelector(`[data-inspector-value="${name}"]`);
    assert.equal(value('numbering').value,'arabic');assert.equal(value('numbering').disabled,true);assert.match(panel.textContent,/Nodo: Raíz/);
    explicit('numbering').click(); value('numbering').value='none';value('numbering').dispatchEvent(new window.Event('change',{bubbles:true}));
    assert.equal(explicit('start').disabled,true);assert.equal(explicit('tiered').disabled,true);
    panel.querySelector('[data-inspector-apply]').click();assert.equal(input.value,source.replace('    - Hijo','    - Hijo [numbering=none]'));
    input.dispatchEvent(new window.KeyboardEvent('keydown',{key:'z',ctrlKey:true,bubbles:true,cancelable:true}));assert.equal(input.value,source);
  } finally {window.close();}
});

test('opening inspector uses catalog defaults, edits only the opening and supports atomic undo', async () => {
  const dom = new JSDOM(renderPage('editar-prueba'), { url: 'https://example.test/AstroXmind/editar-prueba/' });
  const { window } = dom;
  try {
    const root = window.document.querySelector('[data-wiki-editor]');
    const input = root.querySelector('textarea');
    const source = '---\ntitle: Prueba\nnavigation:\n  id: doc-000011\n---\nimport TT from "../../../examples/astro-component-lab/src/components/TreeTable.astro";\n\n<TT numbering="path">\n\n- Raíz [numbering=arabic; tiered=true]\n  - Hijo\n\n</TT>\n';
    input.defaultValue = source; input.value = source;
    const start = source.indexOf('<TT');
    const path = root.dataset.sourcePath;
    assert.equal(openingAt(source, path, source.indexOf('- Raíz')), null);
    assert.equal(openingAt(source, path, start).name, 'TT');
    const invalid = planOpeningEdit({ source, path, start, end: start, values: { levelClasses: '1:Foo; 1:Bar' }, renderMarkdown: renderEditorMarkdown });
    assert.equal(invalid.ok, false);
    const fenced = source.replace('<TT numbering="path">', '```mdx\n<TT numbering="path">').replace('</TT>', '</TT>\n```');
    assert.equal(openingAt(fenced, path, fenced.indexOf('<TT')), null);
    installWikiEditor(root);
    root.querySelector('[data-editor-open]').click(); await settle();
    input.setSelectionRange(start + 2, start + 2); input.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    const panel = root.querySelector('[data-inspector-panel]');
    assert.equal(panel.hidden, false);
    const explicit = name => panel.querySelector(`[data-inspector-explicit="${name}"]`);
    const value = name => panel.querySelector(`[data-inspector-value="${name}"]`);
    assert.equal(explicit('numbering').checked, true); assert.equal(value('numbering').value, 'path');
    assert.equal(explicit('collapsible').checked, false); assert.equal(value('collapsible').disabled, true);
    explicit('collapsible').click(); value('collapsible').click();
    explicit('levelClasses').click(); value('levelClasses').value = '0:ArticuloCabecera';
    panel.querySelector('[data-inspector-apply]').click();
    assert.equal(input.value, source.replace('<TT numbering="path">', '<TT numbering="path" collapsible="true" levelClasses="0:ArticuloCabecera">'));
    await new Promise(resolve => setTimeout(resolve, 180));
    assert.ok(root.querySelector('[data-editor-result] td.ArticuloCabecera'));
    input.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'z', ctrlKey: true, bubbles: true, cancelable: true }));
    assert.equal(input.value, source);
  } finally { window.close(); }
});

test('publication waits for the actual saved source rather than the previous static page', async () => {
  const dom = new JSDOM(renderPage('editar-prueba'), { url: 'https://example.test/AstroXmind/editar-prueba/#crear-componentes-desde-markdown' });
  const { window } = dom;
  try {
    const root = window.document.querySelector('[data-wiki-editor]');
    const path = root.dataset.sourcePath;
    const source = root.querySelector('textarea').value + '\nCambio <TreeTable> & texto';
    const before = dom.serialize();
    root.querySelector('textarea').textContent = source;
    const after = dom.serialize();
    assert.equal(matchesPublishedSource(window, before, path, source), false);
    assert.equal(matchesPublishedSource(window, after, path, source), true);
    assert.equal(matchesPublishedSource(window, after, 'other.mdx', source), false);
    let calls = 0;
    window.fetch = async (url, options) => {
      assert.equal(new URL(url).origin, window.location.origin);
      assert.equal(new URL(url).searchParams.get('_astroxmind_revision'), commit);
      assert.equal(options.cache, 'no-store');
      assert.equal(options.headers, undefined);
      return { ok: true, text: async () => ++calls === 1 ? before : after };
    };
    const controller = new window.AbortController();
    assert.equal(await waitForPublication(window, { path, source, commit, signal: controller.signal, interval: 1, timeout: 1000 }), true);
    assert.equal(calls, 2);
    controller.abort();
    assert.equal(await waitForPublication(window, { path, source, commit, signal: controller.signal }), false);
  } finally { window.close(); }
});

test('contextual creation wraps a complete list, previews it and supports one-step undo/redo', async () => {
  const dom = new JSDOM(renderPage('editar-prueba'), { url: 'https://example.test/AstroXmind/editar-prueba/' });
  const { window } = dom;
  try {
    const root = window.document.querySelector('[data-wiki-editor]');
    // Keep the interaction fixture independent of the publicly editable demo.
    // Saving a real TreeTable (or deleting that example) must not break CI.
    const input = root.querySelector('textarea');
    input.defaultValue = '---\ntitle: Prueba del editor\nnavigation:\n  id: doc-000011\n  parent: doc-000001\n---\n\n- Proyecto de ejemplo\n  - Planificación\n    - Objetivo\n  - Desarrollo\n    - Pruebas\n  - Entrega\n';
    input.value = input.defaultValue;
    installWikiEditor(root);
    root.querySelector('[data-editor-open]').click();
    await settle();
    const original = input.value;
    const start = original.indexOf('- Proyecto de ejemplo');
    const end = original.indexOf('  - Entrega', start) + '  - Entrega'.length;
    const toggle = root.querySelector('[data-create-toggle]');
    const panel = root.querySelector('[data-create-panel]');
    input.setSelectionRange(start, start + 5);
    toggle.click();
    assert.equal(root.querySelector('[data-create-component]').disabled, true);
    assert.match(panel.textContent, /lista completa/);
    root.querySelector('[data-create-close]').click();
    input.setSelectionRange(start, end);
    input.dispatchEvent(new window.KeyboardEvent('keydown', {key: 'F10', shiftKey: true, bubbles: true, cancelable: true}));
    assert.equal(panel.hidden, false);
    const choice = root.querySelector('[data-create-component]');
    assert.equal(choice.disabled, false);
    choice.click();
    assert.equal(panel.hidden, true);
    assert.match(input.value, /import TreeTable from/);
    assert.match(input.value, /<TreeTable>\n\n- Proyecto de ejemplo/);
    await new Promise(resolve => setTimeout(resolve, 180));
    assert.ok(root.querySelector('[data-editor-result] table')?.textContent.includes('Proyecto de ejemplo') || [...root.querySelectorAll('[data-editor-result] table')].some(table => table.textContent.includes('Proyecto de ejemplo')));
    const transformed = input.value;
    input.dispatchEvent(new window.KeyboardEvent('keydown', {key: 'z', ctrlKey: true, bubbles: true, cancelable: true}));
    assert.equal(input.value, original);
    input.dispatchEvent(new window.KeyboardEvent('keydown', {key: 'z', ctrlKey: true, shiftKey: true, bubbles: true, cancelable: true}));
    assert.equal(input.value, transformed);
  } finally { window.close(); }
});

test('a newly transformed list renders live without invalidating the published examples', () => {
  const dom = new JSDOM(renderPage('clases-astro'));
  try {
    const root = dom.window.document.querySelector('[data-wiki-editor]');
    const original = root.querySelector('textarea').value;
    const list = '- Padre\n  - Hijo\n    - Nieto';
    const source = original + '\n\n' + list + '\n';
    const start = source.lastIndexOf(list);
    const tx = planComponentTransformation({ source, start, end: start + list.length, path: root.dataset.sourcePath });
    assert.equal(tx.ok, true, tx.reason);
    const preview = root.querySelector('[data-editor-result]');
    const render = createMdxPreview(root, original, renderEditorMarkdown);
    render(original, preview);
    const examples = preview.querySelectorAll('[data-example-file]').length;
    assert.ok(examples > 0);
    render(tx.after.value, preview);
    assert.equal(preview.querySelectorAll('[data-example-file]').length, examples);
    assert.match(preview.querySelector('astro-xmind-tree-table[data-source-start]').textContent, /Padre.*Hijo.*Nieto/s);
  } finally { dom.window.close(); }
});

test('editor keys indent and outdent two spaces, including multi-line selections', () => {
  const dom = new JSDOM('<textarea maxlength="120000"></textarea>');
  try {
    const input = dom.window.document.querySelector('textarea');
    installEditorKeys(input);
    input.value = '- Padre\n  - Hijo\n    - Nieto\n- Otro';
    const original = input.value;
    const start = original.indexOf('  - Hijo');
    const end = original.indexOf('- Otro');
    input.setSelectionRange(start, end);
    const press = (key, shiftKey = false) => input.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key, shiftKey, cancelable: true, bubbles: true }));
    assert.equal(press('Tab'), false);
    assert.equal(input.value, '- Padre\n    - Hijo\n      - Nieto\n- Otro');
    assert.equal(press('Tab', true), false);
    assert.equal(input.value, original);
    input.setSelectionRange(input.value.indexOf('Hijo') + 2, input.value.indexOf('Hijo') + 2);
    press('Tab');
    assert.match(input.value, /\n    - Hijo/);
    const before = input.value;
    assert.equal(press('Escape'), false);
    assert.equal(press('Tab'), true);
    assert.equal(input.value, before);
    assert.equal(press('Tab'), false);
  } finally { dom.window.close(); }
});

test('Enter continues a list at the current indentation and ends an empty item', () => {
  const source = '    - Punto';
  const change = editIndentation(source, source.length, source.length, 'Enter');
  assert.equal(change.text, '\n    - ');
  const ordered = '  9. Elemento';
  assert.equal(editIndentation(ordered, ordered.length, ordered.length, 'Enter').text, '\n  10. ');
  const empty = '  - ';
  assert.equal(editIndentation(empty, empty.length, empty.length, 'Enter').text, '');
  assert.equal(editIndentation('Texto', 5, 5, 'Enter'), null);
});

test('Markdown preview renders GFM tables and suppresses raw HTML and unsafe URLs', () => {
  const result = renderEditorMarkdown('## Título\n\n| Uno | Dos |\n| --- | --- |\n| 1 | 2 |\n\n<x-test>raw</x-test>\n\n[no](javascript:blocked)\n');
  assert.match(result, /<h2>Título<\/h2>/);
  assert.match(result, /<td>2<\/td>/);
  assert.doesNotMatch(result, /<x-test|href="javascript:/i);
});

test('TreeTable page preview shows all compiled examples and live prose without imports', () => {
  const dom = new JSDOM(renderPage('componentes/tree-table'));
  try {
    const root = dom.window.document.querySelector('[data-wiki-editor]');
    const source = root.querySelector('textarea').value;
    const target = root.querySelector('[data-editor-result]');
    const render = createMdxPreview(root, source, renderEditorMarkdown);
    render(source, target);
    assert.equal(target.querySelectorAll('astro-xmind-tree-table').length, 15);
    assert.ok(dom.window.document.getElementById('tt05-numeracion-romana'));
    assert.match(target.textContent, /IV\.b\./);
    const original=target.querySelector('[data-tree-number-origin="original"][data-tree-number-for]');
    assert.ok(original);assert.equal(original.textContent,'1.');
    assert.equal(target.querySelectorAll('[role="tablist"]').length, 10);
    assert.match(target.textContent, /Nodo1Subnodo1/);
    assert.match(target.textContent, /7\.5\.3\./);
    assert.doesNotMatch(target.querySelector('h1').previousSibling?.textContent ?? '', /import/);
    assert.equal(target.querySelector('script'), null);
    const ids = [...dom.window.document.querySelectorAll('[id]')].map(node => node.id);
    assert.equal(new Set(ids).size, ids.length);
    const first = target.querySelector('[data-example-file] astro-xmind-tree-table');
    render(source.replace('Cada ejemplo ofrece', 'Texto actualizado: cada ejemplo ofrece'), target);
    assert.match(target.textContent, /Texto actualizado/);
    assert.equal(target.querySelector('[data-example-file] astro-xmind-tree-table'), first);
    render(source.replace('<Demo1 />', '<Demo2 />'), target);
    assert.equal(target.querySelectorAll('astro-xmind-tree-table').length, 14);
    assert.match(target.querySelector('.editor-mdx-warning').textContent, /nueva compilación/);
    render(source.replace('gradual.mdx";', 'otro.mdx";'), target);
    assert.equal(target.querySelectorAll('astro-xmind-tree-table').length, 5);
  } finally { dom.window.close(); }
});

test('inline TreeTable uses shared renderer, updates numbers, rows and classes and maps cells to source', () => {
  const dom = new JSDOM(renderPage('componentes/tree-table'));
  try {
    const root = dom.window.document.querySelector('[data-wiki-editor]');
    const source = root.querySelector('textarea').value;
    const target = root.querySelector('[data-editor-result]');
    const render = createMdxPreview(root, source, renderEditorMarkdown);
    render(source, target);
    const live = () => target.querySelector('astro-xmind-tree-table[data-source-start]');
    const article = () => live().querySelector('[data-tree-key="1"]');
    assert.match(article().textContent, /1\.3\./);
    assert.equal(article().dataset.treeClass, 'ArticuloCabecera');
    assert.equal(source.slice(Number(article().dataset.sourceStart), Number(article().dataset.sourceEnd)), '- Artículo 1 [start=3]');
    const changed = source.replace('Artículo 1 [start=3]', 'Artículo de prueba [start=7]').replace('    - Primer punto', '    - Primer punto\n    - Nuevo punto');
    render(changed, target);
    assert.match(article().textContent, /1\.7\. Artículo de prueba/);
    assert.match(live().textContent, /Nuevo punto/);
    render(source.replace('start=3', 'start=0'), target);
    assert.match(target.querySelector('.editor-mdx-warning').textContent, /entero mayor que cero/);
    render(source.replace('numbering="path" collapsible="true"', 'numbering="path" onclick="bad" collapsible="true"'), target);
    assert.match(target.querySelector('.editor-mdx-warning').textContent, /propiedades conocidas/);
  } finally { dom.window.close(); }
});

test('live TreeTable can be edited without credentials, but cannot be saved', async () => {
  const dom = new JSDOM(renderPage('componentes/tree-table'), { url: 'https://example.test/AstroXmind/componentes/tree-table/' });
  try {
    const root = dom.window.document.querySelector('[data-wiki-editor]');
    installWikiEditor(root);
    root.querySelector('[data-editor-open]').click();
    await settle();
    const input = root.querySelector('textarea');
    assert.equal(input.readOnly, false);
    assert.equal(root.querySelector('[data-pat-save]').disabled, true);
    const target = root.querySelector('[data-editor-result]');
    const cell = target.querySelector('astro-xmind-tree-table[data-source-start] [data-tree-key="1"]');
    cell.click();
    assert.equal(input.value.slice(input.selectionStart, input.selectionEnd), '- Artículo 1 [start=3]');
    input.setRangeText('- Artículo nuevo [start=7]', input.selectionStart, input.selectionEnd, 'end');
    input.dispatchEvent(new dom.window.Event('input'));
    await new Promise(resolve => setTimeout(resolve, 180));
    assert.match(target.querySelector('astro-xmind-tree-table[data-source-start] [data-tree-key="1"]').textContent, /1\.7\. Artículo nuevo/);
  } finally { dom.window.close(); }
});

test('MDX scanner preserves literal imports and components in fenced examples', () => {
  const source = '```mdx\nimport Demo from "./demo.mdx";\n<ComponentExample filename="demo.mdx">\n</ComponentExample>\n```';
  const parsed = splitEditorMdx(source);
  assert.deepEqual(parsed.imports, []);
  assert.deepEqual(parsed.parts, [{ markdown: source, start: 0 }]);
});

test('source ranges distinguish duplicate paragraphs, nested list items and GFM table cells', () => {
  const source = '## Título\n\nRepetido\n\nRepetido\n\n- Uno\n  - Dos\n\n| A | B |\n| --- | --- |\n| C | D |\n';
  const dom = new JSDOM(renderEditorMarkdown(source));
  try {
    const body = dom.window.document.body;
    annotateMarkdown(body, source, 12);
    const [first, second] = body.querySelectorAll('p');
    assert.equal(Number(first.dataset.sourceStart), 12 + source.indexOf('Repetido'));
    assert.equal(Number(second.dataset.sourceStart), 12 + source.lastIndexOf('Repetido'));
    const nested = body.querySelector('li li');
    assert.equal(source.slice(Number(nested.dataset.sourceStart) - 12, Number(nested.dataset.sourceEnd) - 12), '- Dos');
    const cell = body.querySelector('td');
    assert.match(source.slice(Number(cell.dataset.sourceStart) - 12, Number(cell.dataset.sourceEnd) - 12), /C/);
    assert.equal(interpolateScroll([[0, 0], [100, 200], [300, 250]], 200), 225);
  } finally { dom.window.close(); }
});

test('clicking a TreeTable selects its exact MDX source and cursor highlights a paragraph; switch disables sync', () => {
  const dom = new JSDOM(renderPage('componentes/tree-table'), { url: 'https://example.test/AstroXmind/componentes/tree-table/' });
  try {
    const root = dom.window.document.querySelector('[data-wiki-editor]');
    const input = root.querySelector('textarea');
    installWikiEditor(root);
    root.querySelector('[data-editor-open]').click();
    const target = root.querySelector('[data-editor-result]');
    const demo = target.querySelector('[data-example-file="plegado.mdx"]');
    demo.querySelector('td').click();
    assert.match(input.value.slice(input.selectionStart, input.selectionEnd), /^<ComponentExample practice source=\{Demo2Source\}[\s\S]*<\/ComponentExample>$/);
    assert.ok(demo.classList.contains('editor-source-highlight'));
    const paragraph = [...target.querySelectorAll('p')].find(el => el.textContent.includes('Cada ejemplo ofrece'));
    const offset = input.value.indexOf('Cada ejemplo ofrece');
    input.setSelectionRange(offset + 4, offset + 4);
    input.dispatchEvent(new dom.window.Event('keyup'));
    assert.ok(paragraph.classList.contains('editor-source-highlight'));
    root.querySelector('[data-editor-sync]').click();
    demo.querySelector('td').click();
    assert.equal(input.selectionStart, offset + 4);
    assert.equal(target.querySelector('.editor-source-highlight'), null);
  } finally { dom.window.close(); }
});

test('preview clones run the actual Starlight tabs and TreeTable fold controls independently', () => {
  const dom = new JSDOM(renderPage('componentes/tree-table'), { url: 'https://example.test/AstroXmind/componentes/tree-table/', runScripts: 'outside-only', pretendToBeVisual: true });
  try {
    const { window } = dom;
    window.scrollTo = () => {};
    const scripts = [...window.document.querySelectorAll('script[type="module"]')].map(script => {
      const src = script.getAttribute('src');
      return src?.startsWith('/AstroXmind/_astro/') ? readFileSync(new URL('../dist/' + src.slice('/AstroXmind/'.length), import.meta.url), 'utf8') : script.textContent;
    });
    for (const tag of ['starlight-tabs', 'astro-xmind-tree-table']) {
      const script = scripts.find(script => script.includes(`customElements.define("${tag}"`));
      assert.ok(script, tag);
      evalCompiledModule(window,script);
    }
    const root = window.document.querySelector('[data-wiki-editor]');
    const source = root.querySelector('textarea').value;
    const target = root.querySelector('[data-editor-result]');
    createMdxPreview(root, source, renderEditorMarkdown)(source, target);
    const example = target.querySelector('[data-example-file="plegado.mdx"]');
    const toggle = example.querySelector('.tree-toggle');
    assert.equal(toggle.hidden, false);
    const before = toggle.getAttribute('aria-expanded');
    toggle.click();
    assert.notEqual(toggle.getAttribute('aria-expanded'), before);
    const tabs = [...example.querySelectorAll('[role="tab"]')];
    tabs[1].click();
    assert.equal(tabs[1].getAttribute('aria-selected'), 'true');
    assert.equal(example.querySelector('[role="tabpanel"]').hidden, true);
    const reader = window.document.querySelector('.sl-markdown-content [data-example-file="plegado.mdx"]:not([data-wiki-editor] *)');
    assert.ok(reader);
    assert.equal(reader.querySelector('[role="tab"]').getAttribute('aria-selected'), 'true');
  } finally { dom.window.close(); }
});

test('every rendered document has exactly one page editor with the actual complete source', () => {
  const index = JSON.parse(readFileSync(new URL('../dist/navigation.json', import.meta.url), 'utf8'));
  for (const id of index.traversal) {
    const route = index.nodes[id].url.replace('/AstroXmind/', '').replace(/\/$/, '');
    // Comprobación estática de todas las páginas; evita crear centenares de
    // ventanas JSDOM para una prueba que no ejecuta comportamiento del navegador.
    const roots = parse(renderPage(route)).querySelectorAll('[data-wiki-editor]');
    assert.equal(roots.length, 1, id);
    const root = roots[0];
    assert.equal(root.getAttribute('data-document-id'), id);
    const original = readFileSync(new URL(`../${root.getAttribute('data-source-path')}`, import.meta.url), 'utf8');
    assert.equal(root.querySelector('textarea').text, original.replace(/\r\n/g, '\n'));
    assert.doesNotThrow(() => validatePageSource(original, id));
    assert.equal(root.querySelector('[data-editor-workspace]').hasAttribute('open'), false);
  }
});

test('configuration and whole-page editor automatically load and save the real page to main', async () => {
  const route = 'pruebas-jerarquia/articulo-1';
  const dom = new JSDOM(renderPage(route), { url: `https://example.test/AstroXmind/${route}/` });
  const settings = new JSDOM(renderPage('configuracion'), { url: 'https://example.test/AstroXmind/configuracion/' });
  const { window } = dom;
  try {
    const root = window.document.querySelector('[data-wiki-editor]');
    const input = root.querySelector('textarea');
    const save = root.querySelector('[data-pat-save]');
    const workspace = root.querySelector('[data-editor-workspace]');
    const status = root.querySelector('[data-pat-status]');
    const original = input.value;
    let remote = original;
    let conflict = false;
    const requests = [];
    window.confirm = () => true;
    window.fetch = async (url, options) => {
      if (new URL(url).origin === window.location.origin) return { ok: true, text: async () => renderPage(route) };
      requests.push({ url, options });
      const json = (status, data) => ({ status, ok: status >= 200 && status < 300, json: async () => data });
      if (url.endsWith('/git/ref/heads/main')) return json(200, {});
      if (url.includes('/commits?')) {
        const revision = remote.match(/^---\n# astroxmind-revision: ([a-f0-9-]{36}) /)?.[1];
        return json(200, [{ sha: commit, commit: { message: revision ? 'Editar [' + revision + ']' : 'Creación' } }]);
      }
      assert.match(url, /\/contents\/src\/content\/docs\/pruebas-jerarquia\/articulo-1\.md/);
      if (options.method === 'PUT') {
        if (conflict) return json(409, {});
        remote = Buffer.from(JSON.parse(options.body).content, 'base64').toString('utf8');
        return json(200, { content: { sha }, commit: { sha: commit } });
      }
      assert.match(url, new RegExp('\\?ref=(main|' + commit + ')$'));
      return json(200, { type: 'file', encoding: 'base64', sha, content: Buffer.from(remote).toString('base64') });
    };
    settings.window.fetch = window.fetch;
    const config = settings.window.document.querySelector('[data-github-settings]');
    installGitHubSettings(config);
    config.querySelector('[data-connection-token]').value = fakeToken;
    config.querySelector('[data-connection-store]').click();
    await settle();
    window.localStorage.setItem(tokenKey, settings.window.localStorage.getItem(tokenKey));
    installWikiEditor(root);
    assert.equal(save.disabled, true);
    root.querySelector('[data-editor-open]').click();
    await settle();
    assert.equal(workspace.hasAttribute('open'), true);
    assert.equal(save.disabled, false);
    assert.equal(input.value, original);
    assert.equal(root.querySelector('[data-pat-load]').hidden, true);
    assert.equal(root.querySelector('[data-editor-result]').textContent.includes('navigation:'), false);
    input.value += '\n\n## Cambio de prueba ñ\n';
    input.dispatchEvent(new window.Event('input'));
    save.click();
    await settle();
    const sent = requests.findLast(request => request.options.method === 'PUT');
    const body = JSON.parse(sent.options.body);
    assert.equal(body.branch, 'main');
    assert.equal(body.sha, sha);
    assert.equal(sent.options.headers.Authorization, `Bearer ${fakeToken}`);
    assert.equal(remote, input.value);
    assert.match(remote, /^---\n# astroxmind-revision: [a-f0-9-]{36} \| previous-blob: [a-f0-9]{40} \| saved-at: /);
    assert.equal(requests.at(-1).url.endsWith('?ref=' + commit), true);
    assert.match(root.querySelector('.reader-caption').textContent, /Guardado en GitHub/);
    assert.equal(workspace.hasAttribute('open'), false);
    assert.match(root.querySelector('[data-page-save-status]').textContent, new RegExp(commit));
    root.querySelector('[data-editor-open]').click();
    await settle();
    input.value = input.value.replace('doc-000006', 'doc-000099');
    const count = requests.length;
    save.click();
    await settle();
    assert.equal(requests.length, count);
    assert.match(status.textContent, /identificador/);
    input.value = remote + '\nNuevo cambio';
    conflict = true;
    save.click();
    await settle();
    assert.match(status.textContent, /Recupera la revisión/);
    assert.equal(save.disabled, true);
    assert.equal(input.value, remote + '\nNuevo cambio');
    assert.equal(root.querySelector('[data-pat-load]').hidden, false);
  } finally { dom.window.close(); settings.window.close(); }
});


test('TT-03.5: inspector exposes study defaults and preserves explicit overrides', () => {
  assert.equal(effectiveOpeningValue('numberingLayout',{}),'inline');
  assert.equal(effectiveOpeningValue('numberingLayout',{profile:'study'}),'separate');
  assert.equal(effectiveOpeningValue('numberingLayout',{profile:'study',numberingLayout:'inline'}),'inline');
  assert.equal(effectiveOpeningValue('floating',{profile:'study'}),'auto');
});


test('TT-03.6: published study table folds selectively and reveals the active reading node', () => {
  const dom=new JSDOM(renderPage('componentes/tree-table'),{url:'https://example.test/AstroXmind/componentes/tree-table/',runScripts:'outside-only',pretendToBeVisual:true});
  try {
    const {window}=dom;window.scrollBy=()=>{};window.scrollTo=()=>{};
    const scripts=[...window.document.querySelectorAll('script[type="module"]')].map(script=>{const src=script.getAttribute('src');return src?.startsWith('/AstroXmind/_astro/')?readFileSync(new URL('../dist/'+src.slice('/AstroXmind/'.length),import.meta.url),'utf8'):script.textContent;});
    const script=scripts.find(s=>s.includes('customElements.define("astro-xmind-tree-table"'));assert.ok(script);evalCompiledModule(window,script);
    const table=window.document.getElementById('ref-tt-estudio-cabecera').closest('astro-xmind-tree-table');
    assert.equal(table.dataset.treeProfile,'study');
    const byId=id=>table.querySelector('#ref-tt-estudio-'+id);
    const button=byId('extensa').querySelector('.tree-toggle');
    assert.ok(byId('primero'));button.click();assert.equal(button.getAttribute('aria-expanded'),'false');assert.equal(byId('primero'),null);assert.ok(byId('observacion'));assert.ok(byId('final'));
    const target=table.revealTarget('ref-tt-estudio-primero');assert.ok(target);assert.ok(byId('primero'));assert.equal(button.getAttribute('aria-expanded'),'true');
    table.setReadingTarget(target.dataset.treeKey);button.click();assert.ok(byId('primero'));table.setReadingTarget(null);button.click();assert.equal(byId('primero'),null);
    assert.ok(byId('cola'));assert.equal(byId('extensa').dataset.treeHiddenCount,'30');
  } finally {dom.window.close();}
});


test('TT-03.6: floating labels follow viewport and stop at the cell boundary', async () => {
  const dom=new JSDOM(renderPage('componentes/tree-table'),{url:'https://example.test/AstroXmind/componentes/tree-table/',runScripts:'outside-only',pretendToBeVisual:true});
  try {
    const {window}=dom;
    const scripts=[...window.document.querySelectorAll('script[type="module"]')].map(script=>{const src=script.getAttribute('src');return src?.startsWith('/AstroXmind/_astro/')?readFileSync(new URL('../dist/'+src.slice('/AstroXmind/'.length),import.meta.url),'utf8'):script.textContent;});
    const script=scripts.find(s=>s.includes('customElements.define("astro-xmind-tree-table"'));assert.ok(script);evalCompiledModule(window,script);
    const cell=window.document.getElementById('ref-tt-estudio-extensa');const item=cell.querySelector('.tree-sticky');assert.ok(item);
    const table=cell.closest('astro-xmind-tree-table');const scroll=table.querySelector('.tree-table-scroll');
    const rect=(top,bottom)=>({top,bottom,height:bottom-top,left:0,right:100,width:100,x:0,y:top});
    let y=-120,end=800;
    scroll.getBoundingClientRect=()=>rect(-200,1000);
    cell.getBoundingClientRect=()=>rect(y,end);
    item.getBoundingClientRect=()=>{const offset=parseFloat(item.style.getPropertyValue('--tree-sticky-offset'))||0;return rect(y+8+offset,y+48+offset);};
    window.dispatchEvent(new window.Event('scroll'));await new Promise(r=>window.requestAnimationFrame(()=>r()));
    assert.ok(parseFloat(item.style.getPropertyValue('--tree-sticky-offset'))>=116);
    end=20;window.dispatchEvent(new window.Event('scroll'));await new Promise(r=>window.requestAnimationFrame(()=>r()));
    assert.ok(item.getBoundingClientRect().bottom<=end);
    y=300;end=1000;window.dispatchEvent(new window.Event('scroll'));await new Promise(r=>window.requestAnimationFrame(()=>r()));
    assert.equal(item.style.getPropertyValue('--tree-sticky-offset'),'0px');
  } finally {dom.window.close();}
});


test('TT mobile: floating labels clear the actual Starlight mobile TOC bar', async () => {
  const dom=new JSDOM(renderPage('componentes/tree-table'),{url:'https://example.test/AstroXmind/componentes/tree-table/',runScripts:'outside-only',pretendToBeVisual:true});
  try {
    const {window}=dom;
    window.matchMedia=()=>({matches:true});
    const scripts=[...window.document.querySelectorAll('script[type="module"]')].map(script=>{const src=script.getAttribute('src');return src?.startsWith('/AstroXmind/_astro/')?readFileSync(new URL('../dist/'+src.slice('/AstroXmind/'.length),import.meta.url),'utf8'):script.textContent;});
    const script=scripts.find(s=>s.includes('customElements.define("astro-xmind-tree-table"'));assert.ok(script);evalCompiledModule(window,script);
    const cell=window.document.getElementById('ref-tt-estudio-extensa');const item=cell.querySelector('.tree-sticky');assert.ok(item);
    const table=cell.closest('astro-xmind-tree-table');const scroll=table.querySelector('.tree-table-scroll');
    const rect=(top,bottom)=>({top,bottom,height:bottom-top,left:0,right:100,width:100,x:0,y:top});
    const host=window.document.querySelector('[data-ax-mobile-index-host]');assert.ok(host);
    const bar=host.querySelector('nav');assert.ok(bar);
    const header=window.document.querySelector('header.header');assert.ok(header);
    // The host contains a fixed-position nav and has no layout height.
    host.getBoundingClientRect=()=>rect(0,0);
    header.getBoundingClientRect=()=>rect(0,58);
    bar.style.display='block';bar.style.visibility='visible';bar.getBoundingClientRect=()=>rect(58,106);
    scroll.getBoundingClientRect=()=>rect(-200,1000);
    cell.getBoundingClientRect=()=>rect(-120,800);
    item.getBoundingClientRect=()=>{const offset=parseFloat(item.style.getPropertyValue('--tree-sticky-offset'))||0;return rect(-112+offset,-72+offset);};
    window.dispatchEvent(new window.Event('scroll'));await new Promise(r=>window.requestAnimationFrame(()=>r()));
    assert.equal(item.getBoundingClientRect().top,110);
    bar.style.display='none';
    window.dispatchEvent(new window.Event('resize'));await new Promise(r=>window.requestAnimationFrame(()=>r()));
    assert.equal(item.getBoundingClientRect().top,62);
    // Simulate a compositor that continues to display the label beneath the
    // header despite sufficient space inside the visible cell.
    const warnings=[];
    window.addEventListener('astroxmind:component-diagnostic',event=>warnings.push(event.detail));
    item.getBoundingClientRect=()=>rect(10,50);
    window.dispatchEvent(new window.Event('scroll'));
    // Wait for the scheduled geometry frame, then for the actual diagnostic.
    // A fixed delay from scroll can expire before the debounced check under CI load.
    await new Promise(resolve=>window.requestAnimationFrame(()=>resolve()));
    const hasOverlapWarning=()=>warnings.some(d=>d.phase==='treetable.geometry'&&d.code==='FLOAT_POTENTIAL_OVERLAP');
    const deadline=Date.now()+2000;
    while(!hasOverlapWarning() && Date.now()<deadline) {
      await new Promise(resolve=>window.setTimeout(resolve,25));
    }
    assert.ok(hasOverlapWarning(), 'Expected FLOAT_POTENTIAL_OVERLAP after geometry settles');
  } finally {dom.window.close();}
});

test('TT mobile: changing visual viewport updates floating labels without a document scroll', async () => {
  const dom=new JSDOM(renderPage('componentes/tree-table'),{url:'https://example.test/AstroXmind/componentes/tree-table/',runScripts:'outside-only',pretendToBeVisual:true});
  try {
    const {window}=dom;
    window.matchMedia=()=>({matches:true});
    const viewport=new window.EventTarget();
    Object.defineProperty(window,'visualViewport',{value:viewport});
    viewport.offsetTop=0;
    const scripts=[...window.document.querySelectorAll('script[type="module"]')].map(script=>{const src=script.getAttribute('src');return src?.startsWith('/AstroXmind/_astro/')?readFileSync(new URL('../dist/'+src.slice('/AstroXmind/'.length),import.meta.url),'utf8'):script.textContent;});
    const script=scripts.find(s=>s.includes('customElements.define("astro-xmind-tree-table"'));assert.ok(script);evalCompiledModule(window,script);
    const cell=window.document.getElementById('ref-tt-estudio-extensa');const item=cell.querySelector('.tree-sticky');assert.ok(item);
    const scroll=cell.closest('astro-xmind-tree-table').querySelector('.tree-table-scroll');
    const rect=(top,bottom)=>({top,bottom,height:bottom-top,left:0,right:100,width:100,x:0,y:top});
    const host=window.document.querySelector('[data-ax-mobile-index-host]');assert.ok(host);
    const bar=host.querySelector('nav');assert.ok(bar);
    host.getBoundingClientRect=()=>rect(0,0);
    let bottom=106;
    bar.style.display='block';bar.style.visibility='visible';bar.getBoundingClientRect=()=>rect(58,bottom);
    scroll.getBoundingClientRect=()=>rect(-200,1000);
    cell.getBoundingClientRect=()=>rect(-120,800);
    item.getBoundingClientRect=()=>{const offset=parseFloat(item.style.getPropertyValue('--tree-sticky-offset'))||0;return rect(-112+offset,-72+offset);};
    const flush=()=>new Promise(r=>window.requestAnimationFrame(()=>r()));
    await flush();assert.equal(item.getBoundingClientRect().top,110);
    bottom=150;viewport.dispatchEvent(new window.Event('resize'));await flush();
    assert.equal(item.getBoundingClientRect().top,154);
    viewport.offsetTop=180;viewport.dispatchEvent(new window.Event('scroll'));await flush();
    assert.equal(item.getBoundingClientRect().top,184);
  } finally {dom.window.close();}
});

test('TT mobile: real FrameEjemplo follows its nested scrollport without window capture or transform feedback', async () => {
  const dom=new JSDOM(renderPage('frame-ejemplo'),{url:'https://example.test/AstroXmind/frame-ejemplo/',runScripts:'outside-only',pretendToBeVisual:true});
  const componentPage=new JSDOM(renderPage('componentes/tree-table'));
  try {
    const {window}=dom;
    // Model an embedded touch scroll whose event is available at the port,
    // but does not trigger a listener on the outer window.
    const add=window.addEventListener.bind(window);
    window.addEventListener=(type,listener,options)=>{if(type!=='scroll'||!options?.capture)add(type,listener,options);};
    const scripts=[...componentPage.window.document.querySelectorAll('script[type="module"]')].map(script=>{const src=script.getAttribute('src');return src?.startsWith('/AstroXmind/_astro/')?readFileSync(new URL('../dist/'+src.slice('/AstroXmind/'.length),import.meta.url),'utf8'):script.textContent;});
    const script=scripts.find(s=>s.includes('customElements.define("astro-xmind-tree-table"'));assert.ok(script);evalCompiledModule(window,script);
    const practice=window.document.querySelector('[data-practice-editor]');installWikiEditor(practice);
    const picker=practice.querySelector('[data-practice-select]');picker.value='tree-table/articulo-159';picker.dispatchEvent(new window.Event('change'));
    const preview=practice.querySelector('[data-editor-result]');const table=preview.querySelector('astro-xmind-tree-table[data-tree-floating]');
    const number=table.querySelector('td[data-tree-number-origin="original"][data-tree-number-for]');
    const cell=table.querySelector(`td[data-tree-key="${number.dataset.treeNumberFor}"]`);
    const rect=(top,bottom)=>({top,bottom,height:bottom-top,left:0,right:100,width:100,x:0,y:top});
    let y=-120,end=400,barBottom=106;
    const bar=window.document.querySelector('[data-ax-mobile-index-host] > nav');assert.ok(bar);
    bar.style.display='block';bar.style.visibility='visible';bar.getBoundingClientRect=()=>rect(58,barBottom);
    preview.style.overflowY='auto';preview.getBoundingClientRect=()=>rect(40,700);
    table.querySelector('.tree-table-scroll').getBoundingClientRect=()=>rect(-200,1000);
    const items=[cell,number].map(td=>{const item=td.querySelector('.tree-sticky');assert.ok(item);
      td.getBoundingClientRect=()=>rect(y,end);Object.defineProperty(item,'offsetParent',{value:td});Object.defineProperty(item,'offsetTop',{value:8});
      // Simulate a stale compositor transform: the height is current, the top is not.
      item.getBoundingClientRect=()=>rect(-112,-72);return item;});
    const flush=()=>new Promise(r=>window.requestAnimationFrame(()=>r()));
    const tops=()=>items.map(i=>y+8+parseFloat(i.style.getPropertyValue('--tree-sticky-offset')));
    await flush();assert.deepEqual(tops(),[110,110]);
    y=-170;barBottom=120;preview.dispatchEvent(new window.Event('scroll'));await flush();assert.deepEqual(tops(),[124,124]);
    y=-220;preview.dispatchEvent(new window.Event('scroll'));await flush();assert.deepEqual(tops(),[124,124]);
  } finally {componentPage.window.close();dom.window.close();}
});


test('TT05 actual compiled table preserves unnumbered content during mixed folding',()=>{
 const dom=new JSDOM(renderPage('componentes/tree-table'),{url:'https://example.test/AstroXmind/componentes/tree-table/',runScripts:'outside-only',pretendToBeVisual:true});
 try{const {window}=dom;window.scrollBy=()=>{};window.scrollTo=()=>{};
 const scripts=[...window.document.querySelectorAll('script[type="module"]')].map(script=>{const src=script.getAttribute('src');return src?.startsWith('/AstroXmind/_astro/')?readFileSync(new URL('../dist/'+src.slice('/AstroXmind/'.length),import.meta.url),'utf8'):script.textContent;});
 const script=scripts.find(s=>s.includes('customElements.define("astro-xmind-tree-table"'));assert.ok(script);evalCompiledModule(window,script);
 const table=[...window.document.querySelectorAll('astro-xmind-tree-table')].find(t=>t.textContent.includes('Numeración editorial ampliada'));assert.ok(table);
 const cell=text=>[...table.querySelectorAll('td[data-tree-key]')].find(c=>c.textContent.toLowerCase().includes(text.toLowerCase()));
 for(const [group,hidden,kept] of [['Romano mayúscula',['Primer caso','Hijo alfabético','Segundo hijo','Segundo caso'],['Observación común']],['Romano minúscula',['Caso nueve','Caso diez'],[]],['Letras mayúsculas',['Caso veintiséis','Caso veintisiete'],[]],['Letras minúsculas',['Caso uno','Caso dos','Epígrafe literal'],['El año 2024 es contenido']]]){
 const parent=cell(group);assert.equal(parent.dataset.treeFoldMode,'numbered');const button=parent.querySelector('.tree-toggle');assert.ok(button);hidden.forEach(t=>assert.ok(cell(t)));button.click();hidden.forEach(t=>assert.equal(cell(t),undefined));kept.forEach(t=>assert.ok(cell(t)));cell(group).querySelector('.tree-toggle').click();hidden.forEach(t=>assert.ok(cell(t)));}
 }finally{dom.window.close();}
});


test('TT05 approved five-group bank folds every numbered cell',()=>{
 const dom=new JSDOM(renderPage('componentes/tree-table'),{url:'https://example.test/AstroXmind/componentes/tree-table/',runScripts:'outside-only',pretendToBeVisual:true});
 try{const {window}=dom;window.scrollBy=()=>{};window.scrollTo=()=>{};
 const scripts=[...window.document.querySelectorAll('script[type="module"]')].map(script=>{const src=script.getAttribute('src');return src?.startsWith('/AstroXmind/_astro/')?readFileSync(new URL('../dist/'+src.slice('/AstroXmind/'.length),import.meta.url),'utf8'):script.textContent;});
 const script=scripts.find(s=>s.includes('customElements.define("astro-xmind-tree-table"'));assert.ok(script);evalCompiledModule(window,script);
 const table=[...window.document.querySelectorAll('astro-xmind-tree-table')].find(t=>/banco de plegado por celda/i.test(t.textContent.replace(/\s+/g,' ')));assert.ok(table);assert.ok(window.document.getElementById('tt05-banco-plegado'));
 for(const [name,count] of [['Solo originales',3],['Solo editoriales',4],['Mixto',4],['Enumeración larga',20],['Sin numeración',0]]){const parent=[...table.querySelectorAll('td[data-tree-key]')].find(c=>c.querySelector('.tree-label')?.textContent.replace(/\s+/g,' ').trim().toLowerCase()===name.toLowerCase());assert.ok(parent);const key=parent.dataset.treeKey;const numbered=()=>[...table.querySelectorAll('td[data-tree-parent="'+key+'"][data-tree-enumerated="true"]')];assert.equal(numbered().length,count);const button=parent.querySelector('.tree-toggle');if(count){assert.ok(button);button.click();assert.equal(numbered().length,0);assert.ok(table.textContent.replace(/\s+/g,' ').includes('Observación final '+name));parent.querySelector('.tree-toggle').click();assert.equal(numbered().length,count);}else assert.equal(button,null);}
 }finally{dom.window.close();}
});

test('TT-06 compiled table reads folded nodes and restores the original fold state',async()=>{
 const dom=new JSDOM(renderPage('componentes/tree-table'),{url:'https://example.test/AstroXmind/componentes/tree-table/',runScripts:'outside-only',pretendToBeVisual:true});
 try{const {window}=dom;window.scrollBy=()=>{};window.scrollTo=()=>{};
 const spoken=[],sources=[];window.Worker=class{constructor(url){assert.equal(url,'/AstroXmind/generated/piper/piper-worker.js');}postMessage({id,text}){spoken.push({text});this.onmessage({data:{id,buffer:new window.ArrayBuffer(44)}});}terminate(){}};window.AudioContext=class{state='running';resume(){return Promise.resolve();}decodeAudioData(){return Promise.resolve({});}createBufferSource(){const source={connect(){},disconnect(){},start(){},stop(){}};sources.push(source);return source;}};
 const flush=()=>new Promise(resolve=>setTimeout(resolve,0));
 const scripts=[...window.document.querySelectorAll('script[type="module"]')].map(script=>{const src=script.getAttribute('src');return src?.startsWith('/AstroXmind/_astro/')?readFileSync(new URL('../dist/'+src.slice('/AstroXmind/'.length),import.meta.url),'utf8'):script.textContent;});
 const script=scripts.find(s=>s.includes('customElements.define("astro-xmind-tree-table"'));assert.ok(script);evalCompiledModule(window,script);
 const table=window.document.getElementById('ref-tt-estudio-cabecera').closest('astro-xmind-tree-table'),parent=table.querySelector('#ref-tt-estudio-extensa'),button=parent.querySelector('.tree-toggle');button.click();assert.equal(table.querySelector('#ref-tt-estudio-primero'),null);
 const plan=JSON.parse(table.dataset.treeReadingPlan);table.querySelector('[data-tree-read="all"]').click();await flush();
 const index=plan.findIndex(s=>s.referenceId==='ref-tt-estudio-primero'||s.referenceId==='tt-estudio-primero');assert.ok(index>=0);for(let i=0;i<index;i++){sources[i].onended();await flush();}assert.ok(table.querySelector('#ref-tt-estudio-primero[data-tree-reading-active]'));assert.equal(sources.length,index+1);assert.deepEqual(spoken.map(u=>u.text),plan.slice(0,index+2).map(s=>s.text)); // one additional synthesis, not audible playback

 table.querySelector('[data-tree-read="stop"]').click();assert.equal(table.querySelector('#ref-tt-estudio-primero'),null);assert.equal(table.querySelector('[data-tree-reading-active]'),null);
 }finally{dom.window.close();}
});

test('OBS-EDITOR-01: actual MDX editor save remains eligible for publication', async () => {
  const route = 'fuentes/legislacion/000_constitucion-1978/0670-articulo-056';
  const dom = new JSDOM(renderPage(route), { url: `https://example.test/AstroXmind/${route}/` });
  const settings = new JSDOM(renderPage('configuracion'), { url: 'https://example.test/AstroXmind/configuracion/' });
  const { window } = dom;
  try {
    const root = window.document.querySelector('[data-wiki-editor]');
    const input = root.querySelector('textarea');
    const save = root.querySelector('[data-pat-save]');
    const workspace = root.querySelector('[data-editor-workspace]');
    const status = root.querySelector('[data-pat-status]');
    const original = input.value;
    let remote = original;
    let conflict = false;
    const requests = [];
    window.confirm = () => true;
    window.fetch = async (url, options) => {
      if (new URL(url).origin === window.location.origin) return { ok: true, text: async () => renderPage(route) };
      requests.push({ url, options });
      const json = (status, data) => ({ status, ok: status >= 200 && status < 300, json: async () => data });
      if (url.endsWith('/git/ref/heads/main')) return json(200, {});
      if (url.includes('/commits?')) {
        const revision = remote.match(/^---\n# astroxmind-revision: ([a-f0-9-]{36}) /)?.[1];
        return json(200, [{ sha: commit, commit: { message: revision ? 'Editar [' + revision + ']' : 'Creación' } }]);
      }
      assert.match(url, /\/contents\/src\/content\/docs\/fuentes\/legislacion\/000_constitucion-1978\/0670-articulo-056\.mdx/);
      if (options.method === 'PUT') {
        if (conflict) return json(409, {});
        remote = Buffer.from(JSON.parse(options.body).content, 'base64').toString('utf8');
        return json(200, { content: { sha }, commit: { sha: commit } });
      }
      assert.match(url, new RegExp('\\?ref=(main|' + commit + ')$'));
      return json(200, { type: 'file', encoding: 'base64', sha, content: Buffer.from(remote).toString('base64') });
    };
    settings.window.fetch = window.fetch;
    const config = settings.window.document.querySelector('[data-github-settings]');
    installGitHubSettings(config);
    config.querySelector('[data-connection-token]').value = fakeToken;
    config.querySelector('[data-connection-store]').click();
    await settle();
    window.localStorage.setItem(tokenKey, settings.window.localStorage.getItem(tokenKey));
    installWikiEditor(root);
    assert.equal(save.disabled, true);
    root.querySelector('[data-editor-open]').click();
    await settle();
    assert.equal(workspace.hasAttribute('open'), true);
    assert.equal(save.disabled, false);
    assert.equal(input.value, original);
    assert.equal(root.querySelector('[data-pat-load]').hidden, true);
    assert.equal(root.querySelector('[data-editor-result]').textContent.includes('navigation:'), false);
    input.value += '\n\n## Cambio de prueba ñ\n';
    input.dispatchEvent(new window.Event('input'));
    save.click();
    await settle();
    const sent = requests.findLast(request => request.options.method === 'PUT');
    const body = JSON.parse(sent.options.body);
    assert.equal(body.branch, 'main');
    assert.equal(body.sha, sha);
    assert.equal(sent.options.headers.Authorization, `Bearer ${fakeToken}`);
    assert.equal(remote, input.value);
    assert.match(remote, /^---\n# astroxmind-revision: [a-f0-9-]{36} \| previous-blob: [a-f0-9]{40} \| saved-at: /);
    assert.equal(requests.at(-1).url.endsWith('?ref=' + commit), true);
    assert.match(root.querySelector('.reader-caption').textContent, /Guardado en GitHub/);
    assert.equal(workspace.hasAttribute('open'), false);
    assert.match(root.querySelector('[data-page-save-status]').textContent, new RegExp(commit));
    const path='src/content/docs/fuentes/legislacion/000_constitucion-1978/0670-articulo-056.mdx';
    assert.deepEqual(validateGate([path],()=>remote,()=>true,()=>original),{errors:[],tests:[]});
    root.querySelector('[data-editor-open]').click();
    await settle();
    input.value=remote+'\nOtro cambio editorial';
    conflict=true;
    save.click();
    await settle();
    assert.match(status.textContent,/Recupera la revisión/);
    assert.equal(input.value,remote+'\nOtro cambio editorial');
    assert.equal(save.disabled,true);
  } finally { dom.window.close(); settings.window.close(); }
});

test('VIS-03.2 actual built article 56 exposes title and nested navigation', async ()=>{
 const {installEcoSidebar}=await import('../src/lib/eco-sidebar.mjs');
 const route='fuentes/legislacion/000_constitucion-1978/0670-articulo-056';
 const dom=new JSDOM(renderPage(route),{url:'https://example.test/AstroXmind/'+route+'/'});
 try{
 const d=dom.window.document;
 const root=d.querySelector('eco-markdown-reader .sl-markdown-content')??d.querySelector('.sl-markdown-content');
 const table=root.querySelector('astro-xmind-tree-table');
 const expected='Art. 56: FIGURA DEL REY Y FUNCIONES';
 assert.equal(table.getAttribute('data-eco-representation-title'),expected);
 const link=d.querySelector('[data-sync-sidebar] a[aria-current="page"]');
 const href=link.getAttribute('href');
 const clean=installEcoSidebar(d);
 const row=link.closest('[data-eco-document-actions]');
 assert.ok(row);
 assert.equal(row.querySelector(':scope > a'),link);
 assert.ok(row.querySelector(':scope > .eco-sidebar-more'));
 const list=row.nextElementSibling;
 assert.ok(list.matches('[data-eco-local-tree]'));
 assert.equal(list.closest('li'),row.closest('li'));
 assert.ok([...list.querySelectorAll('[data-eco-target-id]')].some(b=>b.textContent===expected));
 assert.equal(table.querySelector('[data-eco-table-title]'),null);
 const icon=list.querySelector('[data-eco-representation-icon="treetable"]');
 assert.ok(icon);
 assert.equal(icon.getAttribute('aria-hidden'),'true');
 assert.ok(icon.hasAttribute('data-reading-ignore'));
 assert.equal(icon.parentElement.textContent,expected);
 assert.equal(icon.parentElement.getAttribute('aria-label'),'Tabla árbol: '+expected);
 assert.equal(link.getAttribute('href'),href);
 assert.equal(link.getAttribute('aria-current'),'page');
 clean();
 assert.equal(link.closest('[data-eco-document-actions]'),null);
 }finally{dom.window.close();}
});

test('VIS-03.3 distingue tipos semánticos sin texto adicional', async()=>{
 const {ecoRepresentationCatalog,ecoRepresentationKind,attachEcoRepresentationIcon}=await import('../src/lib/eco-representation-catalog.mjs');
 const dom=new JSDOM('<button>Ejemplo</button><astro-xmind-tree-table></astro-xmind-tree-table><section class="matrix" data-matrix-id="m"></section><div data-eco-representation="tree"></div><eco-markdown-reader></eco-markdown-reader>');
 try{
 const d=dom.window.document,b=d.querySelector('button');
 assert.equal(new Set(Object.values(ecoRepresentationCatalog).map(x=>x.path)).size,4);
 for(const el of [...d.body.children].slice(1)){
 const kind=ecoRepresentationKind(el);assert.ok(kind);
 const clean=attachEcoRepresentationIcon(d,b,kind);
 assert.equal(b.textContent,'Ejemplo');assert.equal(b.querySelector('svg').getAttribute('data-eco-representation-icon'),kind);
 assert.equal(b.getAttribute('aria-label'),ecoRepresentationCatalog[kind].label+': Ejemplo');
 clean();assert.equal(b.querySelector('svg'),null);assert.equal(b.hasAttribute('aria-label'),false);
 }
 }finally{dom.window.close();}
});

test('OBS-EDITOR-02 publication indicator persists only revision metadata and detects outdated source',async()=>{
 const {webcrypto}=await import('node:crypto');
 const {installPublicationIndicator,publicationDigest,publicationState}=await import('../src/lib/wiki-editor-publication.mjs');
 const dom=new JSDOM('<div data-source-path="src/content/docs/test.mdx"><p data-publication-state></p><p data-publication-state></p></div>',{url:'https://example.test/'});
 try{
 const w=dom.window;Object.defineProperty(w.crypto,'subtle',{value:webcrypto.subtle});
 const root=w.document.body.firstElementChild;
 const old='---\ntitle: Old\n---\nOriginal';
 const next=old+'\nChanged';
 const commit='a'.repeat(40);
 const indicator=installPublicationIndicator(root,old);
 await indicator.observe(next,commit,'publishing');
 assert.equal(indicator.state,'publishing');
 const stored=JSON.parse(w.localStorage.getItem('astroxmind:publication:'+root.dataset.sourcePath));
 assert.deepEqual(Object.keys(stored).sort(),['commit','digest','revision']);
 assert.equal(stored.digest,await publicationDigest(w,next));
 assert.equal(publicationState(await publicationDigest(w,old),stored),'outdated');
 assert.equal(publicationState(await publicationDigest(w,next),stored),'published');
 assert.equal(publicationState(null,stored),'unknown');
 const reload=installPublicationIndicator(root,old);
 await reload.observe(next,commit);
 assert.equal(reload.state,'outdated');
 assert.ok([...root.querySelectorAll('[data-publication-state]')].every(x=>x.dataset.publicationState==='outdated'));
 const published=installPublicationIndicator(root,next);
 await published.observe(next,commit);
 assert.equal(published.state,'published');
 }finally{dom.window.close();}
});

test('OBS-EDITOR-02 late digest cannot replace newer error or observation',async()=>{
 const {installPublicationIndicator}=await import('../src/lib/wiki-editor-publication.mjs');
 const dom=new JSDOM('<div data-source-path="test"><p data-publication-state></p></div>',{url:'https://example.test/'});
 try{
 const w=dom.window,queue=[];
 Object.defineProperty(w.crypto,'subtle',{value:{digest:()=>new Promise(resolve=>queue.push(resolve))}});
 const indicator=installPublicationIndicator(w.document.body.firstElementChild,'served');
 const finish=(i,n)=>queue[i](new Uint8Array(32).fill(n).buffer);
 const first=indicator.observe('first','a'.repeat(40),'publishing');
 indicator.show('error');
 finish(0,0);finish(1,1);await first;
 assert.equal(indicator.state,'error');
 const second=indicator.observe('second','b'.repeat(40),'publishing');
 const third=indicator.observe('third','c'.repeat(40),'publishing');
 finish(3,3);await third;indicator.show('pending');
 finish(2,2);await second;
 assert.equal(indicator.state,'pending');
 assert.equal(JSON.parse(w.localStorage.getItem('astroxmind:publication:test')).commit,'c'.repeat(40));
 }finally{dom.window.close();}
});

test('PAGE-MODE-01 selects real rendered TreeTable profile before initialization without changing source or identities',async()=>{
 const {resolvePageMode,pageModeKey,pageModeUrl,applyPageModeTemplates,pageProfileProps}=await import('../examples/astro-component-lab/src/components/page-mode.mjs');
 const route='fuentes/legislacion/000_constitucion-1978/0670-articulo-056';
 const dom=new JSDOM(renderPage(route),{url:'https://example.test/AstroXmind/'+route+'/?mode=study#test'});
 try{
 const w=dom.window,d=w.document;
 const root=d.querySelector('.sl-markdown-content');
 const table=()=>root.querySelector('[data-page-mode-table] > astro-xmind-tree-table');
 const source=d.querySelector('[data-wiki-editor] textarea').value;
 const ids=()=>[...table().querySelectorAll('td[data-tree-key]')].map(e=>[e.dataset.treeKey,e.dataset.treeParent,e.id]).sort((a,b)=>a[0].localeCompare(b[0]));
 const originalIds=ids(),originalPlan=JSON.parse(table().dataset.treeReadingPlan);
 w.localStorage.setItem(pageModeKey,'normal');
 assert.equal(resolvePageMode(w),'study');
 applyPageModeTemplates(d);
 assert.equal(table().dataset.treeProfile,'study');
 const active=table();applyPageModeTemplates(d);assert.equal(table(),active);
 assert.deepEqual(ids(),originalIds);
 assert.deepEqual(JSON.parse(table().dataset.treeReadingPlan),originalPlan);
 assert.equal(d.querySelector('[data-wiki-editor] textarea').value,source);
 assert.equal(new URL(pageModeUrl(w,'normal')).hash,'#test');
 dom.reconfigure({url:'https://example.test/AstroXmind/other/'});
 assert.equal(resolvePageMode(w),'normal');
 applyPageModeTemplates(d);
 assert.equal(table().hasAttribute('data-tree-profile'),false);
 assert.deepEqual(ids(),originalIds);
 table().dataset.ready='true';
 w.localStorage.setItem(pageModeKey,'study');
 applyPageModeTemplates(d);
 assert.equal(table().hasAttribute('data-tree-profile'),false);
 w.localStorage.removeItem(pageModeKey);
 assert.equal(resolvePageMode(w,'study'),'study');
 assert.equal(resolvePageMode(w),null);
 assert.deepEqual(pageProfileProps({numbering:'none',profile:'classic'},'study'),{numbering:'none',profile:'study'});
 assert.ok(d.querySelector('[data-page-mode-select] option[value="study"]'));
 }finally{dom.window.close();}
});

test('PAGE-MODE-01 inert variants preserve citation anchors without duplicate active IDs',async()=>{
 const {applyPageModeTemplates}=await import('../examples/astro-component-lab/src/components/page-mode.mjs');
 const dom=new JSDOM('<div data-page-mode-table><astro-xmind-tree-table><table><tbody><tr><td data-tree-key="0" id="ref-node"><a id="ref-cita-test" href="/target">Enlace</a></td></tr></tbody></table></astro-xmind-tree-table><template data-page-mode-variant="study"></template></div>',{url:'https://example.test/?mode=study'});
 try{
 const d=dom.window.document;
 d.querySelector('template').content.append(d.createTextNode('<astro-xmind-tree-table data-tree-profile="study"><table><tbody><tr><td data-tree-key="0" id="ref-node"><a href="/target">Enlace</a></td></tr></tbody></table></astro-xmind-tree-table>'));
 assert.equal(d.querySelectorAll('#ref-node').length,1);
 applyPageModeTemplates(d);
 assert.equal(d.querySelectorAll('#ref-node').length,1);
 assert.equal(d.querySelector('#ref-cita-test').getAttribute('href'),'/target');
 assert.equal(d.querySelector('astro-xmind-tree-table').dataset.treeProfile,'study');
 }finally{dom.window.close();}
});

test('PAGE-MODE-01 measures actual variant HTML overhead and Eco targets selected instance',async()=>{
 const {gzipSync}=await import('node:zlib');
 const {applyPageModeTemplates}=await import('../examples/astro-component-lab/src/components/page-mode.mjs');
 const {installEcoSidebar}=await import('../src/lib/eco-sidebar.mjs');
 const html=renderPage('fuentes/legislacion/000_constitucion-1978/0670-articulo-056');
 const dom=new JSDOM(html,{url:'https://example.test/?mode=study'});
 try{
 const d=dom.window.document;
 const variants=[...d.querySelectorAll('template[data-page-mode-variant]')];
 assert.ok(variants.length>=2);
 const variantBytes=variants.reduce((sum,t)=>sum+Buffer.byteLength(t.outerHTML),0);
 // Measure raw serialized variant markup; gzip comparison uses the same DOM serialization.
 const full=dom.serialize();
 variants.forEach(t=>t.remove());
 const base=dom.serialize();
 assert.ok(Buffer.byteLength(full)>Buffer.byteLength(base));
 console.log('[PAGE-MODE-SIZE] article56 raw='+Buffer.byteLength(full)+' base='+Buffer.byteLength(base)+' variants='+variantBytes+' gzip='+gzipSync(full).length+' gzipBase='+gzipSync(base).length);
 assert.ok(variantBytes<Buffer.byteLength(full));
 }finally{dom.window.close();}
 const eco=new JSDOM(html,{url:'https://example.test/?mode=study'});
 try{
 const d=eco.window.document;
 applyPageModeTemplates(d);
 const table=d.querySelector('[data-page-mode-table] > astro-xmind-tree-table');
 const cleanup=installEcoSidebar(d);
 const button=d.querySelector('[data-eco-local-tree] [data-eco-target-id]');
 assert.ok(button);
 let scrolled=false;table.scrollIntoView=()=>{scrolled=true;};
 const tableButton=[...d.querySelectorAll('[data-eco-local-tree] [data-eco-target-id]')].find(b=>b.querySelector('[data-eco-representation-icon="treetable"]'));
 assert.ok(tableButton);
 applyPageModeTemplates(d);
 tableButton.click();
 assert.equal(scrolled,true);
 cleanup();
 }finally{eco.window.close();}
});

test('TT-WRAP imported TreeTable preserves breaks and source ranges', () => {
  const dom = new JSDOM(renderPage('xmind'), {url:'https://example.test/AstroXmind/xmind/'});
  try {
    const doc=dom.window.document;
    const root=doc.querySelector('[data-practice-editor]');
    const source='<TreeTable>\n\n- Todo seguido [numbering=none]\n- con saltos<br />dentro<br />de<br />la<br />celda [numbering=none]\n\n</TreeTable>';
    const target=doc.createElement('div');
    createMdxPreview(root,source,renderEditorMarkdown)(source,target);
    const cells=target.querySelectorAll('[data-tree-key]');
    assert.equal(cells.length,2);
    assert.equal(cells[1].querySelectorAll('br').length,4);
    assert.doesNotMatch(cells[1].textContent,/<br\s*\/>/);
    assert.equal(source.split('\n').filter(l=>l.startsWith('- ')).length,2);
  } finally {dom.window.close();}
});
