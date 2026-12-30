# TAI-KB-HISTORICAL-LITE-01 — 27-12-2026
Base remota: 540cbba3dd40f1faacdd1bd89eb0d6c2562b27ed (docs/tai-kb-consolidate-lite-01).
Banco original de Library, AstroXmind/Examenes/banco.json, SHA-256 70a31944aff0426996fe1f05f3373551af91d4333a0305138528193943462a23 (idéntico al de 2026). Los 16 históricos (7 tandas + auditoría final por año) permanecen byte a byte idénticos al HEAD. No producción.

## Resultados
| Año efectivo | Preguntas | Ocurrencias | Ordinarias con destino | Reservas | Anuladas | Destinos únicos directos |
|---|---:|---:|---:|---:|---:|---:|
| 2026 (previo) | 135 | 270 | 120 | 15 | 0 conocidas | 120 |
| 2024 | 135 | 270 | 116 | 15 | 4 | 120 |
| 2023 | 135 | 135 | 120 | 15 | 0 conocidas | 125 |
| Total (unión de destinos) | 405 | 675 | 356 | 45 | 4 | 320 |

- 2024: 130 pares exactos y cinco equivalencias contextuales candidatas ya asociadas en el histórico (A54/B53, A28/B30, A30/B28, A67/B69 y R3 del supuesto I). Se mantienen los literales, grupos de origen, campos discrepantes y asociaciones originales; no se convierten en equivalencia exacta. Los 270 UID se derivan por ID/contrato DEV-03, pues no estaban embebidos. Las 262 ocurrencias con respuesta definitiva **según el banco** (131 preguntas) y ocho ocurrencias anuladas (cuatro preguntas) no constituyen una certificación independiente de la plantilla PDF. A/B concuerdan en respuestas y estado. En primeros acumulados faltaban respuestas explícitas (hasta 18), recuperadas del banco en el derivado; no discrepancias de respuestas escritas.
- 2023: modelo único, 135 UID escritos contrastados; 135 respuestas provisionales. No se inventa un segundo modelo ni se certifican respuestas. Se conservan 22 enlaces de fuentes y cinco candidatos canónicos de los históricos, incluidos sus estados y notas, sin nueva investigación.
- Ambos años: 405 ocurrencias y 1620 literales de opciones preservados. 16 acumulados auditados sin discrepancias de frecuencia, recorrido, duplicidad de ocurrencia o UID ya escrito. Origen DIRECT/ALT derivado de la respuesta en banco, separado del estado semántico. Anuladas: sin marcas de respuesta ni frecuencia. Las reservas se cuentan aparte, sin asumir activación.
- Uniones deduplicadas por clave provisional exacta, sin fusionar sinónimos ni inventar IDs: 17 destinos directos 2024 reutilizados desde 2026 y 28 de 2023 reutilizados desde 2024/2026. 37 destinos directos aparecen en más de un año y 8 en los tres. Coincidencia exacta del histórico global (320) y sus frecuencias por año con 2023-audit-01. No confundir estas frecuencias con aciertos, importancia certificada ni progreso de estudio.

## Recorridos candidatos
| Recorrido | Con frecuencia ordinaria | Solo reserva | Total |
|---|---:|---:|---:|
| Preguntas 2026 | 107 | 13 | 120 |
| Preguntas 2024 | 106 | 14 | 120 |
| Preguntas 2023 | 112 | 13 | 125 |
| Preguntas de examen | 283 | 37 | 320 |
| Preguntas de examen expandido (parcial) | 472 | 54 | 526 |

2024/2023 tienen únicamente mapeos directos históricos: 393 y 405 opciones alternativas (por pregunta, deduplicadas por modelo) pendientes de análisis semántico. Se preservan opciones y marcas sin crear asociaciones ficticias. Los recorridos expandidos por esos años se etiquetan explícitamente como parciales (coinciden con el directo por ahora). El expandido global agrega las alternativas de 2026 ya registradas (233 ordinarias, 21 reserva) y los destinos directos de los tres años. 0 destinos listos para integración verificada; todos son candidatos. Las cuatro anulaciones de 2024 quedan fuera de recorridos/frecuencias.

## Reproducción
El adaptador reutiliza bank_index, UID, frequency y write del script consolidado de 2026 (sin cambiarlo).
```sh
python3 scripts/tai-kb-historical.py --bank /ruta/banco.json \
  --directory docs/tai-kb --output-directory /tmp/tai-historical
for f in consolidated-2023.json consolidated-2024.json consolidated-historical.json; do
  cmp "docs/tai-kb/$f" "/tmp/tai-historical/$f" || exit 1
done
```
Dos ejecuciones con los tres archivos idénticos byte a byte. Pruebas negativas: UID modificado y par B duplicado rechazados. Sin dependencias ni build/CI de producto. Las salidas derivadas incluyen el manifiesto histórico original de cada relación, preservan diferencias y estados, y mantienen separado el banco.

## Pendiente y siguiente paso
No se han consultado plantillas oficiales, PDF originales, vigencias ni fuentes primarias adicionales; tampoco se ha certificado el contenido de alternativas. Confirmar estados de reserva/anulación, equivalencias contextuales, IDs canónicos, términos potencialmente duplicados y nomenclatura histórica. Siguiente paso de mínimo consumo: TAI-KB-2019-LITE-01, procesar por separado 135 ocurrencias de turno libre y 85 de promoción interna, reutilizando claves y evidencia previa, sin inventar cobertura. Después completar distractores históricos 2024/2023 con fuentes, y solo entonces ampliar los recorridos. No fusionar a main ni importar a producción sin aprobación.
