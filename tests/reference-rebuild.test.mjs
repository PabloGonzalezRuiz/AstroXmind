import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,renameSync} from 'node:fs';
import {join} from 'node:path';
import {navigationBuild} from './navigation-build-helper.mjs';

// Separate integration command: two genuine Astro builds with a persistent Content Layer cache.
test('renaming only the destination file updates cached references after rebuilding',t=>{
  const {fixture,build}=navigationBuild(t);
  build();
  const references=()=>JSON.parse(readFileSync(join(fixture,'dist/references.json'),'utf8')).references.filter(ref=>ref.target==='doc-000007');
  const initial=references();
  assert.ok(initial.length>0);
  assert.ok(initial.every(ref=>ref.href.includes('/articulo-2/')));
  renameSync(join(fixture,'src/content/docs/pruebas-jerarquia/articulo-2.md'),join(fixture,'src/content/docs/pruebas-jerarquia/desarrollo-renombrado.md'));
  build();
  const updated=references();
  assert.equal(updated.length,initial.length);
  assert.ok(updated.every(ref=>ref.href.includes('/desarrollo-renombrado/')));
  const index=JSON.parse(readFileSync(join(fixture,'dist/navigation.json'),'utf8'));
  assert.equal(index.nodes['doc-000007'].parent,'doc-000006');
  assert.equal(index.nodes['doc-000007'].url,'/AstroXmind/pruebas-jerarquia/desarrollo-renombrado/');
});
