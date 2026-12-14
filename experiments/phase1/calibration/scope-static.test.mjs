import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {staticFixture} from './scope-fixtures.mjs';
const cases=JSON.parse(readFileSync(new URL('scope-cases.json',import.meta.url)));
for(const c of cases)test(c.id+' '+c.topic,()=>{
 const p=staticFixture(c,'positive'),n=staticFixture(c,'negative');
 assert.equal(p.literal,true);assert.equal(n.literal,true);
 assert.ok(p.checks.every(Boolean));
 if(p.checks.length)assert.ok(n.checks.includes(false),'mutation must fail at least one witness');
 else assert.ok(c.manual,'manual-only mutation must be declared');
});
