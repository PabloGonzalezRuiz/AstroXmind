# Auditoría y continuidad · 01-12-2026

## Actualización vigente · 01-12-2026 · XMind / Matrix

Prevalece sobre estados y órdenes históricos inferiores. Véase [auditoría y contrato de continuidad](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/main/docs/audits/2026-12-01-xmind-matrix.md).

- CALL-05 / IDX-01: cierre aceptado el 30-11; 203 documentos (raíz técnica incluida), 33 temas. No equivale a COVER-01.
- XMind base experimental TAI.LBR.2025 v0.2: siete hojas, cuatro Matrix nativas, 393 nodos, 29 marcadores, nueve clases de formato y 16 reglas. Validación visual y guardado estructural registrados; cotejo detallado de estilos pendiente. No confundir prototipo externo con funcionalidad publicada.
- MATRIX-01: representación reversible PMD; MATRIX-02: renderizador específico que reutilice infraestructura TreeTable, máxima fidelidad visual a XMind; MATRIX-03: pruebas XMind ↔ PMD ↔ XMind. Después motor de reglas, procedimientos e integración con editor. No reducir Matrix a tabla Markdown.
- TEM-RAW-01 (#70) conserva prioridad explícita del piloto Constitución; Matrix es la siguiente fase del experimento XMind, sin resolver unilateralmente la prioridad relativa. No procesar masivamente ni importar preguntas sin aceptación.
- Auditoría del SHA 2e74ed162ae641993b9f598fea303291cbee23a4: CI, Wiki Build y Pages exitosos según Actions; no se repitió build local ni prueba visual de la wiki. Solo cambios documentales; conservar originales privados e historia.


## Evidencia y límites

Base auditada: [2e74ed1](https://github.com/PabloGonzalezRuiz/AstroXmind/commit/2e74ed162ae641993b9f598fea303291cbee23a4). [CI](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/46471916073), [Build](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/46471916187), [Pages](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/46471915944), [índice CI](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/46472056204): completed/success para el mismo SHA. Inventario Git recursivo no truncado; package.json contiene check/build y suites de navegación, catálogo, transformación, programa, editor y estudio. No aparecen módulos o suites específicos Matrix/PMD por nombre ni exportador XMind en scripts/src inventariados; no se certifica ausencia de código incidental. Auditoría estática parcial, no nueva ejecución local, prueba HTTP, visual ni auditoría de seguridad.

Se detectaron resúmenes del 30-11 que aún daban CALL-05/CPS e IDX-01 por pendientes pese al cierre posterior. Actualización vigente corrige precedencia sin borrar historia.

## Referencias nativas externas

Inspección ZIP y content.json de tres adjuntos, CRC correcto. V2: 504 nodos, siete hojas árbol. V3 (base v0.2 guardada): 393 nodos, siete hojas, cuatro con org.xmind.ui.spreadsheet; recuentos por hoja: Directorio 7, Convocatoria 203, Configuración 21, Estilos 10, Reglas 65, Política 59, Procedimientos 28. Muestra AX.MATRIX.TESTv2: siete nodos, una Matrix. Los archivos no se publican en el repositorio público. Las comparaciones con generados anteriores y aceptación visual proceden del registro de sesión, no se reejecutaron aquí. Pendiente cotejar nueve definiciones de estilo normalizadas.

## Contrato aprobado y pendientes

- Matrix: detectar structureClass nativo; conservar leading-column, column, labels, children.attached, orden, IDs, textos, notas, marcadores y recursos, estilos, dimensiones y alineaciones. No asumir edición independiente de marcadores por celda; muestra los asocia a cabecera de fila.
- 90.Configuración: 10 filas; 92.Reglas: 16; 93.Política: 29; 94.Procedimientos: 9. Directorio, Convocatoria y Estilos conservan árbol/nodos modelo.
- Reglas: selector de marcadores en cabecera, clase de destino independiente, prioridad, enabled; F01–F08 explícitos con prioridad 100 según diseño. Detectar contradicciones y empates ambiguos; política keep/consume; no ejecutar procedimientos desactivados. Motor no implementado.
- MATRIX-01: contrato PMD versionado, preservación de campos desconocidos y recursos, identidad estable; no perder propiedades silenciosamente. MATRIX-02: componente específico reutilizando infraestructura TreeTable, validar apariencia contra capturas nativas y accesibilidad. MATRIX-03: round-trip con fixtures sintéticos y referencia privada, comparar semántica, IDs, recursos, asociaciones y estilos; validar guardado Desktop. Después motor de formatos y procedimientos, generación automática e integración bidireccional con editor. IDs MATRIX propuestos para seguimiento documental.
- TEM-RAW-01: piloto DOCX Constitución con Pandoc/filtro determinista, preservar jerarquía y contenido, aprobar reglas antes de lote; RAW no destructivo, trazabilidad a definitivo y preguntas, aprobación humana. REUSE-01 transversal; no adelantar segunda convocatoria ni importación de preguntas.
- Próxima sesión: cotejo estilos, definir contrato Matrix y decidir prioridad relativa con piloto RAW; no confundir aceptación de diseño con autorización de publicación funcional.
