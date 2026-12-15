# WORK-FASE-01E · Conservación exacta de la fuente · 15-12-2026

Base 34bdf31818a8a74be004b79884a2097d37f833c1, PR #225. Experimento público local de fase 1. No modifica la aplicación ni recalifica la reserva. Continúa el [diagnóstico de proyección](work-01c.md).

## Decisión de diseño

Conservar los bytes originales del PMD antes de interpretar el texto. Guardar junto a ellos un recibo local de confianza que vincule SHA-256 de la fuente y SHA-256 del XMind final de esa exportación. Cada exportación tiene su propio recibo. Una entrada nueva nunca reemplaza una anterior. El hash del PMD incluido en metadata.json permite contrastar procedencia, pero permanece igual tras las dos ediciones ensayadas. No sirve por sí solo para declarar vigente la fuente.

| Condición | Estado | Acción propuesta |
|---|---|---|
| Faltan recibo o copia | unavailable | Conservar el XMind. Ofrecer proyección sin garantía de exactitud. |
| La fuente local difiere del recibo | invalid-source | Bloquear la devolución de fuente y buscar otra copia verificable. |
| El XMind difiere del exportado | review | Conservar ambos. No sustituir la edición por la fuente histórica. |
| Coinciden ambos hashes | exact | Devolver una copia de los bytes originales sin serializar de nuevo. |

La fuente exacta se recupera de la copia local. Un XMind aislado no garantiza reconstrucción de sintaxis, espacios o normalización Unicode. Si la entrada procede de un editor, solo se puede prometer exactitud desde la captura, no desde un archivo anterior ya normalizado. El recibo debe quedar fuera del archivo entrante. El hash no autentica un almacén manipulado.

## Verificación reproducible

En Linux x64 con Node 24, dependencias y núcleo generado verificable, ejecutar desde la raíz:

```sh
node --test experiments/phase1/calibration/source-recovery.test.mjs
```

Prueba [aislada](../calibration/source-recovery.test.mjs) con artefacto 16858424025 y exportador de la rama. Se cotejaron con HEAD exportador, parser, pin, verificador, receta y prueba de integridad. coreReady verifica el paquete y su licencia. Sin cambios de CI. Resultado local 12/12.

- 4 fuentes UTF-8 con LF, CRLF, LF final y Unicode NFD. Tras escribir y releer fuente, recibo y XMind desde disco, se recuperaron los bytes exactos. La proyección difiere en los cuatro casos. Restauración vinculada del archivo sin editar exacta en los cuatro.
- 2 ediciones mediante el núcleo fijado, título y atributo de numeración original. Ambas requieren revisión sin mutación del archivo recibido.
- 5 controles de ausencia de recibo, ausencia de fuente, alteración de fuente, otra exportación del mismo texto y truncamiento del ZIP. Ninguno devuelve fuente como vigente.
- 1 reempaquetado con entradas idénticas en orden inverso. Se deriva a revisión aunque no cambie el contenido. Un cambio de bytes no demuestra edición.

Los temporales se eliminan al terminar. No hay almacén permanente, integración de interfaz, sincronización entre dispositivos, aplicación de cambios ni validación física. Los controles de CI del repositorio se informan aparte.

## Continuidad

01F propuesta en laboratorio. Distinguir reempaquetado puro comparando nombres únicos y bytes descomprimidos con una referencia de confianza. Mantener revisión si cambian contenido, identificadores, jerarquía, orden de nodos, estilos, recursos o metadatos. Rechazar entradas ambiguas y limitar la lectura antes de descomprimir. No aplicar reconciliación automática. Después evaluar guardado físico en TCL. Clave cerrada, sin promoción ni fase 2.
