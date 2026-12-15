## Actualización WORK-FASE-01D · 15-12-2026

Base 887ef77d89eb6a72c7445cb05b4bdb681b4e8684. Corregido únicamente el filtro de etiquetas originales en src/lib/semantic-lab-xmind.mjs. Admite enteros positivos sin ceros iniciales seguidos de punto y º o ª. Se conservan las formas anteriores y se rechazan texto añadido, signo de grado y formas incompletas. La prueba añadida en tests/semantic-lab.test.mjs falla antes del cambio y pasa después (7 positivos y 9 negativos). Suite local 20/20 sobre artefacto con archivos de rama superpuestos.

La CI de a4bb01a detectó cuatro expectativas históricas de rechazo en native-contract.test.mjs. Se comprueba ahora el contenido exportado conservando el rechazo del creador experimental antiguo. Se alineó el filtro con structuralMarker para excluir 0.º y 01.º sin cambiar el contrato.

Prueba nativa local con el artefacto descrito abajo, cambiando el módulo del exportador. Al procedimiento de reproducción se agregaron 12.º y 23.ª. En los ocho positivos se verificaron títulos, dependencia del texto bajo el marcador, origen original tras proyección, igualdad del plan textual de lectura, hash de origen y restauración del XMind byte a byte. El negativo con texto sigue rechazado. No se acredita apertura en dispositivo físico. La proyección vinculada sigue diferenciándose del PMD fuente en los ocho controles.

Siguiente decisión: definir conservación exacta del original por separado, con verificación de hash y tratamiento de ediciones. No recalificar 01B ni inferir resultados para los tres rechazos históricos. Sin cambios del núcleo, pin, prompts o rúbricas.

---

# WORK-FASE-01C · Diagnóstico público · 15-12-2026

Base 222a82c6d419f8f220563a2d032ef3147399cfd8. Sigue vigente el [cierre inconcluso](work-01b.md). No se emplean casos privados para estas pruebas.

Artefacto Linux 16858424025, ZIP y tar.gz verificados contra [registro previo](private-consumer-real.md). Node 24.24.0, núcleo 0a9b5ec5. El módulo src/lib/semantic-lab-xmind.mjs coincide byte a byte con la rama (SHA-256 328041f0059c680c7191ee044ccd7b60a1e8ca64969fa759391951afe1019c9a). No se presupone que todo el artefacto coincida con HEAD.

| Entrada en celda original | Observación |
|---|---|
| 1. / a) / II. | Tres exportaciones correctas, tres títulos por caso, hash de origen conservado y XMind restaurado byte a byte |
| 1.º / 1.ª / 2.º | Tres rechazos indebidos antes de generar archivo |
| 1.º texto | Rechazo esperado por contenido adicional |

El filtro de exportSemanticTreeTable exige punto o paréntesis al final de la etiqueta. El ordinal válido termina en º o ª. El mensaje de celda compartida no distingue esta causa. No prueba un fallo del núcleo. No se han probado ordinales en la ruta posterior al rechazo.

En los tres controles el Markdown vinculado difiere del original. Añade identificadores ref-xm. En el primero la cabecera pierde los delimitadores de negrita en el texto Markdown, reordena atributos y omite readable=true. No implica pérdida visual demostrada. Restaurar bytes con el archivo original y PMD vinculado no reconstruye la sintaxis de entrada. El hash permite verificar una copia conservada, no reconstruirla. No quitar identificadores para forzar igualdad.

## Reproducción

Guardar temporalmente como probe.mjs en la raíz del artefacto extraído y ejecutar node --permission --allow-fs-read="$PWD" probe.mjs. Inspeccionar las siete salidas además de las aserciones.

```js
import {exportSemanticTreeTable} from './src/lib/semantic-lab-xmind.mjs';
import {tt05CoreAsset,tt05CoreCommit} from './src/lib/tt05-core-pin.mjs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const core=await import('./public/'+tt05CoreAsset);
console.log(tt05CoreCommit);
for(const label of ['1.','a)','II.','1.º','1.ª','2.º','1.º texto']){
 const pmd='- **Prueba** [role=heading; readable=true; numbering=none]\n  - '+label.replace('.','\\.')+' [numberingOrigin=original; numbering=none]\n    - Texto breve. [numbering=none]';
 const sha=createHash('sha256').update(pmd).digest('hex');
 let bytes;
 try{bytes=exportSemanticTreeTable(core,pmd,'Prueba',undefined,new Map(),sha)}
 catch(e){console.log(label,e.message);continue}
 const d=core.readNativeXMind(bytes),s=d.sheets[0];
 assert.equal(d.metadata.pmdSha256,sha);
 const b=core.exportNativeTreeTablePmd(bytes,s.id,s.topics[0].id);
 assert.deepEqual(Buffer.from(core.restoreNativeTreeTablePmd(bytes,b.pmd)),Buffer.from(bytes));
 console.log(label,s.topics.map(t=>t.title),b.markdown===pmd,b.markdown.includes('id=ref-xm-'));
 if(label==='1.')console.log(b.markdown);
}
```

## Siguiente decisión

Proponer una corrección limitada al filtro del exportador AstroXmind con pruebas positivas y negativas. Comprobar después etiquetas, origen, estructura, lectura y restauración en la ruta completa. Requiere autorización para modificar el exportador. Mantener separada la decisión sobre conservación literal del PMD fuente. Sin cambios de motor, pin, prompts ni rúbricas. Sin desvelado, fusión, despliegue o fase 2.
