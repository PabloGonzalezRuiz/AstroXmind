import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {vincularCandidatos} from '../src/lib/programa-candidatos.mjs';
test('DEV-02 exact bytes and synthetic programme compatibility',()=>{
 const raw=readFileSync(new URL('./fixtures/dev02-catalog.json',import.meta.url));
 assert.equal(createHash('sha256').update(raw).digest('hex'),'24e5f065108cb13793a0ae89d1a0f53adbebf9b6c36333a2243ef5ea9a3f626c');
 const d=JSON.parse(raw), topics=d.blocks.flatMap(b=>b.topics.map(t=>({...t,block:b.id})));
 assert.equal(topics.length,34);
 assert.equal(topics.reduce((n,t)=>n+t.references.length,0),59);
 const m={versions:[{id:'v'}],calls:[{versionId:'v',modalidad:'LIBRE',year:2026}],nodes:topics.map(t=>({id:t.id,versionId:'v',kind:'topic',evidence:[{fragmentId:t.id}]})),fragments:topics.map(t=>({id:t.id,versionId:'v',section:'Bloque '+t.block+' · Tema '+t.id.split('.')[1],text:t.title}))};
 const result=vincularCandidatos(m,'v',d);
 assert.equal(result.links.length,59);assert.deepEqual(result.unmatched,[]);assert.equal(result.confirmedCoverage,null);
 assert.ok(result.links.every(l=>l.status==='pending_review'));
});
