import test from 'node:test';
import assert from 'node:assert/strict';
import {preflight} from '../scripts/dev-preflight.mjs';
const source='src/lib/example.mjs',evidence='docs/observability/evidence/example.json',regression='tests/example.test.mjs';
const good={files:[source],phases:['quality.gate'],codes:['OBS_GATE_REJECTED'],tests:[regression],inducedFailure:'Missing evidence fixture',sanitizedResult:'No sensitive information emitted',limitations:'Advisory analysis only'};
function fixture({covered=true,dirty=false,entry=good}={}){
 const files={[source]:'export const x=1;',[regression]:'// test'};
 if(covered)files[evidence]=JSON.stringify(entry);
 const git=args=>({'rev-parse HEAD':'a'.repeat(40),'rev-parse --abbrev-ref HEAD':'fix/demo','diff --name-only --no-renames -z HEAD^ HEAD --':Object.keys(files).join('\0')+'\0','status --porcelain=v1 -z':dirty?' M local.mjs\0':''})[args.join(' ')];
 const read=p=>{if(!Object.hasOwn(files,p)){const e=Error('missing');e.code='ENOENT';throw e;}return files[p];};
 return {git,read,exists:p=>Object.hasOwn(files,p),readBefore:()=>undefined};
}
test('DEV-PREFLIGHT-01 canonical gate reports missing evidence and candidates',()=>{
 const r=preflight(fixture({covered:false}));assert.equal(r.status,'blocked');assert.deepEqual(r.missingEvidence,[source]);assert.deepEqual(r.candidateTests,[regression]);
});
test('DEV-PREFLIGHT-01 valid evidence is advisory only and dirty tree is inconclusive',()=>{
 const r=preflight(fixture());assert.equal(r.status,'advisory-ok');assert.deepEqual(r.gateTests,[regression]);assert.match(r.requiredNext,/Run OBS-GATE/);assert.equal(preflight(fixture({dirty:true})).status,'inconclusive');
});
test('DEV-PREFLIGHT-01 invalid evidence is not silently accepted',()=>{
 const r=preflight(fixture({entry:{...good,codes:['UNKNOWN']}}));assert.equal(r.status,'blocked');assert.ok(r.errors.some(e=>e.includes('Contrato')));
});
