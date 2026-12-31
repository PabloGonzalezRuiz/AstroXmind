import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {buildPackage} from './pack.mjs';
test('reproducible package, exact hashes, separated source, no baseline answer',async()=>{
 const a=await buildPackage('art159'),b=await buildPackage('art159');assert.deepEqual(a,b);
 const h=JSON.parse(a['hashes.json']);assert.equal(h.documents.length,6);
 for(const [name,hash] of Object.entries(h.files))assert.equal(createHash('sha256').update(a[name]).digest('hex'),hash);
 const input=JSON.parse(a['input.json']),messages=JSON.parse(a['messages.json']);
 assert.equal(input.source,a['source.txt']);assert.equal(messages[0].role,'developer');assert.equal(messages[1].role,'user');
 assert.equal(messages[0].content,a['knowledge.md']);assert.ok(!a['knowledge.md'].includes(input.source));assert.ok(!a['knowledge.md'].includes('response.pmd'));assert.ok(!a['knowledge.md'].includes('El Tribunal Constitucional se compone'));
 assert.ok(messages[1].content.includes(input.source));await assert.rejects(buildPackage('unknown'));
});
