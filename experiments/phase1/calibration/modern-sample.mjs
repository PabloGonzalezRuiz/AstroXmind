import {semanticLabRows} from '../../../src/lib/semantic-lab.mjs';
import {generate,variant} from './modern.mjs';

export const sample=String.raw`- **Artículo 901 — Estación de luz** [role=heading; readable=true; numbering=none]
  - 1\.º [numberingOrigin=original; numbering=none]
    - **INVENTARIO<br />DE LUZ** [role=descriptor; readable=false; numbering=none]
    - El equipo<br />registrará [numbering=none]
      - la hora, [numbering=arabic; numberingOrigin=editorial]
      - el color y [numbering=arabic; numberingOrigin=editorial]
      - la intensidad. [numbering=arabic; numberingOrigin=editorial]
  - 1\.ª [numberingOrigin=original; numbering=none]
    - Señal azul. [numbering=none]
  - 12\.º [numberingOrigin=original; numbering=none]
    - Módulo de copia [numbering=none]
      - a) [numberingOrigin=original; numbering=none]
        - Luz roja, [numbering=none]
      - b) [numberingOrigin=original; numbering=none]
        - o verde. [numbering=none]
  - 12\.ª [numberingOrigin=original; numbering=none]
    - Fin de turno. [numbering=none]`;
export const destination='- **Artículo 902 — Destino** [role=heading; readable=true; numbering=none]\n  - Receptor [numbering=none]';

// Explicit synthetic K3 profile, never a default for imported documents.
export function k3(pmd){
 const rows=semanticLabRows(pmd).flat(),depth=new Map([['',-1]]);
 const numbered=c=>c.numberingOrigin==='original'||Boolean(c.numberLabel);
 return new Map(rows.map(c=>{
  const level=depth.get(c.parent)+1;
  depth.set(c.key,level);
  const align=numbered(c)?'center':rows.some(x=>x.parent===c.key&&numbered(x))?'right':'left';
  return [c.key,{'fo:font-family':'Roboto','fo:font-size':'18pt','fo:color':'#FFFFFF',
   'fo:font-weight':c.labelHtml.includes('<strong>')?'700':'400',
   'fo:text-align':align,'fo:vertical-align':'top','fill-pattern':'solid',
   'svg:fill':['#512039','#702642','#873353','#993D61','#AB496D'][level],
   'border-line-width':'1pt','border-line-color':'#C8C8C8','border-line-pattern':'solid'}];
 }));
}
export function batch(core){
 const base=generate(core,sample,'Estación de luz',k3(sample));
 const target=generate(core,destination,'Destino',k3(destination));
 return {A:base,D:variant(core,base,'D'),L:variant(core,base,'L'),
  DL:variant(core,base,'DL'),Destino:variant(core,target,'DL')};
}

import {treeReadingSegments} from '../../../examples/astro-component-lab/src/components/tree-table-model.ts';
// Filter separate original marker cells only. Never remove inline text.
export function speech(pmd){
 const rows=semanticLabRows(pmd);
 const excluded=new Set(rows.flat().filter(c=>c.numberingOrigin==='original'&&c.numberLabel&&!c.labelHtml).map(c=>c.key));
 return treeReadingSegments(rows).filter(s=>!excluded.has(s.key)).map(s=>s.text);
}
