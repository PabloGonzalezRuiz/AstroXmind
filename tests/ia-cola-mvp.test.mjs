import test from 'node:test';
import assert from 'node:assert/strict';
import {nuevaColaIA,claveIA,reservarIA,liquidarIA,marcarInciertoIA,cancelarReservaIA,exigirProveedorIA} from '../src/lib/ia-cola-mvp.mjs';
const key=claveIA(['source','prompt','version','model','config']);
test('provider disabled and stale revisions rejected',()=>{const s=nuevaColaIA();assert.equal(s.enabled,false);assert.throws(exigirProveedorIA);assert.throws(()=>reservarIA(s,1,{id:'a',key,cost:1}));});
test('pilot budget persists across serialization and uncertain reservation',()=>{let s=reservarIA(nuevaColaIA(),0,{id:'a',key,cost:90000,pilot:true}).state;s=marcarInciertoIA(s,1,'a');s=JSON.parse(JSON.stringify(s));assert.throws(()=>reservarIA(s,2,{id:'b',key:'other',cost:10001,pilot:true}));assert.throws(()=>cancelarReservaIA(s,2,'a'));});
test('validated cache avoids another reservation',()=>{let s=reservarIA(nuevaColaIA(),0,{id:'a',key,cost:1000}).state;s=liquidarIA(s,1,'a',{actual:500,result:{ok:true},validate:r=>r.ok});const c=reservarIA(s,2,{id:'b',key,cost:1000});assert.deepEqual(c.cached,{ok:true});assert.equal(c.state.spent,500);});
test('global budget and overrun recorded',()=>{let s=reservarIA(nuevaColaIA(),0,{id:'a',key,cost:2500000}).state;assert.throws(()=>reservarIA(s,1,{id:'b',key:'other',cost:1}));s=liquidarIA(s,1,'a',{actual:2500001,result:{},validate:()=>true});assert.equal(s.jobs.a.status,'overrun');assert.equal(s.spent,2500001);assert.equal(s.enabled,false);assert.deepEqual(s.cache,{});});
