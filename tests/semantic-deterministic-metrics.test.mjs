import test from 'node:test';
import assert from 'node:assert/strict';
import {generateDeterministic} from '../src/lib/semantic-deterministic.mjs';
import {compareSegments} from '../src/lib/semantic-deterministic-metrics.mjs';
import {inspectProposal} from '../src/lib/semantic-batch-review.mjs';
const source="1. El Congreso y el Senado, y, en su caso, ambas Cámaras conjuntamente, podrán nombrar Comisiones de investigación sobre cualquier asunto de interés público. Sus conclusiones no serán vinculantes para los Tribunales, ni afectarán a las resoluciones judiciales, sin perjuicio de que el resultado de la investigación sea comunicado al Ministerio Fiscal para el ejercicio, cuando proceda, de las acciones oportunas.\n\n2. Será obligatorio comparecer a requerimiento de las Cámaras. La ley regulará las sanciones que puedan imponerse por incumplimiento de esta obligación.",reference="- **Artículo 76** [role=heading; readable=true; numbering=none]\n  - **COMISIONES DE INVESTIGACIÓN** [role=descriptor; readable=false; numbering=none]\n- 1\\. [numberingOrigin=original; numbering=none]\n  - **NOMBRAMIENTO DE<br />COMISIONES DE INVESTIGACIÓN** [role=descriptor; readable=false; numbering=none]\n  - El [numbering=none]\n    - Congreso y [numbering=arabic; numberingOrigin=editorial]\n    - el Senado, y, [numbering=arabic; numberingOrigin=editorial]\n    - en su caso, ambas Cámaras conjuntamente, [numbering=arabic; numberingOrigin=editorial]\n  - podrán nombrar Comisiones de investigación<br />sobre cualquier asunto de interés público. [numbering=none]\n  - **CONCLUSIONES** [role=descriptor; readable=false; numbering=none]\n  - Sus conclusiones [numbering=none]\n    - no serán vinculantes para los Tribunales, ni [numbering=arabic; numberingOrigin=editorial]\n    - afectarán a las resoluciones judiciales, [numbering=arabic; numberingOrigin=editorial]\n  - **COMUNICACIÓN<br />AL MINISTERIO FISCAL** [role=descriptor; readable=false; numbering=none]\n  - sin perjuicio de que el resultado de la investigación<br />sea comunicado al Ministerio Fiscal [numbering=none]\n  - para el ejercicio, [numbering=none]\n  - cuando proceda, [numbering=none]\n  - de las acciones oportunas. [numbering=none]\n- 2\\. [numberingOrigin=original; numbering=none]\n  - **OBLIGACIÓN DE<br />COMPARECER** [role=descriptor; readable=false; numbering=none]\n  - Será obligatorio comparecer<br />a requerimiento de las Cámaras. [numbering=none]\n  - **SANCIONES POR<br />INCUMPLIMIENTO** [role=descriptor; readable=false; numbering=none]\n  - La ley regulará las sanciones<br />que puedan imponerse por incumplimiento<br />de esta obligación. [numbering=none]";
test('article 76 development reference: boundary and depth metrics',async()=>{
 const results=[];
 for(const revision of [1,2,3,4,5]){const p=generateDeterministic(source,'Artículo 76',{revision});const c=await inspectProposal(source,p.pmd,{title:'Artículo 76'});assert.ok(c.faithful&&c.structure&&c.numbering&&c.header);results.push(compareSegments(p.pmd,reference));}
 console.log('SEM-DET-ART76 '+JSON.stringify(results));
 assert.ok(results[2].boundaryRecall>=results[1].boundaryRecall);
});

test('V4 explicit parallel enumeration and abstention',async()=>{
 const source='La ley protege: la libertad, la igualdad, y la seguridad.';
 const p=generateDeterministic(source,'Artículo 999',{revision:4});
 assert.equal((p.pmd.match(/numberingOrigin=editorial/g)||[]).length,3);
 const c=await inspectProposal(source,p.pmd,{title:'Artículo 999'});
 assert.ok(c.faithful&&c.structure&&c.numbering&&c.header);
 const ambiguous=generateDeterministic('La ley dispone: cuando proceda, se resolverá, y se notificará.','Artículo 999',{revision:4});
 assert.ok(!ambiguous.pmd.includes('numberingOrigin=editorial'));
});

test('V5 repeated determiner coordination preserves conjunction and literal',async()=>{
 const source='Se reconoce el derecho a la libertad y la seguridad.';
 const p=generateDeterministic(source,'Artículo 999',{revision:5});
 assert.equal((p.pmd.match(/numberingOrigin=editorial/g)||[]).length,2);
 const c=await inspectProposal(source,p.pmd,{title:'Artículo 999'});
 assert.ok(c.faithful&&c.structure&&c.numbering&&c.header);
});
