import test from 'node:test';
import assert from 'node:assert/strict';
import {snapshot,recordDecision} from './review.mjs';

const item={id:'synthetic',revision:2,agent:'manual-test',version:'05-E1',source:'Dos objetos.',pmd:'- Dos objetos.'};
const reviewed=snapshot(item);
const decide=(current,history=[],proof=reviewed)=>recordDecision(history,proof,current,'test','validated');
test('individual decision preserves prior rejection and prevents replay',()=>{
  const past={...item,revision:1};
  const history=recordDecision([],snapshot(past),past,'test','rejected');
  const next=decide(item,history);
  assert.equal(history.length,1);
  assert.equal(next[0].decision,'rejected');
  assert.equal(next[1].decision,'validated');
  assert.throws(()=>decide(item,next),/Already/);
  assert.throws(()=>decide(past,next,snapshot(past)),/superseded/);
});
for(const key of Object.keys(item)){
  test('changed or missing '+key,()=>{
    assert.throws(()=>decide({...item,[key]:key==='revision'?3:item[key]+' '}),/Stale/);
    assert.throws(()=>decide({...item,[key]:undefined}));
  });
}
test('incomplete evidence, missing reviewer and batch fail closed',()=>{
  for(const key of Object.keys(reviewed))assert.throws(()=>decide(item,[],{...reviewed,[key]:undefined}));
  assert.throws(()=>recordDecision([],reviewed,item,'','validated'));
  assert.throws(()=>decide([item]));
});
