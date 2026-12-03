# STRUCT-02.2 — Laboratorio de marcadores personalizados (2026-12-03)

## Evidencia nativa
Comparación directa de los archivos privados Marcadores-01.xmind (178445 bytes) y Marcadores-02(1).xmind (223768 bytes): ambos contienen 11 topics; el segundo contiene seis asignaciones en el nodo Bloque, seis grupos de un marcador y seis recursos PNG. En content.json, cada hoja contiene customMarkerGroups: [{id, markers:[{id,name,resource}]}]; cada topic utiliza markers: [{markerId}]. El recurso es una URI xap:resources/<hash>.png. Ejemplos de nombres observados: Convocatoria, Origen RAW, Árbol, Artículo legal, Protección lógica y Clase F03. El ZIP nativo guarda content.json, metadata.json y manifest.json con método 0 (STORED). Frente al control sin marcadores cambian content.json, manifest.json y la miniatura, y se añaden los PNG. No se publica ninguno de los archivos privados.

Conclusión confirmada: los recursos de marcadores usados se empaquetan en el documento. No está demostrado que se instale automáticamente el catálogo en el panel local ni que se incluyan marcadores no usados. No asumir nombre de grupo: en el ejemplo los grupos solo tienen id y markers. No confundir existencia de recurso con aceptación Desktop de un marcador creado externamente.

## Registro de pruebas
| Prueba | Cambio | Desktop |
|---|---|---|
| 01 | Original sin marcadores | Base nativa |
| 02(1) | Guardado nativo con seis marcadores | Abre tras descargar original |
| 03 AX-TEST | Nuevo marcador externo, PNG y manifest | Error |
| 03 V2 | Ajuste del empaquetado | Error |
| 04A | Copia idéntica byte a byte a 02(1), SHA-256 prefijo 41332d4c8706b855 | Usuario comunicó error; luego abrió el original idéntico. Resultado discordante, no prueba fallo ZIP |
| 04B | Añadir asignación de marcador existente a Convocatoria; solo content.json cambia, tamaño 223832 | Error |
| 04C | Sustitución por marcador nuevo | Sin resultado Desktop comunicado |
| 05 | Control de título, modificación localizada de content.json, tamaño 223768 | Abre, confirmado por usuario |
| 06 | Trasladar seis asignaciones de Bloque a Convocatoria; solo content.json cambia, tamaño 223768 | Pendiente de prueba |

Todos los ZIP examinados pasan testzip y contienen JSON legible. La apertura de 05 demuestra que al menos una modificación externa es aceptada, no que todos los cambios de longitud sean incompatibles. No está aislada la causa de los fallos 03/04B. Conservar evidencia de empaquetado, offsets, CRC, directorio central, manifest, serialización y recursos; contrastar con una modificación nativa equivalente antes de atribuir causalidad. Próximo: validar 06 en Desktop y guardar/reabrir, comparar asignaciones, IDs y recursos; después ensayar marcador realmente nuevo con procedimiento verificado. No declarar escritor de marcadores funcional todavía.

## Requisitos aprobados
Marcadores específicos Convocatoria/Bloque/Tema/Apartado y genéricos N1…Nn (niveles compatibles, no necesariamente equivalentes en tipo); marcadores de representación Tabla árbol, Matriz y Árbol independientes y combinables con los estructurales. Un apartado o N5 puede ser TreeTable, Matrix o Tree; solo el marcador estructural origina documento independiente. Nombres españoles legibles, preferir T.ÁRBOL, T.MATRIZ y ÁRBOL, abreviar tras probar a tamaño real; conservar nombre completo en catálogo. Reutilizar Árbol existente si su semántica coincide. Empaquetar recursos usados y comprobar disponibilidad del catálogo en el panel local por separado.

## Continuidad
STRUCT-02.1: árbol editorial privado extraído, 203 documentos y hashes coincidentes, 1 raíz, 4 bloques, 33 temas, 165 apartados; commit privado e7c94fc5. STRUCT-02.2 pendiente de aceptación. Después generar Directorio reversible y archivos individuales por tema, importar XMind ya depurados sin reorganización automática, y retomar piloto pregunta→temario. Investigación SVG (XMindMark y XMind Viewer, compatibilidad/licencias y generación/renderizado) aplazada a mejoras opcionales finales, no dependencia del circuito principal. No se modifica código ni datos originales en esta documentación.

## Prueba 07 — importación de catálogo PNG (confirmada en Desktop)
El usuario importó simultáneamente AX-TEST-A y AX-TEST-B y los asignó al mismo nodo Tabla árbol. La captura confirma disponibilidad en panel y visualización conjunta. Marcadores-07.xmind: 237745 bytes, ZIP íntegro, 8 marcadores en 7 grupos. Los dos PNG coinciden byte a byte con los originales (SHA-256 A: 0cf674b2aa5a2bb63da3439591fac2c2aef10e59c5e8d6d0fd50254d414b4a1e; B: 634bbacf334e85f2b923705f616084a46f512dbb24825da1ebcccf94db3a433d). Ambos comparten grupo 19d9239b-a8a2-4609-8796-ea2f2cb8d7bb; UUID respectivos 576cc40c-0dcf-4f13-8c53-e8eb67d03242 y 0d69684f-b61b-4b89-b4b7-c8ffec392441. No inferir estabilidad de UUID entre instalaciones. El grupo no contiene nombre en el JSON inspeccionado. content.json, metadata.json y manifest.json conservan STORED. La importación múltiple de PNG es una vía de distribución confirmada, no equivale a instalación automática al abrir el mapa.

## Catálogo candidato STRUCT-02.2
Extraídos los 29 recursos originales del Directorio V3, conservados byte a byte. Se añaden 12 marcadores N1–N12 (rango inicial ampliable, azul estructural) y Matriz (MTR, violeta de representación). Árbol (ARB) y Tabla árbol (TÁ) ya existen y se reutilizan, sin duplicarlos; nombres completos en inventario. Dos paquetes entregados al usuario: AstroXmind-Marcadores-Nuevos.zip (13 PNG) y AstroXmind-Catalogo-Marcadores.zip (42 PNG), carpetas por grupo, inventario JSON de claves/nombres/hashes/UUID de referencia cuando existen, instrucciones. Verificados ZIP y hashes de todos los recursos. Para instalación existente, crear grupo Niveles e importar sus 12 imágenes, añadir únicamente Matriz al grupo Representación. Para instalación nueva, importar por grupo. El inventario JSON no es un formato nativo de importación. Los paquetes no se han publicado en el repositorio. Validación Desktop de los nuevos iconos, legibilidad y asignaciones pendiente. Prueba 06 y creación/asignación externa de marcadores siguen pendientes: no cerrar STRUCT-02.2 ni atribuir causa de los errores anteriores.
