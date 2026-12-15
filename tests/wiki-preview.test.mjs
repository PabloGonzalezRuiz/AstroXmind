import {evalCompiledModule} from './compiled-module-helper.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {JSDOM} from 'jsdom';
import {installWikiEditor, renderEditorMarkdown} from '../src/lib/wiki-editor.mjs';
import {createMdxPreview} from '../src/lib/wiki-editor-mdx.mjs';

const settle = () => new Promise(resolve => setTimeout(resolve, 0));
const page = readFileSync(new URL('../dist/componentes/tree-table/index.html',import.meta.url),'utf8');

test('TreeTable page preview shows all compiled examples and live prose without imports', () => {
  const dom = new JSDOM(page);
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
  const dom = new JSDOM(page);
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
  const dom = new JSDOM(page, { url: 'https://example.test/AstroXmind/componentes/tree-table/' });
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

test('clicking a TreeTable selects its exact MDX source and cursor highlights a paragraph; switch disables sync', () => {
  const dom = new JSDOM(page, { url: 'https://example.test/AstroXmind/componentes/tree-table/' });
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
  const dom = new JSDOM(page, { url: 'https://example.test/AstroXmind/componentes/tree-table/', runScripts: 'outside-only', pretendToBeVisual: true });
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
