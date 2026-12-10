import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {semanticBody,assertSemanticRecords,reviseSemanticPmd} from '../src/lib/semantic-core.mjs';
import {renderLab} from '../src/lib/semantic-lab.mjs';
test('SEM-PERSIST-01 original Markdown independent and faithful Art69',async()=>{
const doc=readFileSync('src/content/docs/fuentes/legislacion/000_constitucion-1978/0820-articulo-069.mdx','utf8');
const original=doc.split('## Texto legal consolidado (BOE)\n\n')[1].split('\n\n## Notas de consolidación BOE')[0];
const part=doc.match(/<TreeTable[^>]*>\n([\s\S]*?)\n<\/TreeTable>/)[1];
const {record,body}=semanticBody(part);assert.equal(record.source,original);assert.equal(record.body,body);assert.ok(renderLab(body,original).faithful);await assertSemanticRecords(doc);assert.equal((await reviseSemanticPmd(record,body)).source,original);assert.ok(doc.includes('BOE-A-2026-10881'));
});

import {JSDOM} from 'jsdom';
import {installSemanticEditor} from '../src/lib/semantic-editor.mjs';
test('SEM-VIS-02 exclusive workspace and discard guard',()=>{
 const doc=readFileSync('src/content/docs/fuentes/legislacion/000_constitucion-1978/0820-articulo-069.mdx','utf8');
 const dom=new JSDOM('<div data-root><dialog data-editor-workspace><textarea></textarea><div data-preview></div><button data-semantic-open></button><section data-semantic-panel hidden><span data-semantic-status></span><span data-semantic-revision></span><select data-semantic-review></select><pre data-semantic-comparison></pre><div data-semantic-lab><textarea data-semantic-original></textarea><textarea data-semantic-pmd></textarea><div data-semantic-live></div><p data-semantic-fidelity></p></div><button data-semantic-close></button><button data-semantic-apply></button><button data-semantic-copy></button><button data-semantic-save-pmd></button><button data-semantic-generate></button><button data-semantic-mark></button><button data-semantic-restore></button></section></dialog></div>');
 try{const w=dom.window,r=w.document.querySelector('[data-root]'),input=r.querySelector('textarea'),workspace=r.querySelector('dialog');r.dataset.sourcePath='src/content/docs/fuentes/legislacion/000_constitucion-1978/0820-articulo-069.mdx';input.value=doc;input.setSelectionRange(doc.indexOf('<TreeTable')+10,doc.indexOf('<TreeTable')+10);installSemanticEditor(r,input,r.querySelector('[data-preview]'),{apply(){throw Error('unexpected write');}});r.querySelector('[data-semantic-open]').click();assert.ok(workspace.hasAttribute('data-semantic-active'));const pmd=r.querySelector('[data-semantic-pmd]');assert.ok(pmd.value.includes('El Senado'));pmd.value+='\n';w.confirm=()=>false;r.querySelector('[data-semantic-close]').click();assert.ok(workspace.hasAttribute('data-semantic-active'));assert.equal(r.semanticCanClose(),false);w.confirm=()=>true;r.querySelector('[data-semantic-close]').click();assert.ok(!workspace.hasAttribute('data-semantic-active'));assert.equal(input.value,doc);}finally{dom.window.close();}
});


import {mirrorArticle,transitionMirror,assertMirrorTransition} from '../src/lib/leg-approval.mjs';

// The approval and editor scenarios always start from the pre-approval revision.
const pendingArt76 = readFileSync(new URL('./fixtures/art76-pending.mdx', import.meta.url), 'utf8');
test('LEG-APPROVAL-01 Art76 approval preserves legal text, PMD and identity',async()=>{
 const path='src/content/docs/fuentes/legislacion/000_constitucion-1978/0890-articulo-076.mdx';
 const id='Constitucion1978.TituloIII.CapituloI.Articulo076';
 const source=pendingArt76,a=mirrorArticle(source,path,id);
 assert.ok(a);
 const next=await transitionMirror(source,{path,id,state:'validated',expectedSource:source,date:'2026-12-09T00:00:00Z'});
 const b=mirrorArticle(next,path,id);
 assert.equal(b.legal,a.legal);assert.equal(b.item.body,a.item.body);assert.equal(b.color,'🟢');
 assert.equal(b.item.record.approval.sourceHash,b.item.record.sourceHash);
 assert.equal(b.item.record.approval.date,'2026-12-09T00:00:00Z');
 assert.equal(b.item.record.agent,'LEG-MIRROR');
 await assertMirrorTransition(next,source,path,id);
 await assert.rejects(transitionMirror(source,{path,id,state:'validated',expectedSource:source+'x'}),/SEM_STALE/);
 await assert.rejects(assertMirrorTransition(next.replace('El Congreso y el Senado','El Congreso o el Senado'),source,path,id));
 await assert.rejects(assertMirrorTransition(next.replace('title: "🟢','title: "🟡'),source,path,id));
 await assert.rejects(transitionMirror(next,{path,id,state:'rejected',expectedSource:next}),/SEM_PROTECTED/);
 await assert.rejects(assertMirrorTransition(source,next,path,id),/SEM_PROTECTED/);
 const rejected=await transitionMirror(source,{path,id,state:'rejected',expectedSource:source});
 assert.equal(mirrorArticle(rejected,path,id).color,'🔴');
 await assertMirrorTransition(rejected,source,path,id);
 await assert.rejects(assertMirrorTransition(source.replace('title: "🟡','title: "🟢'),source,path,id));
});

test('LEG-APPROVAL-01 does not save from the published table without a current GitHub revision', async t => {
  const path = 'src/content/docs/fuentes/legislacion/000_constitucion-1978/0890-articulo-076.mdx';
  const id = 'Constitucion1978.TituloIII.CapituloI.Articulo076';
  const source = pendingArt76;
  const scenarios = [
    { name: 'GitHub disconnected', opened: false, disabled: true, remote: source, message: /Conecta GitHub/ },
    { name: 'published revision is stale', opened: true, disabled: false, remote: source + '\n', message: /SEM_STALE/ },
  ];

  for (const scenario of scenarios) {
    await t.test(scenario.name, async () => {
      const dom = new JSDOM(`
        <eco-markdown-reader><div class="sl-markdown-content">
          <astro-xmind-tree-table><div class="tree-table-frame"></div></astro-xmind-tree-table>
        </div></eco-markdown-reader>
        <div data-root>
          <textarea></textarea><div data-preview></div><button data-pat-save></button>
          <section data-semantic-panel><span data-semantic-status></span>
            <textarea data-semantic-pmd></textarea>
            <button data-semantic-save-pmd></button><button data-semantic-close></button>
            <button data-semantic-apply></button><button data-semantic-copy></button>
            <button data-semantic-generate></button><button data-semantic-mark></button>
            <button data-semantic-restore></button>
          </section>
        </div>`);
      try {
        const { window } = dom;
        const root = window.document.querySelector('[data-root]');
        const input = root.querySelector('textarea');
        const save = root.querySelector('[data-pat-save]');
        root.dataset.sourcePath = path;
        root.dataset.documentId = id;
        input.defaultValue = source;
        save.disabled = scenario.disabled;
        let writes = 0;
        let edits = 0;
        let opens = 0;
        save.addEventListener('click', () => { writes++; });
        window.confirm = () => true;
        root.semanticOpenEditor = async () => {
          opens++;
          input.value = scenario.remote;
          return scenario.opened;
        };
        installSemanticEditor(root, input, root.querySelector('[data-preview]'), {
          apply() { edits++; return true; },
        });

        const button = window.document.querySelector('[data-leg-approval="validated"]');
        assert.ok(button);
        button.click();
        await new Promise(resolve => setImmediate(resolve));

        assert.equal(opens, 1);
        assert.equal(edits, 0);
        assert.equal(writes, 0);
        assert.equal(input.value, scenario.remote);
        assert.match(root.querySelector('[data-semantic-status]').textContent, scenario.message);
        assert.equal(button.disabled, false);
      } finally {
        dom.window.close();
      }
    });
  }
});


import {canonicalSource,assertCanonicalSources} from '../scripts/semantic-canonical-source.mjs';
test('SEM-SOURCE-01 Art76 canonical source, mirror and approval share a hash',async()=>{
 const path='src/content/docs/fuentes/legislacion/000_constitucion-1978/0890-articulo-076.mdx',id='Constitucion1978.TituloIII.CapituloI.Articulo076';
 const page=readFileSync(path,'utf8');
 const source=await canonicalSource(process.cwd(),id,path,page);
 assert.equal(source.source,mirrorArticle(page,path,id).text);
 assert.equal(source.sourceHash,'918271893452a69ab5bd8e70ab44cc9bf098b9570e3495fbf07e9aa15617fcad');
 await assertCanonicalSources(process.cwd());
 await assert.rejects(canonicalSource(process.cwd(),id,path,page.replace('El Congreso y el Senado','El Congreso o el Senado')),/SEM_SOURCE_MISMATCH/);
 await assert.rejects(canonicalSource(process.cwd(),id,path,page.replace('order: 890','order: 891')),/SEM_SOURCE_IDENTITY/);
 const record=mirrorArticle(page,path,id).item.record;
 assert.equal(record.review,'validated');
 assert.equal(record.sourceHash,source.sourceHash);
 assert.equal(record.approval.sourceHash,source.sourceHash);
 await assertSemanticRecords(page);
});

import {canonicalArticleSource,constitutionDir,constitutionPilot} from '../scripts/semantic-document-sources.mjs';
test('document reader preserves the approved Art76 and checks its canonical identity', async () => {
 const path = constitutionDir + '/0890-articulo-076.mdx';
 const page = readFileSync(path, 'utf8');
 const id = 'Constitucion1978.TituloIII.CapituloI.Articulo076';
 const approved = mirrorArticle(page, path, id);
 assert.equal(approved.state, 'validated');

 const {articles} = await constitutionPilot();
 assert.deepEqual(articles.map(article => article.number), Array.from({length:169}, (_, index) => index + 1));
 const article = articles.find(item => item.number === 76);
 assert.equal(article.body, approved.text);
 assert.equal(article.canonical.sourceHash, approved.item.record.approval.sourceHash);
 assert.equal(article.body, readFileSync(article.canonical.path, 'utf8'));

 const changedLiteral = page.replace('El Congreso y el Senado', 'El Congreso o el Senado');
 const changedId = page.replace('  id: ' + id, '  id: ' + id.replace('076', '075'));
 await assert.rejects(canonicalArticleSource(process.cwd(), path, changedLiteral), /SEM_SOURCE_MISMATCH/);
 await assert.rejects(canonicalArticleSource(process.cwd(), path, changedId), /SEM_SOURCE_IDENTITY/);
});
