# EL-INT-03 — Exportación HTML por disco y preparación PMD (28-12-2026)

**Resultado local: PASS. Candidato apilado sobre #249, no fusionar ni desplegar.** Sin delegación en Codex ni API de pago. El sandbox #250 queda intacto.

## Procedencia y alcance

- Main observado: `a71eda27d35397320bec3e8f810175e35457d507`.
- Base de código #249: `7b123b3e2a5b1ce22fad08b0410a274ff447db2a`, árbol `155a20f5173e8ade1d4c49a5ff1345ca5f669807`.
- Sandbox real #250: `06148be72bdc938f63bb1cf944b84a50cd11077f`, árbol `307408453317a55c3559aebea1dcfd7fe026edb0`. Validación local detached, no push al sandbox.
- Reutilizados los cinco archivos de ENERO-LITE-LEG-04/stream: integración de navegación, validación de referencias, dos pruebas existentes/ampliadas y documentación. Comparada cada diferencia contra #249; ningún cambio de la reconciliación se pierde. El grafo y exportador existentes ya aceptaban HTML serializado. No añade dependencia, motor, pin ni permiso; la escritura documental y las banderas opt-in permanecen iguales.
- El limitante anterior era retener el DOM completo (incluido el índice lateral repetido) de cada página. Ahora se conservan rutas, sets de anclas, relaciones y contenido extraído; las fases leen y escriben cada HTML por separado. Se intercambia CPU/E/S por un heap acotado en el piloto; no es una garantía de escala ilimitada.

## Verificación y equivalencia real

En checkout de #250, aplicados exclusivamente los cinco archivos del parche; Node v24.24.0, dependencias y recursos TT05/Piper preexistentes con lock idéntico. `env -u NODE_OPTIONS PUBLIC_AX_NAV_EXPERIMENT=1 npm run check:full` con V8 heap_size_limit de 2240 MiB devuelve 0:
- FAST 8/8; unitarias 329/329 (incluye prueba de disco que compara páginas, grafo, exportaciones y rechazo de referencias rotas); Astro 333 archivos, 0 errores/avisos; 409/409 pruebas renderizadas; SEMANTIC-CHECK OK.
- Astro 281 páginas en 54,74 s, 265 documentos y 265 HTML de rama; referencias 20. #250 previo falló con heap por defecto y completó en 34,79 s con max-old-space-size=6144; no comparar tiempos como benchmark controlado. No se dispone de RSS máximo de esta ejecución.
- Comparación con el dist de EL-INT-02 generado con 6144 MiB y el mismo contenido (posterior commit de #250 sólo documentaba): [evidencia de equivalencia](el-int-03-equivalence.json). 550 rutas HTML (285 no rama, incluyendo auxiliares, y 265 rama), 547 archivos idénticos byte a byte. Sólo tres difieren por el UUID aleatorio generado por FrameEjemplo (su página y dos exportaciones que la incluyen); sustituir únicamente ese UUID por el UUID nuevo devuelve igualdad exacta en los tres. No se normalizan otras diferencias. 31 páginas piloto conservadas.
- `navigation.json` y `references.json` idénticos byte a byte, incluidos IDs, padres, rutas, anclas y relaciones. `git diff --exit-code HEAD -- src/content navigation-ids.json imports semantic public package.json package-lock.json .github` sin diferencias en el checkout de #250. Los 29 recibos quedan intactos; el CLI `scripts/document-import-original.mjs` recupera el original desde el recibo compartido de Art. 1, con 185369 bytes, SHA-256 `6ddfc0e3398895e1b0a9ebc6b36375dfd5e33cb6ede888d2a8bf739f57aaf790`, igual al PDF de entrada (cmp). El código candidato tampoco toca dichas rutas.
- No se ejecutan nuevas importaciones, ni se afirma una nueva prueba física TCL/Windows, ni escalado de las 51 normas.

## Preparación conservadora PMD/TreeTable

[Propuestas de revisión](el-int-03-pmd-candidates.json): artículos 1, 2 y 3.bis completos de Ley 37/2007, elegidos para cubrir párrafos, enumeración alfabética y ordinal anidada, y apartados arábigos. Fuente y SHA-256 del bloque recibo verificados antes de transformar; se registra ID de documento, ID del bloque gestionado, procedencia, versión del corpus, hash del original y del PMD. No se consulta texto externo ni se corrigen erratas del preprocesado. Se respetan párrafos completos y numeración; raíz única, tema derivado del título editorial, sin resumen ni nuevas afirmaciones. Se desescapan sólo los delimitadores Markdown de enumeración al comparar literal y se normaliza whitespace conforme al validador vigente. No se cambia el prompt SEM-PROMPT-05.

Cada propuesta pasa `inspectProposal` (estructura, literal, numeración original, cabecera), `renderLab` (TreeTable compartida, lectura fiel), y roundtrip exacto `renderContentBlocks` → `readContentBlocks` en ruta MDX de fixture no publicada. Se confirma que el mismo bloque en la ruta real .md es rechazado deliberadamente por el contrato actual. Ninguna propuesta ha sido aplicada, validada editorialmente o aprobada; no confundir fidelidad al bloque importado con cotejo independiente de cada glifo del PDF o calidad semántica óptima. El original preservado nunca se sustituye.

## Siguiente: EL-INT-04

Superar de forma aislada y mínima la frontera Markdown/MDX: conservar ID documental, bloque, URL, literal, anclas, referencias y recibo original al permitir una representación TreeTable sin una migración global. Reutilizar transacción atómica y prueba de recuperación ya existentes, aplicar sólo las tres propuestas en una nueva rama dev/nav-sandbox-*, comprobar concurrencia, idempotencia, conflicto y recuperación, y verificar build con heap habitual. Si el contrato exige transición explícita de extensión, probarla atómicamente con idéntico slug/URL y rollback; si no puede garantizarse, mantener propuestas y Markdown. Aprobación individual y aceptación física posteriores; no producción.
