import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { parse } from 'node-html-parser';
import { getNavigationContext } from '../src/lib/navigation/context.mjs';
import { matrixView, matrixTopicStyle } from '../src/lib/matrix-view.mjs';
import { rulesMatrix, catalogMatrix, diagnosticMatrix } from '../src/examples/matrix-format-rules.mjs';
import { JSDOM } from 'jsdom';
import { mixedReadingPlan, installMarkdownReading } from '../src/lib/eco/markdown-reading.mjs';
import { ecoTargetIdentity } from '../src/lib/eco/eco-target-identity.mjs';
import { installDiagnostics } from '../src/lib/diagnostics.mjs';

const index=JSON.parse(readFileSync(new URL('../dist/navigation.json',import.meta.url),'utf8'));
const nodesByUrl=new Map(Object.values(index.nodes).map(node=>[node.url,node]));
const base='/AstroXmind/';
const readPage=url=>parse(readFileSync(new URL(`../dist/${decodeURIComponent(url.slice(base.length))}index.html`,import.meta.url),'utf8'));
const links=element=>element?.querySelectorAll('a').map(a=>a.getAttribute('href')) ?? [];

test('ECO-FIXTURE-01: compiled mixed bank has exact reading order, identity and safe failure', async()=>{
 const page=readPage(index.nodes['Fuentes.BancoEco'].url);
 const dom=new JSDOM(page.querySelector('eco-markdown-reader').outerHTML);
 try{
  const {window}=dom,d=window.document,root=d.querySelector('.sl-markdown-content'),frame=d.querySelector('[data-eco-markdown-controls]');
  const [first,second]=root.querySelectorAll('astro-xmind-tree-table');
  const expected=['Material ficticio de pruebas, no es legislación ni temario oficial.','Apartado de ensayo','Antes de la tabla: art. 55, arts. 17 y 18; Art. 28.2.','Primera tabla','1. Plazo de 72 h.','Plazo de 72 H.','Plazo de 24h.','Después de la primera tabla: 1 h.','Subapartado de ensayo','Segunda tabla','Texto editorial de prueba.','2. Fin de la tabla.','Después de la segunda tabla.','Apartado hermano','Este texto queda fuera al leer únicamente el apartado de ensayo.'];
  assert.deepEqual(mixedReadingPlan(root).map(s=>s.text),expected);
  const rng=d.createRange();rng.setStartBefore(root.querySelector('h2'));rng.setEndBefore(root.querySelectorAll('h2')[1]);
  assert.deepEqual(mixedReadingPlan(root,rng).map(s=>s.text),expected.slice(1,-2));
  assert.deepEqual(ecoTargetIdentity(root,first),{id:'Fuentes.BancoEco#ref-xm-eco-banco-a',persistent:true});
  assert.equal(ecoTargetIdentity(root,second).persistent,false);
  const stable=ecoTargetIdentity(root,first);first.setAttribute('data-tree-profile','classic');assert.deepEqual(ecoTargetIdentity(root,first),stable);first.setAttribute('data-tree-profile','study');
  const copy=first.cloneNode(true);root.append(copy);
  assert.equal(ecoTargetIdentity(root,first).persistent,false);assert.notEqual(ecoTargetIdentity(root,first).id,ecoTargetIdentity(root,copy).id);copy.remove();
  const diag=installDiagnostics(window),spoken=[];
  first.setAttribute('data-tree-reading-plan','[{"key":"0","text":"PRIVATE SYNTHETIC"},{"key":"0","text":"PRIVATE SYNTHETIC"}]');
  const clean=installMarkdownReading(root,frame,undefined,{unlock:()=>Promise.resolve(),stop(){},play:text=>spoken.push(text)});
  frame.querySelector('[data-tree-read="all"]').click();await Promise.resolve();
  assert.deepEqual(spoken,[]);assert.ok(diag.report().events.some(e=>e.code==='TTS_TREE_PLAN_INVALID'));assert.doesNotMatch(JSON.stringify(diag.report()),/PRIVATE SYNTHETIC/);clean();
 }finally{dom.window.close();}
});

for(const id of index.traversal) test(`rendered contextual navigation: ${id}`,()=>{
 const context=getNavigationContext(index,id);
 const page=readPage(context.current.url);
 const breadcrumbs=page.querySelector('nav[aria-label="Ruta de ubicación"]');
 assert.ok(breadcrumbs);
 assert.deepEqual(links(breadcrumbs.querySelector('ol')),context.breadcrumbs.slice(0,-1).map(n=>n.url));
 assert.equal(breadcrumbs.querySelector('[aria-current="page"] .navigation-title').text,context.current.title);
 assert.equal(breadcrumbs.querySelector('.parent')?.getAttribute('href')??null,context.parent?.url??null);
 const tree=page.querySelector('nav[aria-label="Árbol de documentos"]');
 const sources=Object.values(index.nodes).find(node=>/\/fuentes\/$/.test(node.url));
 const showSources=!sources || id===sources.id || context.current.ancestors.includes(sources.id);
 const active=new Set([...context.current.ancestors,id]);
 const visible=index.traversal.filter(key=>(showSources || !index.nodes[key].ancestors.includes(sources.id)) &&
  index.nodes[key].ancestors.every(ancestor=>! /\/estudio-documentos\/[0-9a-f]{12}\/$/.test(index.nodes[ancestor].url)||active.has(ancestor)));
 assert.deepEqual(links(tree),visible.map(key=>index.nodes[key].url));
 assert.equal(tree.querySelectorAll('[aria-current="page"]').length,1);
 assert.equal(tree.querySelector('[aria-current="page"]').getAttribute('href'),context.current.url);
 for(const anchor of tree.querySelectorAll('a')){
  const node=nodesByUrl.get(anchor.getAttribute('href'));
  const parentLi=anchor.parentNode.parentNode.parentNode;
  const parentLink=parentLi.tagName==='LI'?parentLi.childNodes.find(child=>child.tagName==='A'):null;
  assert.equal(parentLink?.getAttribute('href')??null,node.parent?index.nodes[node.parent].url:null);
 }
 assert.deepEqual(links(page.querySelector('[data-document-footer] nav[aria-label="Documentos hijos"]')),context.children.map(n=>n.url));
 const siblings=context.parent ? context.parent.children.filter(key=>key!==id).map(key=>index.nodes[key].url) : [];
 assert.deepEqual(links(page.querySelector('[data-document-footer] nav[aria-label="Documentos hermanos"]')),siblings);
 assert.equal(page.querySelector('[data-document-footer] [rel="up"]')?.getAttribute('href')??null,context.parent?.url??null);
 const footer=page.querySelector('[data-document-footer]');
 const reading=footer?.querySelector('nav[aria-label="Recorrido de lectura"]');
 if(reading) assert.equal(footer.querySelector('[data-document-navigator]')?.firstElementChild,reading);
 if(context.next) assert.equal(reading?.firstElementChild?.getAttribute('rel'),'next');
 assert.equal(reading?.querySelector('[rel="prev"]')?.getAttribute('href')??null,context.previous?.url??null);
 assert.equal(reading?.querySelector('[rel="next"]')?.getAttribute('href')??null,context.next?.url??null);
 // Exactly one contextual region per document, including the splash home.
 assert.equal(page.querySelectorAll('nav[aria-label="Ruta de ubicación"]').length,1);
 for(const label of page.querySelectorAll('[data-navigation-id]')){
  const node=index.nodes[label.getAttribute('data-navigation-id')];
  assert.equal(label.querySelector('.navigation-title').text,node.title);
  assert.equal(label.getAttribute('data-navigation-number')??null,node.numberLabel);
  assert.equal(Boolean(label.querySelector('.navigation-pending')),node.pendingOrder);
  assert.equal(label.querySelector('.navigation-number')?.text.trim()??null,/\/fuentes\//.test(node.url)||node.numberLabel===null?null:node.numberLabel+'.');
 }
});

test('404 has no misleading document context',()=>{
 const page=parse(readFileSync(new URL('../dist/404.html',import.meta.url),'utf8'));
 assert.equal(page.querySelector('nav[aria-label="Ruta de ubicación"]'),null);
 assert.equal(page.querySelector('nav[aria-label="Recorrido de lectura"]'),null);
});

test('Constitución: cada nodo tiene página propia y el recorrido cruza capítulos en orden legal',()=>{
 const manifest=JSON.parse(readFileSync(new URL('../docs/constitucion-fuente-manifest.json',import.meta.url),'utf8'));
 assert.equal(manifest.length,211);
 const bySource=new Map(manifest.map(r=>[r.source_id,r]));
 const id=key=>bySource.get('BOE-A-1978-31229'+(key?'#'+key:'')).id;
 assert.equal(id(''),'Constitucion1978');
 assert.equal(id('preambulo'),'Constitucion1978.Preambulo');
 assert.equal(id('a1'),'Constitucion1978.TituloPreliminar.Articulo001');
 assert.equal(index.nodes[id('a1')].parent,'Constitucion1978.TituloPreliminar');
 assert.equal(id('a24'),'Constitucion1978.TituloI.CapituloII.Seccion1.Articulo024');
 assert.equal(id('a99'),'Constitucion1978.TituloIV.Articulo099');
 assert.ok(manifest.filter(r=>r.id!==id('')).every(r=>r.id.startsWith(r.parent_id+'.')));
 assert.equal(id('csegundo-2'),'Constitucion1978.TituloIII.CapituloII');
 assert.ok(manifest.every(r=>r.id.startsWith('Constitucion1978')));
 assert.equal(index.nodes['doc-000019'],undefined);
 assert.ok(readPage(index.nodes['Fuentes.Legislacion'].url).querySelector('a[data-doc-reference="doc:Constitucion1978"]'));
 const titlePage=readPage(index.nodes[id('ti')].url);
 const main=titlePage.querySelector('main');
 assert.ok(main.querySelector('[data-wiki-editor]'));
 assert.ok(main.innerHTML.indexOf('data-wiki-editor')<main.innerHTML.indexOf('id="_top"'));
 assert.ok(main.querySelector('footer').firstElementChild.hasAttribute('data-document-footer'));
 const compactPath=main.querySelector('.breadcrumbs.compact .compact-path');
 assert.ok(compactPath?.querySelector('details.ancestor-path'));
 assert.equal(compactPath.querySelector('details.ancestor-path').hasAttribute('open'),false);
 const mobileTree=titlePage.querySelector('details[data-source-tree]');
 assert.equal(links(mobileTree).length,211);
 assert.equal(mobileTree.querySelector('[aria-current="page"]').getAttribute('href'),index.nodes[id('ti')].url);
 assert.ok(mobileTree.matches('details[data-source-tree]'));
 assert.ok(mobileTree.querySelector('summary'));
 assert.ok(mobileTree.parentNode.querySelector('details[data-ax-mobile-toc]'));
 assert.equal(getNavigationContext(index,id('a13')).next.id,id('csegundo'));
 assert.equal(getNavigationContext(index,id('csegundo')).next.id,id('a14'));
 assert.equal(getNavigationContext(index,id('a80')).next.id,id('csegundo-2'));
 assert.equal(getNavigationContext(index,id('csegundo-2')).next.id,id('a81'));
 assert.equal(getNavigationContext(index,id('firma')).next,null);
 assert.ok(readPage(index.nodes[id('firma')].url).querySelector('.end-of-source'));
 assert.deepEqual(manifest.filter(r=>r.status==='tabla-origen').length,61);
 assert.deepEqual(manifest.filter(r=>r.status==='arbol-origen').length,7);
 assert.deepEqual(manifest.filter(r=>r.status==='sin-elaborar').length,100);
 assert.deepEqual(manifest.filter(r=>r.status==='tabla-semantic').map(r=>r.source_id),['BOE-A-1978-31229#a69']);
 for(const article of manifest.filter(r=>/^BOE-A-1978-31229#a\d+$/.test(r.source_id))){
  const page=readPage(index.nodes[article.id].url);
  assert.ok(page.querySelector('h1.legislation-title'));
  const migrated=JSON.parse(readFileSync(new URL('../staging/leg-mirror/manifest.json',import.meta.url),'utf8')).some(entry=>entry.path.endsWith('-articulo-'+article.source_id.split('#a')[1].padStart(3,'0')+'.md') && !existsSync(entry.path) && existsSync(entry.path+'x'));
  const hasStudy=article.status!=='sin-elaborar'||migrated;
  const body=page.querySelector('.sl-markdown-content');
  assert.equal(Boolean(body.querySelector('astro-xmind-tree-table')),hasStudy);
  assert.ok(body.querySelector('.legislation-literal').text.trim());
  assert.ok(body.querySelector('.legislation-provenance a[href]'));
  assert.ok(!body.querySelector('h2#texto-legal-consolidado-boe'));
  assert.ok(!body.querySelector('h2[id="elaboración-de-estudio"]'));
  assert.ok(!/Elaboración importada|Sin elaboración detectada/.test(body.text));
  const official=body.querySelector('details.legislation-official');
  assert.equal(Boolean(official),hasStudy);
  if(hasStudy){
   assert.equal(official.hasAttribute('open'),false);
   assert.ok(body.innerHTML.indexOf('astro-xmind-tree-table')<body.innerHTML.indexOf('legislation-official'));
  }
 }
});

test('Matrix links projected slots by key, preserves literal values and known style literals',()=>{
 const rules=matrixView(rulesMatrix);
 assert.equal(rules.rows.length,16);
 assert.equal(matrixView(catalogMatrix).rows.length,9);
 assert.deepEqual(rules.columns.map(c=>c.key),['selector','class','priority']);
 assert.equal(rules.rows[0].slots[1].topics[0].title,'F01');
 assert.match(matrixTopicStyle(rules.rows[0].slots[1].topics[0]),/font-size:24pt/);
 const cases=matrixView(diagnosticMatrix).rows;
 assert.equal(cases[0].slots[1].topics[0].title,'0');
 assert.equal(cases[0].slots[2].topics[0].title,'false');
 assert.equal(cases[1].slots[1].topics[0].title,'');
 assert.equal(cases[1].slots[2].status,'missing');
 assert.equal(cases[2].slots[1].status,'ambiguous');
 assert.equal(cases[2].slots[1].topics.length,2);
});

test('Matrix wiki renders both catalogs, levels and diagnostics without TreeTable',()=>{
 const page=readPage(index.nodes['doc-000016'].url);
 const tables=page.querySelectorAll('.matrix-table');
 assert.equal(tables.length,10);
 assert.equal(tables[0].querySelectorAll('tbody tr').length,16);
 assert.equal(tables[1].querySelectorAll('tbody tr').length,9);
 assert.equal(tables[0].querySelectorAll('caption.nivel-0').length,1);
 assert.equal(tables[0].querySelectorAll('tbody th.nivel-1').length,16);
 assert.equal(tables[0].querySelectorAll('tbody td.nivel-2').length,32);
 assert.equal(tables[2].querySelectorAll('[data-status="ambiguous"] .matrix-topic').length,2);
 assert.equal(tables[2].querySelectorAll('[data-status="missing"]').length,1);
 assert.ok(page.querySelector('.matrix-diagnostics'));
 for(const [table,mode] of [[tables[3],'unmerged'],[tables[4],'merged']]){
  assert.equal(table.closest('.matrix').getAttribute('data-borders'),mode);
  assert.equal(table.querySelector('.root-label')?.textContent,'Etiqueta del nodo');
  assert.deepEqual([...table.querySelectorAll('thead th')].map(th=>th.getAttribute('data-column-key')),['leading','one','two']);
  assert.equal(table.querySelectorAll('tbody tr').length,2);
  assert.equal(table.querySelector('thead th[data-column-key="one"]').textContent,'Etiqueta 1');
  assert.equal(table.querySelector('thead th[data-column-key="two"]').textContent,'Etiqueta 2');
 }
 assert.equal(tables[5].querySelectorAll('tbody tr').length,5);
 assert.equal(tables[7].querySelectorAll('tbody tr').length,3);
 assert.ok(tables[5].querySelector('[colspan="3"]'));
 assert.ok(tables[7].querySelector('[rowspan="3"]'));
 assert.equal(tables[6].querySelectorAll('[colspan]').length,0);
 assert.equal(tables[8].querySelectorAll('[rowspan]').length,0);
 assert.equal(tables[9].querySelectorAll('tbody tr').length,3);
 assert.equal(tables[9].querySelectorAll('tbody tr')[0].querySelectorAll('th[scope="col"]').length,2);
 assert.equal(tables[9].querySelectorAll('tbody tr')[1].querySelector('.matrix-axis').text,'Etiqueta 1');
});


test('Navegación demonstrates an automatic component, stable MDX/Markdown links and unique explicit node IDs',()=>{
 const page=readPage(index.nodes['doc-000010'].url);
 assert.equal(page.querySelectorAll('[data-document-navigator]').length,2);
 assert.equal(page.querySelectorAll('.component-example').length,3);
 const tree=page.querySelector('astro-xmind-tree-table');
 assert.ok(tree.querySelector('#ref-medida-detalle'));
 assert.equal(tree.querySelectorAll('td[id]').length,4);
 assert.equal(tree.querySelectorAll('td:not([id])').length,1);
 const references=JSON.parse(readFileSync(new URL('../dist/references.json',import.meta.url),'utf8')).references;
 assert.ok(references.some(r=>r.source==='doc-000010' && r.target==='doc-000007' && r.fragment==='ref-desarrollo'));
 assert.ok(references.some(r=>r.source==='doc-000008' && r.target==='doc-000010' && r.fragment==='ref-medida-detalle'));
});


test('sidebar numbering matches the intended book hierarchy rather than YAML order values',()=>{
 const tree=readPage(index.nodes['doc-000003'].url).querySelector('nav[aria-label="Árbol de documentos"]');
 for(const [id,label] of Object.entries({'doc-000002':'1','doc-000003':'1.1','doc-000004':'2','doc-000010':'3','doc-000005':'3.1'})){
  assert.equal(tree.querySelector(`[data-navigation-id="${id}"]`).getAttribute('data-navigation-number'),label);
 }
});

test('standalone branch preserves reading order and links without fetching the wiki', () => {
 const branchId = 'doc-000010';
 const branch = parse(readFileSync(new URL(`../dist/rama/${branchId}.html`, import.meta.url), 'utf8'));
 assert.ok(links(readPage(index.nodes[branchId].url)).includes(`/AstroXmind/rama/${branchId}.html`));
 assert.deepEqual(branch.querySelectorAll('[data-export-document]').map(el => el.id), [
  'doc-000010', 'doc-000005', 'doc-000006', 'doc-000007', 'doc-000008', 'doc-000009',
 ]);
 const ids = branch.querySelectorAll('[id]').map(el => el.id);
 assert.equal(new Set(ids).size, ids.length);
 const hashes = links(branch).filter(href => href?.startsWith('#'));
 assert.ok(hashes.includes('#doc-000007--ref-desarrollo'));
 assert.ok(hashes.some(href => href.startsWith('#doc-000010--ref-cita-')));
 for (const hash of hashes) assert.ok(ids.includes(decodeURIComponent(hash.slice(1))), hash);
 assert.ok(ids.includes('doc-000010--ref-medida-detalle'));
 assert.equal(branch.querySelectorAll('script[src], link[href], iframe, img:not([src^="data:"]), .tree-toggle').length, 0);
 assert.ok(links(branch).includes('https://pablogonzalezruiz.github.io/AstroXmind/componentes/tree-table/'));
 assert.ok(branch.querySelector('a[download]'));
});

test('the local graph groups direct hierarchy and citations into one link per neighbor', () => {
 const graph = readPage(index.nodes['doc-000010'].url).querySelector('[data-document-graph]');
 assert.ok(graph && !graph.hasAttribute('hidden'));
 const items = graph.querySelectorAll('li');
 const targets = links(graph);
 assert.equal(new Set(targets).size, targets.length);
 assert.ok(!targets.includes(index.nodes['doc-000010'].url));
 const related = id => items.find(item => links(item)[0] === index.nodes[id].url);
 assert.match(related('doc-000005').text, /Hijo/);
 assert.match(related('doc-000007').text, /Referencia saliente/);
 assert.match(related('doc-000005').text, /Referencia entrante/);
 assert.equal(graph.querySelector('svg').getAttribute('aria-hidden'), 'true');
 assert.equal(graph.querySelectorAll('svg line').length, Math.min(8, targets.length));
});

import {installDesktopTreeToggle} from '../src/lib/desktop-tree-toggle.mjs';
test('VIS-01 compiled Eco page resolves the real sidebar and preserves current document',()=>{
 const html=readFileSync(new URL('../dist/fuentes/banco-eco/index.html',import.meta.url),'utf8');const dom=new JSDOM(html);try{const d=dom.window.document;dom.window.matchMedia=()=>({matches:true,addEventListener(){},removeEventListener(){}});dom.window.requestAnimationFrame=fn=>fn();const button=d.querySelector('[data-desktop-tree-toggle]'),nav=d.querySelector('[data-sync-sidebar]');assert.ok(button&&nav);const current=nav.querySelector('[aria-current="page"]');const clean=installDesktopTreeToggle(d);assert.ok(clean,'compiled sidebar must resolve');const panel=d.getElementById(button.getAttribute('aria-controls'));assert.ok(panel?.contains(nav));assert.ok(!panel.contains(button));button.click();assert.ok(d.documentElement.hasAttribute('data-desktop-tree-hidden'));button.click();assert.ok(!d.documentElement.hasAttribute('data-desktop-tree-hidden'));assert.equal(nav.querySelector('[aria-current="page"]'),current);clean();}finally{dom.window.close();}
});


test('SEM-REVIEW-EMPTY-01 compiled review safely handles an exhausted catalog',async()=>{
 const {reviewSources}=await import('../scripts/semantic-review-sources.mjs');
 const sources=await reviewSources(process.cwd());
 const page=parse(readFileSync(new URL('../dist/sem-review/index.html',import.meta.url),'utf8'));
 if(sources.length===0){
  assert.match(page.querySelector('main [role="status"]').text,/No hay artículos sin elaboración elegibles/);
  for(const selector of ['[data-sem-lab]','[data-review-source]','[data-lab-pmd]','[data-lab-copy]'])assert.equal(page.querySelector(selector),null,selector);
 }else{
  assert.ok(page.querySelector('[data-sem-lab]'));
  assert.equal(page.querySelectorAll('[data-review-source] option').length,sources.length);
 }
});
