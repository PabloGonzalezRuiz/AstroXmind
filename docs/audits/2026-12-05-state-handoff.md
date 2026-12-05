# Auditoría de estado y continuidad · 05-12-2026

Base funcional: `5ce18d596390bbea38336835e2c01fa927bf26f5` (`main`). Auditoría de historial, diferencias de código, documentación, ramas remotas y ejecuciones Actions. No se repitió build local, ni se ensayó Safari físico, audio o Desktop durante esta auditoría. No se modificaron código, fuentes ni expedientes privados.

## Estado comprobado

| Área | Estado y evidencia |
|---|---|
| Producción | [CI #662](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47552846729), [Build #695](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47552846704) y [Pages #512](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47552846716): éxito para la misma base. |
| TT-01/02 | V14 experimental aceptada; contrato documentado. Cotejo PMD/TS todavía pendiente. |
| TT-03.1–03.6 | Integradas: semántica (`e165e48`), geometría (`3b634d5`), estudio (`d4f5be6`), plegado (`b4278c0`), inspector (`f7c2ed3`), laboratorio (`5008159`). Pruebas automáticas incluidas; no equivale a aceptación de todos los dispositivos. |
| Flotabilidad | Chrome corregido en `bf23fd7`; margen móvil experimental sustituido en `5ce18d5` por medición del borde visible de TOC/header y viewport visual, con regresión. Falta aceptación iPhone; también comprobar desplazamiento al plegar. |
| TT-03.7 | Decisión final en `f8c487e`: marcador Enumeración original, título literal intacto en XMind. Los commits de definición son documentación, no implementación. |
| SOURCE-NAV-01 | Constitución y recorrido publicados (`da7cfd8`–`7b03ec0`), 211 páginas según registro, IDs semánticos, controles y literal oficial plegable. No acredita motor continuo TT-07. |
| Matrix | MATRIX-02A y MATRIX-03 mínimo aceptados según evidencias Desktop/registro del 03-12. Escritura completa, convergencia y fidelidad exhaustiva pendientes. |
| STRUCT-02 | Directorio 203 documentos, exportación de 33 temas y ejemplo individual aceptado, catálogo portátil de 42 muestras según registro. Herramientas experimentales en rama feature/struct-02-directorio-reversible; falta integración general. |
| PILOTO-QT-01 | Primera pregunta y enlaces generados en copia; falta abrir/guardar, comprobar enlaces entre hojas y repetir incrementalmente. |
| TREETABLE-AI-01 | Rama `research/treetable-ai-01`, `22350e0`: método y prompt v0.1 provisional; evidencia comparativa, reglas y validación de estilo pendientes. No fusionada en main. |
| Programa y catálogo | CALL-05/IDX-01 cierre del programa registrado el 30-11; no equivale a aceptación integral COVER-01. Mantener revisión documental/CPS pendiente y no modificar catálogo aceptado. |
| TS core | 01–05 y subconjunto 06 registrados como comprobados en su alcance; no certificar 07/08, escritura general ni gramática estable sin contrastar repositorio canónico. |

## Orden de ejecución vigente

| Orden | Tarea | Puerta de cierre |
|---|---|---|
| 1 | TT-MOBILE-01 (incidencia de TT-03): flotabilidad iPhone | Validar laboratorio V14 publicado en Safari iOS con desplazamiento táctil e inercial, barra superior/TOC, límites de celda, orientación, plegado y fullscreen; corregir solo si reproduce, mantener Chrome y regresiones. |
| 2 | TT-03.7 enumeración original/editorial | Marcador portátil, literal y procedencia reversibles; celda en wiki, lectura correcta sin duplicación; formatos mixtos, ambiguos y guardado Desktop. |
| 3 | TT-03.8 estabilización final y TT-04 | Resolver anomalías restantes, documentar propiedades, ejemplos y FrameEjemplo; aceptar perfil clásico/estudio desktop y móvil. TT-03.8 se reserva como puerta de estabilización, no alcance de código ya definido. |
| 4 | TT-05 round-trip oficial | Contraste PMD/IR y TS; XMind→PMD→Astro→XMind con identidad, marcadores, recursos, numeración y guardado/reimportación. |
| 5 | TT-06 lectura real | Voz, orden, exclusión de descriptores y numeración editorial, original legible, resaltado, revelado, selección y bucle; Windows/iOS/Android. |
| 6 | TT-07 navegación contextual continua | Motor y perfiles declarativos compartidos, árbol, recorrido, carga progresiva, posición y selección semántica. |
| 7 | PILOTO-QT-01 / QUESTION-01 mínimo | Aceptar links, plegado, guardado; segunda pregunta incremental sin duplicados. |
| 8 | TREETABLE-AI-01 / reglas editoriales | Investigar estilo de Pablo con muestras y literal; validar generador y validador en casos no trabajados, adaptar a sintaxis efectiva. Trabajo documental independiente posible, sin bloquear corrección móvil. |
| 9 | STRUCT-02 / NODE-DOC-01/02 / TS-CORE-07/08 | Integración incremental de temas, niveles, marcadores, identidades y conformidad; control de estudio y filtros; no duplicar conocimiento. |
| 10 | TEM-01/02, PISTAS-01, EXAM-01, LINK-01, TEST-01, COVER-01 | Completar circuito de TAI 2025 y aceptar cobertura; incluir revisión documental pendiente. |
| 11 | TM-CONV-01–05, Tree, relaciones, calidad visual | Solo tras estabilizar TreeTable y lectura; estudiar descriptores/cabeceras y cambio de vista reversible. |
| 12 | PROG-03, mejoras diferidas, DIST-01/02 | Segunda convocatoria tras COVER-01; TEM-RAW-01 cuando se justifique, exportador SVG propio/XMindMark/Viewer al final; distribución limpia como último hito. |

Prioridades históricas se conservan como evidencia y quedan subordinadas a este orden. REUSE-01 y DIST-01 son criterios transversales. No iniciar tarea 1 sin autorización expresa de Pablo.
