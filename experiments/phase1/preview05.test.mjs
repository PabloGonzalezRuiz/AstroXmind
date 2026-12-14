import {test} from 'node:test';
import assert from 'node:assert/strict';
import {compare05} from './preview05.mjs';
import {readFileSync} from 'node:fs';

const rules=readFileSync(new URL('../../docs/semantic-prompt-05.md',import.meta.url),'utf8');
const example=rules.split('```markdown\n')[1].split('\n```')[0];
const source='1. El depósito custodiará las llaves, los sellos o las etiquetas.';
const title='Custodia de objetos';
test('isolated 05 adapter separates title, exact and normalized reading',()=>{
  assert.deepEqual(compare05(example,title,source),{header:true,exact:true,normalized:true});
  assert.deepEqual(compare05(example,title,source.replace('El ','El  ')),{header:true,exact:false,normalized:true});
  assert.equal(compare05(example,title,source.replace(' o ',' y ')).normalized,false);
});
test('reject wrong identity, repeated theme, lowercase and multiple roots',()=>{
  assert.equal(compare05(example,'Otro',source).header,false);
  for(const pmd of [example.replace('OBJETOS','Objetos'),example+'\n- Otro',
    example+'\n  - **OBJETOS EN CUSTODIA** [role=descriptor; readable=false; numbering=none]'])
    assert.equal(compare05(pmd,title,source).header,false);
});
