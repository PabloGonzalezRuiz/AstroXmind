import assert from 'node:assert/strict';
import test from 'node:test';
import {renderLab,semanticLabRows} from '../src/lib/semantic-lab.mjs';
import {inspectProposal} from '../src/lib/semantic-batch-review.mjs';
import {treeReadingSegments} from '../examples/astro-component-lab/src/components/tree-table-model.ts';
export const pilot = {
  "profile": "compact-didactic",
  "version": "0.1",
  "title": "Tipos de ARN",
  "source": "ARN mensajero (ARNm). Su secuencia de nucleótidos es complementaria de un fragmento de una de las cadenas del ADN. Tiene la información necesaria para la síntesis de una proteína y traslada esa información a los ribosomas, para que se produzca dicho proceso, conocido como traducción.\nARN de transferencia (ARNt). Su función es transportar los aminoácidos a los ribosomas durante la síntesis de proteínas.\nARN ribosómico (ARNr). Forma parte de la estructura de los ribosomas.",
  "pmd": "- **Tipos de ARN** [role=descriptor; readable=false; numbering=none]\n  - ARN mensajero (ARNm). [numbering=none]\n    - **SECUENCIA** [role=descriptor; readable=false; numbering=none]\n      - Su secuencia de nucleótidos es complementaria de un fragmento de una de las cadenas del ADN. [numbering=none]\n    - **INFORMACIÓN** [role=descriptor; readable=false; numbering=none]\n      - Tiene la información necesaria para la síntesis de una proteína [numbering=none]\n    - **TRANSPORTE** [role=descriptor; readable=false; numbering=none]\n      - y traslada esa información a los ribosomas, para que se produzca dicho proceso, conocido como traducción. [numbering=none]\n  - ARN de transferencia (ARNt). [numbering=none]\n    - Su función es transportar los aminoácidos a los ribosomas durante la síntesis de proteínas. [numbering=none]\n  - ARN ribosómico (ARNr). [numbering=none]\n    - Forma parte de la estructura de los ribosomas. [numbering=none]"
};
test('didactic ARN: shared renderer and literal validator',async()=>{
 const result=await inspectProposal(pilot.source,pilot.pmd,{});
 assert.equal(result.structure,true);assert.equal(result.faithful,true);assert.equal(result.numbering,true);
 assert.equal(renderLab(pilot.pmd,pilot.source).faithful,true);
 const rows=semanticLabRows(pilot.pmd);
 assert.equal(rows.flat().filter(c=>c.role==='descriptor').length,4);
 assert.ok(rows.flat().filter(c=>c.role==='descriptor').every(c=>!c.readable));
 assert.equal(treeReadingSegments(rows).map(s=>s.text).join(' ').replace(/\\s+/g,' ').trim(),pilot.source.replace(/\\s+/g,' ').trim());
});
test('didactic mutation is rejected',async()=>{assert.equal((await inspectProposal(pilot.source,pilot.pmd.replace('aminoácidos','lípidos'),{})).faithful,false)});
