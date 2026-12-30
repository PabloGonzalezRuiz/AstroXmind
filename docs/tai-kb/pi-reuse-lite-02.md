# TAI-KB-PI-REUSE-LITE-02 — overlay semántico de promoción interna

2026-12-27. Desde ChatGPT, sin sesión Codex. Base 6cfcad8b2f9f07b8f3b426c25ded35b196ff0755. Estado: las 254 posiciones puntuables PI tienen destino DIRECT candidato; una reserva anulada queda excluida. **No se han certificado destinos, fuentes nuevas, vigencia ni contenido de producción.**

## Entradas y método
- [Banco PI oficial extraído de ensayo](pi/bank-pi.json), [auditoría previa](pi/audit-pi.json), [inventario de fuentes oficiales](pi/downloads.json), consolidados libres 2026/2024/2023 y catálogo canónico anterior. No se repiten descargas ni investigaciones de procedencia.
- [Relaciones semánticas revisadas](pi/relations-pi-reuse.tsv), [auditoría overlay](pi/audit-pi-reuse.json), [script](../../scripts/tai-kb-pi-reuse.py). TSV separado por `|`: año, posición A/única, letra oficial, cuatro columnas A/B/C/D, nota y bandera de revisión. Identificadores abreviados sin prefijo kb-; punto y coma separa destinos; guion inicial expresa distractor sin destino independiente y motivo. Se conserva bank/audit originales; aplicar overlay por IDs de ocurrencia y UID, no por posición de un modelo alternativo. Ninguna clave de respuesta cambia.
- Primero se buscaron unidades anteriores; se reutilizó la evidencia de relaciones existentes con referencias a preguntas y opciones de Libre. Para los huecos se propusieron IDs de unidades, no contenido certificado. Cada relación nueva conserva la pregunta oficial, UID, letra, origen, nota, y cuando existe precedente de Libre. Toda nueva unidad queda pendiente de contraste primario, vigencia/aplicabilidad y destino canónico. Las notas son análisis de la pregunta/plantilla y evidencia histórica, no fuente documental independiente. No se inventan certificaciones, códigos históricos ni anclas. Un ALT con destino significa que el concepto merece estudio, no que sea correcta la frase distractora. Variantes falsas sin concepto independiente quedan documentadas sin destino. Se conserva la diferencia entre DIRECT y ALT incluso para la misma unidad.

## Resultados
| Año | Posiciones | Anuladas | DIRECT previo literal | DIRECT ahora semántico | Solo unidades conocidas | Nuevo o mixto | Banderas |
|---|---:|---:|---:|---:|---:|---:|---:|
| 2026 | 85 | 1 | 58 | 26 | 9 | 17 | 9 |
| 2024 | 85 | 0 | 50 | 35 | 8 | 27 | 18 |
| 2023 | 85 | 0 | 28 | 57 | 24 | 33 | 18 |
| Total | 255 | 1 | 136 | 118 | 41 | 77 | 45 |

354 distractores de las 118 posiciones revisados: 216 con vínculo conceptual candidato y 138 sin destino independiente (motivo individual registrado). Se conservan 136 relaciones literales previas sin sobrescribirlas. De estas, 98 posiciones tienen al menos un ALT sin unidad; no se presume que todas sean alternativas aprovechables ni que estén completamente analizadas. Alternativas de esas posiciones y de Libre 2024/2023 deben tratarse conjuntamente cuando proceda.

418 destinos PI expandidos: 252 unidades ya presentes en consolidado histórico Libre, 166 unidades nuevas candidatas (76 con DIRECT, 90 solo ALT). No equivalen a páginas integradas. 219 directos PI. Al incluir las unidades de ambos turnos y los antecedentes de libre, se computan 660 posiciones nominales (655 puntuables: cuatro anuladas 2024 Libre, una 2026 PI) y 1100 ocurrencias; no equivalen a preguntas textualmente únicas ni a destinos. Las 137 coincidencias textuales entre ambos turnos y la auditoría de A/B anteriores se conservan; no deduplicar frecuencia de turno por coincidencia intermodalidad.

## Frecuencias y recorridos
Por pregunta/turno/unidad/origen, no por modelos o repeticiones de opción; reservas separadas y anuladas excluidas. Un DIRECT puede tener más de un destino (p23 2023: contraste OO/ACID). Por eso relaciones DIRECT ordinarias PI 223, aunque solo hay 222 posiciones ordinarias puntuables; reservas DIRECT 32. ALT PI 254 ordinarias y 27 reserva. Unión Libre+PI relaciones 579 DIRECT ordinaria, 77 reserva, 487 ALT ordinaria, 48 reserva. Se mantienen frecuencia previa Libre, PI adicional, sumas por turno/año y unión global por unidad. No se suman candidatos al estudio real.

| Recorrido | DIRECT PI | Expandido PI | DIRECT combinado | Expandido combinado |
|---|---:|---:|---:|---:|
| 2026 | 79 | 209 | 141 | 385 |
| 2024 | 79 | 123 | 152 | 191 |
| 2023 | 81 | 136 | 161 | 212 |
| Global deduplicado | 219 | 418 | 400 | 692 |

Global combinado antes: 320 DIRECT / 526 expandidos. Ahora +80 directos y +166 expandidos candidatos. Cero nuevos destinos certificados. Expandidos históricos parciales; reservas figuran con procedencia y frecuencia separada.

## Incidencias y cautelas
45 posiciones con bandera de revisión (incluye normativa/edición, fidelidad de extracción, ambigüedad y fuente pendiente, no todas errores). Casos de especial interés: 2024 .NET LTS depende del año, JS comillas tipográficas, SMTP no accede al buzón, SFTP/FTPS tiene posible segunda respuesta discutible; 2023 nibble/half-byte, bytecode, versión UML 2.5/2.5.1, clasificación BGP/ARP, título de guía CCN-STIC 836 pendiente de catálogo; 2026 DKIM no firma desde DNS y fragmento de contexto pegado a opción d en supuesto II. Conservar respuesta oficial a nivel de examen; no elevar a verdad técnica sin verificación. Nuevos candidatos no modifican contenidos ni producción; precedentes no equivalen a certificación.

## Reproducción mínima
```sh
python scripts/tai-kb-pi-reuse.py --bank docs/tai-kb/pi/bank-pi.json --audit docs/tai-kb/pi/audit-pi.json --relations docs/tai-kb/pi/relations-pi-reuse.tsv --kb docs/tai-kb --output /tmp/audit-pi-reuse.json
```
Python estándar y reutilización de UID/frecuencia del script previo. Pasadas repetidas byte a byte idénticas. Aserciones: exactitud de cobertura de 118 filas, UID original y derivado, 425 apariciones, 255 posiciones, hash de literal, letras oficiales, reserva/sección, ausencia de filas extra, 254 DIRECT candidatos, una anulada sin relaciones y cero verificados. SHA-256 TSV `d7385c3ae5af634765a9b975cbe9ae0721f44f59871c9b15458f085635f73657`, auditoría `91782218dac71d0a9930c340e7bb2a3f2b19192ea3db42de81b5f0fc216c96d8`. Originales banco/auditoría permanecen con SHA-256 `2b27bfb395d760400ffce59e0b57c98be847f9aacfabcde14fda806749747920` / `419476411cbafc8004592fa2bc50add1caca8196d3a15022c7cab66f4c101130`. Sin CI general: documentación/datos de ensayo y herramienta offline.

## Siguiente
TAI-KB-HIST-ALT-LITE-03: resolver alternativamente los huecos ALT de las 98 PI previamente reutilizadas con campos vacíos, cruzar los correspondientes Libre 2024/2023 para trabajar una sola vez cuando texto/contexto/respuesta concuerden, conservar las relaciones que ya existen y clasificar alternativas sin destino; recalcular recorridos. Priorizar reutilización documentada; diferir investigación primaria amplia, certificación y despliegue. Luego 2019 y las convocatorias más antiguas según hoja de ruta. No tocar producción.
