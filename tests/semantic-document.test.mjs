import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {mirrorArticle} from '../src/lib/leg-approval.mjs';
import {cleanLaw,splitLaw} from '../src/lib/semantic-document.mjs';
import {canonicalArticleSource,constitutionDir,constitutionPilot} from '../scripts/semantic-document-sources.mjs';
test('clean only transport whitespace',()=>assert.equal(cleanLaw('\uFEFFArtículo 1\r\n\r\nA,  B.\r\n'),'Artículo 1\n\nA,  B.'));
test('exact reconstruction and internal references',()=>{
 const input='Artículo 1\n\nSegún el artículo 2.\n\nArtículo 2.\n\nTexto.';
 const p=splitLaw(input);assert.ok(p.ok);assert.equal(p.articles.length,2);assert.equal(p.articles.map(a=>a.raw).join(''),input);
});
test('abstain on uncertain headers, gaps, duplicates, empty bodies',()=>{
 for(const s of ['Preámbulo\nArtículo 1\nA','Artículo 1\nA\nArtículo 3\nB','Artículo 1\nA\nArtículo 1\nB','Artículo 1\nArtículo 2\nB','Artículo 1\nA\nArtículo 2. Título\nB'])assert.equal(splitLaw(s).ok,false,s);
});
test('constitution repository roundtrip',async()=>{
 const pilot=await constitutionPilot();const p=splitLaw(pilot.text);assert.ok(p.ok,p.reason);assert.equal(p.articles.length,169);
 assert.deepEqual(p.articles.map(a=>[a.number,a.body]),pilot.articles.map(a=>[a.number,a.body]));
 console.log('SEM-DOC-PILOT '+JSON.stringify({articles:p.articles.length,exact:true}));
});

test('constitution reader uses the canonical source of the approved Article 76', async () => {
 const path = constitutionDir + '/0890-articulo-076.mdx';
 const page = readFileSync(path, 'utf8');
 const approved = mirrorArticle(page, path, 'Constitucion1978.TituloIII.CapituloI.Articulo076');
 assert.equal(approved.state, 'validated');

 const {articles} = await constitutionPilot();
 const article = articles.find(item => item.number === 76);
 assert.equal(article.body, approved.text);
 assert.equal(article.canonical.sourceHash, approved.item.record.approval.sourceHash);
 assert.equal(article.body, readFileSync(article.canonical.path, 'utf8'));

 const changed = page.replace('El Congreso y el Senado', 'El Congreso o el Senado');
 await assert.rejects(canonicalArticleSource(process.cwd(), path, changed), /SEM_SOURCE_MISMATCH/);
});
