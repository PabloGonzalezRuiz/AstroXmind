import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('SEM-STORAGE-01.6 one PAT persistence authority and external draft preservation',()=>{
 const pat=readFileSync('src/lib/wiki-editor-pat.mjs','utf8'),editor=readFileSync('src/lib/semantic-editor.mjs','utf8');
 assert.ok(pat.includes('expectedHead:semanticHead'));
 assert.ok(pat.includes('snapshot!==baseline'));
 assert.ok(pat.includes('files:{...files,[path]:markdown}'));
 assert.ok(pat.includes("if(external(draft)||external(baseline))throw Error"));
 assert.ok(editor.includes('await root.semanticSaveExternal'));
 assert.ok(editor.includes('referenceMarker(t.item.key)'));
 assert.ok(editor.includes('root.semanticReadExternal?.()'));
 assert.ok(pat.includes("request(contents, 'PUT'"));
});
