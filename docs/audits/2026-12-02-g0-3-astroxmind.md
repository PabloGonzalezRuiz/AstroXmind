# G0.3 · Auditoría de integración AstroXmind — 02-12-2026

Objetivo: incorporar el motor TypeScript sin destruir funcionalidades, identidades, formatos ni datos existentes. Auditoría estática y remota, no implementación. Bases: [Python](2026-12-02-g0-1-python.md), [TypeScript](2026-12-02-g0-2-typescript.md), [requisitos](../xmind-pmd-converter-requirements.md), [identidad](../xmind-copy-identity-contract.md), [riesgos](../xmind-research-limitations.md).

## Base funcional protegida

[main dac1a75](https://github.com/PabloGonzalezRuiz/AstroXmind/tree/dac1a75d072749d135cf2ee9dd3befca2fce576e). Árbol Git no truncado. CI [46833881191](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/46833881191), Build [46833881147](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/46833881147), Pages [46833881178](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/46833881178) completed/success para ese SHA. No repetir ni extrapolar a commits posteriores. package astro-xmind 0.1.0-dev, ESM, Astro 5.16, Starlight 0.36, TS ^5.8, CI y Pages Node 22. TS conversor exige Node >=24 y TS 6.0.3; no integrar paquete actual directamente, ni subir Node/TS globalmente sin pruebas. Astro usa publicación estática en /AstroXmind, no backend Node permanente. Integración navegador requiere núcleo independiente de node:fs/path/module, y API pública (TS actual exports:{}). Probar paquete fijado a SHA/versión y lockfile, no dependencia de rama flotante; elegir distribución privada o pública después de resolver seguridad y autorización.

## Inventario y fronteras de responsabilidad
| Subsistema | Código comprobado | Política |
|---|---|---|
| Markdown/MDX y navegación | astro.config.mjs, src/content.config.ts, scripts/remark-document-references.mjs, navigation-integration.mjs | Mantener pipeline, YAML navigation, rutas, referencias y redirects; no reemplazar parser global |
| TreeTable | examples/astro-component-lab/src/components/{TreeTable.astro,tree-table-model.ts,tree-table-client.ts,tree-table.css}, catalog/components.json | Modelo compartido buildTreeTableRows/renderTreeTableHtml; preservar contrato markdown-list, numeración, clases, herencia, plegado e inspector |
| Editor wiki | src/lib/wiki-editor-{mdx,transform,sync,pat,publication}.mjs y wiki-editor.mjs | Mantener transformación transaccional, undo/redo, rangos de origen, publicación; añadir Matrix separada, no reinterpretar documentos existentes |
| Editor temario | editor-v2, editor-estructura, editor-identidad, editor-persistencia, programa-editorial-aceptado, editor-temario-convocatoria.astro | Preservar plantilla revisión 6, reglas y formato de autoría local; no confundir con PMD Python/TS |
| Identidad y catálogo | arbol-convocatoria, indice-conocimiento, almacen-conocimiento, cache-conocimiento, oposiciones | Mantener dominio y almacenamiento canónicos; adaptador XMind produce propuesta, nunca escribe directamente |
| Acceso y GitHub | github-connection, private-access, oposiciones, wiki-editor-pat | Mantener permisos, validación de identidad, revocación y separación repositorio público/privado |
| Aurora y estudio | componentes StudyReader/ReadingSync/AuroraQuiz/AuroraFlashcards, control-estudio | Congelar funcionalmente durante integración; no tocar salvo regresión comprobada |
| Build y laboratorio | package.json, .github/workflows/ci.yml, wiki-pages.yml, examples/astro-component-lab/package.json | Mantener checks, dist y pruebas; no introducir publicaciones privadas |

scripts/render-tree-table.mjs es demo independiente que genera HTML; scripts/rehype-tree-table.mjs filtra celdas vacías de clase ax-tree-table. No confundirlos con el modelo compartido utilizado por TreeTable.astro y la vista previa del editor. No reutilizar la eliminación de celdas vacías para Matrix: las celdas ausentes/vacías tienen significado.

## Identidad y persistencia: garantías existentes que no se deben romper
- crearArbolConvocatoria(documentos, convocatoriaId, versionId) proyecta pertenencias por aparicionId, documentoId, padreAparicionId, orden, alias, codigo; comprueba unicidad, raíz, ciclos, orden y códigos. codigoConvocatoria genera nombre.año.modo. No renumerar IDs ni cambiar códigos originales por el alias de intercambio.
- indexarIdentidades mantiene concept-, node-, syllabus-, question-; reconciliarV2 conserva entry-, correspondencias oficiales explícitas y altas/bajas confirmadas. No convertir prefijos por sustitución. Un nodo puede referirse a varios conceptos. knowledgeId conceptual debe mapear a entidades existentes sin inventar equivalencias 1:1.
- prepararRevisionEditor genera plantilla.yaml, autor.md, correspondencias.yaml, indice.yaml, entradas y manifiesto con hashes SHA-256; abrirRevisionEditor verifica hashes, contexto, correspondencia y proyección. guardarEditorV2 comprueba revisión esperada, huella oficial y no sobrescribe revisiones; programa aceptado es solo lectura y permite copia editorial. No eliminar esta protección para importar XMind.
- Catálogo privado: Conocimiento/catalogo.yaml enumera documentos; Conocimiento/Documentos/doc-*/metadatos.yaml mantiene pertenencias. Índice inverso derivado, no fuente canónica. Retirar/restaurar simula por defecto, no purga documentos, conserva otras convocatorias, registra historial. Cache efímera por ruta y blob SHA, se invalida por sesión.
- oposiciones.mjs persistirArchivos construye árbol y commit a partir de instantánea y avanza main sin force; comprueba almacén privado. No añadir un segundo escritor, ni enviar PAT al códec, logs, fixtures o repositorio público. Un commit Git no equivale a transacción distribuida entre repositorios.

## Arquitectura de integración propuesta
xmind-md-ts: núcleo neutral y códec nativo byte-oriented (separados), parser/validadores/estilos y diagnósticos; no conoce GitHub, catálogo, tokens ni dominio TAI. AstroXmind: adaptador de aplicación que traduce a identidades, reglas, revisiones y proyecciones existentes. Matrix: componente propio y modelo de proyección compartido entre build y preview; reutilizar utilidades visuales de TreeTable solo tras extraerlas con pruebas de paridad, no su semántica. Python: referencia y fixtures de conformidad, según decisión G0.6. Contrato de intercambio versionado, sin migración in situ; PMD neutral, sintaxis wiki MDX y sintaxis editor v2 son capas diferentes. Propuesta de sidecar/paquete nativo para datos opacos, sin duplicar fuente editable. No insertar JSON no confiable como MDX ejecutable ni usar HTML/SVG sin sanitización.

## Fases de integración no destructiva (propuestas)
AX-INT-00: fijar base verde y reproducir npm ci/check/build y laboratorio; revisar tests de reconstrucción fuera de scripts principales. Estabilizar TS-REC-01; comparar Node 22/24 y TS 5.8/6 mediante matriz aislada, no cambiar entorno de producción por defecto.
AX-INT-01: contrato y prueba de consumo de biblioteca TS en fixture aislado, versión fija; no cambiar rutas, parser ni UI existentes.
AX-INT-02: laboratorio Matrix independiente con fixture sintético, renderizado estático y vista previa del mismo modelo; flag desactivado por defecto para editor existente. No agregar aún escritura, acceso privado ni migraciones. Verificar accesibilidad móvil/teclado y estilos.
AX-INT-03: importación local XMind en modo lectura y simulación, inventario de hojas/recursos/hash, errores y diff. Conservar archivo original, límites de tamaño/expansión, rutas y contenido no confiable, revocación de sesión. Sin red ni escrituras por el códec.
AX-INT-04: exportación y reimportación de copia editorial aislada, probar TAI aceptado como referencia de solo lectura y una convocatoria ficticia. Correspondencia explícita de nativeId/appearance/entry/node/document/concept, proteger identidad oficial y conocimiento compartido.
AX-INT-05: solo tras aceptación Matrix round-trip, seguridad, identidad y política REUSE/FORK, diseñar nueva revisión autorizada mediante persistencia existente; mantener guardado de programa aceptado bloqueado hasta decisión específica. Comparar tres vías, revisión base, diff y rollback. No usar migración masiva ni sobrescribir originales.
AX-INT-06: habilitar gradualmente por ámbito con control de activación y rollback al artefacto/commit anterior, conservar datos/versiones nuevas; no reset destructivo de main. No tocar Aurora ni TEM-RAW-01 (aplazado).

## Puertas de regresión
| Grupo | Evidencia/casos existentes | Condición de integración |
|---|---|---|
| AX-R01 | navigation, references, navigation-order, navigation-rendered, reference-client | IDs, URLs, rutas, enlaces y navegación idénticos en fixture base |
| AX-R02 | component-catalog, component-transform, wiki-editor | TreeTable preserva numeración, plegado, clases, inspector, import aliases, rangos, undo/redo y preview; no reinterpretar GFM |
| AX-R03 | editor-programa, editor-estructura, editor-v2, editor-identidad, editor-persistencia, editor-apertura, editor-ed03 | Identidad, cobertura oficial, revisiones y rechazo de corrupción/guardado obsoleto; accepted read-only |
| AX-R04 | arbol-convocatoria, indice-conocimiento, cache-conocimiento, laboratorio-indice, oposiciones | Retirada/restauración ficticia conserva otras convocatorias y referencias; cache y revocación; no writes fuera de alcance |
| AX-R05 | control-estudio, reading-sync, tests de UI wiki | Aurora y estudio no afectados; prueba manual móvil si se toca infraestructura compartida |
| AX-R06 | npm ci, check, build, laboratorio autónomo, Pages | Build en entorno actual y candidato; dist rutas requeridas/ausentes, comparar salida con baseline; no publicar datos privados |
| AX-R07 | Nuevos fixtures Matrix y contrato CV/ID/RT | labels, leading-column, campos opacos, varias hojas, recursos, estilo y round-trip; errores y rollback |
| AX-R08 | Nuevas pruebas de integración/seguridad | Sin red desde códec, ZIP hostil, contenido activo, límites, cancelación, token revocado, conflicto de HEAD, feature flag apagado |

Scripts test:references:rebuild y test:navigation:ordering existen pero no figuran en npm run check/build; ejecutar y registrar por separado antes de certificar integración. No afirmar que fallan hoy: no ejecutados. Tests de jsdom no sustituyen aceptación real móvil/Desktop. No afirmar recuento de tests sin logs. CI principal y laboratorio comprobados por estado de workflow, no nueva ejecución local.

## Cierre y límites
G0.3 completa en alcance estático. No se modificó código, dependencias, datos privados, ramas de conversor ni configuración de publicación. No se hizo build local, prueba visual, auditoría de seguridad nueva ni inspección de catálogo privado. Fijar la arquitectura como propuesta hasta G0.6; las puertas y flags son diseño, no existentes. Siguiente G0.4: inventario de funciones reutilizables con ubicación, versión y propietario; G0.5 matriz CV; G0.6 decisión de responsabilidades; G0.7 plan MATRIX-01. No iniciar implementación destructiva.
