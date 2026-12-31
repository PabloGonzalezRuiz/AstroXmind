# DOC-IMPORT-AUDIT-01 — candidato local consolidado

Windows: `python -m pip install -r preprocess_engine/requirements.txt`, `python lab.py`, abrir http://127.0.0.1:8765. Python 3.10+ recomendado. Ejecutar `python -m unittest discover -v` y, desde preprocess_engine, repetir el comando. No requiere API ni GitHub.

## Auditoría
Base LAB-03, una sola copia de cada motor. Se conserva el validador de propuestas iniciales y el editorial porque tienen invariantes de orden distintas; no son motores alternativos. Eliminada copia profunda innecesaria en check. Exportación vuelve a convertir el original y compara Markdown e informe; protege frente a inconsistencias, no autentica el origen. Se valida el estado visual y orden legal relativo. Límites explícitos: HTTP <40 MB, original <=20 MB, DOCX expandido <=100 MB y <=10000 entradas. Host local y Content-Type JSON. No es un servicio público: falta aislamiento de parsers, límites de tiempo/memoria, autenticación y pruebas de seguridad completas. OCR opcional del motor no expuesto en UI. No se ha medido mejora global de rendimiento; la reconversión añade coste. benchmark.json registra una ejecución local.

## Integración AstroXmind
1. Revisar HEAD real y contratos existentes antes de tocar código. Inventariar motores TS y reutilizar el núcleo existente, sin portar un segundo motor de PMD.
2. Adaptar preprocess y estructura a interfaces compartidas; conservar original, SHA-256, Markdown y avisos. Los offsets son puntos de código Unicode, no índices UTF-16.
3. Mantener clasificación lógica y representación separadas. Integrar catálogo y selector en UI existente. La propuesta IA es opcional; el prompt aún no está certificado.
4. Resolver destinos reales por ID estable y revisión de navegación. batch-1 usa identidad compuesta document_id + node_id; editorial-1 separa orden fuente y editorial. Validar de nuevo en servidor, asignar IDs hex definitivos con asignador común, resolver referencias cruzadas antes de escribir.
5. Reutilizar conversor y renderizador PMD nativos para previsualizar. No confundir esquema local con PMD real.
6. Confirmar avisos y ejecutar transacción atómica con control de concurrencia, historial y recuperación. No escribir parcialmente ni sustituir contenido real en pruebas.
7. Ejecutar regresiones, pruebas de navegador Windows/TCL, pruebas de concurrencia y fallo de persistencia antes de integración. No fusionar sin aceptación.

## Pendientes
Destinos sintéticos, historial en memoria, ausencia de persistencia real, límites de lote, ausencia de previsualización PMD nativa, validación semántica y aceptación visual. Los hashes no son firmas. La reconversión no certifica fidelidad absoluta PDF/DOCX. No se ha inspeccionado el repositorio ni modificado GitHub.

### DOC-STRUCT-SUBSECTION-01
Corrección sobre el mismo motor: subsección nivel 5, artículos subordinados nivel 6; reinicio al entrar en otra sección/capítulo. Tipo `subsection` protegido y representación `tree`. Se amplía el catálogo JSON 1.0 (los consumidores antiguos deben actualizarlo). Fixture pilot-output.json recuperado de LAB-03. Se añade el PDF de Ley 40/2015 y cuatro regresiones. Los planes previos de esta ley deben regenerarse. No se modifica GitHub. No se valida visualmente el navegador ni cada página del PDF.

## DOC-COLLECTION-01
`collection.py SOURCE OUT` splits confirmed top-level section-sign bookmarks; `--batch 1` processes five documents with the existing lab. Page text equality is checked. Generic PDFs without these markers are rejected for manual review. Collection-specific legal profile recognition remains pending.

### DOC-COLLECTION-FIX-01
El extractor BOE común reconoce raíz § y marcadores de artículo, incluso con separador € en el marcador (no se modifica el literal de página). Se conserva el cuerpo desde la primera página del fragmento. Piloto Constitución: 169 artículos; leyes 39/2015 y 40/2015 individuales y recopiladas: 133 y 166 artículos. La recopilación contiene menos marcadores de disposiciones que las versiones individuales: pendiente detectar encabezados sin marcador. La igualdad sin espacios se limita al cuerpo tras excluir márgenes; no certifica fidelidad visual ni universalidad.

### DOC-COLLECTION-FIX-02
Conservative supplementary detection of bold article/disposition designators at the BOE left margin, after the first native article. Native matches take priority. Supplemental headings are reported separately. Five real PDFs tested: CE 169/15 articles/dispositions; Ley 39 individual 133/22, collection 133/20; Ley 40 individual 166/53, collection 166/42. No supplemental headings in these five sources: differences reflect editorial omissions, not missing bookmarks. No reconstruction of omitted text. Limitations: fallback does not infer wrapped titles, other heading types or arbitrary typography; bold quotations may require review. Four unit tests cover candidate detection and rejection. Visual fidelity not certified.

## DOC-COLLECTION-FIX-03
Bookmark comparison tolerates structural punctuation, unaccented designators, whitespace and up to 40 physical fragments on the same page. Literal output unchanged. Nine failed documents reprocessed successfully; 81 + 32 tests passed. Annexes remain generic headings; visual fidelity and generic hierarchy pending.

DOC-STRUCT-GENERIC-01: expanded collection profile, annex and numbered parts; see generic-results.json. Native technical bookmark depth used; visual/table fidelity and ambiguous headings require review.
