import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync,readdirSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {parse} from 'node-html-parser';
import {navigationBuild} from './navigation-build-helper.mjs';
import {contentFixture} from './navigation-content-fixture.mjs';
import {gitSha,revision,tree} from './navigation-git-helper.mjs';
import {tt05CoreAsset} from '../src/lib/tt05-core-pin.mjs';
import {isDocumentPath,splitDocumentSource} from '../src/lib/navigation/document-source.mjs';
import {parseNavigationLedger,serializeNavigationLedger} from '../src/lib/navigation/identity.mjs';
import {readContentBlocks,renderContentBlocks} from '../src/lib/navigation/document-blocks.mjs';
import {exportContentXmind,planContentXmindImport} from '../src/lib/navigation/xmind-content.mjs';

// Real isolated Astro build; only synthetic files and ledger in the temp
// directory change. Existing study/official/Aurora bytes are never edited.
test('rendered heterogeneous branch: actual edited ZIP, isolated document writes and opt-in wiki build',async t=>{
 const core=await import(new URL('../public/'+tt05CoreAsset,import.meta.url));
 const {fixture,build}=navigationBuild(t),prefix='src/content/docs/pruebas-intercambio-v2/';
 const documents=[];
 for(const suffix of readdirSync(join(fixture,'src/content/docs'),{recursive:true})){
  const path='src/content/docs/'+suffix;
  if(!isDocumentPath(path))continue;
  const source=readFileSync(join(fixture,path),'utf8');documents.push({path,source,sha:gitSha(source)});
 }
 const ledgerPath=join(fixture,'navigation-ids.json'),issued=parseNavigationLedger(readFileSync(ledgerPath,'utf8'));
 for(const d of contentFixture().documents){
  const {data,header,body}=splitDocumentSource(d.source),id=data.navigation.id;
  assert.ok(!issued.includes(id));issued.push(id);
  const path=prefix+d.path.split('/').at(-1).toLowerCase(),blocks=readContentBlocks(body,d.path,id);
  const source=(id==='Root'?header.replace('parent: null','parent: doc-000001'):header)+(blocks.some(b=>b.kind==='opaque')?body:renderContentBlocks(blocks,path));
  documents.push({path,source,sha:gitSha(source)});mkdirSync(dirname(join(fixture,path)),{recursive:true});writeFileSync(join(fixture,path),source);
 }
 const ledgerSource=serializeNavigationLedger(issued);
 writeFileSync(ledgerPath,ledgerSource);
 const snapshot={revision,tree,documents,ledgerSource,ledgerSha:gitSha(ledgerSource)};
 const {bytes}=await exportContentXmind(core,snapshot,'Root'),doc=core.readNativeXMind(bytes),root=doc.sheets[0].raw.rootTopic;
 const [a,b,c,rootBlock]=root.children.attached;
 a.children.attached[0].children.attached[0].title='│ Texto revisado [enlace](doc:B#ref-raiz).';
 b.children.attached[1].title='Bloque: treetable';
 c.children.attached[0].children.attached[1].children.attached[1].title='Celda 2: dato nuevo';
 root.children.attached=[c,a,b,rootBlock];
 const updated=core.zipSync(Object.fromEntries(doc.entries.map(e=>[e.name,e.name==='content.json'?core.strToU8(JSON.stringify(doc.content)):e.readBytes()])));
 const {plan}=await planContentXmindImport(core,updated,snapshot,'Root');
 assert.equal(plan.files.length,3);
 for(const f of plan.files){assert.ok(f.path.startsWith(prefix));writeFileSync(join(fixture,f.path),f.markdown);}
 build({PUBLIC_AX_NAV_EXPERIMENT:'1'});
 const index=JSON.parse(readFileSync(join(fixture,'dist/navigation.json'),'utf8'));
 assert.deepEqual(index.nodes.Root.children,['C','A','B']);
 const page=id=>parse(readFileSync(join(fixture,'dist/pruebas-intercambio-v2',id,'index.html'),'utf8'));
 assert.match(page('a').text,/Texto revisado/);
 assert.equal(page('b').querySelectorAll('[data-tree-key]').length>=2,true);
 assert.match(page('c').querySelector('[data-eco-representation=matrix]').text,/dato nuevo/);
 assert.ok(page('a').querySelector('[data-branch-id="A"] [data-nav-xmind-experiment]'));
 assert.ok(page('a').querySelector('[data-doc-import]'));
 const references=JSON.parse(readFileSync(join(fixture,'dist/references.json'),'utf8')).references;
 assert.ok(references.some(r=>r.target==='B'&&r.fragment==='ref-raiz'));
});
