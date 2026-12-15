# WORK-FASE-01F · Comparación de archivos XMind · 15-12-2026

Base 97d89f6be49997e130f524268556a81c0ca0d38a · PR #225. Amplía el [prototipo 01E](work-01e.md) en el laboratorio. No se integra en la aplicación.

## Decisión

El recibo local de confianza conserva el hash de la fuente, el del archivo exportado y ahora una lista ordenada de nombre, tamaño y SHA-256 de los bytes descomprimidos de cada entrada. La referencia se obtiene en la exportación, nunca del archivo que se pretende validar. Sin fuente o recibo se mantiene unavailable. Fuente alterada produce invalid-source.

| Resultado | Criterio y acción |
|---|---|
| exact | Coincidencia del archivo completo dentro del presupuesto. Devolver copia de la fuente verificada. |
| repacked | Cambia el ZIP y coincide el inventario completo. Devolver copia de la fuente sin reemplazar el XMind. |
| review | Otra diferencia, entrada incompatible, dañada o sin inventario previo para contrastar un archivo distinto. Conservar ambos sin devolver automáticamente la fuente. |

Review no demuestra una edición. Hasta un espacio nuevo en JSON obliga a revisar. Los hashes no autentican un recibo local comprometido. No se reconstruye el PMD desde un XMind aislado.

## Verificación

Ejecutar en el entorno de 01E con Node 24 y núcleo verificado:

```sh
node --test experiments/phase1/calibration/source-recovery.test.mjs
```

32/32 locales. Se conserva el control exacto de cuatro fuentes. El caso anterior de orden inverso ahora devuelve repacked. También pasa el cambio de compresión a almacenamiento sin comprimir. Se conserva review ante cambios de título, marcador, ID, estilo, jerarquía, orden de nodos, metadatos, recursos, entradas ausentes y espacios JSON. Se verifican además duplicados, rutas ambiguas, cabeceras discordantes, solapamiento, CRC, truncamiento y límites de entrada y salida. La suite local se registra aparte de los controles de GitHub.

[Inventario](../calibration/zip-inventory.mjs) limitado a ZIP32 almacenado o DEFLATE, nombres ASCII restringidos, sin campos extra, comentarios, descriptores ni atributos externos distintos de cero. Sin extracción a disco. Presupuesto experimental de 8 MiB de archivo, 256 entradas, 4 MiB por entrada y 16 MiB de salida total. Se comprueban cabeceras y tamaños antes de inflar y se limita la salida real. Estos límites no establecen requisitos de XMind. Un archivo válido fuera del perfil puede requerir revisión.

## Continuidad

01G propuesta: comprobar en TCL Android una copia sintética sin edición y otra con cambio de texto, comparar con el original y registrar si cambian entradas o solo el contenedor. No ampliar equivalencias sin evidencia. Sin prueba física todavía, almacenamiento permanente ni escritura de retorno. Clave cerrada. Sin fase 2.
