import test from 'node:test';
import assert from 'node:assert/strict';
import {buildBatches} from './calibration-packets.mjs';
test('two batches contain exactly twenty separate items with unique opaque codes',()=>{
 const {batches,key}=buildBatches();assert.equal(batches.length,2);assert.equal(key.length,40);assert.equal(new Set(key.map(k=>k.code)).size,40);
 for(const b of batches){const rows=key.filter(k=>k.reviewer===b.reviewer);assert.equal(rows.length,20);assert.equal(new Set(rows.map(k=>k.case+':'+k.variant)).size,20);for(const k of rows)assert.ok(b.packet.includes('Código: '+k.code));for(const k of key.filter(k=>k.reviewer!==b.reviewer))assert.ok(!b.packet.includes(k.code));assert.equal((b.packet.match(/Código: CAL-/g)||[]).length,20);assert.ok(!b.packet.includes('sourceHash')&&!b.packet.includes('proposalHash')&&!b.packet.includes('OPERATOR-KEY'));}
});
