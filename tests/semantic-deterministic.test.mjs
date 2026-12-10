import test from 'node:test';
import assert from 'node:assert/strict';
import {generateDeterministic} from '../src/lib/semantic-deterministic.mjs';
import {inspectProposal} from '../src/lib/semantic-batch-review.mjs';
test('deterministic draft preserves literal and original numbering',async()=>{
 const source='1. El Estado protege la libertad; garantiza la igualdad.\n\n2. La ley dispone lo necesario.';
 const a=generateDeterministic(source,'Artículo 999');
 assert.deepEqual(a,generateDeterministic(source,'Artículo 999'));
 const c=await inspectProposal(source,a.pmd,{title:'Artículo 999'});
 for(const key of ['faithful','structure','numbering','header'])assert.equal(c[key],true,key);
 assert.ok(a.pmd.includes('PENDIENTE DE DESCRIPCIÓN'));
 assert.ok(a.pmd.split('\n').length>generateDeterministic(source,'Artículo 999',{revision:1}).pmd.split('\n').length);
});
