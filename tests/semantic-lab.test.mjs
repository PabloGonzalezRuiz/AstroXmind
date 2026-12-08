import test from 'node:test';
import assert from 'node:assert/strict';
import {renderLab} from '../src/lib/semantic-lab.mjs';
test('SEM-LAB-01 actual TreeTable distinguishes original/editorial numbering and literal',()=>{
 const source='1. El Rey es el Jefe del Estado, símbolo de su unidad y permanencia.';
 const pmd='- 1\\. El Rey [numberingOrigin=original; numbering=none]\n  - es el [numbering=none]\n    - Jefe del Estado, [numbering=none]\n    - símbolo de su [numbering=none]\n      - unidad y [numbering=arabic; numberingOrigin=editorial]\n      - permanencia. [numbering=arabic; numberingOrigin=editorial]';
 const r=renderLab(pmd,source);
 assert.ok(r.faithful);assert.match(r.html,/data-tree-number-origin="original"/);assert.match(r.html,/data-tree-number-origin="editorial"/);
 assert.equal(renderLab(pmd,source+' Otro texto.').faithful,false);
});
