import test from 'node:test';
import assert from 'node:assert/strict';
import {propose} from '../src/lib/semantic-core.mjs';
import {objectPaths,objectFiles,resolveObject,promptPath} from '../src/lib/semantic-storage.mjs';
test('SEM-STORAGE-01 external object integrity and safe paths',async()=>{
 const {record}=await propose({source:'El Senado.',id:'CE69:study'});
 const key='constitucion-1978/articulo-069-estudio';
 const files=await objectFiles(key,record);
 const p=objectPaths(key);
 assert.equal(JSON.parse(files[p.metadata]).source,undefined);
 assert.equal((await resolveObject(key,async p=>files[p])).source,record.source);
 await assert.rejects(resolveObject(key,async p=>p.endsWith('.pmd')?'alterado':files[p]),/SEM_STALE/);
 assert.throws(()=>objectPaths('../private'),/SEM_INVALID/);
 assert.equal(promptPath('legislacion-treetable','1.0.0'),'semantic/prompts/legislacion-treetable/v1.0.0.md');
});
