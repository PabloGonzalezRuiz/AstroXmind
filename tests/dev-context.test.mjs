import test from 'node:test';
import assert from 'node:assert/strict';
import {collectContext} from '../scripts/dev-context.mjs';
const sha='a'.repeat(40);
function fixture(checkpointSha=sha){
 const git=args=>({'rev-parse HEAD':sha,'rev-parse --abbrev-ref HEAD':'fix/demo','diff --name-only --no-renames -z HEAD^ HEAD --':'src/lib/a.mjs\0tests/a.test.mjs\0docs/observability/evidence/a.json\0','status --porcelain=v1 -z':''})[args.join(' ')];
 const read=p=>JSON.stringify(p.endsWith('dev-checkpoint.json')?{sha:checkpointSha,objective:'demo',next:'validate',results:[{test:'a',status:'success'}]}:{tests:['tests/b.test.mjs']});
 return {git,read};
}
test('DEV-CONTEXT-01 compact deterministic snapshot includes changed files and evidence tests',()=>{
 const c=collectContext(fixture());assert.equal(c.sha,sha);assert.equal(c.branch,'fix/demo');assert.deepEqual(c.tests,['tests/a.test.mjs','tests/b.test.mjs']);assert.equal(c.next,'validate');assert.equal(c.results.length,1);assert.equal(c.dirty,false);
});
test('DEV-CONTEXT-01 stale results are not attributed to current revision',()=>{
 const c=collectContext(fixture('b'.repeat(40)));assert.equal(c.checkpointState,'stale');assert.deepEqual(c.results,[]);assert.throws(()=>collectContext({...fixture(),base:'--help'}),/Invalid base/);
});
