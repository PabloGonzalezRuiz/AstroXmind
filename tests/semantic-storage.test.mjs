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

import {readFileSync} from 'node:fs';
import {referenceMarker,parseReference,resolveReference,resolvePrompt} from '../src/lib/semantic-storage.mjs';
test('SEM-STORAGE-01.2 Art69 short reference resolves exact external revision and catalog',async()=>{
 const key='constitucion-1978/articulo-069-estudio';
 const read=async p=>readFileSync(p,'utf8');
 const record=await resolveObject(key,read);
 const marker=referenceMarker(key);
 assert.equal(marker,'{/* ax-semantic:ref:constitucion-1978/articulo-069-estudio */}');
 const result=await resolveReference(marker+'\n\n'+record.body,read);
 assert.equal(result.record.id,'Constitucion1978.Articulo069:estudio');
 assert.equal(result.record.revision,1);
 assert.equal(result.record.sourceHash,'ff66a14220776f040b03443047bb3b5450a9a2323dc5531ae5b3d0bbb233d24d');
 assert.equal(result.record.bodyHash,'73bf0ad9e2284463cd3d9e09be725dafdf089143a00233b779072442f22742dc');
 assert.equal((await resolvePrompt(record,read)).path,'semantic/prompts/legislacion-treetable/v1.0.0.md');
 await assert.rejects(resolveReference(marker+'\n\n'+record.body+' cambio',read),/SEM_STALE/);
 assert.throws(()=>parseReference('ref:../private'),/SEM_INVALID/);
});
