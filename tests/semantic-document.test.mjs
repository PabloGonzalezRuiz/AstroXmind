import test from 'node:test';
import assert from 'node:assert/strict';
import {cleanLaw,splitLaw} from '../src/lib/semantic-document.mjs';
import {constitutionPilot} from '../scripts/semantic-document-sources.mjs';
test('clean only transport whitespace',()=>assert.equal(cleanLaw('\uFEFFArtículo 1\r\n\r\nA,  B.\r\n'),'Artículo 1\n\nA,  B.'));
test('exact reconstruction and internal references',()=>{
 const input='Artículo 1\n\nSegún el artículo 2.\n\nArtículo 2.\n\nTexto.';
 const p=splitLaw(input);assert.ok(p.ok);assert.equal(p.articles.length,2);assert.equal(p.articles.map(a=>a.raw).join(''),input);
});
test('abstain on uncertain headers, gaps, duplicates, empty bodies',()=>{
 for(const s of ['Preámbulo\nArtículo 1\nA','Artículo 1\nA\nArtículo 3\nB','Artículo 1\nA\nArtículo 1\nB','Artículo 1\nArtículo 2\nB','Artículo 1\nA\nArtículo 2. Título\nB'])assert.equal(splitLaw(s).ok,false,s);
});
test('abstain on abbreviated headings without rejecting references in prose', () => {
 for (const heading of ['Art. 2', 'Art.\t2', 'Art.2', 'ART. 2']) {
  const result = splitLaw('Artículo 1\nA\n' + heading + '\nB');
  assert.equal(result.ok, false, heading);
  assert.equal(result.reason, 'Posible cabecera no reconocida', heading);
 }
 const result = splitLaw('Artículo 1\nSegún el Art. 2.\nArtículo 2\nB');
 assert.equal(result.ok, true);
 assert.equal(result.articles[0].body, 'Según el Art. 2.');
});
test('constitution repository roundtrip',async()=>{
 const pilot=await constitutionPilot();const p=splitLaw(pilot.text);assert.ok(p.ok,p.reason);assert.equal(p.articles.length,169);
 assert.deepEqual(p.articles.map(a=>[a.number,a.body]),pilot.articles.map(a=>[a.number,a.body]));
 console.log('SEM-DOC-PILOT '+JSON.stringify({articles:p.articles.length,exact:true}));
});
