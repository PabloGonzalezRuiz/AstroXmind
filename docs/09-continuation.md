## Punto de estabilidad — 2026-12-12

La fase actual consolida código, contratos y evidencia existente. Quedan en pausa GPT-OSS y todas las llamadas a proveedores externos. La automatización de continuidad sigue este mismo alcance.

- Base publicada: `4e95a88e6ee3b5a13a1faae1a6b678a93dd8c3fa` (#216, CI 48981085541, Wiki 48981254237, Pages 48981254230). Pin productivo `0a9b5ec5e495a1da5f8539da6e59ff9823c359be`.
- Candidato unificado: [#217](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/217), reconciliado con #216. Conserva el gate histórico de equivalencia y lo reejecuta con el núcleo candidato `9a64de8a6661a51b64bad8c17099f8813a454f3e` y los tres perfiles. Incluye TT05 de identidad, numeración, LF, hash y restauración.
- PMD: SEM-PROMPT-03 es el reglamento publicado. SEM-PROMPT-04 y los casos congelados 155, 157 y 169 proceden del [checkpoint de laboratorio](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/f289d615011abb8427a8ed4fe480185c431e7674/experiments/semantic-lab/2026-12-12/checkpoint-01.json). La revisión determinista y TreeTable comparten el tratamiento de la cabecera temática con el perfil explícito `compact-legislative-root-01`. El perfil previo permanece como predeterminado. Las propuestas son material de desarrollo.
- Las ramas #194/#195 y #200–#208 quedan como antecedentes recuperables. #196 conserva el contrato pendiente de edición híbrida. Los estados de aprobación y fuentes legales siguen ligados al circuito de publicación existente.
- Criterio de estabilidad del candidato: CI y Wiki en verde para el HEAD integrado, incluidos los tests de consumidor y las tres apariencias en Chromium. La persistencia física de estilo al guardar y reabrir en Android queda en #209. La migración de primeras filas multicelda sigue después de la validación del circuito.

## Punto de continuidad — PMD-AI / MET-01 · 2026-12-11

Auditoría sobre main `f4592f13e70a3abc86fb184f04d0874a51f3472a`. PMD-EDITOR-01 y TT-ALIGN-01 aceptados físicamente 9/9; TT-TOOLBAR-01 aceptado 8/8, PR #199 publicada en c3a85992, CI 48885736750, Wiki 48885995087 y Pages 48885994938 SUCCESS. Evidencias: [editor y alineación](observability/evidence/pmd-editor-01-physical-2026-12-11.json), [barra](observability/evidence/tt-toolbar-01-2026-12-11.json). No reabrir sin defecto demostrado. No equivale a aprobación legislativa del piloto.

### Auditoría semántica y dependencias
- PR #188 ya fusionada; la entrada histórica SEM-BLIND-04 inferior no es la cola actual. SEM-PROMPT-03 sigue vigente en docs/semantic-prompt.md (blob 691f789ab3c8468128198c0358faaa14e3f438e3): cabecera separada y descriptor obligatorio, apartados hermanos. El fixture Art40 aceptado (src/lib/fixtures/pmd-editor-art40.json, blob 3c0011801606b2f6f4c51f0982282708555319bb) usa raíz única con título temático combinado y apartados hijos. Es desarrollo expuesto, no holdout. El renderLab de main (blob 3dd1a2382b413efba1e5f4550e7271f2c5661abb) reconoce la cabecera editorial mediante expresión exacta Artículo N; discrepancia con el perfil combinado. La aceptación visual no prueba compatibilidad de validación.
- PR #194, head 7aca0601838e428e0fd769f610c6dd9fc071384b, borrador experimental no fusionable directamente; CI 48783391659 y Wiki 48783391515 SUCCESS históricos. TTROOT01B_WEB confirma muestra sintética con fidelidad, estructura, numeración y cabecera; TTROOT01B_INVENTORY inventaría 169 artículos (no aprobaciones); TTROOT01B_NATIVE confirma roundtrip sintético y edición de título con pin da322a39c85a583df1020c8d2f07d68e88767965, no Desktop ni conversión de lista compacta a XMind. No fusionar laboratorio.
- PR #195 depende de rama #194, head 265e4053353a2cd3313e3fc202cf47d0794b55d2, CI 48784769574 y Wiki 48784769571 SUCCESS. SEMLAB13B2: ambas propuestas congeladas A-root-only y B pasan controles deterministas del consumidor experimental; 36 y 35 celdas, 10 números editoriales cada una, colspan de cabecera 4 y 6. No implica superioridad semántica ni aprobación humana. Art13 expuesto.
- PR #196, head 79bb04eeebd0dd4ac872c7c5205847d42edf3a4f, CI 48786357920 y Wiki 48786357871 SUCCESS históricos; abierta, no fusionable directamente. HYBRID-EDIT-01 es objetivo permanente posterior a PMD-AI, sin implementación; reconciliar contrato documental con main sin traer versiones antiguas de AGENTS/roadmap.
- No se ha localizado ni verificado en esta auditoría una integración de los paquetes externos de Gemini v1.1.1; no afirmar equivalencia ni sustituir el reglamento. Verificar manifiestos, hashes y consumidor antes de proponer adopción.

### Siguiente entrega propuesta (no ejecutada): PMD-AI-CONSUMER-01
1. Reconstruir contrato opt-in de raíz única sobre main vigente, reutilizar pruebas #194/#195 sin fusionar ramas antiguas. Comparar renderLab, inspectProposal, validatePmdCandidate y lectura Eco, núcleo fijado y formato legado; establecer matriz de capacidades y discrepancias.
2. Congelar Art40 y Art13 como desarrollo, probar cabecera combinada y negativa (título incorrecto, raíces extra, número original incorrecto, literal alterado); no cambiar PMD-AI para compensar defectos del consumidor. Conservar aprobaciones y compatibilidad legado. Definir explícitamente lectura del título temático y reversibilidad pendiente.
3. Auditar el bundle externo exacto si está accesible, comparar reglas byte a byte, versionar una única fuente normativa; solo modificar reglas con evidencia. Preparar después caso nuevo reservado, sin mostrar resultado esperado, bajo SEM-BLIND y MET-01; evaluar V06 separadamente. No generación masiva, API externa ni publicación de elaboraciones.
4. Mantener Aurora, editor y controles físicos intactos; HYBRID-EDIT-01 implementación aplazada. Objetivo posterior: circuito generación/revisión/estudio y cobertura TAI.

## SEM-BLIND-04 — ensayo Art159 preparado, 2026-12-10

PR #188 abierta; HEAD de controles iniciales 52d4d999117744577b593e0d0b2fd7bed8e7f0fd, CI #1101 (48622015400) y Wiki #1132 (48622015446) en ejecución al consultar. Pages #726 anterior pendiente. No fusionar sin controles verdes del HEAD final. El caso Art159 es desarrollo previamente expuesto, no reserva independiente. Petición congelada en `experiments/semantic-blind/art159-v001/request.txt`, commit 3d95943c28e96492ed6f8dc676f7d467f14bf906, construida con SEM-PROMPT-03 (blob 691f789ab3c8468128198c0358faaa14e3f438e3) y literal BOE https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229#a159 consultado 2026-12-10. No contiene elaboración histórica. Referencia candidata reservada: commit 74da7c0c510aaac4661e593b012b815e6ca85b07, ruta src/content/docs/fuentes/legislacion/000_constitucion-1978/1830-articulo-159.mdx, blob 2fca432d279f459d6443faf7e36f8136f7b341b9; solo consultada primera línea y metadatos, aceptación exacta del cuerpo aún no acreditada (manifiesto histórico indica sin-elaborar). Verificar aceptación y extraer PMD únicamente después de congelar propuesta. Siguiente: ejecutar petición exacta en conversación temporal nueva sin consultar referencia, guardar respuesta y validar con CLI, congelar evidencia por commit antes de abrir histórico. No Work, API externa, lotes, ni cambios a aprobaciones.

## SEM-DOC — laboratorio de texto plano publicado · 2026-12-10

PR [#184](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/184) fusionada en `4e0f8683e753f52c433636eee32d91462770de91`. [CI main 48594447388](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48594447388), [Wiki Build 48594793594](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48594793594) y [Pages 48594793686](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48594793686) SUCCESS. Pages descartó la ejecución disparada por el CI del commit documental anterior, como prevé el control de main vigente.

Validación directa de [`/sem-document/`](https://pablogonzalezruiz.github.io/AstroXmind/sem-document/) en Chromium 158: 12/12 casos. Piloto de 169 artículos y literal canónico del 76, limpieza, división, rechazo de cabeceras ambiguas, conservación de la salida anterior y muestra con texto ajeno al piloto. Las acciones observadas no enviaron escrituras y recargar restauró el piloto. El MDX del 76 mantiene el blob de la aprobación `515020f`.

Queda pendiente el alta automatizada de leyes en el catálogo. Siguiente: definir en una sola entrega el flujo mínimo para incorporar una segunda ley de prueba como contenido, reutilizando fuente oficial, versión, identidad y comprobación literal. Las reglas experimentales permanecen en #169.

## SEM-DOC — PR acotada del laboratorio de texto plano · 2026-12-10

PR [#184](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/184) preparada sobre main en `8c2c718aa4b1a333952608cc2ff883ef9512d396`. Incluye limpieza de transporte, división conservadora, conservación de la salida anterior y regresiones. Utiliza el lector canónico que se integró en #183. El generador, la auditoría experimental y la alineación XMind siguen en #169.

[CI 48593521586](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48593521586) y [Wiki Build 48593521573](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48593521573) SUCCESS. En local, 38 pruebas semánticas y 353 del build pasaron. Chromium 158, 12/12 casos: incluye una muestra ajena a la Constitución, con artículos 12 y 13, que se pega y divide sin escrituras. Confirmado el literal canónico del Artículo 76 en el piloto.

Para probar otra ley en el laboratorio basta pegar texto plano con cabeceras claras. La incorporación de leyes al catálogo sigue pendiente de automatizar: exige fuente oficial, versión e identidades. El objetivo es reutilizar los controles del lector para que el alta ordinaria sea una operación de contenido.

Siguiente: revisar #184, fusionar y confirmar Pages y el laboratorio publicado si se aprueba su publicación. Agrupar la verificación y el cierre en una entrega.

## SEM-DOC — correcciones del laboratorio verificadas · 2026-12-10

PR [#169](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/169) actualizada en `2f37b37f6d2c63451a9e6b71489c689419a44b19`. El analizador rechaza las líneas de cabecera abreviada `Art. N` sin bloquear referencias dentro de una frase. La interfaz mantiene los nodos y el estado de la última salida válida al editar o rechazar una entrada, los marca como resultado anterior y sustituye el resultado y retira el aviso al completar otra ejecución válida.

Regresión del analizador para espacio, tabulador, abreviatura sin espacio, mayúsculas y referencias dentro de prosa. `npm run build`: 353/353. Chromium 158 sobre el build local: 11/11, incluidos los dos fallos previos, conservación del despliegue de una fila, sustitución en limpieza y división y coincidencia del literal del Artículo 76. [CI 48592479198](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48592479198) y [Wiki Build 48592478889](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48592478889) SUCCESS.

Siguiente: preparar una PR acotada sobre main con el laboratorio de texto plano de fases 01–02 y sus pruebas, reutilizando el lector canónico de #183. El generador, la auditoría experimental y la alineación XMind siguen en #169. Publicación pendiente de la PR acotada.

## SEM-DOC — validación del build de PR #169 · 2026-12-10

Validado el commit `84ddd58d0199ca6c42dd20b3f6c9c2107114bbec` de la PR [#169](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/169). `npm run build` generó 250 páginas y sus 353 pruebas pasaron. En Chromium 158, con el build servido localmente en `/sem-document/`, 9 de 11 casos pasaron. OK: carga de 169 artículos y coincidencia del literal del 76 con su fuente canónica, limpieza de transporte sin alterar puntuación ni espacios internos, división con referencias internas y cabecera con punto, rechazo de preámbulo, saltos, duplicados, artículos vacíos y cabeceras con título. Al recargar se recupera el piloto y las acciones observadas solo solicitaron GET.

- FAIL de análisis: una línea aislada `Art. 2` dentro del cuerpo se acepta como parte del artículo anterior. Reproducción: `Artículo 1\nA\nArt. 2\nB`. El estado anuncia reconstrucción exacta de un artículo; debe rechazar la cabecera ambigua.
- FAIL de interfaz: después de una división válida de dos artículos, editar y dividir una entrada con salto de numeración muestra el diagnóstico y elimina ambos resultados. El contrato prevé conservar la última salida válida. Debe quedar visible y marcada como anterior.

Propuesta: mantener #169 abierta. Corregir ambos casos y verificar regresiones y el build antes de preparar una PR acotada para publicar las fases 01–02 como laboratorio de texto plano sin persistencia. Mantener el generador V1–V5, la auditoría experimental y la alineación XMind en #169 para revisión independiente. El lector canónico ya está integrado por #183.

## SEM-DET-01 — PR #169 reconciliada con el lector integrado · 2026-12-10

PR [#169](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/169) actualizada en `84ddd58d0199ca6c42dd20b3f6c9c2107114bbec` sobre main `2904fde1ebbcec5802937a2518402f8526813484`. La auditoría y el laboratorio reutilizan el lector de #183, idéntico al de main. La regresión canónica del Artículo 76 se ejecuta desde `semantic-persist.test.mjs`; el laboratorio conserva su prueba de reconstrucción exacta de 169 artículos. El MDX, la aprobación y las reglas experimentales se conservaron.

[CI 48590319040](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48590319040) y [Wiki Build 48590319044](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48590319044) SUCCESS. En local pasaron `npm run check`, integridad semántica y la prueba Python de alineación XMind. #169 sigue abierta para decidir el alcance de publicación.

Siguiente: revisar el build del laboratorio `/sem-document/` en la rama, comprobar limpieza, división y rechazo de entradas ambiguas, y revisar qué parte de #169 conviene publicar antes de fusionar.

## SEM-SOURCE-READER — lector canónico integrado y publicado · 2026-12-10

PR [#183](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/183) fusionada en `8dd21134511252fd44d75b136806c72a38293eef`. Los controles de la PR estaban en verde y main solo había avanzado en este registro. [CI main 48588467012](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48588467012), [Wiki Build 48589028196](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48589028196) y [Pages 48589028117](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48589028117) SUCCESS. Pages reutilizó el artefacto validado.

Tras el despliegue, el [Artículo 76](https://pablogonzalezruiz.github.io/AstroXmind/fuentes/legislacion/000_constitucion-1978/0890-articulo-076/) muestra título verde y la etiqueta «Elaboración validada.». Sus dos apartados numerados coinciden con la fuente canónica y con el [BOE oficial](https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229#a76). El blob del MDX es idéntico al de la aprobación `515020f`.

Siguiente: reconciliar #169 con el lector integrado en main, resolver el solapamiento del lector y conservar el laboratorio y las reglas experimentales en esa rama. Verificar CI de #169 y registrar el resultado antes de decidir su publicación.

## SEM-SOURCE-READER — PR acotada verificada · 2026-12-10

PR [#183](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/183) abierta sobre main. Incluye el lector de solo lectura, el control de identidad por ruta registrada y la regresión del Artículo 76. La prueba coteja literal y hash con la aprobación persistida, rechaza cambios de literal o identidad y comprueba los 169 artículos en orden. El MDX conserva el blob `6b3b671599132fadc11950f6a66fae45c6df7a96` y la aprobación `515020f`.

En `7e1d7d88137a1a89bd9748bd33954ac0a22505b2`, [CI 48587689829](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48587689829) y [Wiki Build 48587689729](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48587689729) SUCCESS. En local, 33 pruebas semánticas, 8 de seguridad e integridad semántica OK. Laboratorio y reglas experimentales continúan en #169.

Siguiente: comprobar la base y los checks de #183, fusionar si siguen válidos y verificar CI, Pages y el Artículo 76 publicado. Reconciliar #169 con el lector integrado al retomar el laboratorio.

## SEM-DET-01 — lector de fuente canónica validado en PR #169 · 2026-12-10

La PR [#169](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/169) incorpora main. El lector documental y la auditoría determinista consultan el registro canónico para el Artículo 76. La auditoría confirma `canonical-literal` y `skipped-validated`. La prueba verifica el hash de la aprobación persistida, rechaza un literal discrepante y confirma la reconstrucción exacta de 169 artículos. El MDX del 76 conserva el blob `6b3b671599132fadc11950f6a66fae45c6df7a96` y la aprobación de `515020f`.

En `905d6299331b275730075d8c01424099be1623d5`, [CI 48586728503](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48586728503) y [Wiki Build 48586728916](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48586728916) SUCCESS. Se corrigió el acceso al motivo de rechazo que detectó el primer chequeo TypeScript. Pruebas semánticas, seguridad e integridad OK. La PR sigue abierta porque incluye el laboratorio y la investigación experimental V1–V5.

Siguiente: preparar una PR acotada sobre main con el lector canónico de solo lectura y su regresión. Mantener el laboratorio y las reglas experimentales en #169 para revisión independiente. Coordinar con #138, #168 y #172 antes de ampliar el piloto.

## SEM-SOURCE-01B — piloto Artículo 76 publicado · 2026-12-10

PR [#173](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/173) reconciliada con main y fusionada en `be03dfac8f52d55ff0b92a3a1d7472b70cdc946c`. Fuente literal independiente en `semantic/sources/constitucion-1978/articulo-076/original.md`, SHA-256 `918271893452a69ab5bd8e70ab44cc9bf098b9570e3495fbf07e9aa15617fcad`. La prueba coteja la fuente, la copia BOE y la aprobación persistida de `515020f`. El MDX conserva el blob `6b3b671599132fadc11950f6a66fae45c6df7a96`. El catálogo sigue filtrando documentos sin elaboración.

32 pruebas semánticas, 8 de seguridad e integridad semántica OK en local. CI de PR 48574470249 y Wiki de PR 48574470287 SUCCESS. CI main [48575018761](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48575018761), Wiki [48575376831](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48575376831) y Pages [48575376659](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48575376659) SUCCESS. Tras Pages, la página pública muestra el estado verde y ambos apartados numerados coinciden con la fuente canónica.

Siguiente: revisar #169 sobre main y adaptar el lector determinista al contrato de fuente canónica con un caso acotado y de solo lectura. Coordinar con #138, #168 y #172 antes de ampliar el piloto. La aprobación existente sigue vigente.

## LEG-APPROVAL-01D — Artículo 76 publicado en verde · 2026-12-10

La aprobación humana de `515020f0266bf01ee6674d3cc4fd36a4b9e32a1f` sigue vigente. La PR [#182](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/182), fusionada en `9a6e43b8f88a1e9a34cc4c01564d04c7408c9aa2`, conserva el MDX con el mismo blob `6b3b671599132fadc11950f6a66fae45c6df7a96`. El CI [48553258582](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48553258582) fallaba porque los casos de transición y de interfaz tomaban como pendiente el documento ya validado. Ambos usan ahora la revisión pendiente fija en `tests/fixtures/art76-pending.mdx`, con las aserciones y la protección de validadas vigentes.

CI de PR [48553857342](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48553857342), Wiki de PR [48553857453](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48553857453), CI de main [48554234509](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48554234509), Wiki de main [48554568763](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48554568763) y Pages [48554568384](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/48554568384): SUCCESS. Pages reutilizó el artefacto del CI exacto. En el [Artículo 76 publicado](https://pablogonzalezruiz.github.io/AstroXmind/fuentes/legislacion/000_constitucion-1978/0890-articulo-076/) se verificaron el título verde, la etiqueta «Elaboración validada.» y los dos apartados numerados, idénticos al [BOE oficial](https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229#a76).

Siguiente: reconciliar la PR #173 con main y adaptar su prueba de fuente canónica para comprobar la aprobación existente o usar la muestra pendiente si necesita probar una transición. Conservar hash, PMD e identidad del Artículo 76. La aprobación existente es suficiente.

## TT-WRAP-01A — aceptación visual física 2026-12-09

PR #154 fusionada en d062949fec67e1efb7e558f8e64ad51147f282ae; CI 48270222359 y Wiki 48270512640 SUCCESS; Pages 48270512695 completado según captura. Pablo confirma OK visual en /sem-review/: dos celdas, segunda con cinco líneas internas, sin nodos adicionales. Pendiente TT-WRAP-01B reversibilidad XMind y Eco; no extrapolar aceptación. PR #153 conserva contrato semántico pendiente.


## TT-WRAP-01 — integración en revisión

Pin da322a39c85a583df1020c8d2f07d68e88767965 validado en Ubuntu y Windows. Saltos explícitos dentro de una celda; la lectura normaliza espacios. Pendiente CI AstroXmind y prueba física. Coordinar prompt con PR #153.
## SEM-REVIEW editorial source — cierre técnico 2026-12-09

PR #152 fusionada en 3c5fbe312154125486040056f64a440edfd8387d. CI #969/#970, Wiki #999/#1000 y Pages #671 SUCCESS. Pages descargó validated-site 16260836915, SHA256 c87957cc1852fa97b9e65a6053915b4dcb8607fc7de2db3cede203ce4700a254 verificado; desplegó github-pages 16260068298, SHA256 8b59c280ce94ba4566715bc85073c1df5fc7eea47fde50c31158c6c89f5ba232, versión exacta del commit. Fuente visible y copia completas, literal/hash separados. Pendiente aceptación física Art10: recuperación inicial, cambio de artículo, copia y comparación literal; HTTP independiente no verificado. No repetir CI/Wiki verdes. TT-06.5 y SEM-PERSIST-01 abiertos; PR #134 suspendida; Aurora intacta.

## LEG-HEADER-01 — cierre técnico 2026-12-09

100 artículos normalizados; PR #151 fusionada en 770df3057cc1925daed7ff3aa40bd1ba5d611b8a. CI #967, Wiki #997 y Pages #669 SUCCESS. Artefacto 16259971355, SHA256 750f1739bb4438114877da63d2926f543c157d0134c334d08dbd0eff6a0a79f2 verificado en logs de Wiki y Pages. Aceptación física pendiente; no repetir auditoría. Siguiente: SEM-REVIEW-CATALOG-01 tras aceptación; TT-06.5 y SEM-PERSIST-01 abiertos, PR #134 suspendida, Aurora intacta. OBS diagnóstico no bloqueante.

## DOC-SYNC-01 — prioridad operativa 2026-12-09

Consultar [hoja de trabajo consolidada](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/fix/leg-header-01/docs/2026-12-09-workplan.md). Prevalece sobre prioridades históricas incompatibles. LEG-HEADER-01C primero: migración controlada con reviewSources, inventario de 100 candidatos, checkpoint df7fbbf7 (30 comunicados, elegibilidad y literalidad global aún pendientes). Cabecera editorial única, fuente BOE byte a byte, proteger elaboraciones e identidades; comparación y copia sin duplicación. DEV-COST y CHAIN-01 vigentes; OBS diagnóstico no bloqueante; controles críticos obligatorios. Aurora intacta, TT-06.5 y SEM-PERSIST-01 abiertos, PR #134 suspendida. No Work/Codex. No publicar ni declarar aceptación sin evidencia. Coordinar por HEAD y no sobrescribir cambios concurrentes.

## SEM-HEADER-01 / SEM-CLIPBOARD-01 — aceptación física OK

Pablo confirma ambos criterios OK, sin observaciones, PR #149 / Pages #666. Captura muestra cabecera hermana y numeraciones; copia de bloque de código confirmada expresamente. Cerrar ambos en alcance piloto Art70, no extrapolar otros dispositivos ni calidad semántica general. Siguiente SEM-REVIEW-CATALOG-01: selector de artículos constitucionales publicados sin elaboración detectada, fuente BOE única, título documental, hash y commit verificado si coincide con Git; sin guardar, descartar propuesta sólo con confirmación. Excluir registros existentes y documentos elaborados. Pendiente CI y Pages. TT-06.5 y SEM-PERSIST-01 abiertos, PR #134 suspendida, Aurora intacta.

## SEM-HEADER-PROD-03 — publicación confirmada

PR #149 fusionada en a3ab6fb8bf6c703cee130f92591b5d51c9ab5bb7. CI #961, Wiki #991 y Pages #666 (48187148641) SUCCESS; artefacto 16228848856 SHA-256 65481d5c4a3157706fc7c8990c1da7c6f408732a42bc12a649eebbaee8e076bb. Pages verificó SHA y run, reutilizó artefacto y rechazó despliegues obsoletos. Pendiente aceptación física focalizada de cabecera Artículo 70 y copia literal desde bloque de código ChatGPT en /sem-review/. No repetir pruebas anteriores. TT-06.5 y SEM-PERSIST-01 abiertos; PR #134 suspendida; Aurora intacta. HTTP independiente no comprobado.

## SEM-HEADER-01 / SEM-CLIPBOARD-01

Producción anterior: CI #959, Wiki #989, Pages #665 SUCCESS; artefacto 16229315068. Pablo confirma acceso y copia directa correcta; falta cabecera Artículo 70. Copia de respuesta Markdown deformada observada (escapes y entidades). Aceptación parcial, no extrapolar criterios no confirmados. Nuevo prompt con identidad y título independientes, bloque de código copiable, cabecera hermana no legible exacta; validador exige cabecera y conserva literal. Fixture anterior ampliado con cabecera editorial, no nueva ejecución IA. No cambia fuente legal. Pendiente CI y Pages de esta revisión. TT-06.5 y SEM-PERSIST-01 abiertos; PR #134 suspendida; Aurora intacta.

## SEM-BATCH-REVIEW-02 — propuesta generativa Art70

PR #147 producción CI #956, Wiki #986 y Pages #664 SUCCESS. PR #148 head 8183de0 CI #957 y Wiki #987 SUCCESS. Propuesta completa generada por ChatGPT manual, modelo no certificado, guardada exclusivamente como fixture de prueba, sin alterar artículo ni aprobar. Cotejo textual normalizado independiente correcto; regresión con renderLab real pendiente CI del nuevo head. Mantener TT-06.5 y SEM-PERSIST-01 abiertos, PR #134 suspendida y Aurora intacta. No publicar antes de controles verdes.

## SEM-ENGINE-IDENTITY-01 — decisión de arquitectura (2026-12-08)

Pablo aprueba IA generativa como primera etapa para artículos nuevos, verificación determinista de literalidad, numeración y estructura formal, y revisión humana independiente. AI.SEM 0.1.0 local queda experimental; no presentarlo como IA generativa. Selector de planificación debe identificar tipo, versión y disponibilidad; no activar ejecución ni escrituras. Trazabilidad futura: agente real, versión de instrucciones, commit y ruta de origen verificables; no inventar datos históricos. Prueba guiada de Art69: documento, catálogo, rama Capítulo I, filtros borrador/validados y manifiesto plan-only correctos; un candidato, cero conflictos/incidencias. Rama ajena no comprobable porque selector deriva de ancestros de objetos. Usabilidad pendiente (IDs técnicos, explicaciones); aceptación total no concedida, dispositivo no confirmado. Siguiente: propuesta generativa manual y revisión individual, sin guardar ni alterar originales. TT-06.5 y SEM-PERSIST-01 abiertos, PR #134 suspendida, Aurora intacta.

## SEM-BATCH-UI-VERIFY-01

PR #145 fusionada en 0daa70211e22edb9be797fab561f871606d04785 tras CI #950 y Wiki #979 SUCCESS. PR #146 prueba DOM PASS en CI #951; astro check TS7006 por parámetro id implícito, corregido con tipo string. Revalidar head reconciliado antes de publicar /sem-batch/. Aceptación física PC/TCL pendiente; no cerrar TT-06.5 ni SEM-PERSIST-01, PR #134 suspendida.

## SEM-BATCH-UI-01 — panel de planificación publicado

Ruta `/sem-batch/`: inventario real derivado en build, filtros catálogo/documento/rama y estado; ley/convocatoria deshabilitadas hasta asociación explícita. Candidatos/excluidos/conflictos y manifiesto consultable. Validadas siempre protegidas; sin PAT, red, escritura ni transformación. Diseño adaptable con controles de 44px. Prueba DOM con inventario real y registro protegido. Pendiente aceptación física TCL y publicación. TT-06.5 y SEM-PERSIST-01 abiertos; PR #134 suspendida. No Aurora.

## SEM-BATCH-CATALOG-02 — inventario publicado de solo lectura

Adaptador `scripts/semantic-inventory.mjs` usa las mismas entradas y validación del índice de navegación; excluye borradores y obtiene objetos existentes de comentarios semánticos. Conserva ID documental y de objeto, ancestros explícitos, revisión, hashes y versión de agente. Comprueba fuente literal de sección BOE explícita y única, integridad del registro y tabla única; ambigüedad bloquea candidatura. No atribuye ley/convocatoria sin relación canónica explícita; estos ámbitos quedan pendientes. No convierte tablas antiguas ni reconstruye texto. No publica inventario ni realiza escrituras. Prueba crítica sobre Art69 sin modificar su contenido. Siguiente: validar y conectar panel de planificación; TT-06.5 y SEM-PERSIST-01 abiertos, PR #134 suspendida. No Aurora.

## SEM-BATCH-PLAN-01 — planificación sin escritura

Contrato puro en `src/lib/semantic-batch-plan.mjs`: recibe inventario explícito con identidad, ámbito, estado, revisión, hashes y agente. Filtra documento/rama/ley/convocatoria/catálogo; detecta IDs duplicados incluso fuera del ámbito, fuentes cambiadas, snapshots inválidos y agentes incompatibles. Excluye validadas por defecto; incluirlas requiere autorización explícita y filtro de estado, y conserva requisito de aprobación individual. Devuelve manifiesto sin texto fuente ni credenciales; no transforma, no guarda ni publica. Prueba crítica integrada en suite semántica. Pendiente catálogo real y panel Wiki/TCL; no afirmar aceptación física. TT-06.5 y SEM-PERSIST-01 abiertos; PR #134 suspendida. No Aurora.

## Cierre verificado OBS-LITE-01 / TEST-LITE-01 / CI-LITE-01 — 2026-12-08

PR #142 fusionada en `c13a2dd738043c0d3ae453c728aa205a40f6d96d`; CI #944 (48158807636), Wiki Build #974 (48159176156), Pages #659 (48159176224) y auditoría #42 (48158807475) SUCCESS. Artefacto 16213442702, `validated-site-c13a2dd738043c0d3ae453c728aa205a40f6d96d`, digest SHA-256 `2f468bb2fdecd856ce3c6509ed5688ac19c6cf00cc7bcc3fb85f6bbbcd34e863`. Wiki y Pages verificaron run/SHA y descargaron sin recompilar; comprobación final de SHA y despliegue OK. Comparación con main 282b19d (CI #941, Wiki #971, Pages #658): builds 3→1 (-66,7%), tiempo de pasos build 199→71 s (-64,3%), suma de cinco jobs 397→201 s (-49,4%), latencia desde inicio job CI hasta fin deploy 118→148 s (+25,4%). Una muestra, no minutos facturados. DEV-COST registra datos históricos verificados. Cerrar las tres tareas LITE; mantener OBS exclusivamente diagnóstico no bloqueante y controles críticos independientes. Siguiente: retomar transformación semántica contextual Wiki/TCL, revisar estado real y elegir primer paso independiente de SEM-PERSIST-01 y PR #134 suspendida. TT-06.5 abierto; no Aurora, Work ni Codex.

## CI-LITE / DEV-COST — entrega PR #142

CI produce un artefacto `validated-site-<SHA>` sólo en push de main tras pruebas críticas. Wiki Build y Pages consumen el run CI exitoso exacto, verifican repositorio, workflow, evento, rama y SHA vigente; Pages vuelve a comprobar main antes de desplegar. PR mantiene ambos checks y compilaciones hasta poder inspeccionar protección (403). Empaquetado Windows manual conserva build propio. Pages manual reutiliza CI exitoso de main. `npm run test:semantic` y `npm run test:security` son críticos (incluyen privacidad/transporte, no evidencia OBS). `npm run dev:cost` es nueva herramienta informativa local porque no se localizó una anterior; no bloquea. Ahorro en main 3→1 builds de wiki confirmado en producción; ver cierre superior. No cerrar TT-06.5 ni SEM-PERSIST-01, PR #134 suspendida.

## Política vigente — TEST-LITE-01 / CI-LITE-01 (2026-12-08)

La integridad semántica se verifica con `npm run semantic:check`, independientemente de OBS. OBS es diagnóstico de ejecución no bloqueante; las referencias históricas a OBS-GATE obligatorio quedan derogadas. `npm run test:visual` y `npm run test:diagnostics:full` quedan bajo demanda; Chromium se ejecuta en CI manual. Mantener pruebas críticas de seguridad, identidad, persistencia, reversibilidad y compilación. No modificar Aurora. TT-06.5 y SEM-PERSIST-01 abiertos; PR #134 suspendida. No Work/Codex. Agrupar cambios y no repetir controles verdes. La reutilización entre workflows requiere verificar procedencia, SHA y permisos; no retirar checks requeridos sin verificar protección.

# Reanudar AstroXmind

## PRIORIDAD VIGENTE — SEM-OBJ-02 / SEM-REVIEW-01 / SEM-BATCH-01 (2026-12-08)
Primero transformación semántica contextual Wiki/TCL, antes de AI-INBOX; TT-06.5 y AI-INBOX aplazados ABIERTOS. TreeTable, Matrix, Tree y futuras representaciones comparten registro versionado de agentes, compatibilidad y valor predeterminado; sólo TreeTable se implementa en primer piloto. Fuente Markdown exacta independiente de elaboración y representación; nunca reconstruir una fuente legal sin marcar incertidumbre. Identidad persistente de objeto, SHA-256 de fuente, versión de agente y revisión; estados raw/draft/review/validated/rejected; aprobación de revisión y contenido concretos, actualización independiente, protección de validadas. Modificar una propuesta no invalida automáticamente una versión publicada. Guardado manual mediante editor existente, historial Git y revisiones anteriores; sin credenciales IA ni publicación automática. Procesamiento masivo por documento, rama, legislación, convocatoria y catálogo; excluir validadas por defecto, autorización explícita incluso para preparar sustitución de validadas. Políticas manual/diferida/masiva; inicialmente manual. Ver docs/48-formateo-semantico-legislacion.md. Piloto local determinista limitado art.56, no afirmar IA generativa ni generalización. No modificar Aurora. Agrupar PR y prueba esencial OBS-GATE. PR #132 producción #912/#942/#653 SUCCESS. PR #133 fallo ID no reservado: reservar doc-000232. Mantener código y datos privados intactos.
 

## PRIORIDAD VIGENTE — CIRCUITO-TCL-01 (2026-12-08)
Por decisión expresa de Pablo, prevalece sobre todas las colas históricas: completar primero un circuito vertical pregunta→temario→Wiki→estudio TCL→XMind, luego escalar TAI 2025 LIBRE hasta COVER-01. TT-06.5 y #93 ABIERTOS pero aplazados; no abrir más bancos Eco, ni aceptación Windows/iPhone salvo bloqueo real del circuito. Conservar aceptación TCL y demás evidencias. No modificar Aurora. No publicar datos privados.
Agrupar cambios relacionados en una PR por entrega funcional; minimizar nuevas pruebas a contratos imprescindibles y defectos demostrados. Mantener OBS-GATE y pruebas existentes; no repetir manualmente controles verdes ni consultas continuas a workflows, verificar al final de un lote. No desactivar controles ni declarar aceptación sin evidencia. Auditoría CI: check ejecuta pruebas DOM; build ejecuta pruebas renderizadas; CI y Wiki Build construyen ambos y ejecutan OBS-GATE; Pages repite build/gate. OBS-GATE vuelve a ejecutar pruebas declaradas incluso cuando ya se ejecutaron. Diseñar reutilización de artefacto validado por SHA y evidencia de pruebas del mismo commit; no introducir bypass por variable sin verificación ni cambiar protección de despliegue. Antes de cambiar workflows comprobar contratos y permisos; priorizar entrega funcional sobre refactor CI. 
Camino crítico: piloto público de una pregunta de elaboración propia (no oficial) sobre art. 56, solución/explicación plegada y vínculo a fragmento existente con IDs; estudiar en TCL; después integrar formato neutral PMD/IR y exportación XMind en copia privada preservando identidades; incorporar segunda pregunta sin duplicar; ampliar corpus TAI. No adelantar segunda convocatoria, SVG, cache Eco, Matrix avanzada. Piloto público mínimo en /fuentes/circuito-tcl/; no equivale a importación/exportación ni a COVER-01. PR #131 producción CI #910, Build #940, Pages #652 y tres OBS-GATE SUCCESS. PR #132 CI #911/Build #941 SUCCESS, merge 05068f1b, producción #912/#942/#653 pendiente al inicio. 


## Actualización operativa · VIS-02 legibilidad · 2026-12-07

VIS-02 FAIL físico comunicado por Pablo en artículo 55: títulos contextuales partidos en fragmentos de pocas letras (incidencia #93 comentario 7490282339). PR #108 fusionada en `37ff1758de184f907bc1084a2de96b7bf52f4a46`; head validado `159a4cd173f88ee89a47b58079c7ab7f72766da1`. CI #808, Wiki Build #841, ambos OBS-GATE y laboratorio independiente success. Logs confirman PASS de VIS-02/03/04 y de VIS-02 contextual hierarchy preserves complete labels and adapts options to available width. Pages pendiente de confirmar.

Se reduce sangría de ancestros y del árbol general, preservan palabras completas en Eco (overflow-wrap:normal), opciones con selector propio y ancho reducido, adaptación por container query a panel de hasta 14rem (opciones debajo del título); jerarquía, identidad y acciones se conservan. Evidencia docs/observability/evidence/vis02-readable-tree.json. Pruebas DOM y contratos CSS no acreditan geometría visual ni desbordamiento de palabras largas. Repetir VIS-02 tras Pages en artículo 55 https://pablogonzalezruiz.github.io/AstroXmind/fuentes/legislacion/000_constitucion-1978/0650-articulo-055/ y banco Eco https://pablogonzalezruiz.github.io/AstroXmind/fuentes/banco-eco/, distintos anchos de panel y profundidades: títulos legibles sin cortes arbitrarios, sin desbordamiento, sangría contenida, opciones accesibles, navegación y menú exclusivos, resaltado correcto. No cerrar hasta aceptación física. VIS-01 sigue pendiente de repetir tras PR #106, VIS-03/04, ECO-LOAD-SEEK y R6-MD-C pendientes.

KEY-01 TreeTable Windows Chrome OK físico tras PR #107 y Pages #615, ocho criterios superados, sin observaciones (#93 comentario 7490251421). Pages #615/#616, Build #839/#840 y CI #807 confirmados success; CI #806 cancelado. KEY-01 Markdown pendiente; no extrapolar ni repetir KEY-03. Continuar KEY-02, NORM-01, UI-01 conforme banco. OBS-GATE obligatorio. No cerrar TT-06.5.


## Actualización operativa · KEY-01 plegado y Espacio · 2026-12-07

KEY-01 FAIL físico comunicado por Pablo: al pulsar Espacio durante lectura de TreeTable inicialmente plegada, la tabla se pliega y vuelve a abrir repetidamente; captura Eco en pausa y nodo resaltado. Incidencia #93 comentario 7489920042. Versión servida no confirmada. PR #107 fusionada en `f26d3049c038977d83f6bcd1fea3b7d650ab43fc`; head validado `66a87444fe38960efd3490750c7d3b08e27c4fc0`. CI #805, Wiki Build #838, ambos OBS-GATE y laboratorio independiente success. Log confirma PASS de KEY-01 Space on focused fold controls pauses without native activation or autorepeat. Pages pendiente de confirmar.

Eco consume Espacio durante sesión activa desbloqueada sobre sus botones propios de plegado, plegado global, lectura y pausa, también cancela acción nativa de autorepetición sin alternar pausa. Campos editables y otros controles conservan comportamiento nativo; fuera de lectura se conserva activación normal del plegado. No se modifican reglas de flechas KEY-03 ni Escape KEY-02. Evidencia docs/observability/evidence/key01-space-fold.json. Regresión DOM simula activación nativa, no prueba física; no afirmar causa completa del bucle confirmada. Tras Pages repetir KEY-01 Windows Chrome en banco sintético Eco https://pablogonzalezruiz.github.io/AstroXmind/fuentes/banco-eco/: leer tabla inicialmente plegada, saltar a hijo legible, foco en control de plegado/plegado global, Espacio pausa sin plegado, mantener Espacio no alterna, Espacio reanuda, no audio superpuesto, detener restaura plegado, Espacio fuera de sesión vuelve a plegar; comprobar también Markdown y campos de edición. Registrar versión y entorno; no extrapolar. VIS-01 sigue FAIL pendiente de repetir tras PR #106, VIS-02/03/04, ECO-LOAD-SEEK y R6-MD-C pendientes; no cerrar TT-06.5. OBS-GATE obligatorio.


## Actualización operativa · VIS-01 corrección · 2026-12-07

VIS-01 FAIL físico Windows Chrome tras PR #105 (incidencia #93 comentario 7489724541): botón visible, otros cinco criterios no superados; captura muestra árbol izquierdo oculto, espacio no recuperado y TOC derecho colapsado horizontalmente. No atribuir una causa única confirmada. PR #106 fusionada en `4ee97738524b9b7da30ac7f6d187e8abf4d54b56`; head validado `b6d2f0b3784387b42752d2488329734ce8b983dd`. CI #802 y Wiki Build #835 success; ambos OBS-GATE y laboratorio independiente success. Log Build confirma literalmente PASS de regresión sobre HTML compilado del banco Eco y resolución de ID alternativo. Pages pendiente de confirmar.

Se resuelve panel real mediante ancestro de [data-sync-sidebar], se marca panel controlado y actualiza aria-controls; si falta panel, botón oculto. CSS intenta liberar ancho y padding del marco principal; conservar aislamiento móvil. La geometría real del TOC derecho y la distribución de columnas no quedan demostradas por JSDOM; comprobar explícitamente en navegador. Evidencia docs/observability/evidence/vis01-real-sidebar.json. Después de Pages repetir VIS-01 seis criterios más TOC derecho legible y sin columna estrecha; no cerrar si falla. Luego VIS-02/03/04, ECO-LOAD-SEEK, R6-MD-C. Banco https://pablogonzalezruiz.github.io/AstroXmind/fuentes/banco-eco/. OBS-GATE obligatorio. No repetir KEY-03 ni pruebas aceptadas sin motivo.


## Actualización operativa · VIS-01 a VIS-04 · 2026-12-07

PR #105 fusionada en `9f85f0079aaabc3db129bee28dcb141261f81648`; head validado `9e91886c21c64cb846ea12f05e3a1a18ece10348`. CI #799, Wiki Build #832, ambos OBS-GATE y laboratorio independiente success. Empaquetado Windows omitido por workflow. Pages pendiente de confirmar. Evidencia: docs/observability/evidence/eco-visual-navigation.json.

VIS-01: botón de escritorio independiente del menú de cabecera y del menú móvil de Starlight, accesible con aria-expanded, estado por página, breakpoint 50rem; reapertura revela documento actual. VIS-02: cuadrícula de dos columnas para título y opciones en el árbol Eco, subárbol y menú a ancho completo. VIS-03: contención del marco, un scrollport por tabla, tabla real en ambos perfiles y ancho mínimo reducido para tbody con una sola fila. VIS-04: se conservan perfiles y plegado; pruebas de contrato no equivalen a geometría real ni a aceptación fullscreen. La captura del usuario mostró tablas plegadas según configuración del banco; no se ha demostrado una regresión de PR #104 en geometría.

Orden obligatorio tras confirmar Pages: aceptación física VIS-01 (ocultar/recuperar árbol, espacio recuperado, menú móvil independiente), VIS-02 (títulos y opciones alineados, navegación y menú contextual), VIS-03 (tablas contenidas, desplazamiento horizontal cuando necesario), VIS-04 (desplegar y plegar ambas, pantalla completa y retorno sin pérdida de estado). Banco https://pablogonzalezruiz.github.io/AstroXmind/fuentes/banco-eco/. Registrar entorno y versión servida si disponible; no extrapolar. Después ECO-LOAD-SEEK y R6-MD-C, ambos aún pendientes de aceptación física. Continuar demás pruebas pendientes sin repetir casos aceptados ni KEY-03. OBS-GATE obligatorio. No cerrar TT-06.5.


## Actualización operativa · ECO-LOAD-SEEK / R6-MD · 2026-12-07

PR #104 fusionada en `e2ce94e63e78d305f4d70bacda141ff5bd2caf25`; head validado `6b8157037b2cb5a6a8889ee37443a796f376cf59`. CI #796, Wiki Build #829, ambos OBS-GATE y laboratorio independiente success. Pages pendiente de confirmar. Estado explícito de preparación manual (seeking) y spinner junto a Eco · DaveFX, espacio reservado, animación desactivada con reduced motion, limpieza por audio-start vigente, pausa, cancelación o error. Transiciones automáticas mantienen estado reading; no garantizar ausencia de desplazamiento visual hasta prueba física. Audio instantáneo puede finalizar antes de pintar el indicador. Evidencia docs/observability/evidence/eco-load-seek.json.

R6-MD-A: OK físico Windows Chrome, ocho criterios superados tras PR #100, Pages #599 y #600 (#93 comentario 7481171477). R6-MD-B: aceptación funcional con observación: demora tras salto sin indicador de preparación (#93 comentario 7481256987); no afirmar verificación individual de cuatro criterios. Se corrige en PR #104. No extrapolar a otros entornos ni cerrar R6-MD hasta C.

Banco sintético mixto existente: `src/content/docs/fuentes/banco-eco.mdx`, slug `fuentes/banco-eco`, URL https://pablogonzalezruiz.github.io/AstroXmind/fuentes/banco-eco/. Incluye prosa, dos TreeTable study/classic, raíces plegadas, numeración original/editorial, descriptores y referencias jurídicas/horas; material ficticio, no legislación. Siguiente tras Pages: ECO-LOAD-SEEK comprobar indicador junto a marca durante preparación inicial, salto manual y reanudación; desaparece al comenzar audio, no cambia dimensiones ni parpadea entre segmentos automáticos, pausa/stop/error eliminan indicador, saltos rápidos no lo dejan obsoleto. R6-MD-C: iniciar Leer documento, saltar prosa→celda legible→prosa posterior, incluyendo regreso a tabla, confirmar orden, resaltado único, audio sin solapamiento y restauración de plegado al detener. No ampliar selección ni activar controles. Después continuar pruebas físicas KEY/NORM/UI pendientes según banco y evidencias existentes; no repetir KEY-03 ni casos ya aceptados sin necesidad. Mantener TT-06.5 abierto, OBS-GATE obligatorio.


## P2 ECO-AUTO-01 · NORM-01 · 2026-12-07

PR #103 fusionada en `a63649437aae97ff2b28be5d9f2fc825612d7cf1` (head 5dcfbe51c17cf277cb34b229bca272f5383b6666). CI #793, Build #826, ambos OBS-GATE y laboratorio independiente success. Corrección de referencia jurídica con punto final en normalizeEcoSpeech, 12 regresiones; evidencia docs/observability/evidence/eco-norm01-terminal-punctuation.json. No modifica fuente ni plan; pronunciación física pendiente. Pages de merge o sucesor documental pendiente de confirmación. P0 cerrado y P1 banco sintético publicado por PR #102, base cf1e64f, CI #792, Build #825, Pages #606 y tres OBS-GATE success. Banco: https://pablogonzalezruiz.github.io/AstroXmind/fuentes/banco-eco/. Siguiente P2 UI-01 / TT-06.5.15, auditar foco/hover, exclusividad de menús y regresiones. No repetir KEY-03 ni alterar contador W 11/40 sin evidencia física. ECO-CACHE-01 sigue diseño.


## Corte operativo Work · 2026-12-07

WORK-00: base `9cea836c8e0d8cd81de21aeb063ee647bf3958b6` confirmada en origin/main, CI #790, Build #823, Pages #605 success; OBS-GATE de los tres workflows y laboratorio independiente correctos. #93 abierta; KEY-03 conserva aceptación. [Checkpoint Work](audits/2026-12-07-work-checkpoint.md). P1 ECO-FIXTURE-01 en preparación; no cambia el contador físico.
[Auditoría y cola de ejecución](audits/2026-12-07-work-handoff.md). Base 4f20547, CI #789 / Build #822 success, Pages #604 pendiente en consulta. KEY-03 OK, TT-06.5 abierto, ECO-CACHE-01 diseño solamente. Prioridad: fixtures y automatización Eco, corregir regresiones demostradas, agrupar aceptación física pendiente, continuar trabajo independiente sin falsear puertas. Esta referencia actualiza los cortes históricos TT-05 del registro y riesgos. No alterar prioridad ni datos privados. OBS-GATE obligatorio.


## ECO-CACHE-01 · Diseño de audio persistente (2026-12-07)

Especificación canónica: [ECO-CACHE-01](47-eco-cache-audio.md). Diseño documentado, no implementado, posterior a la estabilización TT-06.5. Tres modalidades: generación automática al revisar y al modificar contenido previamente inscrito; manual autorizada desde árbol (página/apartado/descendientes); bajo demanda durante escucha, IndexedDB y publicación compartida opcional por lotes autorizados. Estados independientes de desarrollo, revisión humana, inscripción y audio; iconos accesibles y cobertura real. Claves por texto normalizado y perfil/receta, identidad persistente para manifiesto, deduplicación y regeneración incremental, fallback dinámico sin audio obsoleto. No ampliar permisos PAT ni publicar material privado; evaluar almacenamiento y costes con piloto medido, no decidir proveedor aún. Mantener Aurora intacta. OBS-GATE transversal. Prioridad actual: NORM-01, UI-01 / TT-06.5.15 y criterios restantes de R6-MD/KEY-01/02 y mixto/síntesis; KEY-03 aceptada, no repetir.


## Actualización operativa · Aceptación KEY-03 · 2026-12-07

KEY-03 OK físico Windows Chrome, 11/11 criterios, sin observaciones, comunicado por Pablo tras PR #101, registrado en #93 comentario 7475914564. Base funcional `282a2c1317748e03c6505c17d055a55f7091ddee`, Pages #601 success, CI #787 y Build #820 success; SHA servido y versión exacta no facilitados. Aceptadas las cuatro flechas, estado reproducción/pausa, resaltado, continuidad y reanudación, velocidad/repetición/temporizador/seguimiento, ambos formatos y recuperación de navegación habitual al detener. No extrapolar a móvil.

No repetir KEY-03. Continuar NORM-01 (pronunciación jurídica y unidades de tiempo), UI-01 / TT-06.5.15, criterios aún pendientes R6-MD/KEY-01/02 y mixto/síntesis según banco, sin volver a comprobar criterios ya aceptados explícitamente. KEY-03 es mejora adicional y no incrementa por sí sola el contador formal 11/40. Mantener #93 abierto. OBS-GATE obligatorio.


## Actualización operativa · KEY-03 / PR #101 · 2026-12-07

PR #101 fusionada en `282a2c1317748e03c6505c17d055a55f7091ddee`. Head validado `7e95fde0b97ec2dbf11dddc5ca22c054967f9d3c`: CI #785, Wiki Build #818, ambos OBS-GATE y laboratorio independiente success. Pages del merge o sucesor documental pendiente de confirmación.

KEY-03: motor Eco común reutiliza seek(-1/+1); arriba/izquierda anterior, abajo/derecha siguiente, sólo en sesión activa con audio desbloqueado. Reproduciendo salta y reproduce; en pausa salta, resalta y permanece pausado. Reanudación desde inicio del segmento elegido. Conserva velocidad, bucle, temporizador, seguimiento y límites del plan (sin wrap manual, sin salto entre documentos). En pausa respeta seguimiento al revelar el segmento. Excluye controles, edición, menú abierto, modificadores y repetición de tecla. Sin sesión activa las flechas mantienen comportamiento habitual. Regresiones DOM de Markdown y TreeTable, evidencia docs/observability/evidence/tt065-key03-arrows.json. No sustituir pruebas físicas por CI.

PR #100 ya publicada mediante Pages #599 success. Pablo confirma salto entre párrafos y parar/reanudar (#93 comentario 7474885149), aceptación parcial R6-MD/KEY-01/02 sin inferir otros criterios. Banco formal W 11/40 OK, 5 parciales, 24 restantes incluido 15 FAIL pendiente de revalidación; NORM-01/UI-01, síntesis, documentos mixtos y resto de criterios de PR #100 pendientes.

### Prueba física KEY-03 (tras confirmación Pages)

Windows Chrome, Ctrl+F5, Markdown Artículo 159 (fuentes/legislacion/000_constitucion-1978/1830-articulo-159/) y TreeTable (componentes/tree-table/). Iniciar lectura completa; comprobar las cuatro flechas durante reproducción, audio anterior cancelado sin solapamiento, resaltado y continuidad desde destino. Pausar con Espacio, mover en ambos sentidos, verificar resaltado y silencio, reanudar con Espacio desde destino. Comprobar límites sin ampliar selección, velocidad/bucle/temporizador conservados, seguimiento activado/desactivado incluso en pausa. Escape detiene; flechas vuelven a comportamiento habitual. Menú y campos de edición no deben perder sus teclas. Registrar OK/FAIL por entorno en #93, SHA servido si disponible, sin extrapolar a móvil. No repetir casos 04–14 aceptados salvo regresión observada. Continuar pendientes PR #100 y TT-06.5.15 antes de caso 17 (16 táctil). OBS-GATE obligatorio.


## Actualización operativa · Eco PR #100 · 2026-12-07

PR #100 fusionada en `be5cc850abcc1b5847fa9592ddac1e8ff61f1186`, head validado `712883217374c311a6d850648a93feb2370aae66`. CI #782, Wiki Build #815, ambos OBS-GATE y laboratorio independiente: success. Pages pendiente de confirmar antes de abrir pruebas físicas.

Revalidación anterior PR #99 (Pages #598): seis criterios de TT-06.5.15 marcados OK; criterio de ambos formatos marcado FAIL por persistencia del salto de párrafo Markdown (#93 comentario 7467322620). Separar navegación del menú de salto R6-MD; no declarar aceptación completa sin evidencia física. La selección residual es hipótesis, no causa confirmada en Chrome. R6-MD permite selección anterior sin cambios entre pointerdown y click sólo para Markdown y elige primer segmento activo de bloque repetido; mantiene alcance del plan, no amplía selección. KEY-01 Espacio pausa/reanuda tras desbloqueo; KEY-02 Escape cancela sesión activa; menú abierto, controles, edición, modificadores y repetición tienen prioridad/exclusión. NORM-01 normaliza art., arts., referencias como Art. 28.2 y horas (72 H, 24h, 1 h) en capa de síntesis Piper, no fuente ni plan; no garantiza pronunciación numérica hasta prueba física. UI-01 foco único con borde amarillo, hover neutro. Evidencia docs/observability/evidence/tt065-eco-parity-normalization.json. No extrapolar a dispositivos ni a lectura entre documentos.

### Banco de revalidación PR #100 (Windows Chrome, pendiente de Pages)

- R6-MD-A: abrir Markdown Artículo 159 (fuentes/legislacion/000_constitucion-1978/1830-articulo-159/), recarga Ctrl+F5, Leer documento, esperar audio, clic en párrafo posterior y anterior. Comprobar audio y resaltado correctos, sin solapamiento, continuidad posterior. Repetir con selección residual y arrastre nuevo (no debe saltar al seleccionar); comprobar durante síntesis y pausa. En selección/bucle no ampliar plan. Probar también en Art. 143 original del defecto si está localizado; no inventar URL. Mixto: comprobar salto prosa-celda-prosa en fixture publicado, o BLOQUEADO si no existe fixture verificable.
- KEY-01: en Markdown y TreeTable iniciar lectura de documento/tabla, pulsar Espacio fuera de controles, comprobar pausa sin desplazamiento de página, reanudar desde inicio del segmento, sin doble audio. Repetir tras salto en pausa. Verificar no interceptar edición, controles o menú.
- KEY-02: en ambos formatos pulsar Escape durante lectura y pausa, comprobar detención de audio, limpieza de resaltado/dock y restauración de plegado; Escape con menú abierto cierra sólo menú, después Escape cancela lectura si sigue activa y foco no está en control excluido.
- NORM-01: en Markdown Artículo 55 comprobar art. y referencias (Art. 28.2 si está presente), en fixture publicado comprobar 72 h/H, 24h, 1 h, arts. 17 y 18; texto visible intacto. Si no existen muestras, preparar fixture sintético sin alterar legislación. Verificar pronunciación real DaveFX, no sólo cadenas de prueba.
- UI-01 / TT-06.5.15: seleccionar texto en T y M, primer elemento enfocado, Enter directo; mover ratón sobre otra opción sin confundir foco y hover; Tab/Mayús+Tab y Enter, Escape, conservar selección. Regresión R4.1 sobre controles. No repetir casos 04–14 ya aceptados salvo regresión observada.

Banco W 11/40 OK, 5 parciales, 24 restantes incluido 15 FAIL pendiente de revalidación. Registrar cada resultado con dispositivo, navegador, SHA servido si disponible, observación y evidencia sanitizada en #93. Mantener TT-06.5 y #93 abiertos; después de aceptación seguir 17 (16 táctil). OBS-GATE obligatorio.


## Actualización operativa · TT-06.5.15 / R6-MD · 2026-12-07

PR #99 fusionada: `74a354e0775525938e72075d44b33b48506698fd`. Head validado `5e9829095ae2b2eccd88d44ad720571cbb87187c`. CI #779 y Wiki Build #812 success, ambos OBS-GATE success y laboratorio independiente success. Publicación de main pendiente de confirmar.

- TT-06.5.15: FAIL físico W previo (#93 comentario 7466982062), Tab salía del menú y Enter no accionaba opción esperada. Menú Eco compartido enfoca primera acción al abrir mediante selección, botón derecho o teclado; conserva plan semántico antes del foco y restaura rango visual si se colapsa. Tab/Mayús+Tab cíclicos, Enter ejecuta, Escape cierra y recupera foco anterior cuando disponible. Regresiones DOM en TreeTable y Markdown. Revalidación física pendiente; no declarar OK sólo por CI.
- R6-MD: solicitud de paridad con TreeTable (#93 comentario 7467012921). Adaptador Markdown resuelve destino según plan activo (párrafo, encabezado, lista, celda mixta), sin ampliar selección/bucle. Motor compartido admite salto tras desbloqueo de audio, incluso durante síntesis y pausa, invalida callbacks obsoletos. Bloques de prosa con varios segmentos ambiguos no permiten salto; no se promete durante desbloqueo inicial ni entre documentos. Prueba mixta simulada; fixture físico mixto pendiente de verificar.
- Banco W 04–14 OK registrados (#93; 11 corregido mediante PR #98, evidencia 7466828367; 10: 7466848835; 12: 7466871755; 13: 7466898065; 14: 7466917122). 11 de 40 aplicables, 5 parciales (01,03,21,23,24), 24 restantes incluyendo 15 FAIL pendiente de revalidación; 16 y 33 no aplican a W. Las siete correcciones R1–R6 aceptadas en W permanecen registradas; revalidar alcance afectado por PR #99. No extrapolar a móvil.

Siguiente: confirmar Pages de merge o sucesor documental. Revalidar 15 en T y M: seleccionar con ratón, foco inicial en Leer selección, Enter directo; Tab y Mayús+Tab dentro del menú, Enter en otra opción, Escape sin audio; conservar rango y comprobar que controles externos no abren menú residual. Revalidar R6-MD en artículo 159: clic en otro párrafo mientras reproduce, durante síntesis y en pausa, sin ampliar plan ni alterar ajustes; verificar también destino mixto cuando exista fixture publicado. Continuar 17 tras 15 (16 reservado a táctil). Mantener #93 y TT-06.5 abiertos. OBS-GATE obligatorio.


## Actualización operativa · TT-06.5.11 · 2026-12-07

PR #98 fusionada: `86685bfd04ac2e478f6c9946122136a32349ad5d`. Head validado `8044a579d6e204c28d0454800e6a00070575e70b`; CI #768 y Wiki Build #801 completos success, ambos OBS-GATE success. CI #767 falló por fixture sin numeración editorial; corregido con numbering=siblings y cuatro combinaciones clásico/estudio × inline/separate. Empaquetado Windows omitido en PR. Publicación de main pendiente de confirmación.

Defecto físico W: selección parcial entre celdas del ejemplo «Solo número entre hermanos» (Tabla 8), sin menú y mensaje «No hay contenido legible» (#93 comentario 7466675842). Causa: perfil clásico sin .tree-label; motor usa celda como fallback, excluye números y resumen de plegado del recorrido de etiqueta, conserva blancos y límites de rango, mantiene objetivos originales separados. Pruebas sobre ambos perfiles y disposiciones de numeración, menú y reproductor simulado. No confundir CI con aceptación física.

Banco W: 04–09 OK físicos previamente registrados en #93 (7466311958, 7466319934, 7466327899, 7466346346, 7466377723, 7466406892). Caso 10 pendiente; 11 FAIL provisional en revisión anterior, pendiente de revalidación; 01,03,12,13,14,21,23,24 parciales; otros casos pendientes salvo 16 y 33 no aplicables a W. Las siete correcciones R1–R6 aceptadas en W permanecen registradas; revalidar sólo alcance afectado por esta modificación. Versiones exactas de navegador/SO y SHA servido en casos 04–09 no comunicados.

Siguiente: confirmar publicación Pages de la fusión o sucesora documental; entonces revalidar 11 en Windows Chrome con Ctrl+F5, selección desde parte de «Reinicio en uno» hasta parte de «Continúa desde dos», verificar menú, extremos exactos, orden y exclusión editorial. Comprobar también selección con número original y mezcla de ambos tipos; si el ejemplo no lo contiene, usar otro del banco. Caso 10 requiere formato enriquecido, no inferirlo del caso 11. No cerrar TT-06.5 ni #93; faltan entornos móviles y resto del banco. OBS-GATE obligatorio.


## Actualización operativa · TT-06.5 · aceptación R1–R6 en Windows Chrome · 2026-12-06

Base funcional vigente: `ed78ac0bab03bc338043c6f5c8579ad346a772de`, PR #97 fusionado, revisión publicada comprobada `8545a96514f1c3608bfc2da8b4f927fca34113eb`. Pages #592 y #593 success; Build #797 y #798 success; CI #764 cancelado, CI #765 success. CI #763 y Build #796 del PR y ambos OBS-GATE success. La revisión posterior documental no introduce cambios funcionales.

### Consolidación de las siete correcciones

| Corrección | Windows Chrome | Evidencia |
|---|---|---|
| R1 estabilidad del reproductor | OK físico | #93 comentario 7465766502 |
| R2 fluidez mediante presíntesis | OK físico | #93 comentario 7465798207 |
| R3 títulos semánticos árbol/tabla | OK físico | #93 comentario 7465852800 |
| R4 menú contextual de selección | OK físico | #93 comentario 7465867405 |
| R4.1 exclusión de controles Eco | OK físico | #93 comentario 7465424457 |
| R5.1 ritmo base de DaveFX al 80% nominal | OK físico | #93 comentario 7465759689 |
| R6 salto directo a nodo durante lectura/pausa | OK físico | #93 comentario 7465759689 |

Siete de siete correcciones aceptadas expresamente por Pablo en Windows Chrome, sin observaciones adicionales. R5 original 90% rechazado y sustituido por R5.1. No extrapolar a Safari iPhone ni Chrome Android; versiones exactas de navegador/SO no facilitadas. No convertir estas siete aceptaciones en 42/42 casos del banco formal. No cerrar TT-06.5 ni incidencia #93 globalmente. Agrupación lingüística padre-hijos permanece como mejora futura; ritmo al 80% queda como configuración base aceptada.

### Continuación

- Completar banco formal docs/46-tt065-aceptacion-fisica.md; asociar evidencias existentes sólo a casos efectivamente comprobados, sin inventar cobertura. Revalidar siete correcciones en iPhone Safari y Android Chrome cuando disponibles.
- Verificar escenarios de selección parcial, numeración original/editorial, descriptores, plegado/restauración, documentos mixtos y fixture nativo, temporizador, cancelación, navegación y diagnóstico local saneado según banco. Registrar revisión, entorno, versión, resultado y evidencia. Si no existe fixture requerido, marcar BLOQUEADO y crear sintético sin alterar legislación.
- Laboratorio: https://pablogonzalezruiz.github.io/AstroXmind/componentes/tree-table/
- OBS-GATE transversal obligatorio. TT-07, Matrix/Tree, TEST01 y piloto pregunta-temario conservan sus puertas respectivas. No certificar aceptación física por CI.


## Actualización operativa · TT-06.5 R5.1 y R6 · 2026-12-06

Base funcional vigente: `ed78ac0bab03bc338043c6f5c8579ad346a772de`, PR #97 fusionado, head `5388316c66b59adb11c75d49f085908e53db1e30`. CI #763 y Build #796 success, ambos OBS-GATE success y laboratorio independiente success. Tras fusión: CI #764 (47706613296) y Pages #592 (47706613288) en cola, Build #797 (47706613270) en ejecución en primera comprobación. Confirmar despliegue de esta revisión o sucesora antes de aceptación física.

- R4.1: aceptación física Windows Chrome OK expresamente comunicada por Pablo tras Ctrl+F5; ya no aparece menú sobre anterior/siguiente. No extrapolar a otros entornos.
- R5: 90% nominal rechazado auditivamente por Pablo por resultar demasiado rápido. R5.1: 80% nominal mediante length_scale original/(0.8*rate), playbackRate unitario. Multiplicadores relativos 0.75/1/1.25/1.5 equivalen nominalmente a 60/80/100/120% del ritmo original; validar percepción auditiva real.
- R6: durante sesión TreeTable activa tras primer audio, clic simple sobre nodo legible del plan activo reposiciona por clave canónica; conserva sesión, velocidad, bucle, seguimiento y temporizador; invalida audio anticipado y callbacks antiguos. En pausa cambia resaltado sin reproducir, reanuda desde nuevo nodo. Excluye controles, enlaces, arrastre, selección no colapsada, descriptores y numeración editorial. No inicia lectura con Eco detenido ni amplía plan de selección. No promete salto entre representaciones o Markdown ni cancelación de inferencia en curso.
- Regresiones: tests/component-catalog.test.mjs y docs/observability/evidence/tt065-r51-r6.json. Pruebas simuladas cubren escala, estado de sesión, temporizador, exclusiones, callback antiguo, pausa, resaltado y restauración. OBS-GATE obligatorio transversal.
- Próximo paso: confirmar Pages #592 o sucesora, Ctrl+F5 en https://pablogonzalezruiz.github.io/AstroXmind/componentes/tree-table/; R5.1 escuchar a 1× y valorar ritmo/tono, después R6 iniciar lectura de tabla completa y clicar otra celda legible, verificar salto y continuidad, probar pausa y reanudación, excluir plegado/selección y comprobar temporizador. Registrar por dispositivo, navegador, revisión y evidencia saneada. R1–R4 pendientes de aceptación completa, R4.1 OK sólo en Windows Chrome. Incidencia #93 abierta; no cerrar TT-06.5 sin completar banco docs/46-tt065-aceptacion-fisica.md. Agrupación lingüística padre-hijos sigue pendiente. TT-07, Matrix/Tree, TEST01 y piloto pregunta-temario conservan sus puertas.


## Actualización operativa · TT-06.5 R4.1 y R5 · 2026-12-06

Base funcional vigente: `2bb2660860442521265a21ac76ae01f71176c39a`, PR #96 fusionado, head `558fa44db92fbb46994aedfbebbcb69b1b9ed822`. CI #760 y Build #793 concluyeron success, ambos OBS-GATE success y laboratorio independiente success. Tras fusión, CI #761 (47704361110) y Build #794 (47704361033) en cola, Pages #590 (47704360995) en ejecución en la primera comprobación. Confirmar despliegue de esta revisión o sucesora antes de aceptación física.

- R4.1: el menú Eco excluye controles de lectura, dock, botones, selectores y menús mediante composedPath/closest; cancela apertura diferida cuando se interactúa con controles. Regresión de selección residual y selección legítima incorporada.
- R5: ritmo base de DaveFX al 90% nominal mediante length_scale original/(0.9*rate); multiplicadores 0.75/1/1.25/1.5 relativos a la nueva base. WebAudio playbackRate unitario. Cambio de velocidad aplicable desde el siguiente segmento sintetizado, no modifica audio en curso; invalida presíntesis antigua, sin prometer abortar inferencia pendiente. La naturalidad, tono y velocidad efectivos requieren valoración auditiva.
- Evidencia: docs/observability/evidence/tt065-r41-r5.json; pruebas tests/component-catalog.test.mjs. Incidencia #93 abierta. R1 no aceptada: validación accidental anulada expresamente por Pablo; R2–R5 pendientes de comprobación física completa.
- Próximo paso: confirmar Pages #590 o revisión sucesora; abrir https://pablogonzalezruiz.github.io/AstroXmind/componentes/tree-table/ en Windows Chrome, Ctrl+F5, seleccionar texto legible, iniciar lectura desde selección, pulsar Siguiente y Anterior durante lectura, comprobar avance y ausencia de menú sobre controles aun con selección residual. Registrar resultado R4.1, SHA, dispositivo y navegador; después R5 a 1× y resto R1–R4 individualmente. No confundir CI con aceptación física. Continuar banco docs/46-tt065-aceptacion-fisica.md; OBS-GATE transversal obligatorio.
- No cerrar TT-06.5 ni #93 hasta resolver regresiones físicas y completar evidencias aplicables. Agrupación lingüística padre-hijos sigue como investigación independiente. TT-07, Matrix/Tree, TEST01 y piloto pregunta-temario conservan puertas respectivas.


## Actualización operativa · TT-06.5 R1–R4 · 2026-12-06

Base funcional vigente: `b83bd5061b99376f429039f86fce79206bc13b66` (PR #95 fusionado; head `fb7d915928d2d322a1865010e272950cc55337c4`). CI #757 y Wiki Build #790 concluyeron success, incluidos ambos OBS-GATE. CI #758, Build #791 y Pages #588 posteriores a la fusión estaban en ejecución en la última comprobación. No afirmar despliegue confirmado hasta comprobar conclusión de Pages y revisión correspondiente.

- R1: dock Eco separado del recorte de representación cuando existe layout; estado de preparación inicial no recurrente; medición gap entre nodos. Pendiente comprobar estabilidad visual, pantalla completa y controles.
- R2: presíntesis local de un único siguiente segmento, máximo 10000 caracteres, reutilización de audio decodificado; invalidación en stop, pausa y seek; generación protege reproducción tardía. No promete abortar inferencia en worker ni ausencia de pausas acústicas; agrupación lingüística padre-hijos queda como investigación separada preservando resaltado individual y semántica TTS.
- R3: etiquetas árbol/representación desde título explícito, raíz nativa o única, o cabecera; fallback visible editorial no legible. Identidades XMind/PMD independientes de etiquetas; verificar correspondencia, duplicados y perfiles.
- R4: menú contextual de selección captura rango al soltar puntero, incluso fuera del texto; ubicación fuera del recorte cuando hay layout, exclusión de controladores anidados. Validar lectura exacta, bucle y desde aquí con ratón, teclado y táctil.
- Regresiones CI #755 (perfil clásico sin .tree-label, corregido en e2314cf) y #756/Build #789 (prueba compilada confundía síntesis anticipada con audio iniciado, corregida en 71b2bf0); evidencia ampliada en fb7d915. Pruebas en component-catalog.test.mjs y wiki-editor.test.mjs, evidencia docs/observability/evidence/tt065-r1-r4.json.
- Incidencia #93 permanece abierta. Aceptación física Windows Chrome: R1 parpadeo al cambiar nodos, R2 pausas percibidas, R3 clic navega pero nombres genéricos sin correspondencia, R4 menú no visible al seleccionar. No convertir éxito CI en aceptación física. Tras Pages confirmado, repetir R1 primero (Ctrl+F5, Leer tabla, observar al menos diez cambios), luego R2, R3, R4 uno por uno. Registrar dispositivo, navegador/versión, SHA, resultado y evidencia saneada; seguir banco docs/46-tt065-aceptacion-fisica.md. No cerrar TT-06.5 ni #93 sin revalidación; mantener OBS-GATE transversal.
- Laboratorio: https://pablogonzalezruiz.github.io/AstroXmind/componentes/tree-table/
- Continuación: verificar publicación de esta revisión o sucesora, revalidar R1–R4 y completar banco físico; TT-07, Matrix/Tree, TEST01 y piloto pregunta-temario después de puertas respectivas.


## Corte canónico · TT-06.5 / incidencia #93 · 06-12-2026

Base funcional integrada: [2768ab2](https://github.com/PabloGonzalezRuiz/AstroXmind/commit/2768ab202b649ad55913fc44285f5d5ec9da97dc), PR #94 fusionado tras CI #752 y Build #785 correctos, OBS-GATE correcto en ambos. Postfusión: AstroXmind · CI #753: in_progress; Wiki · Build #786: in_progress; Wiki · Deploy GitHub Pages #586: in_progress. Verificar Pages de esta revisión antes de repetir aceptación física. Este corte prevalece sobre los anteriores.

- Incidencia #93: navegación por clic izquierdo, menú contextual por clic derecho y botón accesible, exclusión de tablas ocultas, exclusividad global de menús, contraste y compensación de barras superiores. Eco muestra preparación inmediatamente y permite cancelar; error visible; nueva lectura recupera reproducción. Pruebas automatizadas correctas, aceptación física pendiente.
- Observabilidad: sesiones correlacionadas localmente, tiempos de panel, desbloqueo, carga/reutilización del modelo, síntesis, decodificación, inicio de WebAudio, segmentos y sesión; no equivale a medida acústica. Sin texto privado ni telemetría remota. OBS-GATE obligatorio.
- Repetir [banco TT-06.5](46-tt065-aceptacion-fisica.md) de 42 casos; añadir comprobaciones de #93: clic izquierdo/derecho, menú único y cierre, móvil, carga cancelable, recuperación de error y diagnóstico saneado con sesión. Registrar dispositivo, navegador, revisión y evidencia real; no cerrar #93 ni TT-06.5 sin aceptación. Fixture mixto/nativo si falta, sin modificar legislación. Enlaces: [TreeTable](https://pablogonzalezruiz.github.io/AstroXmind/componentes/tree-table/) y [Art. 159](https://pablogonzalezruiz.github.io/AstroXmind/fuentes/legislacion/000_constitucion-1978/1830-articulo-159/).
- Se conservan TT-06.1–4, identidades nativas con raíz única y fallback local, Aurora intacta, TT-05 arábiga aceptada en piloto, otros formatos pendientes; TT-03.8/04 aceptadas. Cola: confirmar Pages, aceptación física y correcciones; selección mixta parcial/identidad sin raíz, TT-07, TEST-01, EXAM/LINK, piloto pregunta-temario, COVER-01, DIST al final.


## Corte canónico · TT-06.5 / Eco · 06-12-2026

Este corte prevalece sobre todos los cortes históricos posteriores. Base funcional integrada: [9dc82be](https://github.com/PabloGonzalezRuiz/AstroXmind/commit/9dc82be8ac3fd483d25d4a9a5535a4330ace4848), PR #92 fusionado tras CI #747 y Build #780 correctos, OBS-GATE correcto en ambos. PR #91 (sincronización y lectura mixta) publicado con Pages #583 correcto. Postfusión #92: AstroXmind · CI #748: in_progress; Wiki · Build #781: in_progress; Wiki · Deploy GitHub Pages #584: in_progress. Verificar Pages de revisión vigente antes de probar.

- TT-06.1–2: controlador Eco compartido, Piper DaveFX local, selección exacta intranodo, menú contextual y bucle; TT-06.3: árbol lateral de página abierta con acciones por apartado/tabla; TT-06.4: jerarquía, resaltado sincronizado, lectura mixta Markdown–TreeTable y restauración. Integración automatizada, no aceptación física.
- TT-06.4 identidad: documentId y raíz única ref-xm proyectada al contenedor desde modelo PMD; prefijos/plegado no modifican referencia; duplicados ambiguos, tablas sin raíz única y objetivos sin identidad canónica quedan locales. No generar ni modificar IDs nativos unilateralmente.
- TT-06.5: banco de 42 casos en [docs/46-tt065-aceptacion-fisica.md](46-tt065-aceptacion-fisica.md) (desde AGENTS.md usar ruta docs/46-tt065-aceptacion-fisica.md). Estado NO EJECUTADO. Chrome Windows, Safari iPhone y Chrome Android, con evidencias por dispositivo y SHA. Si falta fixture mixto o nativo, preparar fixture sintético conforme a navegación, no alterar legislación.
- Mantener OBS-GATE obligatorio, diagnósticos saneados, sin transporte remoto ni datos privados. Aurora intacta. TT-05 arábiga aceptada en alcance piloto; formatos alternativos y guardado Desktop pendientes; TT-03.8/04 aceptadas. No certificar reproducción en segundo plano.
- Cola vigente: confirmar Pages; ejecutar TT-06.5 por lotes, corregir defectos con pruebas; ampliar selección parcial mixta y casos de identidad sin raíz según contrato; TT-07 navegación continua entre documentos y adaptadores Matrix/Tree; TEST-01 reutilización Aurora con separación de datos y dependencias EXAM/LINK; retomar circuito pregunta-temario, COVER-01 y backlog; DIST al final. Autorización vigente para trabajo automatizable tras pruebas, sin simular aceptación física.

## TT-06.4 · Identidad nativa XMind/PMD · candidato

PR #91 fusionado en bcd29d2 tras CI #745, Build #778 y OBS-GATE correctos. Candidato siguiente: propagar documentId canónico y raíz única ref-xm desde el modelo al contenedor TreeTable; conservar identidad aunque el DOM se pliegue o use prefijos de vista previa. Copias ambiguas y objetivos sin ancla nativa quedan locales. No modificar IDs nativos ni formato PMD. Pendiente CI, Pages y prueba física; no afirmar persistencia para tablas sin raíz única.

## TT-06.4 · Candidato mixto e identidad

Plan mixto Markdown–TreeTable de página abierta por orden DOM, plan canónico de cada tabla sin duplicación, una sesión y restauración de tablas al terminar o fallar. Identidad de ancla explícita y fallback posicional marcado no persistente; no certificar IDs de tablas sin ancla ni selección parcial mixta. Prueba y evidencia OBS-GATE añadidas. Pendiente CI del nuevo SHA y validación física. Aurora intacta.

## TT-06.4 · Regresión de prueba jerárquica

CI #743 rechazó el selector de la prueba TT-06.3: el primer li ya no es la tabla al introducir jerarquía. Se corrige para localizar la tabla y comprobar su padre explícitamente, manteniendo las aserciones de destino y bucle. Pendiente nueva ejecución y OBS-GATE.

## TT-06.4 · Candidato de sincronización Eco · 06-12-2026

Jerarquía de encabezados y tablas en índice lateral local; evento de interfaz efímero Eco, resaltado del apartado/tabla, pausa, limpieza ante fallo/parada y desplazamiento limitado al panel lateral. No contiene texto ni se transmite. Prueba de sesión Markdown con avance y fallo inducido. Pendiente CI, Pages y aceptación física; IDs persistentes, lectura mixta y entre páginas aún abiertos. Aurora intacta.

## Corte canónico · TT-06.1–3 / Eco · 06-12-2026

Este corte es el vigente y prevalece sobre todos los cortes y candidatos históricos posteriores de este documento. Conservar su historial; no repetir fases integradas por confundirlo con la cola actual.

Base funcional integrada: [d05c7b6](https://github.com/PabloGonzalezRuiz/AstroXmind/commit/d05c7b62aca8a6391b31c664bbb6d29535327b93), [PR #90](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/90) fusionado tras [CI #740](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47694786305) y [Build #773](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47694786301) correctos para el candidato 5307578; OBS-GATE correcto en ambos. Validación postfusión al registrar este corte: Wiki · Build #774: in_progress ([ejecución](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47695615452)); Wiki · Deploy GitHub Pages #581: in_progress ([ejecución](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47695615490)); AstroXmind · CI #741: in_progress ([ejecución](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47695615472)); AST-003.5 · Dependency and license audit #39: success ([ejecución](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47695615488)). No declarar publicación efectiva hasta éxito de Pages; comprobar SHA y despliegue más reciente al reanudar.

- TT-06.1 integrado: controlador Eco compartido, Piper DaveFX local ONNX/WASM y WebAudio, adaptadores TreeTable y Markdown (inicialmente Fuentes). Sesión única, restauración de plegado, pausa desde inicio del segmento, parada, bucle, velocidad, seguimiento, temporizador.
- TT-06.2 integrado en alcance inicial: menú de selección, botón derecho, Mayús+F10, lectura exacta intranodo, desde selección y bucle; conserva plan antes del cambio de foco, distingue números originales legibles de editoriales no legibles y excluye descriptores. Las pruebas automatizadas no equivalen a aceptación física ni cubren todas las combinaciones de rangos, saltos, plegado o eventos táctiles.
- TT-06.3 integrado en alcance inicial: acciones documento actual, apartados y tablas de la página abierta, lectura y bucle desde árbol lateral. Quedan pendientes jerarquía completa de apartados, identidad persistente de objetivos, sincronización y lectura mixta de representaciones, ramas entre documentos y navegación continua; no declarar TT-06.3 cerrada globalmente.
- Regresión ESM (17 pruebas) corregida con resolución de dependencias del bundle compilado real mediante esbuild; no se eliminaron aserciones. OBS-GATE rechazó evidencia incompleta para CSS y manifiestos npm, cobertura corregida y validada. Mantener puerta obligatoria, pruebas inducidas, códigos saneados; no activar transporte remoto ni recopilar contenido privado.
- Aurora intacta, MP3 histórico y referencias preservados; no trasladar datos privados ni historial. TT-05 arábiga aceptada en alcance piloto, formatos alternativos y guardado Desktop pendientes; TT-03.8/04 aceptadas. Mantener contrato de numeración nativa XMind y marcador gris v0.5.
- Autorización vigente para implementar y publicar cambios automatizables tras pruebas, sin simular aceptación física.

### Cola vigente
1. Confirmar despliegue Pages de la revisión integrada o sucesora y probar menú, selección parcial, numeración, bucle y árbol lateral en Chrome Windows, Safari iPhone y Android (TT-06.5, aceptación física pendiente). Laboratorio: https://pablogonzalezruiz.github.io/AstroXmind/componentes/tree-table/
2. TT-06.3 ampliación / TT-06.4: consolidar jerarquía de apartados y tablas, IDs estables, ramas con descendientes, sincronización de resaltado y desplazamiento y lectura mixta sin duplicar texto.
3. TT-07: navegación continua entre documentos, adaptadores Matrix y Tree y preferencias comunes; comprobar cancelación/restauración y no garantizar reproducción en segundo plano.
4. TEST-01: reutilización de mecanismos de test y tarjetas Aurora con identidades propias, dependencias EXAM/LINK y separación de datos. Retomar circuito pregunta-temario, COVER-01 y resto de backlog conforme a sus puertas; DIST al final.

## TT-06.2/3 · candidato de selección y árbol · 06-12-2026

Build #772: 335/335 pruebas renderizadas correctas; OBS-GATE rechaza tres archivos sin evidencia, corregida cobertura documental en candidato. Selección intranodo TreeTable por rangos de texto legible, continuación y exclusión editorial; índice contextual de página abierta en árbol lateral, acciones documento/apartado/tabla y bucle. No afirma navegación entre documentos ni aceptación física. Pendiente CI del nuevo SHA, no fusionar antes. Aurora intacta.

## TT-06.2 · Menú contextual compartido · candidato 06-12-2026

Eco ofrece menú contextual al seleccionar texto y mediante botón derecho o Shift+F10, lectura de selección, bucle y continuación. Captura plan antes de cambio de foco; conserva semántica de cada adaptador y libera menú al desmontar. Markdown admite recorte exacto; TreeTable mantiene nodos completos hasta implementar mapeo seguro de rangos intranodo con numeración original/editorial. Pendiente CI, prueba física móvil/teclado y TT-06.3 árbol lateral. Aurora intacta. No certificar alcance completo.

## TT-06.1 · Incidencia CI de módulos compartidos · 06-12-2026

PR #90: CI #737 y Build #770 fallan en 17 regresiones renderizadas por evaluar como script clásico un bundle Vite que ahora importa chunks ESM comunes. Corrección candidata: empaquetar el módulo compilado real y sus dependencias locales con esbuild antes de ejecutarlo en JSDOM, sin eliminar aserciones. Pendiente nueva ejecución. No fusionar hasta CI verde.

## TT-06.1 · Adaptador Markdown · 06-12-2026

Extracción Eco PR #89 fusionada tras CI #735 y Build #768 correctos. Candidato Markdown integrado en Fuentes mediante EcoMarkdownReader: orden DOM, rango parcial exacto, lectura desde selección, resaltado y exclusión de controles, TreeTable y literal plegado. Aurora intacta. Prueba de selección parcial, listas anidadas y fallo Piper añadida. Pendiente CI, aceptación física y menú contextual TT-06.2; no certificar lectura mixta de representaciones ni segundo plano.

## TT-06.1 · Extracción Eco · candidato 06-12-2026

Controlador Eco separado del adaptador TreeTable: plan, captura, revelado y restauración son el contrato de representación; sesión, dock, temporizador, bucle y audio compartidos. Regresión nueva con adaptador sintético no TreeTable y sustitución de sesión; conservar pruebas existentes. Pendiente CI antes de integrar, adaptador Markdown real, menús contextuales y pruebas físicas. Aurora intacta. Esta nota registra candidato, no aceptación.

## Corte canónico · TT-06 / Eco · 06-12-2026, 20:38 CET

Este corte prevalece sobre todos los estados, prioridades y propuestas históricas posteriores en este documento. Conservar el historial sin ejecutarlo como instrucciones vigentes.

Base funcional auditada: [ce3fd75](https://github.com/PabloGonzalezRuiz/AstroXmind/commit/ce3fd75acf5b88b5e7cb0c639c14058729036952). GitHub Actions comprobadas para ese SHA: [CI #733](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47690439896), [Build #766](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47690439930) y [Pages #578](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47690439929), las tres finalizadas con éxito. No equivale a aceptación física ni a prueba de audio en segundo plano.

- TT-03.8/04 y flotación iPhone: aceptadas. TT-05: plegado, nombre de exportación editable y round-trip arábigo aceptados en el alcance piloto; 28 identidades y 11 extensiones de numeración conservadas en la última prueba documentada. Formatos nativos alternativos y guardado posterior del último archivo Desktop pendientes de evidencia. No bloquear TT-06 por estas ampliaciones.
- Contrato definitivo de numeración: contador automático nativo XMind para ambos tipos; marcador gris v0.5 distingue original legible de editorial no legible. Wiki con celdas independientes, descriptores excluidos de TTS. La propuesta histórica de celdas físicas XMind queda sustituida.
- TT-06: Piper DaveFX local mediante worker ONNX/WASM y WebAudio, no voz del navegador; plan semántico TreeTable, selección por nodos completos, continuación, bucle, resaltado y restauración del plegado. Dock Eco: pausa (reanuda desde inicio de nodo), parada, anterior/siguiente, velocidad, seguimiento, bucle y temporizador. Revisado código de tree-table-reading.mjs y piper-player.mjs; controles todavía ligados a TreeTable. Primera carga de activos estimada en 90 MiB según continuidad; no afirmar medición independiente.
- Reutilización Aurora autorizada: extraer capacidades comunes, preservar página Aurora, MP3 histórico, marcas y referencias; no trasladar datos privados ni historial de estudio. TEST-01 reutilizar mecanismos de test y tarjetas con identidades propias, baremos/versiones y enlaces a evidencia; no adelantar importación real sin sus dependencias.
- OBS-GATE transversal obligatorio: fase y código estable, prueba inducida, diagnóstico saneado sin contenido ni identificadores privados, límites explícitos. Informe local voluntario; no activar transporte remoto. Evidencia Eco: docs/observability/evidence/tt06-eco.json; fallo Piper y callback tardío tras pausa/parada, restauración del plegado.
- Autorización vigente para ejecutar y publicar trabajo automatizable dentro del alcance tras pruebas; no simular aceptación física, no alterar datos privados.

### Cola inmediata (desglose operativo propuesto, sin sustituir IDs históricos)
1. TT-06.1: extraer controlador Eco y contrato común independiente de representación; adaptadores TreeTable y Markdown, extensibles a Matrix/Tree; exclusión semántica y restauración de estado, sesión única y cancelación segura.
2. TT-06.2: menú contextual de selección (leer selección exacta incluso intranodo, leer en bucle y desde selección); conservar rango antes de abrir el menú, acceso por teclado y alternativa táctil; evitar leer numeración editorial/descriptores.
3. TT-06.3: menú contextual del árbol lateral para leer apartado, tabla o rama con descendientes y repetir; identificar objetivos por IDs y registrar tablas en árbol sin duplicar contenido.
4. TT-06.4 / TT-07: sincronizar árbol, resaltado y desplazamiento, navegación continua y adaptadores; mantener preferencias y restauración de estado.
5. TT-06.5: pruebas físicas Chrome Windows, Safari iPhone y Android, selección, plegado, dock, interrupciones, bloqueo de pantalla; no garantizar segundo plano ni pausa exacta hasta comprobar. Validar en [laboratorio](https://pablogonzalezruiz.github.io/AstroXmind/componentes/tree-table/).
6. TEST-01: inventario y reutilización de tests/tarjetas Aurora, respetando dependencias EXAM/LINK y separación de datos. Retomar circuito pregunta-temario, COVER-01 y demás backlog conforme a sus puertas; DIST al final.

Auditoría documental y de código focalizada, sin ejecución local ni cambios funcionales. Verificar nuevo HEAD y sus workflows al reanudar; mantener formatos no arábigos, observabilidad avanzada y resto de backlog abiertos.

## TT-06 · Eco común — control flotante · 06-12-2026

Pablo acepta voz DaveFX y separación original/editorial, solicita controles equivalentes a Aurora y autoriza integración GitHub. Primera entrega: dock inferior visible durante lectura, parada, pausa con reanudación desde inicio del nodo, paso anterior/siguiente, velocidad, seguimiento, bucle y temporizador. No modifica Aurora. Siguiente: extraer controles independientes de representación y adaptar documento Markdown, selección precisa intranodo y apartado/descendientes; preservar MP3 histórico y referencias. TEST-01: reutilizar test y tarjetas con identidades propias, sin datos de Aurora. Validación física y CI pendientes; no certificar reproducción en segundo plano.

## TT-06 · Corrección voz DaveFX local · 06-12-2026

Pablo informa que Chrome carece de voz española local y confirma reutilizar Piper DaveFX, como Aurora. El reproductor TreeTable emplea un worker de inferencia ONNX/WASM y WebAudio, sin depender de `speechSynthesis`. Activos generados desde modelo DaveFX fijado por versión y SHA-256; primera carga aproximada de 90 MiB (modelo, fonemizador y runtime), luego caché HTTP y sesión en memoria. Todo texto permanece en el navegador; no se introduce telemetría ni un endpoint de síntesis. La preparación descarga solo los activos públicos del modelo en el build. Diagnósticos separados `TTS_PIPER_LOAD_FAILED`, `TTS_PIPER_SYNTH_FAILED`, `TTS_PLAY_FAILED`. Pendiente validación física en Chrome/iPhone, pantalla bloqueada y selección intranodo. Aurora conserva su MP3 y marcas históricos intactos.

## TT-06 · Primera lectura audible · 06-12-2026

TT-05 arábiga aceptada: exportación real de Pablo con nombre editable, ZIP íntegro, 28 identidades y 11 extensiones de numeración conservadas; solo cambió el título editado. Captura Desktop confirma apertura y marcador gris. No certifica otros formatos nativos ni guardado posterior de Desktop. Pablo autoriza TT-06.

Implementación: controles Leer tabla / Leer selección / Desde selección / Repetir / Detener en la instancia TreeTable (wiki y editor), plan semántico compartido, resaltado de celda y número original, revelado de nodos plegados y restauración del plegado y scroll interno al finalizar, detener o fallar. La selección abarca nodos completos y el rango semántico intermedio; no ofrece cortes intranodo. Voz española local anunciada por el navegador, preferencia `es-ES`; no se usa un servicio remoto ni se promete timbre masculino. Diagnósticos locales fijos y sin texto. Pendiente aceptación física de voz, resaltado y selección en Windows/iOS/Android; mantener Aurora sin cambios. No considerar TT-06 cerrada hasta esas pruebas.

## Preparación independiente TT-06 · Work

La proyección semántica de TreeTable se conserva en `data-tree-reading-plan` por instancia, derivada del modelo compartido SSR/editor. `readTreeReadingPlan` valida formato, orden y claves locales; no depende del DOM visible ni pierde nodos retirados temporalmente al plegar. `treeReadingRange` permite rango inclusivo de nodos y continuación. Prueba de catálogo 19/19: original con número, editorial sin número, descriptor omitido, vista plegada/detach y rechazo saneado `TTS_TREE_PLAN_INVALID`. Esta preparación no activa voz, selección parcial, resaltado ni reproducción móvil; no declara TT-06 cerrada. La integración real deberá aprovechar `captureReadingState`, `setReadingTarget`, `revealNode`, `restoreReadingState` del cliente y probar cancelación, bucle y restauración. Mantener el comportamiento de Aurora y sus marcas de Piper.

## Corte Work · TT-05 · 06-12-2026

Pablo autoriza ejecutar de forma consecutiva todo trabajo automatizable sin pedir revisiones intermedias. No simular aceptación física ni publicar datos privados. Contrato vigente: contador nativo en XMind para ambas procedencias; marcador gris v0.5 identifica original legible; sin marcador, editorial no legible. La wiki conserva celdas independientes y plegado aceptado. Las propuestas históricas de celdas físicas en XMind quedan sustituidas.

Guardar como: implementado para XMind y PMD, nombre editable, extensión fija, descarga explícita, validación de nombres y cancelación que conserva edición. Check local y 5/5 pruebas TT-05 sobre bundle/página compilados correctos. OBS-GATE: `DOWNLOAD_NAME_INVALID` y `USER_CANCELLED`, sin guardar nombres. Pendiente comprobar CI/Pages y aceptación Desktop/navegador; no confundir solicitud de descarga con guardado físico. Formatos nativos no arábigos requieren muestra auténtica antes de afirmar mapeos. TT-06 se prepara en lo independiente de la aceptación de TT-05; no declarar cierre anticipado.

## TT-05 · Numeración nativa y marcador gris · 06-12-2026

Contrato vigente, sustituye la propuesta de celdas físicas en XMind: numeración automática nativa para ambas procedencias; punto gris v0.5 distingue original legible de editorial no legible. Wiki mantiene celdas independientes y plegado aceptado. Núcleo cdd25c0 con CI verde; puente actualizado para contador compartido y edición sin duplicar número. Banco Desktop original inspeccionado: 5 originales, 6 editoriales, CRC correcto, marcador SHA-256 verificado. Banco reducido reproducible añadido a CI, sin publicar archivo íntegro ni identificadores privados. Pruebas de esta integración y apertura Desktop del resultado pendientes; formatos nativos no arábigos pendientes. TT-05 no cerrado.


## Corte vigente TT-05 · 06-12-2026

**TT-05 · Plegado por celda — ACEPTADO (06-12-2026).** Pablo confirma en la wiki publicada el anclaje y los cinco grupos: originales (3), editoriales (4), mixto (4), largo (20), sin numeración (0); quedan visibles las observaciones sin número y no hay botón en el grupo sin números. Replegado estable. Base funcional `a323e79c8ffcff824cb229ad1f72979b4853a836`: [CI #700](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182695), [Build #733](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182693), [Pages #550](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182717) correctos; 333/333, cero fallos. [Banco publicado](https://pablogonzalezruiz.github.io/AstroXmind/componentes/tree-table/#tt05-banco-plegado). La prueba móvil espera la alerta real de solapamiento con límite de 2 s, sin eliminar la aserción.

**Contrato vigente:** en `foldMode=numbered` se pliega todo hijo con celda propia de numeración, sin importar procedencia ni formato; los hijos sin celda quedan visibles. No modificar plegado explícito de rama ni perfil clásico. La procedencia solo determina estilo y lectura: original negro negrita sobre transparente y legible; editorial blanco sobre negro y no legible. **TT-05 general sigue abierto:** siguiente, normalizar entrada/salida XMind: aceptar contadores automáticos nativos de entrada y materializar sus valores, formato y jerarquía; exportar ambas procedencias como celdas físicas editables, sin numeración automática de salida ni metadatos adicionales de procedencia; recuperar tipo por estilo en reimportación. Comprobar formatos alternativos y archivo guardado en Desktop, identidad, texto, estilos, recursos y jerarquía. No certificar esta normalización hasta pruebas reales; no repetir la aceptación de plegado. TT-06 lectura real después del cierre y autorización; OBS-GATE transversal, telemetría remota aplazada.

Los apartados anteriores se conservan como historial cuando discrepan de este corte.

## TT-05 · ampliación de regresiones · 06-12-2026

Prioridad vigente: TT-05. Regresión de reimportación y conservación completa con bundle real incorporada; comprobar CI antes de cierre. Pendiente catálogo nativo no arábigo y cotejo de última copia física. OBS-GATE transversal; OBS-01.3/01.5 aplazadas, no bloqueantes, exclusivamente GitHub. Presentar botón para siguiente paso; TT-06 solo tras aceptación.

## OBS-01 · primera entrega · 06-12-2026

Pablo confirma la exportación funcional TT-05 y autoriza implementar diagnóstico integral. [Contrato y procedimiento](45-observabilidad.md): al pie de cualquier página, abrir «Diagnóstico de esta página», copiar/descargar el informe y verificar TT05_ASTRO_IDENTITY con fixture sintético. Primera entrega transversal, con agregador offline y formulario beta voluntario, sin transporte automático. Verificar CI, Build, Pages y aceptación manual; luego ampliar fronteras/códigos de TS/Python y layout, decidir destino privado con Pablo. Mantener pendiente la cobertura de formatos nativos no arábigos de TT-05. No iniciar TT-06 hasta acordar cierre OBS-01.

CLI TS [aabead4](https://github.com/PabloGonzalezRuiz/xmind-md-ts/commit/aabead471a2dc80bfe2b634cfec7081877c5f43f) verificación local completa: 239 tests; rama publicada, CI remoto pendiente. Astro permite diagnóstico por menú cabecera y pie; wrapper CLI de fases Python/TS/Pandoc y aviso geométrico TreeTable instrumentados, con pruebas sintéticas. Mantener pin TS de navegador y tratar integración nativa de códigos restantes como ampliación OBS-01.

## TT-05 UI · diagnóstico de descarga · 06-12-2026

Pablo informa que no observa la descarga; captura F12 muestra solo 404 de favicon. Antes los errores se capturaban y se mostraban en estado, no en consola. Se añade trazado local `[TT05]` (lectura, proyección, validación, reconstrucción y solicitud de descarga) y enlace Blob real visible, conservado hasta nueva operación/edición, con descarga automática opcional. No registrar ni enviar mapas. Si el navegador bloquea el clic automático, pulsar enlace manual. Favicon incorporado. Pendiente aceptación manual; pedir original y MDX más reciente si la reconstrucción es rechazada.

## TT-05 UI · corrección de anotación adyacente · 06-12-2026

Pablo reporta TT05_ASTRO_IDENTITY al exportar. MDX recibido conserva los 50 IDs, pero la primera cabecera contiene `PATATA[numbering=…]` sin espacio separador. El modelo no reconocía la anotación. Corrección: admitir anotación final adyacente únicamente con `id=ref-xm-…` explícito, sin inferir identidades; selección de título en editor vinculado excluye lista, prefijo original y anotación. Nueva regresión con bundle real; MDX privado recibido reproyecta 50/50 referencias. Si falta realmente ID, indicar referencia esperada; no restaurar por posición. Repetir prueba de usuario y no cerrar TT-05 general hasta aceptación.

## TT-05 UI · entrega para aceptación · 06-12-2026

Abrir [XMind · Importar y exportar](https://pablogonzalezruiz.github.io/AstroXmind/xmind/), seleccionar V2 guardada, editar PRUEBA TT-05, descargar XMind y abrir/guardar Desktop; comprobar también exportación intacta, PMD y selección de tabla. El núcleo browser está fijado a `4cef7f1`, pruebas locales y prueba privada correctas. No publicar los mapas. Pendiente aceptación manual y otros patrones automáticos nativos; TT-06 posterior previa autorización. [Contrato](44-tree-table-roundtrip.md).

## TT-05 · validación Desktop V2 · 06-12-2026

V2 guardada en Desktop recibida y cotejada el 06-12-2026: 51/51 IDs, rutas, padres/orden, títulos, 11 asignaciones de marcadores y extensiones intactos; 50 nodos TreeTable. Propiedades de estilo y tema idénticas; regenerados 15 IDs de estilos de nodos, IDs del tema/hoja, revisionId y miniatura; manifiesto solo reordenado. Nueve entradas ZIP, recursos PNG idénticos, CRC y diagnósticos correctos. Reimportación V2 y vuelta sin cambio idéntica por bytes; segundo ensayo de edición en memoria PRUEBA TT-05→PRUEBA TT-05 V2 preserva todo el resto del JSON y ocho entradas. TS CI #652 y Astro CI #671, Build #704, Pages #521 y auditoría #32 correctos. Cierre de la validación Desktop del alcance vinculado, sin certificar todavía UI ni formatos automáticos no arábigos. Siguiente: integración de importación/exportación en interfaz TT-05, previa autorización.


## TT-05 · primer round-trip vinculado · 06-12-2026

Implementada primera entrega [contrato y procedimiento](44-tree-table-roundtrip.md), núcleo [TS `4cef7f1`](https://github.com/PabloGonzalezRuiz/xmind-md-ts/commit/4cef7f151070d6189c3f8b040d2154050c4e35bf). Piloto 159 privado: 50 referencias, 51 nodos, nueve entradas ZIP, cero diagnósticos. Sin cambios bytes idénticos; edición única PRUEBA→PRUEBA TT-05 desde Astro→PMD→XMind conserva el resto del JSON y ocho entradas. Solicitar apertura/guardado Desktop del entregable `TT-05-Piloto-159-Editado.xmind`, cotejar devolución; pendientes formatos automáticos no arábigos, importación/exportación integrada y generalización segura (original vinculado imprescindible; edición limitada a título plano y marcador de procedencia). No cerrar TT-05 general ni iniciar TT-06 sin autorización.

## Cierre TT-03.8 / TT-04 · 06-12-2026

Pablo confirma el 06-12-2026 que funciona la flotación del artículo 159 en FrameEjemplo (iPhone). TT-MOBILE-02 y TT-03.8/TT-04 cerradas por aceptación funcional: base `b6f8a75`, CI #669, Build #702 y Pages #519 correctos; 327 pruebas renderizadas. Siguiente tarea **TT-05 — round-trip oficial XMind ↔ PMD ↔ AstroXmind**, previa autorización. Mantener validación de guardado Desktop y formatos nativos pendientes; no adelantar TT-06. Las prioridades inferiores son históricas cuando discrepan.


## TT-MOBILE-02 · 05-12-2026

TT-03.8/04 en aceptación reabierta por corte de flotación en [FrameEjemplo](https://pablogonzalezruiz.github.io/AstroXmind/frame-ejemplo/), elegir `articulo-159`. En pantalla estrecha, el resultado usa desplazamiento de página y conserva el horizontal de la tabla; en panel acotado se escucha cada scrollport y se mide posición natural no transformada. Check y 327 pruebas correctos. Comprobar publicación y pedir a Pablo reproducir la captura de artículo 159; no iniciar TT-05 hasta su aceptación.

## TT-03.8 / TT-04 · entrega para aceptación · 05-12-2026

Verificar CI/Build/Pages de esta entrega y CI TS [`1995feb`](https://github.com/PabloGonzalezRuiz/xmind-md-ts/commit/1995feb44a29ecbab6d1b573da0fbeb2bbe08d32). [TreeTable](https://pablogonzalezruiz.github.io/AstroXmind/componentes/tree-table/) documentada; [FrameEjemplo](https://pablogonzalezruiz.github.io/AstroXmind/frame-ejemplo/) contiene `articulo-159` y `estudio-enumeraciones`. Comprobar ambos perfiles, plegado selectivo, fullscreen y tocar/clicar celda numérica en editor (mismo nodo resaltado). Pruebas locales correctas, literal 159 cotejado. Solicitar aceptación visual de Pablo. **Siguiente TT-05** previa autorización: round-trip oficial XMind ↔ PMD ↔ AstroXmind, incluida validación Desktop y diagnóstico de patrones nativos no mapeados; no adelantar TT-06. Los bloques inferiores son históricos cuando discrepan.

## Aceptación TT-03.7 · 05-12-2026

**Primera tarea pendiente: TT-03.8/TT-04** (previa autorización). Pablo acepta TT-03.7 en su alcance entregado; Astro CI/Build/Pages correctos. Resolver verificación del paquete TS y completar el laboratorio/documentación; conservar guardado Desktop y formatos automáticos no arábigos como validaciones pendientes. Después TT-05 y TT-06. Los bloques inferiores son históricos cuando discrepan.


## TT-03.7 · primera entrega · 05-12-2026

TT-MOBILE-01 cerrada explícitamente por Pablo tras `1f00f7a` y publicación #515. TT-03.7 en aceptación: [laboratorio](https://pablogonzalezruiz.github.io/AstroXmind/componentes/tree-table/#enumeraciones-originales-y-editoriales) y [puente TS](https://github.com/PabloGonzalezRuiz/xmind-md-ts/tree/feature/native-original-enumeration). Entregables privados `AstroXmindResourceBundle-v0.4.xrb` y `TT-03.7-Piloto-159-Enumeracion-Original.xmind` (cinco apartados marcados, 51 nodos, cero diagnósticos). Abrir/guardar Desktop, verificar persistencia del icono y realizar muestras de numeración automática alfabética, romana, viñetas/prefijos/sufijos; cotejar extensiones antes de implementar mapeos. Aceptar visualmente en wiki. No iniciar TT-03.8 hasta cerrar o acordar el alcance pendiente. Los bloques inferiores son históricos cuando discrepan.

## TT-MOBILE-01 · Segunda barra identificada · 05-12-2026

Pablo confirma que la versión anterior sigue fallando en iPhone: el texto queda oculto exactamente por la barra «En esta página». Causa reproducida en HTML real de Starlight: el host `mobile-starlight-toc` puede tener altura cero porque contiene un `nav` fijo. Se mide ahora directamente `mobile-starlight-toc > nav`, además de cabecera y variante `nav.source-mobile-tree`, sin umbral arbitrario de ancho. Regresiones con host real de altura cero, dos barras, barra oculta y cambios de viewport: check y build locales correctos, 325/325 pruebas. Pendiente aceptación física; no iniciar TT-03.7 todavía.

## TT-MOBILE-01 · Corrección preparada · 05-12-2026

Reproducida en prueba JSDOM la falta de recálculo ante eventos `visualViewport.resize/scroll` sin desplazamiento del documento (110 frente a 154 px esperados). El cliente ya escucha ambos eventos, con limpieza/reconexión. `npm run check` correcto; `npm run build`: 238 páginas y 325/325 pruebas correctas. Falta verificar despliegue y probar en Safari iPhone físico; no iniciar TT-03.7 hasta aceptación/autorización.

## Próxima sesión · 05-12-2026

**Primera tarea pendiente: TT-MOBILE-01**. Solicitar autorización de Pablo antes de ejecutarla. Base funcional `5ce18d5`, CI/Build/Pages verdes. Abrir [laboratorio V14](https://pablogonzalezruiz.github.io/AstroXmind/componentes/tree-table/), comprobar el borde real de TOC en Safari iPhone, desplazamiento táctil/inercial y plegado; corregir si reproduce y pedir aceptación real. No retocar el prototipo V14 ni confundir regresión automatizada con prueba física. A continuación TT-03.7, TT-03.8/04 y demás [cola consolidada](audits/2026-12-05-state-handoff.md#orden-de-ejecución-vigente). Prioridades anteriores quedan como historial.

## H-TREETABLE · 05-12-2026 · Prioridad vigente

V14 aceptada y congelada; TT-01 experimental completada. TT-02: inventario y contrato semántico documentados en [43-tree-table-consolidacion.md](43-tree-table-consolidacion.md); sintaxis PMD y representación TS pendientes de cotejo en implementación. Siguiente TT-03: consolidar componente oficial compartido SSR/editor, catálogo, CSS y cliente sin regresiones del perfil clásico. TT-04 ejemplos, documentación, CI/Pages y aceptación visual; TT-05 round-trip oficial; TT-06 lectura; TT-07 navegación contextual continua. No publicar originales privados. Flotabilidad móvil y desplazamiento inicial al plegar son incidencias menores. La lectura prima sobre el plegado visual. No declarar implementación ni reversibilidad oficial por cambios documentales. Mantener el resto del backlog.


## SOURCE-NAV-01.7 · Vista de estudio mínima · 04-12-2026

Pablo solicita eliminar avisos de procedencia y encabezados redundantes de la vista, manteniéndolos en la fuente. Artículos elaborados muestran primero la TreeTable, sin «Elaboración de estudio» ni literal jurídico duplicado; al final un control «Texto oficial (BOE)» plegado contiene el literal íntegro, fuente y versión. Artículos sin elaboración muestran directamente el literal y enlace discreto, sin rótulos ni secciones vacías. No alterar los MD/MDX ni el estado de desarrollo.

## SOURCE-NAV-01.6 · Controles fuera del itinerario de lectura · 04-12-2026

En Fuentes, situar el editor y menú Acciones en la cabecera antes del título. Reubicar la edición nativa de Starlight y metadatos de pie después de los controles de navegación, para que nada administrativo quede entre contenido y Anterior/Siguiente. Conservar editor, fuente íntegra y guardado. Migas compactas: «… / padre inmediato»; desplegable con la ruta completa, sin repetir visualmente el nodo actual ni Subir. En móvil reemplazar «En esta página/Sinopsis» por índice de la norma completo y plegable, con rama actual abierta. La futura lectura continua debe representar exclusivamente el índice contextual activo, incluyendo nodos de encabezado y omitiendo los fragmentos ajenos; mantener vista individual, contexto natural y alternativo, sincronización de árbol y posición. Lectura automática encadenada entre documentos queda aplazada por Pablo.

## SOURCE-NAV-01.5 · Acceso inmediato al recorrido · 04-12-2026

Pablo solicita que Anterior y Siguiente aparezcan justo después del contenido, antes de ubicación, hermanos e hijos; especialmente importante en encabezados legislativos sin texto. Priorizar Siguiente con botón grande y destacado, primero en orden DOM/táctil y encima de Anterior en móvil; escritorio Anterior a la izquierda y Siguiente a la derecha. Indicar fin de norma sin generar un salto fuera de ella. Mantener el recorrido natural existente y el resto de controles debajo.

## SOURCE-NAV-01.4 · Identidad semántica real · 04-12-2026

Por decisión expresa de Pablo, migrar ahora los identificadores internos reales de las 211 páginas de Constitución y los dos índices Fuentes/Legislación antes de que haya vínculos de convocatoria. No son alias: navigation.id, navigation.parent, manifiesto, referencias y registro de emisión usan los identificadores semánticos. Cada identificador indica la ubicación natural completa (no se usa para inferir la jerarquía). Ejemplos: Constitucion1978, Constitucion1978.Preambulo, Constitucion1978.TituloPreliminar.Articulo001, Constitucion1978.TituloI.CapituloII.Seccion1.Articulo024, Constitucion1978.TituloIV.Articulo099. El esquema conserva relaciones y orden explícitos. No modificar los IDs numéricos de otros proyectos ni reutilizar los retirados. Rutas públicas y orden no cambian.

## SOURCE-NAV-01.3 · Índices de contexto y numeración visible · 04-12-2026

Pablo aprueba motor común con índices de recorridos separados por compendio/convocatoria y referencias a IDs estables: cada documento guarda su padre y orden naturales; los índices de contexto se mantienen sin duplicar cabeceras ni obligar a modificar todos los artículos cuando cambia una convocatoria. En navegación contextual mostrar las alternativas «Siguiente en el temario» y «Siguiente en la Constitución», manteniendo el origen del recorrido activo; generar Anterior/Siguiente desde el índice, no almacenarlos como punteros redundantes. Aún pendiente de implementación multicontexto.

Preferencia visual: en Fuentes no mostrar la numeración jerárquica editorial de la wiki (p. ej. 6.1.1.1 Preámbulo). Mostrar los nombres originales, conservar sus números legales y los prefijos de archivo, y mantener orden e identidades internas intactos. Aplicar a árbol, migas, controles y exportaciones de rama.

## SOURCE-NAV-01.2 · Primera wiki de la Constitución · 04-12-2026

Piloto autorizado para publicar: Fuentes / Legislación / 000_constitucion-1978, 211 documentos (169 artículos) y dos índices superiores. Identidades legales permanentes y editoriales en manifiesto, nombres autoordenables y jerarquía oficial. 61 artículos con TreeTable nativa (verde), 7 con árbol nativo adaptado a TreeTable (amarillo), 101 con texto BOE sin elaboración detectada (blanco). No equivalen a porcentajes de revisión ni cobertura de una convocatoria. Los 68 artículos importados aparecen como TreeTable de estudio, separados del literal jurídico; el resto como Markdown. Títulos legislativos negro/blanco. No publicar originales XMind/SVG ni preguntas privadas; la proyección editorial de esta fuente sí fue autorizada.

Recorrido por defecto de cada norma: preorden de su árbol, incluidos encabezados. Anterior y Siguiente no salen de la norma; subir sigue disponible. El contexto alternativo de convocatoria todavía requiere implementar las relaciones explícitas. La conversión didáctica de los artículos pendientes y adaptación fina de estilos se aplazan hasta revisión visual. La rama Fuentes no se expande automáticamente al navegar otras secciones de la wiki.

## SOURCE-NAV-01.1 · Fuente compartida y granularidad legislativa · 04-12-2026

Precisión que sustituye la ubicación inicial de Fuentes: raíz común de AstroXmind independiente de cualquier convocatoria; las convocatorias enlazan a ella. Cada norma tiene entidad permanente y su propia carpeta. Markdown fragmentado como contenido principal; XMind como intercambio. Crear un documento incluso para encabezados estructurales de título, capítulo y sección, así como preámbulo, artículos y disposiciones. Nombres autoordenables con prefijo de lectura espaciado (ceros a la izquierda), ID estable independiente del nombre, padre lógico y orden explícitos. Separar texto oficial de elaboración didáctica; no equiparar ausencia de elaboración con exclusión del programa ni presencia con completitud certificada. Propuestas de vinculación semiautomática revisables, sin imponer vínculos dudosos.

Primer prototipo privado Constitución: 211 páginas Markdown (169 artículos), cotejo de estructura con BOE consolidado y detección de 68 artículos con desarrollo importado pendiente de revisión; 101 con texto oficial sin elaboración detectada. Identidades BOE estables, manifiesto, subárboles originales y estilos de procedencia conservados para futura proyección. Perfil de legislación negro/blanco solicitado, pendiente de renderizado, y cotejo de TreeTable y contenido no adjudicado. Pendiente aceptación del paquete y comparación de otros mapas para aprender estilo. No publicar los originales ni la elaboración privada; no declarar integración o navegación implementada.

## SOURCE-NAV-01 · Fuentes y navegación contextual · 04-12-2026

Decisión acordada: incorporar una rama **Fuentes** separada del programa oficial (ubicación común supraconvocatoria, según precisión SOURCE-NAV-01.1). Mantener **Legislación** (títulos de fondo negro y texto blanco, según referencia Constitución) y una segunda categoría documental cuyo nombre queda pendiente. Conservar cada fuente íntegra, con sus fragmentos atomizados e identidades estables; no copiar ni repartir la ley entre apartados. Comparar varios XMind de referencia antes de generalizar estilos.

Separar jerarquía estructural de referencias de estudio: cada nodo tiene un padre estructural, pero puede ser referenciado desde múltiples apartados, temas o preguntas mediante enlaces de muchos a muchos y referencias inversas. Cada extremo mantiene su identidad propia. El origen del recorrido determina el padre contextual, las migas de pan, Volver, Anterior y Siguiente. Ejemplo: al abrir un artículo desde un apartado, continuar por el itinerario de ese apartado; al abrirlo desde Legislación, continuar por el orden de la ley. Mantener el contexto al recorrer vínculos, sin modificar la jerarquía ni duplicar contenido. Reutilizar el contrato de navegación contextual de NAV-XMIND-01 y LINK-XMIND-01; validar múltiples orígenes, retorno y conservación de referencias en el piloto. Decisión de diseño, no implementación certificada.

## Reanudación prioritaria · 04-12-2026

La prioridad vigente es cerrar el piloto pregunta→temario, no perfeccionar el exportador SVG ni modificar las fuentes de XMind. Abrir la copia privada del piloto, comprobar enlaces recíprocos entre hojas, plegado inicial de solución y TreeTable, guardar una copia y cotejar identidades/recursos; después repetir con segunda pregunta sin duplicar fragmentos. Las dos copias privadas de recepción RAW del tema 01 recibidas al cierre quedan como material de trabajo pendiente de cotejo, sin declarar aceptación. Seguir el perfil visual de referencia SVG-STYLE-01 cuando se diseñen plantillas, sin convertirlo en dependencia inmediata.

## SVG-STYLE-01 · Referencia visual Constitución y exportación propia · 03-12-2026

Pablo establece el mapa de la Constitución como referencia de presentación, no como plantilla rígida: árbol vertical alineado por niveles, conexión jerárquica clara, tipografía manuscrita y títulos en negrita, colores semánticos por categoría/nivel, fondos translúcidos y bordes, alta densidad legible, TreeTable y Matrix integradas con resúmenes visuales. Separar semántica y estilo: perfiles reutilizables con tipografía, escala, paleta, bordes, conexiones y propiedades de disposición; respetar precedencia de estilo explícito, marcador, nivel y valores por defecto según contrato vigente. Evidencia local: tema nativo central/main/sub de 28/20/13 pt, NeverMind Hand, azul oscuro #000229, grises y amarillos suaves, conexiones nativas curvas y alineación por niveles; SVG exportado 2484×10863, 174 foreignObject. No fijar universalmente los valores exactos ni publicar los originales privados.

El SVG exportado ocupa ~127 MiB: tres declaraciones de la misma fuente alternativa asiática (42 MB cada una aprox. en Base64), incorporadas por XMind junto con NeverMind Hand. El recurso SVG interno del XMind (~10 KB) usa Arial y no contiene fuentes incrustadas. Decisión expresa: no seguir intentando modificar XMind ni reparar sus exportaciones; a futuro, exportador SVG propio desde modelo neutral, con familias autorizadas, fuentes de sistema o subconjuntos cuando proceda, deduplicación, alternativa de texto/vector según necesidad, dimensiones/ajuste y control de peso. Validar fidelidad visual, legibilidad, renderizado portátil y enlaces; no es implementación existente. Investigación opcional XMindMark/XMind Viewer y exportador propio al final, después del circuito funcional. No bloquea el piloto pregunta→temario.

## PILOTO-QT-01 · Pregunta histórica → fragmento → XMind · 03-12-2026

Primer caso real: TAI libre, examen 14-12-2024, modelo A, primera parte pregunta 1. Respuesta B comprobada en [plantilla INAP](https://sede.inap.gob.es/notas-inap/ficheros/Plantilla%20Cuestionario_TAI_LI_2024_A_definitiva.pdf). Enunciado y opciones parafraseados desde transcripción pública (PDF del cuestionario oficial no accesible en la consulta); no afirmar literalidad. Fragmento normativo de [BOE, versión 17-02-2024](https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229&p=20240217&tn=0), arts. 19, 20.1.b, 28.1 y 33. Destino: apartado Derechos y deberes fundamentales de Constitución, TAI 2025. Estado EN_REVISION; no promover ni alterar catálogo aceptado.

Registro JSON neutral `pregunta-piloto.json` y copia privada `TAI-Piloto-Pregunta-2024-A-P01.xmind`: añade TreeTable de cuatro artículos al apartado, usa estilos existentes F02/F03/F04/F00, marcadores Contenido, Tabla árbol, En revisión; pestaña 02.Preguntas con enunciado, cuatro opciones, solución plegada y referencias recíprocas nativas xmind:#ID entre hojas. Proyección y relectura exacta del registro (notas JSON y verificación de títulos/opciones/filas), seis IDs editoriales originales y hojas auxiliares intactos al retirar adiciones, todos los recursos y CRC conservados. No confundir JSON neutral con PMD estable, ni comprobación local de referencias con navegación Desktop. Código genérico de laboratorio en rama feature/struct-02-directorio-reversible (`31d01f8`). Pendiente abrir/guardar Desktop, probar links, plegado inicial y TreeTable; después segunda pregunta incremental sin duplicar fragmentos. No publicar copias privadas.


## STRUCT-02.4 · Tema piloto aceptado en Desktop · 03-12-2026

Cotejo del tema Constitución guardado por Pablo: 6/6 IDs editoriales, orden, títulos, marcadores asignados y notas intactos, siete hojas conservadas (239 nodos totales), CRC válido y mismo inventario ZIP. Hoja 95.Catálogo: 42/42 definiciones, asignaciones y hashes de PNG exactos, ningún recurso cambiado ni eliminado. Desktop poda definiciones no asignadas en la hoja 01.Tema, pero las muestras conservan los recursos en el archivo. Aceptación del piloto individual y conservación del catálogo portátil; no implica que la paleta global se instale automáticamente. El lote de 33 temas fue verificado estructuralmente, no abierto individualmente en Desktop. Siguiente: piloto integral pregunta→temario→XMind.


## STRUCT-02.4 · Guardado del Directorio y exportación por tema · 03-12-2026

Guardado Desktop recibido: los 203 documentos mantienen IDs, rutas, títulos, marcadores asignados y notas; reconstrucción exacta del árbol editorial mediante readDirectory. Las otras seis hojas mantienen IDs, títulos, marcadores y notas. CRC válido. Hallazgo: Desktop elimina definiciones sin asignación en cada hoja; en Convocatoria conserva 8/42 (4 tipos + N1–N4), y elimina nueve recursos PNG sin uso en ninguna hoja. No equivale a pérdida de nodos ni de los marcadores asignados; las definiciones no asignadas no son una biblioteca persistente.

Solución experimental V2: hoja técnica independiente 95.Catálogo con 42 muestras, una por marcador, agrupadas por categoría; recupera los nueve PNG retirados y conserva las siete hojas del archivo guardado. No se clasifica la hoja técnica como temario. Exportados 33 mapas de tema en cuatro carpetas de bloques, 198 IDs editoriales únicos (33 temas y 165 apartados), cada uno con cinco hojas auxiliares y catálogo de muestras, conserva niveles absolutos y metadatos de origen. Se conserva el padre externo en la identidad del tema; no se considera importación de convocatoria completa. Verificados CRC, contenido de cada paquete y unicidad de IDs dentro del lote. Prueba piloto Constitución, 6 nodos editoriales. Copias privadas entregadas; no publicar fuentes ni tocar catálogo aceptado. Código en rama feature/struct-02-directorio-reversible (`b26c3c5`). Pendiente abrir/guardar V2 y tema piloto para confirmar conservación de 42 muestras y archivo individual; después ejecutar circuito pregunta→temario.


## STRUCT-02.3 · Directorio reversible experimental · 03-12-2026

Clasificador por SHA-256 de bytes y catálogo, nivel genérico independiente del tipo editorial, conflictos de nivel/tipo/representación diagnosticados y desconocidos conservados; representación sola no crea documento. Herramientas de procesamiento locales en rama `feature/struct-02-directorio-reversible` (`6e1f63f`, scripts/struct02), diez pruebas unitarias correctas y clasificación de los siete marcadores de prueba 08 correcta. Adaptador de empaquetado usa Node para semántica y Python ZIP sin dependencias; no es integración de wiki ni implementación general de importación editada.

Copia privada `TAI.LBR.2025-Directorio-reversible.xmind`: 203/203 documentos (1 raíz, 4 bloques, 33 temas, 165 apartados), IDs, orden, títulos de presentación y notas de identidad originales preservados; añade N1–N4 en sus niveles respectivos y disponibilidad de las 42 definiciones del catálogo en hoja Convocatoria; 13 PNG nuevos, seis hojas auxiliares intactas. Metadata de origen reversible en notas de identidad; relectura independiente del ZIP devuelve el árbol editorial original exactamente, CRC correcto, métodos ZIP y restantes entradas originales conservados. Dos generaciones producen igual SHA-256. No acepta cambios editoriales sin conciliación explícita. Archivo no publicado en repositorio público ni catálogo aceptado alterado. Pendiente apertura y guardado Desktop, cotejo de persistencia y CI de rama antes de integrar. Siguiente: preparar archivos individuales por tema y piloto pregunta→temario.


## STRUCT-02.2 · Prueba 08 aceptada en Desktop · 03-12-2026

Apertura visual confirmada por Pablo: MTR sobre nodo Matriz. Guardado V2 recibido y cotejado: 11/11 IDs, rutas, títulos y asignaciones intactos, siete grupos/definiciones exactos, siete PNG byte a byte idénticos, Matriz asignada al nodo esperado, ningún atributo de topic modificado. CRC correcto y mismo inventario ZIP; manifiesto semánticamente igual, content.json/manifest.json/metadata.json STORED. Desktop actualiza revisionId, IDs de tema y miniatura. Cierra el ensayo mínimo de creación externa de marcador y guardado, no la implementación general del motor de clasificación. Siguiente: validar clasificación por hash y catálogo (niveles y representaciones coexistentes), generar Directorio reversible y archivos por tema, luego piloto pregunta→temario. No publicar copias privadas.


## STRUCT-02.2 · Marcadores personalizados · reanudación 03-12-2026

HEAD inicial `3b68e1d3`: CI #614, Wiki Build #647 y Pages #477 correctos. STRUCT-02.1 registrado como extracción privada de 203 documentos; STRUCT-02.2 pendiente de aceptación. Catálogo candidato: 42 PNG, 42 claves y hashes únicos, 42/42 SHA-256 verificados (13 nuevos: N1–N12 y Matriz). TreeTable, Matrix y Tree coexisten con niveles y tipos editoriales.

Prueba 06 de traslado: cotejo de las copias guardadas 04B y 06: 11/11 IDs, rutas y títulos idénticos; seis marcadores pasan de Bloque a Convocatoria (el de Convocatoria ya existía), seis grupos/definiciones intactos; todas las entradas ZIP salvo content.json idénticas y CRC correcto. Los seis PNG coinciden de forma unívoca con el catálogo, pero sus UUID difieren de los de referencia en los seis casos. Resolver semántica por hash real de bytes y clave de catálogo; UUID nativo es referencia local, no identidad semántica portable. Conservar desconocidos y diagnosticar conflictos.

Prueba 07: importación múltiple PNG por Desktop confirmada en sesión anterior. Prueba 08 pendiente de Desktop: copia experimental privada con un único marcador Matriz creado y asignado externamente, un grupo nuevo, un PNG por SHA-256 y su entrada de manifiesto; todas las demás entradas y métodos ZIP originales conservados (salvo content.json y manifest.json), CRC correcto, igualdad estructural exacta al retirar las dos adiciones. No se afirma que Desktop abra o guarde todavía. Solicitar abrir la copia, comprobar marcador sobre Matriz y guardar otra copia para cotejo. No publicar archivos privados ni modificar el original. Tras aceptar, avanzar a Directorio reversible y archivos individuales por tema; luego piloto pregunta→temario. Investigación SVG XMindMark/XMind Viewer aplazada al final.


## MATRIX-03 · Aceptación mínima Desktop completada

Confirmadas apertura de ambas salidas V3 y relectura de copia Etiquetas guardada: 14/14 IDs, rutas, dos matrices y cabeceras conservadas, edición de un subtema posicional, cero diagnósticos. Columna conservadora guardada previamente 12/12. Cierre del alcance experimental mínimo; no de edición arbitraria de Matrix. Siguiente piloto pregunta→temario.

## MATRIX-03 · Guardado Desktop columna con bordes

Cotejo de la copia conservadora con el adjunto EtiquetasV2: 12/12 IDs y rutas, una modificación de título, cero diagnósticos. El nombre del adjunto no corresponde a la estructura; aceptación de Matrix etiquetada pendiente. Escritor compartido ajustado para conservar método ZIP por entrada y marcar directorios DOS; validar salida del código en Desktop.

## NODE-DOC-02 · Niveles genéricos

Requisito de Pablo: N1…Nn crean documentos sin exigir convocatoria, combinables con los marcadores editoriales (convocatoria 1, bloque 2, tema 3, apartado 4, subapartado 5). Separar tipo de nivel, respetar identidad/orden y navegación común; ver [contrato](42-tree-representation.md). Pendiente implementación, mantener prioridad MATRIX-03.

## MATRIX-03 · Reconstrucción experimental

Seis Matrix en cinco mapas, incluyendo orientaciones y etiquetas, reconstruidas sin pérdida de contenido JSON; edición de título conservando IDs y rutas. Transporte Markdown cercado experimental ligado al ZIP original. Copias privadas `Matrix-03-Columna-Bordes.xmind` y `Matrix-03-Etiquetas.xmind` para apertura y guardado Desktop. No publicar copias ni confundir esta fase con PMD estable o edición general de estructura.

## TS-CORE-06.5 · Guardado Desktop verificado

Cotejo de TreeTableV3 recibido: 30/30 IDs y topología idéntica, 27 topics originales sin cambios de atributos, una modificación de título solicitada, relación gráfica preservada. Desktop normaliza IDs de estilos, nota plain y atributos auxiliares; contenido semántico conservado, cero diagnósticos. Cierre del ensayo incremental TreeTable, no de escritura Matrix general ni hipervínculos. Siguiente MATRIX-03, manteniendo el piloto prioritario.

## TS-CORE-06.5 · Escritor incremental ampliado

226 pruebas locales; notas, etiquetas, estilos, TreeTable arriba/izquierda y relaciones de hoja. Archivo experimental privado `Laboratorio-TreeTable-Escritor-06.5.xmind`, 27→30 topics, cero diagnósticos. Solicitar apertura y guardado Desktop; no publicar archivo original ni copia. Pendientes: hipervínculos navegables y escritor Matrix, piloto pregunta→temario.

## MATRIX-02A · Aceptación visual mínima · 03-12-2026

Usuario confirma que ve bien la [wiki publicada](https://pablogonzalezruiz.github.io/AstroXmind/componentes/matrix/#orientación-por-filas-y-columnas). `f12ef217`: 106 pruebas locales, CI, Wiki Build y Pages correctos. Aceptación mínima completada; contraste oscuro, fidelidad completa y revisión Desktop avanzada no bloquean el piloto. Continuar TS-CORE-06.5 (escritor nativo mínimo de copia experimental), luego MATRIX-03 y circuito pregunta→temario. No publicar originales privados.

## MATRIX-02A · Cotejo V3 estructural · 03-12-2026

Cotejo local de solo lectura con copia autorizada del V3: extracción de content.json, reconstrucción del modelo de topics attached para el ensayo; ejecución de projectNativeMatrices de TS 06.4 (8a48e3a) y matrixView/matrixPresentation de Astro. Cuatro matrices válidas, 64 filas y 169 slots resueltos con identidad nativa, cero diagnósticos: configuración 10×2, reglas 16×4, política 29×2, procedimientos 9×3. El fixture público v0.1 de reglas tiene tres columnas y no reproduce la cuarta (Activo) del V3. No se han publicado datos privados ni modificado el XMind. Falta cotejo visual Desktop/wiki y aceptación; este ensayo no sustituye al lector ZIP integral ni certifica round-trip. El códec TS 06.4 solo reconoce spreadsheet; la variante spreadsheet.column requiere ampliación posterior, sin bloquear el piloto si no se utiliza.

Siguiente: cerrar aceptación mínima visual y avanzar al escritor TS-CORE-06.5 necesario para insertar una pregunta y fragmento en una copia experimental. Árbol estructural obligatorio: jerarquía de documentos/apariciones ↔ árbol de topics con marcadores estructurales; preservar identidad y orden. TREE-VIEW-01 y exportación genérica de wikis externas mediante adaptadores quedan al final del desarrollo funcional, no son dependencias del piloto. Diseñar el modelo neutral sin implementar adaptadores ahora.

## TREE-VIEW-01 · Árbol de contenido · aplazado

[Hoja específica de representación de árboles](42-tree-representation.md). El árbol estructural XMind alimenta documentos y navegación por marcadores; los árboles que constituyan contenido se muestran inicialmente como listas Markdown jerárquicas sin perder IDs ni referencias. Futuro componente Tree gráfico y accesible, después de estabilizar Matrix y el piloto completo. No confundir Tree con TreeTable ni con NAV-XMIND-01.

## TREE-TITLE-01 · Orientación de TreeTable · 03-12-2026

Observación de Pablo: XMind permite título arriba o título a la izquierda en tabla árbol. La wiki carece actualmente de parámetro equivalente: Props de tree-table-model.ts únicamente expone numbering, collapsible, folded y levelClasses. Incorporar orientación de cabecera como propiedad de presentación (propuesta titlePosition=top|left), conservar comportamiento actual por defecto y correspondencia nativa confirmada en Laboratorio TreeTableV2: `org.xmind.ui.treetable.toptitle` arriba y `org.xmind.ui.treetable` izquierda; 13 nodos por rama. Validar también plegado, numeración, referencias, vista previa y editor que comparten renderizador. No implementado; planificar después del trabajo Matrix en curso sin alterar el piloto prioritario salvo dependencia indispensable.

## LINK-XMIND-01 · Navegación y relaciones · 03-12-2026

Preservar hipervínculos internos y relaciones gráficas como entidades diferentes: IDs de extremos, etiqueta, dirección, estilo y metadatos nativos. Resolver destinos por identidad estable a documento/fragmento, abrir ancestros plegados cuando corresponda y conservar enlaces recíprocos explícitos. Dibujar relaciones cuando la vista lo permita y presentar enlaces de relación navegables entre documentos. Validar ida y vuelta Desktop/wiki/Desk­top en el piloto, sin convertir todas las flechas en hipervínculos nativos ni afirmar soporte integral ya implementado.

## XM-LICENSE-01 · Comparación de ediciones · aplazado

Por decisión de Pablo, comparar capacidades de XMind gratuito/de pago y representación independiente en PMD/wiki solo al final, una vez funcional el flujo principal; respetar condiciones de licencia y verificar qué propiedades se conservan al abrir/guardar. No bloquea Matrix ni piloto.

## NODE-DOC-01 · Unidad documental y estructura nativa · 03-12-2026

Decisión acordada con Pablo: todos los topics XMind conservan su ID nativo, pero solo los nodos con marcador estructural propio reconocido (Convocatoria, Bloque, Tema, Apartado, Subapartado) generan documento independiente; los demás se integran en el documento ancestro correspondiente. La clasificación documental es independiente de structureClass y de la profundidad visual; validar jerarquía editorial y señalar conflictos, sin reclasificar silenciosamente. Los componentes Matrix y TreeTable conservan su subárbol e IDs internos, sin crear páginas por fila/celda. No interpretar etiquetas de columna como marcadores documentales. XMind sigue siendo el editor de cambios de tipo/estructura; promover, integrar o reclasificar desde la wiki queda aplazado por decisión expresa del usuario. Mantener el requisito de reimportar cambios sin duplicar identidades ni perder referencias. No implementado aún.

Evidencia de laboratorio: MatrixColumna, MatrixColumnaMasbordes, MatrixFila y MatrixEtiquetas utilizan los mismos topics con IDs propios y children.attached; structureClass diferencia spreadsheet y spreadsheet.column. La extensión org.xmind.ui.extended-style contiene matrix-cell-merging=unmerged en las variantes con bordes. MatrixEtiquetas conserva los encabezados en org.xmind.ui.spreadsheet → columns → column/leading-column, separados de labels del topic. Siguiente: cotejo visual MATRIX-02A, transporte de parámetros Matrix y escritor mínimo TS-CORE-06.5 para piloto pregunta→temario; validar exportación y guardado Desktop antes de declarar round-trip.

## NAV-XMIND-01 · requisito aplazado · 03-12-2026

Lector secuencial de árboles registrado en [hoja de ruta](03-roadmap.md#nav-xmind-01--lector-secuencial-de-árboles--03-12-2026). No interrumpe MATRIX-02A ni el piloto pregunta→temario. El componente Matrix existe; falta aceptación visual y cotejo V3. Conservar navegación y lectura actuales hasta implementar el lector independiente.

## MATRIX-02A · componente visual · 03-12-2026

Componente independiente `src/components/Matrix.astro`, adaptador de presentación `src/lib/matrix-view.mjs` y fixture público v0.1 `src/examples/matrix-format-rules.mjs`. Vista `/componentes/matrix/`: 16 reglas, nueve formatos, niveles, marcadores textuales, columnas por slots tipados, casos de vacío/ausente/ambiguo. No ejecuta reglas ni lee el ZIP; consume proyección compatible con TS-CORE-06.4 sin incorporar sus dependencias. Se conserva laboratorio estático como referencia. No se toca TreeTable ni datos privados. Aceptación visual y cotejo V3 pendientes; siguiente piloto pregunta→temario según prioridad vigente.

## QUESTION-01 · Pregunta reutilizable para estudio y examen · 03-12-2026

Requisito del usuario: formato único fácil de rellenar, reutilizable en wiki, XMind, repaso y generación de exámenes. Propuesta de contrato neutral PMD/IR: ID estable, convocatoria/año/modalidad/bloque/número, enunciado, opciones con IDs estables, respuesta(s) correcta(s), explicación, fuente y estado de revisión, referencias múltiples a apartados del temario. Separar contenido de presentación y estado de intento. En Astro, candidato Question.astro: enunciado/opciones visibles, solución y explicación plegadas por defecto en repaso; modo examen sin revelar hasta entrega, corrección y selección de preguntas reutilizando los mismos datos. No confundir ocultación visual con seguridad de examen. En XMind, pestaña de preguntas, nodo de pregunta con opciones visibles y rama solución/explicación plegada inicialmente; validar persistencia del plegado y enlaces nativos recíprocos con apartado en Desktop; no asumir soporte de plegado por celda Matrix. Marcadores y sintaxis exacta pendientes de diseño. Identidad independiente de posición y texto; conservar fuente y respuesta oficial, distinguir explicación editorial. Priorizar formato mínimo y un caso real dentro del piloto pregunta→temario; motor de exámenes completo posterior. No implementado todavía.


## Prioridad funcional sobre perfeccionamiento técnico · 03-12-2026

Decisión explícita del usuario: adelantar el piloto de elaboración diaria pregunta → fragmento depurado → temario XMind formateado y vinculado; aplazar cualquier fase que no sea dependencia real de ese flujo. MATRIX-02A sigue como inicio inmediato, con alcance mínimo útil y sin exigir catálogo exhaustivo. Después: (1) seleccionar una pregunta y destino real en copia experimental; (2) recuperar y depurar fragmento, producir PMD/IR y aplicar estilos existentes, especialmente TreeTable; (3) exportar o actualizar XMind con el subconjunto necesario del escritor, conservar identidades y contenido existente; (4) referencias recíprocas pregunta/temario, pestaña de preguntas y verificación Desktop; (5) repetir con una segunda pregunta para comprobar incremento sin duplicación. Priorizar una entrega vertical utilizable sobre completar horizontalmente cada fase TS. No exigir sincronización general bidireccional, cobertura total de propiedades nativas, catálogo visual exhaustivo, DSL general, simulación avanzada de temas, npm ni auditoría final global para el piloto. Mantener validación mínima, copias, protección de datos y pruebas de no pérdida en el subconjunto utilizado; no aplazar controles imprescindibles. Integración completa Astro, automatización masiva y conformidad general siguen en backlog. El alcance exacto del escritor mínimo se determinará con el primer fixture; no afirmar que ya existe. Criterio: material nuevo listo para estudiar, no número de fases cerradas.


## Objetivo final ratificado por el usuario · 03-12-2026

AstroXmind es una herramienta de producción incremental de material de estudio para completar un temario incompleto, no un fin técnico ni una conversión masiva de DOCX. Ciclo diario: sesión de preparación asistida, seguida de estudio personal en XMind.

Flujo objetivo: seleccionar pregunta histórica con identidad estable y procedencia; localizar bloque/tema/apartado de destino y detectar laguna; recuperar únicamente el fragmento pertinente de fuentes DOCX u otro material disponible; depurar y verificar contenido (incluida vigencia normativa cuando corresponda); transformar al formato semántico adecuado al destino (árbol, TreeTable, Matrix, texto, etc.); aplicar automáticamente clases, colores, numeración y reglas del perfil; proponer inserción en posición correcta conservando IDs y material existente; vincular pregunta y contenido en ambos sentidos; registrar procedencia, cobertura y estado de revisión; exportar/sincronizar con XMind para estudiar. Evitar copiar formato bruto de Word. Una pregunta puede vincular varios fragmentos y viceversa. No confundir cobertura parcial con completa.

Diseñar pestaña de preguntas históricas en XMind y marcadores visibles para contenido relacionado, con navegación bidireccional mediante referencias nativas cuando sea viable; nombres, iconos y mecanismo exacto pendientes de definir y validar en Desktop. Mantener trazabilidad de año/modalidad/bloque/número de pregunta y destino editorial. La aprobación editorial y simulación preceden a escritura en catálogo aceptado. No procesar masivamente ni alterar originales.

Criterio de éxito del primer piloto integral: una pregunta real autorizada, un fragmento faltante recuperado y depurado, una inserción correctamente formateada en copia experimental de convocatoria, enlaces recíprocos comprobados y material listo para estudiar. MATRIX-02A sigue siendo punto de partida inmediato; este objetivo orienta prioridades posteriores, no declara implementadas capacidades ni reactiva importación masiva.


## Reanudación prioritaria · Matrix Astro · 03-12-2026

Orden explícito del usuario al cierre de sesión: comenzar la próxima sesión por **MATRIX-02A — componente Matrix.astro**, sin esperar al escritor nativo. [Auditoría y lista de tareas](audits/2026-12-03-matrix-handoff.md). Prevalece sobre instrucciones históricas de reanudación. TS-CORE-01–05 completadas según hoja canónica; 06.1–06.4 verificadas en su alcance experimental; 06.5 escritor pendiente. No confundir transporte JSON con sintaxis PMD estable. [Hoja TS vigente](https://github.com/PabloGonzalezRuiz/xmind-md-ts/blob/8a48e3a8bfe44543bb1dd6daf0e06f3da794fc9a/docs/ts-core-roadmap.md).


## Dirección vigente · TS-CORE · 02-12-2026

El usuario establece ocho fases en este orden: TS-CORE-01 conocimiento XMind, 02 reparación CI TypeScript, 03 inventario reutilizable AstroXmind, 04 parser PMD Python, 05 separación CLI/núcleo, 06 códec nativo, 07 conformidad, 08 integración progresiva. [Hoja de ruta canónica](https://github.com/PabloGonzalezRuiz/xmind-md-ts/blob/73d445fbb9cf59698065ff3105b654c6ad933d2f/docs/ts-core-roadmap.md) y [laboratorio transferido](https://github.com/PabloGonzalezRuiz/xmind-md-ts/tree/73d445fbb9cf59698065ff3105b654c6ad933d2f/docs/research/xmind). Siete documentos copiados con igualdad de contenido y blob SHA verificada. TypeScript motor preferente; Python referencia; AstroXmind consumidor. G0.1–G0.3 conservados; G0.4–G0.7 se integran en TS-CORE-03/06, sin darlos por cerrados. Siguiente TS-CORE-02 tras sincronización documental. Mantener TreeTable, editores, navegación, identidades, catálogo y persistencia; programa aceptado solo lectura; TEM-RAW-01 aplazado. Este orden prevalece sobre prioridades históricas incompatibles. No modificar código ni datos privados en TS-CORE-01.


## Continuidad 02-12-2026 · G0.3

[G0.3 AstroXmind](audits/2026-12-02-g0-3-astroxmind.md) cerrada en alcance de auditoría estática. Base protegida dac1a75, CI/Build/Pages verdes en ese SHA. Integración incremental: núcleo TypeScript independiente, adaptador de aplicación, Matrix aislada, lectura/simulación antes de escritura. Mantener TreeTable, editor, identidades, catálogo y persistencia actuales; programa aceptado solo lectura. Node 22/24 y TS 5.8/6 requieren prueba aislada; no cambiar dependencias globalmente. Puertas AX-INT-00–06 y AX-R01–08 documentadas. Siguiente G0.4 inventariar reutilización, luego G0.5–G0.7. No modificar código ni catálogo privado sin autorización y validación.

## Continuidad 02-12-2026 · G0.2

[G0.2 TypeScript](audits/2026-12-02-g0-2-typescript.md) cerrada en alcance de auditoría estática. TypeScript es dirección preferente del usuario; decisión de responsabilidades pendiente de G0.6. Rama activa ecf6c09 con parser, IR TS 1.0, validación, estilos, CLI, exportadores XMind/SVG; main solo especificaciones. CI/distribución/preflight fallan, probe SDK correcto. TS-REC-01 recuperar lint y verificar, después evaluar backend ZIP/JSON nativo y API de biblioteca; no ejecutar cambios sin autorización. Mantener publicación NO-GO. Siguiente G0.3 auditar AstroXmind y compatibilidad real, después G0.4–G0.7. No fusionar ramas ni modificar catálogo privado. Python queda como referencia reutilizable, reparto final pendiente.

## Continuidad 02-12-2026 · G0.1

G0.1 cerrada en alcance de auditoría estática: [xmind-md Python](audits/2026-12-02-g0-1-python.md). Main IR 1.0; rama architecture/pmd-ir-roadmap con PMD 1.0 e IR 1.1, TreeTable y catálogo, CI verde en ambas bases auditadas. Sin Matrix ni códec inverso; no fusionar ramas todavía. Siguiente G0.2 (TypeScript), después G0.3 (AstroXmind), antes de decidir responsabilidades. No se repitieron pruebas locales ni se modificó código.

## Cierre de jornada 01-12-2026 · Reanudar 02-12-2026

[Auditoría de estado y plan de mañana](audits/2026-12-01-end-of-day.md). Base auditada `a0a1942`: CI, Wiki Build y Pages completados con éxito según Actions; no se repitió compilación local ni aceptación visual. H-XMIND-01 cerrado documentalmente; Matrix y conversor pendientes de implementación. Primera tarea mañana: G0, inventariar código, ramas, versiones, pruebas y contratos de xmind-md, xmind-md-ts y AstroXmind; definir responsabilidades y plan de reutilización antes de MATRIX-01. No iniciar importaciones privadas ni reactivar TEM-RAW-01. Revisar estado de Actions del nuevo HEAD al reanudar. Las prioridades inferiores son históricas cuando discrepan.


## Continuidad vigente · 01-12-2026 · XM-COPY-01

Investigación nativa básica documentada; auditoría final 3.2.1–3.2.7 completada. [Hito H-XMIND-01](audits/2026-12-01-h-xmind-01.md): cierre documental de la investigación básica; siguiente G0 antes de implementar MATRIX-01. Consultar [laboratorio](xmind-native-research.md), [catálogo JSON](xmind-json-property-catalog.md), [identidad](xmind-copy-identity-contract.md), [requisitos](xmind-pmd-converter-requirements.md) y [riesgos](xmind-research-limitations.md). Son contratos propuestos y evidencia empírica, no implementación certificada.

Orden vigente: cerrar auditoría documental, G0 (contrastar PMD y repositorios conversores, inventario de empaquetado y seguridad), MATRIX-01/G1 (códec y fixtures sintéticos), MATRIX-02/G2 (renderizador y aceptación visual), MATRIX-03/G3 (round-trip y guardado Desktop), G4 (ampliación a documento completo según alcance), G5 (motor de reglas/procedimientos e integración controlada). Primer caso visual: 92.Reglas de formato. Mantener TreeTable sin regresiones. No escribir catálogo aceptado ni publicar originales privados. TEM-RAW-01 queda aplazado, no eliminado. Este orden prevalece sobre todas las prioridades históricas inferiores; conservar su evidencia. No declarar CI, Pages, build o reversibilidad comprobados por cambios documentales.


## Decisión vigente · 01-12-2026 · Prioridad Matrix

El usuario autoriza avanzar en Matrix, conversión reversible, motor de transformación e integración de sus árboles XMind. Los árboles elaborados por el usuario sustituyen al DOCX como fuente preferente del temario. TEM-RAW-01 (#70) y el filtrado DOCX → MD RAW quedan aplazados, no descartados; conservar corpus, reglas y evidencias. Esta decisión sustituye cualquier prioridad RAW anterior, sin eliminar el flujo de elaboración, trazabilidad ni aprobación editorial.

Orden: MATRIX-01 (contrato PMD), MATRIX-02 (renderizador fiel reutilizando infraestructura TreeTable), MATRIX-03 (round-trip), motor de reglas y procedimientos, integración de árboles con convocatoria y wiki. Primer caso: 92.Reglas de formato. [Contrato Matrix](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/main/docs/41-matrix-pmd.md). No modificar el catálogo oficial aceptado ni publicar datos privados. Separar implementación, pruebas automáticas y aceptación visual.


## Actualización vigente · 01-12-2026 · XMind / Matrix

Prevalece sobre estados y órdenes históricos inferiores. Véase [auditoría y contrato de continuidad](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/main/docs/audits/2026-12-01-xmind-matrix.md).

- CALL-05 / IDX-01: cierre aceptado el 30-11; 203 documentos (raíz técnica incluida), 33 temas. No equivale a COVER-01.
- XMind base experimental TAI.LBR.2025 v0.2: siete hojas, cuatro Matrix nativas, 393 nodos, 29 marcadores, nueve clases de formato y 16 reglas. Validación visual y guardado estructural registrados; cotejo detallado de estilos pendiente. No confundir prototipo externo con funcionalidad publicada.
- MATRIX-01: representación reversible PMD; MATRIX-02: renderizador específico que reutilice infraestructura TreeTable, máxima fidelidad visual a XMind; MATRIX-03: pruebas XMind ↔ PMD ↔ XMind. Después motor de reglas, procedimientos e integración con editor. No reducir Matrix a tabla Markdown.
- TEM-RAW-01 (#70) conserva prioridad explícita del piloto Constitución; Matrix es la siguiente fase del experimento XMind, sin resolver unilateralmente la prioridad relativa. No procesar masivamente ni importar preguntas sin aceptación.
- Auditoría del SHA 2e74ed162ae641993b9f598fea303291cbee23a4: CI, Wiki Build y Pages exitosos según Actions; no se repitió build local ni prueba visual de la wiki. Solo cambios documentales; conservar originales privados e historia.


## PRIORIDAD 1 · 01-12-2026 · TEM-RAW-01 — Perfeccionar filtro DOCX → MD RAW

Decisión de Pablo (30-11-2026): mañana comenzar exclusivamente por el DOCX de Constitución `T01.Constitucion 1978/Blq1T01LaCnsttcionEspanolaDe1978.docx`. Los 25 DOCX del bloque I se descargaron y verificaron, conservando rutas originales; el corpus y plan se guardaron como `TAI-RAW-B01-completo.zip` (aún no incorporado al repositorio privado). Pandoc 3.1.11.1 ya produjo una extracción de prueba.

- Objetivo inmediato: MD RAW limpio que preserve el contenido y la jerarquía semántica; estudiar con Pablo si conservar listas anidadas y cómo representarlas. Eliminar cabeceras/pies de página, separadores y adornos de Word no semánticos; no confundir cabeceras de página con títulos de contenido.
- Revisar poco a poco el resultado de extracción y cada regla, mostrando antes/después, diferencias y casos dudosos. Conservar imágenes y marcas en derivados o metadatos hasta decidir su tratamiento; no perder información de forma silenciosa.
- Preferir Pandoc y filtros AST Lua/Python deterministas, versionados y reproducibles. Separar limpieza técnica de transformación editorial, segmentación e incorporación definitiva.
- No aplicar masivamente a los otros 24 DOCX, importar preguntas, promover contenido ni crear carpetas definitivas en el repositorio privado hasta aceptación del piloto y acuerdo de estructura. EST-01 queda detrás de esta prioridad.

## EST-01 · Control de estudio y flujo de teoría 2025 (30-11-2026)

Implementación inicial en revisión: [contrato EST-01](40-control-estudio.md). Índice histórico y seguimiento personal en almacén privado, sin altas en el catálogo ni importación de preguntas. Se preparan guía, repasos, frecuencia, prioridades y contrato de futuros test. Siguiente: validar la entrega y acordar códigos de pregunta incluyendo reservas; después procesar preguntas 2025 contra RAW/OneDrive conservando padres y aprobación editorial.

## Cierre CALL-05 / IDX-01 · 30-11-2026

Pablo ha aceptado las cinco pruebas visuales y el cierre formal de la creación de TAI 2025 LIBRE. Catálogo privado: 203 documentos (202 nodos editoriales y raíz técnica). Verificados hashes de ambos PDF archivados y cotejo íntegro del anexo V (F02/F03), programa oficial (33 temas, 5387 caracteres sin espacios) y transcripción y evidencia CPS. No se certifica ausencia de rectificaciones posteriores ni se incorporan cortes reales. Recargas #68 aceptadas por Pablo. La aceptación consta en el expediente privado; no equivale a COVER-01.

Siguiente: [TEM-RAW-01 (#70)](https://github.com/PabloGonzalezRuiz/AstroXmind/issues/70), definir preparación por fases y recibir los DOCX de teoría; no importar preguntas ni segunda convocatoria todavía. [ECO-TREE-01 (#69)](https://github.com/PabloGonzalezRuiz/AstroXmind/issues/69) queda aplazado. Mantener REUSE-01 y originales intactos.

## Auditoría vigente · H-ASTRO-01 · 30-11-2026

Base funcional integrada: [ad2d846](https://github.com/PabloGonzalezRuiz/AstroXmind/commit/ad2d8461d1b48b9cfa11b59da24ea08d2b6c0398), PR #67; base documental previa a esta auditoría: cebf41c. [Informe y hoja de ruta canónica](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/main/docs/audits/2026-11-30-h-astro-01.md). Los estados, cifras y prioridades fechados inferiores son históricos cuando discrepan de esta sección.

NAV-01–08 publicados según registros; CTX-01–05 y ED-01–04C integrados, ED-05 con aceptación editorial registrada y simulación sintética; CALL-05 programa TAI 2025 LIBRE aceptado (202 nodos editoriales + raíz técnica, 192 IDs oficiales, 37 fragmentos según continuidad), revisión documental/CPS pendiente. Catálogo con plantilla v6, vista plana y plegable; falta aceptación privada integrada. Aurora H-AURORA-01 cerrada por aceptación del usuario, mantenimiento únicamente; #63 restaura lector, #64 selección en dos pasos, #65 corrige arranque de bucle, #67 test con citas. No certificar validaciones móviles ni integración IA externa. No extraer componentes todavía.

Orden vigente: (0) QA-BASE: confirmar CI/Build/Pages del SHA, ejecutar check/build y diagnosticar reconstrucciones; (1) IDX-01/UX-CONTEXTO-01: aceptación privada de catálogo y operaciones reversibles; (2) CALL-05 restante: fuentes/CPS; (3) TEM-01/02: corpus y conversión trazable; (4) PISTAS-01 y EXAM-01; (5) LINK-01; (6) TEST-01, evaluar reutilización de test Aurora sin modificarlo; (7) COVER-01, aceptación integral TAI 2025; (8) PROG-03, segunda convocatoria; (9) backlog autorizado, incluida evaluación de Eco/tarjetas; (10) DIST-01/02 al final. REUSE-01 transversal. No importar datos ni avanzar sin puertas de aceptación.

Evidencia de esta auditoría: historial de commits, documentación de continuidad, package.json y búsqueda de incidencias/PR abiertos (sin resultados). Consultas de estados y ejecuciones para ad2d846 no devolvieron resultados; no equivale a CI verde ni fallo. No se ejecutó build, no se comprobó Pages ni almacén privado en esta sesión. No modificar código ni datos privados en el cierre documental.



## H-AURORA-01 · Cierre de fase (30-11-2026)

Fase Aurora aceptada por el usuario y congelada funcionalmente. Base de código: [`ad2d846`](https://github.com/PabloGonzalezRuiz/AstroXmind/commit/ad2d8461d1b48b9cfa11b59da24ea08d2b6c0398), PR #67. No introducir nuevas funcionalidades ni refactorizar Aurora en este cierre. [Acta y criterios de reutilización](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/main/docs/audits/2026-11-30-hito-aurora.md). La hoja de ruta general de AstroXmind conserva sus prioridades; la extracción de componentes Aurora queda aplazada hasta autorización expresa.

## Eco · arranque del bucle en iPhone (29-11-2026)

Pablo valida que la selección en dos pasos funciona, pero el botón de bucle no inicia audio. Se aísla exclusivamente el arranque de bucle: índices del resaltado lógico, solicitud de reproducción en el mismo gesto sin cancelación de voz del sistema, posición diferida si faltan metadatos, menú conservado hasta confirmación del inicio y mensaje visible de fallo/reintento. Se conserva la ruta de lectura completa #63 y el menú #64. Pendiente validar en iPhone; no confundir pruebas de escritorio con aceptación táctil.

## Eco · selección de apartados en dos pasos (29-11-2026)

Pablo confirma en iPhone que la restauración #63 vuelve a reproducir. Nueva entrega: toque breve en Sinopsis navega; pulsación prolongada muestra únicamente «Seleccionar texto»; al pulsarlo, Eco resalta todo el apartado y sus descendientes mediante el mismo rango lógico que la selección manual y muestra el menú común de lectura (incluido bucle). Sin arranque automático ni selección nativa que interfiera con Safari. El documento Historia pasa a texto continuo: sin rótulos de páginas ni separadores y con los fragmentos cortados reunidos; se exige cotejo exacto del audio y marcas existentes. Sin cambios de arranque, temporizador ni bloqueo de pantalla. Validación táctil pendiente.

## Eco · restauración de la versión anterior (29-11-2026)

Pablo comunica que después de los cambios #60–#62 la lectura no arranca en su móvil. Se restauran exclusivamente StudyReader, ReadingSync, la biblioteca study-reader y sus pruebas a los blobs de main `ebe7bbda267a72fe131a9bccc38c99e57214da9c` (versión anterior a #60; incluye #54 para límites de bucle). No se revierten las preguntas, tarjetas, navegación ni datos.

Se retiran del lector las modificaciones de arranque y Wake Lock #60–#62 hasta validar de nuevo la reproducción ordinaria en dispositivo físico. La pantalla puede apagarse como antes; el bucle con pantalla bloqueada continúa pendiente. La prioridad es la reproducción estable; no introducir nueva lógica hasta recibir confirmación de Pablo/Aurora.

## Aurora · AURORA-11B · Tarjetas de repaso (29-11-2026)

- Complemento de Preguntas online, con 55 preguntas abiertas y respuestas modelo de Historia. Acceso directo desde Aurora, desde los apuntes y mediante selector de modos.
- Selección de documento/apartado con títulos completos, orden aleatorio o del temario, navegación anterior/siguiente y revelación voluntaria de respuesta. No se evalúa ni puntúa texto abierto.
- Importación de tarjetas JSON por documento y solicitud para IA externa; almacenamiento local, sin publicar ni enviar datos automáticamente. Pendiente conexión IA y validación visual de Pablo.

## Aurora · AURORA-11 · Preguntas online y plataforma de estudio (29-11-2026)

- Banco inicial de 100 preguntas de Historia, cuatro opciones, respuesta correcta, explicación y apartado de referencia. Interfaz móvil reutilizable: selección por documento, apartado y cantidad, opciones y preguntas aleatorias, corrección, resultado sobre 10, revisión y repetición de falladas.
- Historial local por documento (hasta 200 intentos, sin envío a terceros); la renovación del banco no borra sus notas.
- «Generar otras 100» prepara una solicitud para IA que excluye las preguntas actuales. Se importa el JSON validado, con confirmación antes de sustituir el banco. No hay llamadas directas a IA ni claves de API en el cliente.
- Acceso desde el listado de documentos de Aurora y desde los propios apuntes; nuevo nodo Preguntas online.
- Futuro AURORA-12: canal de importación de PDF/fotografías privado, OCR/visión, transcripción con revisión humana, identificación de colores/subrayados/anotaciones personales, estructura y marcas reutilizables, síntesis Eco, generación validada de bancos y publicación controlada. El proveedor de IA y almacenamiento privado deben configurarse explícitamente; no subir originales a la wiki pública ni automatizar publicación sin revisión.
- Aceptación pendiente: realizar un examen completo en iPhone y validar notas/historial y renovación con un JSON diferente. No modifica el audio ni datos TAI.

## Eco · AURORA-10 · Acción de lectura principal

«Leer documento» se destaca con botón azul de alto contraste, icono de reproducción accesible y tamaño táctil ampliado. En móvil ocupa el ancho de la fila. Conserva todas las acciones de Eco y la voz DaveFX; sin cambios de lógica ni datos. Pendiente aceptación visual de Pablo.

## Eco · AURORA-09 · Panel de descanso flotante

El temporizador y «Detener lectura» comparten un único panel. Se mantiene visible en la esquina inferior mientras se reproduce audio (incluido el control nativo), se ejecuta lectura contextual o hay una cuenta atrás activa; se adapta a pantallas estrechas y áreas seguras móviles. No cambia la narración ni la lógica de expiración de AURORA-08. Pendiente aceptación visual de Pablo.

## Eco · AURORA-08 · Temporizador de apagado

Temporizador compartido con 5, 10, 15, 30, 60 minutos y duración personalizada de 1–720 minutos. Al activarlo comienza la cuenta atrás; desactivar cancela. Al vencer se detiene la narración y cualquier bucle mediante el mismo mecanismo de parada, manteniendo la posición del MP3 para continuar manualmente. Usa una hora límite absoluta y comprueba el vencimiento también al recibir eventos de audio y recuperar visibilidad/foco. Si el sistema operativo suspende completamente JavaScript en segundo plano, la parada se aplica al recuperar ejecución; no se garantiza un apagado exacto con la pantalla bloqueada. Sin cambio del audio DaveFX, del texto ni de TAI. Pendiente aceptación de Pablo.

## Eco · AURORA-07 · Pronunciación de títulos (28-11-2026)

Pablo detecta que DaveFX pronuncia incorrectamente el ordinal «1.». La capa de síntesis convierte la numeración inicial en palabras (1. → «Punto uno», 3.2. → «Punto tres dos»), sin cambiar el texto visible ni el literal de las marcas. Se aplica también a la voz del dispositivo. Se regeneran conjuntamente el MP3 y las marcas; se conserva la paginación silenciosa de AURORA-06. Pendiente aceptación auditiva de Pablo.

## Eco · AURORA-06 · Lectura continua entre páginas (28-11-2026)

Pablo detectó una pronunciación extraña en los cambios de página. Los indicadores «Página N de M» son exclusivamente visuales y se excluyen de la narración, cualquiera que sea el número de páginas. Se une la frase partida por un cambio de página en un único fragmento temporal (por ejemplo «el general Berenguer»), manteniendo la posición visual y la voz DaveFX. MP3 y marcas regenerados conjuntamente; prueba de regresión sintética y cotejo con el documento real. Pendiente aceptación auditiva de Pablo.

## Eco · Hito AURORA-05 · Selección íntegra de apartados (28-11-2026) — CERRADO POR ACEPTACIÓN DE PABLO

Punto de restauración funcional: main `c1c6a17eda25ffa3163247431b62f4707a356dd1` ([PR #47](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/47)); CI y Wiki Build correctos, versión comprobada en producción y aceptada por Pablo («Excelente»). Incluye PR #45 (Sinopsis táctil) y #46 (menú por encima del panel).

- Un toque en el título de Sinopsis desplaza el audio, selecciona visualmente todo el apartado y sus descendientes en azul, y abre las tres opciones de lectura. Mantener pulsado y el árbol Eco utilizan el mismo rango.
- Leer desde aquí continúa hasta el final del documento; leer selección y leer en bucle delimitan el intervalo al apartado completo. Se conserva DaveFX en Historia.
- Evidencia de producción: apartado 3, 1.093 palabras, incluye 3.1, 3.2 y 3.3 y termina antes del 4; apartado 3.2, 215 palabras, termina antes de 3.3. Confirmado inicio de reproducción en bucle con DaveFX y detención. No se verificó un ciclo entero cronometrado ni gesto prolongado en dispositivos físicos.
- Pendiente: prueba física Android/iPhone, subrayado editable persistente, precisión por palabra y generación DaveFX para nuevos documentos. No reabrir AURORA-05 salvo regresión.

[Wiki de Aurora](https://pablogonzalezruiz.github.io/AstroXmind/aurora/) · [Historia](https://pablogonzalezruiz.github.io/AstroXmind/aurora/republica-y-guerra-civil/) · [Contrato y estado Eco](39-lectura-resaltada-piper.md). No cambia prioridades ni datos TAI.

## Eco · AURORA-04 · Sinopsis táctil (28-11-2026)

Corrección de PR #45: un toque en el índice real de Starlight desplaza el audio DaveFX al comienzo del apartado; mantener pulsado 500 ms abre el menú de Eco para el apartado y sus descendientes. Se suprime el menú nativo mediante eventos de puntero, contextmenu y CSS de WebKit, sin impedir el desplazamiento vertical. Conserva el audio original. Lógica reutilizable para futuros documentos; las marcas y el MP3 son específicos de Historia. CI y publicación confirmados en #45/#46; prueba física de Safari iOS y Chrome Android pendiente. No modifica el flujo TAI.

## Eco · AURORA-03 · Visor de lectura (28-11-2026)

- [x] Recuperado AURORA-02 y audio Piper DaveFX existente.
- [x] Árbol de apartados con selección de sección completa, incluidas subsecciones; menú de lectura y repetición.
- [x] Lectura de Historia mediante marcas del mismo audio DaveFX, incluida repetición. Selecciones parciales se ajustan a frases completas; no se afirma precisión por palabra. Otros documentos sin audio conservan voz del dispositivo identificada explícitamente.
- [x] Compilación, CI y publicación verificadas; aceptación general de Pablo en AURORA-05. Prueba física táctil pendiente. La precisión por palabra y generación DaveFX para nuevos documentos quedan pendientes.


## AURORA-02 · Repetición y árbol sincronizado (28-11-2026)

Pablo confirma la publicación de AURORA-01. Añadir lectura contextual en bucle del rango exacto hasta detenerla o comenzar otra lectura y desplazar únicamente el árbol lateral al documento activo, también al abrir el menú móvil. Mantener el audio Piper, notas y las otras opciones sin cambios. Verificar pruebas, CI y publicación; prueba táctil pendiente de aceptación por Pablo.

## AURORA-01 · Biblioteca de estudio (28-11-2026)

Mover Historia a `src/content/docs/aurora/`, conservar ID y enlace previo mediante redirección. Índice automático `/aurora/`; lector contextual compartido para seleccionar un fragmento o comenzar desde él, con síntesis del navegador y exclusión de notas. Conservar Piper completo en Historia. Pruebas de selección y compilación en `tests/reading-sync.test.mjs`. Subrayado editable y sincronización Piper por palabra pendientes; verificar publicación y funcionamiento táctil real. No altera prioridades TAI.

## Rama de trabajo independiente · Historia de Aurora (28-11-2026)

HIST-LECT-02: [estado, requisitos y pasos de reanudación](39-lectura-resaltada-piper.md). PR #40 integrado; la versión anterior lee solo lo resaltado. La lectura íntegra con Piper, sin notas manuscritas, todavía requiere integración, regeneración de audio y marcas, pruebas y verificación de publicación. Conservar la URL y las anotaciones. Esta tarea no modifica las prioridades del catálogo TAI.

## Punto de continuidad vigente · 27-11-2026

Auditoría consolidada en [hoja de ruta H-CATALOGO-01](03-roadmap.md#auditoría-vigente--27-11-2026--h-catalogo-01). Base auditada main ec1c44c: PR #36 fusionado, CI #412 y Build #445 correctos en rama; despliegue exacto pendiente de comprobación. ED-04B/C integrados, programa TAI 2025 LIBRE aceptado según continuidad (202 nodos editoriales + raíz técnica), revisión documental y CPS pendientes. Próximo IDX-01/UX-CONTEXTO-01: validación visual privada, contexto completo y numeración v6, simulación reversible sin perjudicar nodos compartidos. Después cerrar CALL-05 restante, TEM-01/02, PISTAS-01, EXAM-01, LINK-01, TEST-01, COVER-01. Segunda convocatoria/PROG-03 y distribución DIST-02 permanecen aplazadas. Las prioridades inferiores son históricas. No se ha modificado código ni datos privados en esta auditoría.


## Plantilla v6 · Numeración jerárquica de apartados (27-11-2026)

La vista plana confirma que el problema residual es la numeración lineal v5. Nuevo modo `heredar=tema-ruta` conserva la abreviatura del tema, añade la ruta de apartados y reinicia el ordinal por rama. Ejemplo: Tm.01.Apt.02.01 bajo Tm.01.Apt.02; siguiente hermano Tm.01.Apt.03. Las plantillas previas mantienen su comportamiento. Se prueba Constitución y Cortes con estructura sintética, sin cambiar IDs, orden, padres, datos privados ni BOE. Ambos visores y editor comparten la nueva plantilla.

## Visor · Texto plano por defecto (27-11-2026)

Pablo solicita comprobar la sangría sin folding. El mismo árbol se recorre en preorden y se representa como filas planas, sin details ni marcadores, una sangría por profundidad y tipografía uniforme. Vista plegable accesible mediante botón; los dos modos usan las mismas identidades, títulos, códigos y orden. Selección y navegación se conservan. No se modifica numeración ni estructura editorial.

## Visor · Formato homogéneo en móvil (27-11-2026)

Filas de hoja y rama usan una rejilla común con marcador explícito, sin los pseudoelementos de Starlight. Tipografía por tipo de nodo, no por presencia de hijos; flecha rotada por estado open; sangría exclusiva de grupos de hijos y margen exterior reducido en móvil. La estructura editorial y los IDs permanecen intactos.

## Denominaciones completas de bloques (27-11-2026)

Por solicitud de Pablo, mostrar el nombre oficial completo del bloque en catálogo, visor y editor; las referencias heredadas siguen abreviadas (`Blq.I.Tm.01`, `Tm.01.Apt.01`). Los metadatos activos del catálogo corrigen cuatro títulos y alias, conservando IDs y jerarquía. La proyección de planes históricos completa cabeceras genéricas mediante el nombre oficial del expediente, sin reescribir el plan aprobado ni BOE/CPS. No modifica bloques con denominación editorial específica.

## Visor · Sangría de hermanos (27-11-2026)

Corregida la falsa apariencia de anidamiento en móvil: los apartados hoja y desplegables tienen el mismo espacio para el marcador y la sangría se aplica exclusivamente al grupo de hijos. Validación directa del catálogo: Constitución y Derechos son hermanos; Su garantía es hijo de Derechos. No se altera jerarquía, códigos, IDs ni datos privados.

## Plantilla v5 · Apartado hereda tema (27-11-2026)

Pablo solicita `Tm.01.Apt.01`. Nuevo modo opcional `heredar=tema` toma prefijo y ordinal propios del tema ascendente, y numera apartados consecutivos dentro del tema incluso bajo subtemas o apartados; reinicia al cambiar de tema. No arrastra bloque. Revisión predeterminada 5; v4 y anteriores conservan sus reglas, IDs y revisiones. La vista editorial aprobada usa la plantilla predeterminada en tiempo de lectura. No se alteran datos privados.

## CALL-05 · Aceptación y alta de estructura TAI 2025 (26-11-2026)

Pablo aprueba expresamente el programa y la reconciliación editorial. PR #29 integrado y publicado: CI, Build y Pages correctos. El almacén privado registra la aprobación y activa de forma atómica la versión aceptada y el catálogo (202 nodos editoriales más raíz contextual técnica, 203 metadatos). Conservados los 192 IDs oficiales, 37 fragmentos, PDF, CPS y demás fuentes; sin bajas de archivos. Relectura del HEAD confirma aceptación e inventario. El motor del índice supera la simulación de retirada/restauración de las 203 apariciones; no se escribe una retirada real. CPS y revisión documental restante siguen pendientes, no confundir con aprobación del programa. No hay teoría ni preguntas importadas. Siguiente: comprobación visual privada del catálogo y cierre de IDX-01, completar las revisiones pendientes de convocatoria y después TEM-02/corpus conforme a TEM-01. PROG-03/2026 y DIST-02 siguen aplazados.

## CALL-05 · Compatibilidad de programa aceptado (26-11-2026)

Pablo ha aprobado la reconciliación editorial de TAI 2025. Se registra la decisión en el almacén privado, sin promover aún el estado técnico. Esta entrega admite lectura de la referencia ACEPTADO y versión accepted coherentes, bloquea edición de una versión aceptada y mantiene independientes los criterios CPS. Tras CI y publicación, promover el programa con evidencia y huella coherentes, activar catálogo en un commit atómico y verificar navegación y retirada/restauración sin escrituras de prueba sobre datos reales. El catálogo general aún no contiene los documentos preparados; no incorporar una segunda convocatoria.

## Editor · Guías en ambos paneles (26-11-2026)

Pablo valida las guías del panel 2 y solicita las mismas en el panel 1. El mismo componente se instancia por separado en definición de niveles y estilos y Markdown, con controles y contador independientes. Cambios programáticos refrescan ambos. Prueba de HTML compilado comprueba los controles de cada panel. Sin cambio de datos ni formatos.

## Editor · Guías de sangría (26-11-2026)

Pablo solicita referencias visuales para alinear bloques y temas mientras escribe el Markdown. Añadidos controles independientes «Guías de sangría» (activas por defecto) y «Mostrar espacios», línea del nivel actual destacada y contador de nivel/espacios. La capa gráfica se sincroniza con cursor, scroll, redimensionado y cambios programáticos, sin alterar el textarea ni las reglas de Tab/Mayús+Tab. No afecta a persistencia, identidad ni programa real. Cuatro pruebas específicas de cálculo de sangría incluidas en CI.

## Plantilla v4 · Código jerárquico completo (26-11-2026)

Pablo precisa que el tema debe mostrar `Blq.I.Tm.01`, no `Tm.I.01`. Nuevo modo opcional `heredar=codigo`: hereda el código completo del ancestro numerado y añade el prefijo y segmento propios. La revisión 4 de la plantilla predeterminada lo aplica a tema. Los modos numéricos previos conservan su comportamiento y las revisiones guardadas no se cambian; cargar la plantilla nueva explícitamente para una revisión anterior. La vista de revisión del TXT 2025 ya emplea esta convención. No se ha importado el programa al catálogo ni modificado el expediente real.

## Plantilla v3 · Numeración de tema heredada (26-11-2026)

Pablo solicita que el tema herede el numeral del bloque: `heredar=1`, `Tm.I.01`, `Tm.II.01`. La revisión predeterminada es 3; las revisiones guardadas conservan su plantilla. Los IDs no cambian. El TXT `Temario TAI 2025 Organizado.txt` es la referencia editorial (bloques, cabecera de tema y apartados diferenciados); las coincidencias título de tema/primer apartado no deben fusionarse automáticamente. Reservar el MD comparativo de 2026 para PROG-03. Catálogo privado inicializado vacío, validado por Pablo en la wiki (0 documentos); no se ha importado el borrador oficial de 192 nodos. La estructura del TXT tiene 4 bloques, 33 temas y 165 apartados; pendiente reconciliar con la evidencia oficial antes de poblar el catálogo. Las marcas del TXT no son altas de 2026 por defecto.

## IDX-01 · Consulta privada y reutilización de metadatos

Laboratorio publicado (PR #21), numeración validada por Pablo (PR #22). Se añade comprobación privada de solo lectura y caché efímera basada en SHA de blob del árbol Git fijado al HEAD. Descarga únicamente blobs modificados o no disponibles en caché; índice regenerado completo para validar invariantes. Si árbol truncado, lectura normal sin reutilizar caché. Nunca se guardan credenciales ni metadatos privados en almacenamiento local. La sesión de desarrollo recibió 404 del catálogo privado, por lo que sigue pendiente verificar con la sesión autorizada del usuario; no se inicializa ni modifica el catálogo. El laboratorio ficticio permanece independiente.

## Ajuste de numeración visual

Pablo solicita bloques `Blq.I`, `Blq.II` y temas `Tm.01`, `Tm.02` sin heredar el romano del bloque. Plantilla predeterminada revisión 2; no cambia UUID, rutas internas ni revisiones guardadas. Para aplicar a una revisión existente, cargar explícitamente la plantilla predeterminada y guardar una revisión nueva.

## IDX-01 · Laboratorio visual aislado

Pablo autoriza continuar hasta una versión comprobable en wiki. `laboratorio-indice/` emplea el mismo adaptador de catálogo con almacenamiento exclusivo del navegador, tres convocatorias sintéticas y seis documentos; simular retirada/restauración, confirmar y reconstruir árbol e índices, consultar pertenencias y referencias entrantes, reiniciar. No accede al almacén privado ni cambia expedientes reales. La prueba real de GitHub, la caché de metadatos y la integración de catálogo canónico permanecen pendientes; no confundir laboratorio con aceptación de producción.

## IDX-01 · Adaptador privado

Implementado `abrirAlmacenConocimiento`: inventario de IDs, metadatos canónicos por documento, lectura fijada al HEAD, archivo histórico y puntero vigente, retirada/restauración simulables y commit condicional no forzado sin borrar contenidos. Prueba con respuestas GitHub simuladas, conflicto y ausencia de inventario. No se escribe ni inicializa un catálogo real. Falta catálogo inicial controlado, caché/regeneración incremental, aceptación real y UI de retirada; [contrato](38-indice-conocimiento.md). TAI 2025 intacto.

## ED-05 · Validación sintética de retirada y restauración

ED-04C aceptado visualmente por Pablo (PR #18 publicado). Se verifica el ciclo completo con tres contextos ficticios, seis documentos y contenido compartido. `planificarRestauracion` recompone únicamente las pertenencias archivadas, conserva cambios posteriores ajenos y valida el árbol global antes de devolver un plan. `restaurarConvocatoria` usa simulación por defecto, revisión esperada y contrato de commit condicional; exige archivo histórico confirmado y no purga contenido. Pruebas de referencia, concepto, reconstrucción exacta, conflicto de revisión, archivo incompleto y restauración duplicada. No se ha modificado el expediente real. Pendiente aceptación integral con TAI 2025 y conexión del almacén real en IDX-01 antes de TEM-01.

## ED-04C · Ajuste de presentación

Pablo solicita conservar el editor de tres paneles a página completa, en pestaña independiente. Se retira del Paso 3 el editor antiguo incrustado y el enlace al ejemplo ficticio; queda un único enlace destacado al editor contextual y un árbol oficial de solo lectura. No se cambia persistencia ni datos. El laboratorio continúa accesible por su ruta independiente.

## ED-04C · Integración visual (26-11-2026)

El Paso 3 enlaza al editor único en pestaña independiente con oposición, año/modalidad y versión explícitos. El laboratorio sin contexto permanece separado. Primera apertura/reapertura autenticadas, plantilla versionada y Markdown original restaurados; vista reactiva, cabecera protegida, cálculo y confirmación de altas/bajas editoriales y correspondencias, guardado atómico ED-04B y regeneración del índice de la revisión. El resultado confirmado notifica al expediente mediante señal local sin contenido privado y el Paso 3 consulta la revisión vigente sin recarga completa. Si hay conflicto o respuesta incierta, conserva borrador, bloquea reintento y permite exportar; no cierra. Cerrar sin guardar solicita confirmación. El estado técnico no equivale a aceptación de la convocatoria oficial. Pruebas locales de contexto, enlace, fallo y éxito, revocación de sesión; no se escriben datos reales. ED-05 es la siguiente aceptación con TAI 2025 y fixtures compartidos. El índice global IDX-01 sigue pendiente de conectarse al corpus real antes de TEM-01. Limitación conocida: títulos oficiales con corchetes/saltos requieren representación sin pérdida antes de aceptar el expediente si se encuentran.

## IDX-01 · Índice global y operaciones masivas (26-11-2026)

Pablo aprueba índice global de conocimiento, consultas inversas, retirada selectiva y benchmark 10.000/100.000 documentos. [Contrato y resultados](38-indice-conocimiento.md). Motor `indice-conocimiento.mjs`: UUID, convocatoria/versión, apariciones, padres/hijos/rutas, referencias entrantes, conceptos; consulta por índice, no barrido del corpus al retirar. Plan reversible con revisión esperada, simulación predeterminada y contrato de guardado atómico probado en almacén simulado. No purga física ni cambios en el expediente real. Pendientes integración del catálogo y adaptador persistente, regeneración incremental/validación real antes de TEM-01. ED-04C visual sigue en curso, ED-05 acepta aislamiento; PROG-03 y DIST-02 mantienen sus posiciones.

## ED-04C · Preparación de primera apertura

La segunda entrega conecta la lectura autenticada del almacén con `cargarEditorV2`: devuelve una propuesta nueva si no existe puntero y una revisión exacta si existe. Comprueba la vigencia de sesión, el inventario y la huella; las pruebas simuladas confirman ausencia de escrituras durante apertura y conservación de correspondencias en reapertura. `npm run check` y `npm run build` correctos localmente, 107 archivos Astro sin errores, 74 pruebas del build superadas. Pendiente conectar la interfaz de tres paneles y el guardado contextual (ED-04C aún abierto).

PR #17, rama `feature/ed-04c-integracion`: CI #359 y Build #392 correctos sobre `540a8ed`. El adaptador `editor-apertura.mjs` prepara una propuesta editorial desde el árbol oficial validado: conserva las ocurrencias, genera UUID editoriales independientes, admite apartados anidados y comprueba el contexto. La plantilla y las correspondencias se recuperarán de la revisión guardada cuando exista; no se reutilizan por coincidencia textual. Tres pruebas nuevas y 31 regresiones específicas superadas (34/34), incluida persistencia/reapertura simulada y aislamiento de IDs. La DSL aún no representa títulos literales con corchetes o saltos de línea: se bloquea sin perder texto; pendiente resolver antes de aceptación si aparece en el inventario real. Próximo: conectar apertura y guardado en el asistente, con confirmación explícita de correspondencias, control de sesión, revisión esperada y huella. No se ha escrito en el expediente real ni se ha completado ED-04C. Borrado seguro: mantener pruebas sintéticas de retirada y recreación, sin purgar datos reales.

## Prueba futura de eliminación completa y recreación

Pablo considera TAI 2025 un expediente de prueba y prevé recrearlo desde cero cuando exista el procedimiento integral de retirada. No ejecutar ahora un borrado real: primero validar aislamiento con dos expedientes ficticios y contenido compartido, inventario de impacto, punto de recuperación y recreación reproducible. La prueba con TAI 2025 se hará en ED-05 o fase de aceptación pertinente, con confirmación de alcance, conservación de fuentes y comprobación de referencias ajenas; no condiciona el desarrollo actual a preservar la forma provisional de datos.

## Identificación legible de convocatoria · 26-11-2026

Pablo solicita un código amigable en las cabeceras de pertenencia: `TAI.2025.LBR` (oposición, año, modalidad; LBR = libre, con B de burro, no V de Valencia). Conservar el UUID permanente interno de convocatoria como clave y mantener el código legible como alias único resoluble; no usarlo como identidad inmutable ni como sustituto de versión. Si cambia el nombre de oposición o la denominación de modalidad, conservar los alias históricos. No cambiar IDs de expedientes existentes ni renombrar datos privados al introducir esta presentación. El encabezado de una aparición mostrará el código amigable y conservará la referencia interna inequívoca. La convención nueva prevalece en la presentación de nuevas cabeceras, sin migrar los códigos históricos automáticamente.

**Identificadores amigables de navegación:** extender el código jerárquico hasta bloque y tema (propuesta `TAI.2025.LBR.BQ01`, `TAI.2025.LBR.BQ01.TM02`; el estilo de numeración concreto se define por plantilla). Los niveles inferiores pueden usar IDs técnicos. Mantener UUID de documento y aparición como claves independientes; los códigos legibles son alias contextualizados y resolubles para edición manual del padre, con validación de unicidad y rechazo de ambigüedad. Si un tema se mueve, recalcular el código de presentación sin cambiar UUID ni relaciones; conservar códigos históricos por versión. Evitar que un alias histórico ambiguo resuelva silenciosamente a otro nodo. El editor permite seleccionar el padre por alias legible y guarda su identidad inequívoca.

## NAV-CNV-01 · Árbol contextual (decisión aprobada 26-11-2026)

Catálogo plano de documentos Markdown atómicos, con identidad permanente y una lista YAML de pertenencias: cada aparición tiene ID propio, convocatoria, versión, aparición padre (null en raíz), orden y alias. Un documento puede aparecer varias veces incluso en la misma convocatoria. La oposición general es raíz contextual; contenido y versión del programa no se confunden. No duplicar relaciones inversas: construir un árbol derivado al seleccionar convocatoria y versión, indexar padres/hijos/hermanos/rutas y apariciones por documento; mantenerlo mientras la estructura no cambie y regenerar en cambios confirmados. El índice no sustituye originales ni persistencia ED-04B. Navegación por referencia conserva contexto, resolver destinos ambiguos explícitamente; Volver utiliza el historial real, no el padre. Sin contexto se muestran las apariciones disponibles. Backlinks derivados del índice de referencias y filtrables por convocatoria; no confundir con jerarquía. Retirar pertenencias no borra contenido ni históricos.

Primer módulo puro `src/lib/arbol-convocatoria.mjs` y cinco pruebas sintéticas locales correctas: rutas de dos convocatorias y duplicidad de aparición dentro de una, aislamiento, padres/hermanos, conservación al retirar A y versiones. Integrado en comando de pruebas del editor. Falta conectar catálogo y UI, contexto e historial de enlaces, persistencia y regeneración, pruebas ED-05 y revisión CI; TAI 2025 no modificado. Modelo inspirado por Trilium (nota/rama), Obsidian Breadcrumbs, Logseq, Tana, Workflowy y grafos RDF nombrados (investigación 26-11-2026).

## Reanudación ED-04C y requisito de borrado seguro · 26-11-2026

ED-04B fusionado en main mediante PR #16, commit `538e6167cc14958f8fd1d964a0985684f5336bf8`. CI #357 y Build #390 del HEAD del PR correctos. Rama existente `feature/ed-04c-integracion` parte de ese merge; ED-04C aún no implementado. Integrar editor v2 con el Paso 3, primera apertura/reapertura y guardado versionado, sin alterar originales ni probar escrituras en el expediente real antes de ED-05.

**Borrado seguro (requisito de Pablo):** distinguir eliminar una asignación de convocatoria, retirar una ocurrencia y eliminar una entidad compartida. En ED-05 usar dos expedientes sintéticos con una entidad común y entidades exclusivas; retirar una convocatoria debe desvincular únicamente sus referencias y dejar intactos IDs, datos, revisiones y relaciones de la superviviente. Antes de cualquier eliminación calcular dependencias y mostrar impacto; bloquear si existe referencia no resoluble o el estado cambió. Conservar históricos y evidencia; preferir retirada reversible y un cambio atómico. Eliminar físicamente una entidad solo mediante procedimiento explícito separado, después de comprobar que no hay referencias activas ni históricas que deban preservarse. Probar alta, reutilización, retirada, reapertura, reconstrucción, recuperación y ausencia de referencias colgantes; no eliminar datos reales para validar el procedimiento. Registrar resultados y limitaciones en auditoría. Esta prueba no adelanta PROG-03 ni constituye una segunda convocatoria real.

## REUSE-01 — Reutilización entre convocatorias (criterio transversal obligatorio, 26/11/2026)

TAI 2025 LIBRE es el primer caso real, no el ámbito de identidad del conocimiento. Toda fase hasta COVER-01 debe justificar qué queda reutilizable y qué pertenece a una convocatoria concreta. No adelantar PROG-03 ni dar de alta una segunda convocatoria real; sí probar contratos con fixtures sintéticos.

| Hito | Criterio de reutilización obligatorio |
|---|---|
| ED-04C / ED-05 | Contexto explícito de convocatoria, plantilla versionada independiente, identidad editorial y ocurrencias oficiales separadas; renombrado/traslado no cambian identidad. Dos expedientes ficticios aislados; sin copiar IDs de ocurrencia. |
| CALL-05 | Original, evidencia, reglas y vigencia por versión/convocatoria; no sustituir una fuente histórica por la última. |
| TEM-01 / TEM-02 | Corpus único por oposición, bloques/conceptos estables con alias y procedencia; una nueva convocatoria vincula referencias al contenido existente, no lo duplica. |
| PISTAS-01 / EXAM-01 | Pistas y preguntas conservan ID y fuente/examen originales; no confundir una equivalencia textual con identidad de pregunta. Las versiones de respuestas y baremos permanecen específicas. |
| LINK-01 | Relaciones muchos-a-muchos explícitas entre conceptos, preguntas y ocurrencias/versiones; evidencia y decisiones manuales protegidas. Una asociación a un concepto puede reaprovecharse como candidata, no se confirma automáticamente la vigencia en otra convocatoria. |
| TEST-01 / COVER-01 | Baremos, selección y métricas reciben contexto de versión; registrar intentos/resultados históricos intactos y contar preguntas únicas por ID; no sumar duplicados derivados de múltiples vínculos. |

Puerta de cada entrega: documentar componentes/datos reutilizables, datos específicos, IDs y versiones que se preservan y prueba ficticia de segundo contexto o razón de no aplicabilidad. Los nuevos módulos reciben contexto/parametrización en lugar de introducir constantes TAI 2025 innecesarias. Si una limitación actual requiere refactorización DIST-01, registrarla para el final sin acometerla ahora. En PROG-03 se implementará la comparación automática y se comprobará la reutilización con otra convocatoria real.

**Decisión vigente · 26-11-2026 (aprobada por Pablo): estrategia de primera convocatoria completa.** ETAPA 1: completar TAI 2025 LIBRE de extremo a extremo: cerrar ED-04B (PR #16 validado, fusión aún pendiente de autorización), ED-04C, ED-05, CALL-05, TEM-01, TEM-02, PISTAS-01, EXAM-01, LINK-01, TEST-01 y COVER-01. ETAPA 2: tras aceptación integral de TAI 2025, incorporar una segunda convocatoria real (año/modalidad a decidir) y ejecutar PROG-03: reutilizar corpus y conceptos, reconciliar ocurrencias, alias y nombres históricos, conservar evidencia y preguntas, verificar traslados, renumeraciones, altas/bajas y divisiones/fusiones sin duplicar estadísticas. Mantener desde ahora los contratos de identidad, versiones, relaciones múltiples y diseño portable; las pruebas sintéticas de coexistencia durante ED-05 siguen siendo válidas, pero no son alta de una segunda convocatoria real ni adelanto de PROG-03. ETAPA 3: terminado el desarrollo funcional y backlog aprobado, resolver DIST-01 y ejecutar DIST-02, distribución limpia, como último hito. No refactorizar distribución ahora. Esta decisión sustituye cualquier orden histórico que sitúe PROG-03 antes del corpus o DIST antes del cierre funcional.

**Requisito transversal DIST-01 (26-11-2026): edición limpia distribuible.** Toda nueva funcionalidad debe separar código, configuración de instalación y datos. La futura exportación instalable debe iniciar sin oposiciones, convocatorias, temarios, preguntas, identidades históricas, expedientes, secretos ni historial privado de Pablo. Incluir solo plantillas genéricas versionadas, esquemas, migraciones, recursos redistribuibles y fixtures ficticios claramente separados. El instalador debe solicitar un almacén propio, generar IDs nuevos cuando proceda y verificar permisos/privacidad; nunca usar la cuenta, repositorio, propietario o credenciales de Pablo como valor implícito. Hay constantes de almacén/propietario en `oposiciones.mjs` y autorización actual: conservar el comportamiento privado vigente y programar su parametrización antes de distribuir, sin relajar la verificación. Añadir una prueba futura de instalación vacía, alta ficticia y exportación por lista de archivos permitidos (sin filtrar por exclusión solamente), inventario de licencias y ausencia de datos/secretos. No publicar ni exportar ahora. DIST-01 se aplicará a ED-04C y fases siguientes; hito DIST-02 empaquetado/instalación limpia después de ED-05.

**ED-04B · 26-11-2026:** ED-04A integrado en main `1238530ffac32df4c1062e93d05acb55c26d3245` (PR #15; CI #351 y Build #384 correctos). ED-04B implementado en rama `feature/ed-04b-persistencia`; 5 pruebas nuevas del formato y 18 regresiones correctas localmente (23/23); dos pruebas de integración GitHub simulada incluidas en build, CI #353 y Build #386 correctos sobre `5965a208` (antes de añadir DIST-01). Guarda copia de plantilla, autoría MD, correspondencias, registros YAML planos e índice regenerable en revisión inmutable con manifiesto SHA-256. Puntero y todos los archivos en un commit no forzado del almacén privado, con revisión y huella oficial esperadas; sin cambios en PDF/CPS, programa oficial ni estado. ED-04C integra la UI y prepara la revisión de fuente/plantilla antes de utilizar datos reales. [Contrato](35-editor-programa.md).

**ED-04A · 26-11-2026:** implementado en `feature/ed-04a-identidad`, 9 pruebas nuevas + 9 regresiones v2 superadas localmente, pendiente revisión/CI. Identidad principal de concepto, alias nominales confirmados, IDs y nombres históricos derivados de ocurrencias, reconstrucción de árbol por versión desde hoja o entrada editorial, preguntas ficticias deduplicadas. Correspondencias explícitas v2/ED-02B/PROG-01; ningún cambio en expediente real. Siguiente ED-04B tras aceptación de A. [Contrato](35-editor-programa.md#ed-04a--identidad-y-relaciones-25-11-2026).

**Prioridad vigente · 26-11-2026:** ED-03 cerrado y validado visualmente por Pablo; producción `5f78313`, PR #14 fusionado, CI #343/Build #376/Pages #292 correctos. Próximo hito ED-04, desglosado:

| Paso | Entrega | Estado |
|---|---|---|
| ED-04A | Contrato de identidad estable y relaciones; fixtures y validación de invariantes | Integrado en main |
| ED-04B | Persistencia de plantilla, entradas, correspondencias e índice derivado; reapertura y guardado atómico | Implementado en rama; CI pendiente |
| ED-04C | Integrar editor v2 en el paso de programa del asistente de convocatoria TAI 2025 LIBRE | Pendiente |
| ED-05 | Aceptación del flujo con TAI 2025 y convocatoria ficticia, sin alterar originales ni evidencia | Pendiente |
| CALL-05 / PROG-03 | Cerrar revisión documental; correspondencias históricas | Pendiente |
| LINK-01 y posteriores | Asociaciones de preguntas, estadísticas y tests | Bloqueados hasta aceptación |

[Modelo ED-04A](35-editor-programa.md#ed-04a--identidad-y-relaciones-25-11-2026). Conservar 192 nodos/37 fragmentos del borrador real en REVISION. No reiterar ED-03 ni importar corpus todavía. Los estados anteriores son históricos.

**Cierre ED-03 · 25-11-2026:** PR #14 fusionado, producción `5f78313` comprobada; CI #343, Build #376 y Pages #292 correctos. Editor canónico [Editor de temario de convocatoria](https://pablogonzalezruiz.github.io/AstroXmind/editor-temario-convocatoria/). Convocatoria compacta TAI.LBR.2025; bloques directos, plantilla seleccionable, tipos explícitos, clasificación determinista hasta apartado, UUID persistentes, ruta calculada, apartado APT con heredar=1 y subtema Stm con heredar=0. Vista comprobada Stm01, APT01.1, APT02.1. Rutas previas redirigen; no hay interfaz duplicada. Prototipo ficticio: sin persistencia real ni cambios al expediente TAI 2025 LIBRE. Próximo ED-04: adaptar el editor al árbol oficial, preservar IDs existentes y fuentes, resolver correspondencias y guardar transaccionalmente; ED-05 aceptación; editor visual de árbol al final. Incidencias de API de GitHub al mover refs/crear PR; sin reglas de protección configuradas. PR #14 fue creado y fusionado por Pablo; escritura remota directa de AGENTS.md recuperada mediante commit `b3dcb0a`. Si vuelve a fallar, comprobar cabeza actual antes de reintentar; no forzar ni omitir CI.

**ED-03 (25-11-2026):** prototipo independiente de tres paneles preparado para publicar, con datos exclusivamente ficticios; correcciones NUM y ORD, asignación explícita de IDs, vista reactiva, exportación local y reordenación. 168 pruebas principales locales correctas. Pablo autoriza integración del PR #12 y publicación tras CI. No se guarda en el expediente ni se modifica el almacén privado. ED-04 (persistencia, plantilla, correspondencias y guardado real) y ED-05 (aceptación) pendientes. [Prototipo](36-ed03-prototipo.md).

**Cierre de auditoría H-EDITOR-01 (24-11-2026; reanudar 25-11):** producción main `58a2b56` operativa, CI/Build/Pages correctos (144 pruebas principales de la última entrega). Rama `feature/ed-01-editor-contract`, base funcional auditada `fe583def05d6581d169cfb66f054552803d18589`, [PR #12 en borrador](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/12), CI y Build correctos; 20 pruebas específicas reproducidas localmente. ED-01/02/02B implementados en rama, no publicados. **Siguiente ED-03, previa autorización de Pablo:** editor independiente de tres paneles; incorporar regresiones para nivel sin segmento de numeración (colisión con padre) y reordenación a posición ocupada (ajuste atómico de hermanos). Conservar IDs, evidencia, historial y separación entrada/ocurrencia/concepto. ED-04 persistencia y plantilla, ED-05 aceptación; CALL-05 y PROG-03 después. Expediente TAI 2025 LIBRE sigue REVISION, borrador 192 nodos/37 fragmentos, MD y YAML coherentes; PDF/CPS intactos. No aceptar ni importar corpus o preguntas. Los estados anteriores son históricos. [Auditoría de cierre](audits/2026-11-24-h-editor-01.md).

**H-EDITOR-01 · ED-02B (24-11-2026):** modelo plano de entradas YAML independientes con ID editorial, padre, orden, título, alias; representación y códigos derivados separados. Reutilización explícita entre convocatorias, conservación de históricos y prevención de ciclos. 20 pruebas locales acumuladas correctas; ED-03 pendiente de autorización. Persistencia de entradas, catálogo, correspondencia con ocurrencias oficiales y evidencia en ED-04. [Contrato](35-editor-programa.md).


**H-EDITOR-01 · ED-02 (24-11-2026):** motor de DSL/MD, índice YAML, códigos/UUID, validación y estados implementado en rama de revisión. 12 pruebas específicas locales correctas; esquema y cotejo YAML correctos; CI integral pendiente. Modalidad sin numeración (LIB/PI). Próximo ED-03, previa autorización: editor independiente con resultado en vivo, copiar, Cerrar y Guardar y cerrar; persistencia y recuperación en ED-04. No se han alterado datos privados ni publicado la interfaz. [Contrato](35-editor-programa.md).


**H-EDITOR-01 · ED-01 (24-11-2026):** contrato de tres paneles, DSL, plantilla versionada, identidad UUID y códigos de proyección definido en [docs/35-editor-programa.md](./35-editor-programa.md). Base main `58a2b56`, esquema validado, seis códigos de ejemplo cotejados y cinco entradas inválidas rechazadas; diez escenarios documentados para pruebas del motor. No hay nuevo editor implementado. ED-02 pendiente de autorización. Preservar expediente privado y cobertura oficial; no importar preguntas.


**CALL-05 · Editor del programa (24-11-2026):** Paso 3 permite abrir un editor Markdown con árbol sincronizado, seleccionar títulos desde la vista, sangrar con Tab/Mayús+Tab y guardar los derivados YAML y MD en un único commit privado. El mismo reconciliador se usa en Node y navegador; Web Crypto verifica huella del snapshot y de fragmentos. Releer el YAML de GitHub antes de guardar, rechazar una base obsoleta y usar avance no forzado. No cambiar convocatoria.yaml, PDF, CPS, ni informe inicial; expediente REVISION y versión draft. Se conservan IDs, literal, cobertura y numeración recalculada. No permite eliminar ni crear nodos desde MD, ni editar una versión aceptada. La aceptación y revisión documental completa siguen pendientes. [Prueba del editor](https://pablogonzalezruiz.github.io/AstroXmind/oposiciones/?o=tai&anio=2025#programa-desglosado).

**PROG-02 · Vista wiki (24-11-2026):** el candidato real se incorporó al almacén privado bajo `Programa/<versionId>/`, con YAML, MD e informe y referencia en `convocatoria.yaml`. El paso 3 muestra el árbol de solo lectura, plegado/desplegado y enlaces a los archivos privados, tras autorización. Estado BORRADOR y expediente REVISION; sin aceptación ni desbloqueo del temario. 142 pruebas principales locales. Pendiente CALL-05 (revisión integral, edición y validación). [Abrir el programa en la wiki](https://pablogonzalezruiz.github.io/AstroXmind/oposiciones/?o=tai&anio=2025#programa-desglosado).

**PROG-02 (24-11-2026):** generación local YAML/MD reversible implementada y probada con la fuente oficial de TAI 2025 (33 temas, 192 nodos, 37 fragmentos, páginas PDF 45–47; cotejo independiente de 5.387 caracteres no blancos correcto). 141 pruebas principales locales, check/build correctos. El candidato no está aceptado ni guardado en el expediente; permanece REVISION. [Contrato y resultados](34-generacion-programa.md). Siguiente CALL-05: revisión guiada, fidelidad de F02/F03 y reprocesamiento no destructivo que preserve CPS; después PROG-03, temario y preguntas bloqueados hasta aceptación.

**Reanudación H-TEM-01 · PROG-01 (24-11-2026):** contrato YAML v1, esquema, validador y fixtures sintéticos implementados; 10 pruebas nuevas correctas, check/build local correctos (133 pruebas principales). [Contrato PROG-01](33-programa-oficial.md). Siguiente PROG-02: generación reversible YAML/Markdown con verificación literal y de cobertura; después CALL-05 y PROG-03. Expediente privado intacto; sin importación ni acceso nuevo. La aceptación del diseño y el flujo real sigue pendiente.

**Hito de continuidad H-TEM-01 (23-11-2026; reanudar 24-11):** base funcional `0758632`, CI/Build/Pages correctos y 123 pruebas principales locales; dos integraciones adicionales de reconstrucción fallan en el entorno temporal, pendiente diagnóstico. El expediente 2025 libre sigue en REVISION, con año/modalidad explícitos y CPS separado. Próximo trabajo PROG-01: definir esquema canónico del programa desglosado (YAML), conceptos permanentes, ocurrencias versionadas y asociaciones múltiples; Markdown anidado como vista editable. Después PROG-02, CALL-05 y PROG-03; no reiniciar ni importar datos hasta validar. Las prioridades anteriores son históricas. [Auditoría y criterios de aceptación](audits/2026-11-23-hito-temario.md).

**Asistente acumulativo:** cada fase completada conserva un resumen visible encima de la fase activa, con valores persistidos y enlaces al almacén privado. Paso 1 muestra nombre, nombre corto y ruta YAML; Paso 2 solicita año y PDF oficial, conserva el original y muestra enlaces a YAML/PDF. F00–F05 ejecutadas; revisión pendiente. Mantener el patrón para futuras fases.

PRIVATE-01/CALL-01/CALL-02 confirmados. CALL-03 genera el expediente TAI 2025 y CALL-04 incorpora CPS. Consultar [auditoría vigente](audits/2026-11-23-procesado.md). No repetir alta ni reinicio.

**Publicación (acuerdo del 23-11-2026):** Pablo autoriza publicar automáticamente los cambios de AstroXmind dentro del alcance de cada tarea cuando superen las pruebas. Verificar CI, despliegue y URL; comunicar resultado. No solicitar otra autorización rutinaria de publicación. Cambios de permisos, acciones destructivas y ampliaciones de alcance requieren aprobación específica. La aceptación funcional de cada hito sigue siendo independiente.

**Idioma:** español para comunicaciones, documentación, etiquetas de interfaz, comentarios y mensajes de commits; conservar identificadores técnicos cuando sea necesario.

**Cierre de sesión:** consultar los documentos maestros privados actualizados antes de desarrollar. La aceptación del expediente sigue siendo la puerta de entrada al temario. Comprobar HEAD y CI al reanudar.

**Prioridad vigente (23-11-2026):** Procesado de Temarios. CALL-01 y CALL-02 confirmados funcionalmente; CALL-03 genera el expediente oficial TAI 2025, con F00/F01/F02/F03/F05 ejecutadas y estado REVISION (F04 opcional). CALL-04 incorpora criterios oficiales CPS como documento separado, persistencia confirmada. Siguiente: confirmar visualización del Paso 3 y CALL-05, revisar evidencia, bases, programa y reglas; no inventar cortes reales. No desbloquear el temario hasta aceptación del expediente documental. No publicar datos privados ni credenciales.

Los siguientes puntos de continuidad son históricos y no ordenan la próxima sesión.

Punto de continuidad histórico 22-11-2026: [auditoría](audits/2026-11-22-project-audit.md) de main b78362d, publicada y con 101 pruebas correctas. La primera tarea es FRAME-02, no volver a implementar FrameEjemplo v1: preparar el banco vertical visible en lectura, declaración compacta en edición, selector/reset y pruebas de aislamiento; verificar Acciones en iPhone. Después CTX-06/07. No hay autorización para integrar el rediseño todavía. Las notas siguientes conservan contexto de la entrega anterior.

Punto de continuidad 19-11-2026: Pablo autorizó FrameEjemplo hasta su publicación y actualización documental. [Contrato](29-frame-ejemplo.md). Verificar primero HEAD, CI y Pages; probar selector, descarte y reset del ejemplo activo en TreeTable y Clases Astro. Después retomar CTX-06 cuando se autorice, sin perder las tareas posteriores del roadmap.

Primera prioridad: [editor contextual CTX-01 a CTX-07](28-contextual-component-editor.md). CTX-01/02/03/04/05 implementados; CTX-06 espera autorización. Conservar [guardado actual](27-editor-github-pages-pat.md); candidato Node/GitHub App son alternativas históricas.

La base funcional auditada es main `da19c5ba05c5ab2fd12353c3f86e22c49fedd78e`: NAV-01 a NAV-08, editor con GitHub, TreeTable inline y atajos publicados. CI y Pages correctos; [auditoría](audits/2026-11-19-editor-contextual.md).

1. Comprueba el HEAD de main y de la rama activa, las ejecuciones de GitHub Actions y los cambios sin guardar.
2. Lee las [reglas de continuidad](../AGENTS.md), el [prompt maestro](00-master-prompt.md), el [estado](04-project-status.md) y la [hoja de ruta](03-roadmap.md).
3. Usa la [guía del runtime](24-navigation-runtime.md) para localizar la capa afectada. Si el problema es de autoría o IDs, empieza por el [contrato](14-navigation-contract.md) y las [referencias](16-document-references.md).
4. Reproduce con `npm ci`, `npm run check` y `npm run build`. Para abrir la compilación, usa `npm run preview` o el paquete Windows. La guía de [operación](19-operations-and-verification.md) explica el despliegue.

El usuario validó **Mapa de conexiones** en Navegación y Artículo 2, y autorizó integrar NAV-08. Vincula la evidencia a la revisión que se prueba.

Las pruebas manuales de nuevas funciones se realizan en la wiki con enlaces directos a cada ejemplo. El ZIP de Windows sigue disponible como paquete local para quien lo necesite.

**Prioridad anterior (aplazada).** Catálogo declarativo, transformación e inspector contextual, luego reordenación y arrastre. No implementar cambios funcionales al reanudar sin autorización concreta.

**Separación de expedientes (23-11-2026):** la oposición tiene un listado de tarjetas por año/modalidad y un alta independiente. Tras crear el YAML F00 se abre el expediente; sus pasos comienzan con el PDF oficial (Paso 1), luego criterios CPS (Paso 2). No se ofrecen duplicados, tampoco F00 sin PDF. Consultar `docs/32-oposiciones.md`. Compilación local y 65 pruebas correctas; pendiente comprobación en Pages.

## Continuidad TT-05 · 2026-12-06 (16:55 CET)

Reanudar en Work desde cdd25c0 (núcleo) y 8b5fc53 (integración), verificar HEAD y documentación. No repetir prueba técnica arábiga salvo regresión. Priorizar aceptación Desktop, nombre editable, romanos/letras e IDs de tema; después cierre TT-05 y TT-06. Implementar, probar, publicar y verificar por SHA; actualizar documentación y prompts, entregar enlaces y separar pruebas manuales de automáticas. Observabilidad obligatoria y privacidad por diseño.

## VIS-03.2 / VIS-03.3 · 2026-12-07

Pages #620, main d73843b: Pablo acepta visualmente título real de tabla, anidamiento y opciones en la captura del artículo 56. No constituye prueba exhaustiva de TTS ni otros dispositivos. VIS-03.3 añade catálogo semántico de iconos propios inspirados en XMind: Tabla árbol, Tabla matriz, Árbol y Markdown. Validar CI, OBS-GATE, Pages y geometría física. Siguientes OBS-EDITOR-02, PAGE-MODE-01 y piloto TT-HEADER-02. No repetir KEY-03 ni cerrar TT-06.5.

## PAGE-MODE-01 · 2026-12-07
OBS-EDITOR-02 main 29da1d8, CI #830, Build #860, Pages #622 correctos; pendiente aceptación física. PAGE-MODE-01 introduce selector Automático/Normal/Estudio, URL mode > preferencia local > perfil de documento declarativo > perfil componente > clásico. TreeTable genera variantes inertes con el mismo motor y selecciona antes de inicialización; editor reutiliza resolución. Cambio mediante recarga, no escribe PMD ni GitHub; TTS activo se interrumpe. Verificar identidad, plan de lectura, navegación, tamaño de HTML, pruebas físicas y OBS-GATE. Matrix/Tree quedan para adaptación futura. No repetir KEY-03 ni cerrar TT-06.5. Después piloto TT-HEADER-02.

## ECO-RHYTHM-01 / ECO-RHYTHM-02 · continuidad lingüística
La celda visual no es una unidad de frase: conservar texto literal, puntuación y capitalización originales en la fuente; no convertir minúsculas por motivos visuales. Descenso lineal y continuidad sintáctica (incluidos hermanos y numeración editorial) sin pausa artificial; enumeración original distingue apartado. Valores experimentales: 0/60/150/200/400 ms según continuidad, hermanos independientes, enumeración original interna, final de frase y apartado. Medir bordes PCM conservando margen, descontar latencia y silencio retenido, mantener presíntesis y cancelar transición con sesión. No certificar continuidad acústica mediante CI. ECO-RHYTHM-02: investigar síntesis conjunta de unidades lingüísticas y alineación fonética/acústica real con claves de cada nodo, selección exacta, saltos y caché versionada; no usar estimación por caracteres como sincronización fiable. Mantener TT-06.5 abierto; no repetir KEY-03. TT-HEADER-02: piloto independiente del artículo 56, cabecera hermana no legible, numeración original/editorial explícita, descriptores no legibles, segmentación literal de coordinaciones y/o, plegado selectivo, comprobar ambos perfiles y reversibilidad antes de generalizar.

## CONFIG-01 · perfiles declarativos
Toda preferencia personal ajustable debe residir en configuración declarativa versionada, con esquema y consumo efectivo, no constantes duplicadas. `config/profiles/reading.json` admite herencia; `config/assignments.json` asignaciones publicadas. Prioridad sesión > elemento estable > documento > representación > global; local precede a publicado dentro de cada ámbito. No persistir posiciones DOM; sin identidad estable usar sesión. Cambios en el siguiente fragmento; invalidar presíntesis sólo si cambia síntesis (velocidad base o silencio interno), no por cadencia. Publicación explícita mediante commit revisado, nunca subir preferencias locales automáticamente. CONFIG-02: editor visual, duplicación, import/export y ajustes en vivo; CONFIG-03: perfiles de presentación y elaboración separados. Mantener catálogo de componentes como contrato técnico. Validación Ajv y OBS-GATE obligatorios para config/. Pendiente aceptación física; no repetir KEY-03 ni cerrar TT-06.5.

## TT-HEADER-02 / TT-NATIVE-CREATE-01 · 2026-12-08
PR #119 integrada en main `54c7ea64a0dc3a7cc8b93cabd7eee2b72620e6ad`; CI #850 y Build #880 satisfactorios, Pages #627 build+deploy y OBS-GATE satisfactorios; auditoría AST-003.5 #40 completada (no certifica ausencia de vulnerabilidades ni cumplimiento legal). Producción: 348/348 pruebas de build, 67/67 en OBS-GATE, cero fallos; generación ZIP con 31 topics (30 celdas y contenedor), reimportación con núcleo cdd25c0, fidelidad literal y reconstrucción binaria sin cambios verificadas. Rutas: `/fuentes/piloto-articulo-056/?mode=normal`, `?mode=study`, `/generated/pilotos/articulo-056.xmind`. Pendiente verificación HTTP independiente y aceptación física wiki/Desktop, guardado y reimportación del archivo guardado; no certificar conservación visual ni marcadores tras Desktop hasta cotejo. Artículo original intacto. No generalizar corpus, no repetir KEY-03 ni cerrar TT-06.5.

## VIS-LAYOUT-01 / TT-HEADER-02 · reglas de elaboración
Conjunciones coordinantes y/o/e/u al final del fragmento precedente cuando separan elementos coordinados: conservar puntuación, orden y capitalización de la fuente y TTS. Mayúscula inicial exclusivamente visual en elementos enumerados; no capitalizar todas las palabras. Tipografía uniforme del contenido legible en ambos perfiles, sin tamaños/grosor/cursivas por mero nivel; permitir énfasis explícito y descriptores no legibles diferenciados. Jerarquía por fondos y bordes. Piloto acotado artículo 56; mantener identificadores y regenerar XMind. Al ocultar árbol desktop liberar desplazamiento y espacio de columna izquierda, preservar ancho funcional TOC; móvil independiente. Pruebas de geometría real pendientes; jsdom no certifica layout. No generalizar ni cerrar TT-06.5.

## VIS-LAYOUT-02
VIS-LAYOUT-01 FAIL físico tras Pages #630. Starlight 0.36.3 PageSidebar usa --sl-sidebar-width para el contenedor interior del índice; no poner a cero esa variable. Dos botones independientes con persistencia local; índice 192 px; prueba Chromium obligatoria en CI, piloto doc doc-000231 /fuentes/piloto-layout-v2/. No cerrar TT-06.5.

### VIS-LAYOUT-02 — evidencia de integración (2026-12-08)
PR #121 fusionada en 38ac210aeb6b2d598f200c736991d688c45115ca. CI #857 (47951409691) y Wiki Build #887 (47951409795) SUCCESS; OBS-GATE OK. Chromium 145: 24/24 estados escritorio, Normal/Estudio, mismas medidas en ambos. Anchuras centrales en px (ambos, solo derecho, solo izquierdo, ninguno): 1280: 788/1088/980/1280; 1536: 1044/1344/1236/1536; 1920: 1428/1728/1620/1920. Izquierda 300, derecha 192, interior TOC 167. Persistencia y botones ocultos a 390px PASS. Piloto doc-000231: https://pablogonzalezruiz.github.io/AstroXmind/fuentes/piloto-layout-v2/. Producción Pages #631 (47952045502), CI #858 (47952045590), Wiki Build #888 (47952045554): en ejecución en la comprobación inicial. Pendiente aceptación física; TT-06.5 abierto.

## VIS-LAYOUT-02 — aceptación física parcial (2026-12-08)
Usuario confirma en el piloto publicado doc-000231: 7/8 OK, cero FAIL. OK: ocultación izquierda completa, ocultación derecha independiente, índice estrecho y legible, anchura completa con ambos ocultos, restauración de ambos, persistencia al navegar y modo Estudio. Móvil PENDIENTE de aceptación física (Chromium 390px verificó ocultación de controles desktop, no toda la experiencia móvil). Sin observaciones ni discrepancias declaradas; no se requieren cambios funcionales por ahora. Escritorio aceptado. Pages #631 build/deploy SUCCESS; disponibilidad del piloto corroborada por prueba del usuario. Pages #632: build=success, deploy=success. Mantener TT-06.5 abierto; no generalizar corpus ni dar por aceptado el estilo TT-HEADER-02 mediante esta prueba de layout.

## VIS-LAYOUT-02 — cierre de aceptación física (2026-12-08)
Usuario confirma explícitamente móvil OK: 8/8 criterios, 0 FAIL, 0 pendientes. VIS-LAYOUT-02 CERRADO. Se conserva la aceptación de escritorio y evidencia Chromium de PR #121. La solicitud adicional de acceso diferenciado al índice derecho móvil corresponde a VIS-LAYOUT-03, pendiente e independiente; no queda anulada por el cierre de VIS-LAYOUT-02. TT-06.5 permanece ABIERTO. No generalizar corpus ni certificar estilo TT-HEADER-02 por esta aceptación.

## VIS-LAYOUT-03
Acceso explícito En esta página en barra secundaria móvil, coexistente con índice de norma; panel superpuesto, exclusividad con árbol y menú principal. Mantener VIS-LAYOUT-02 cerrado y TT-06.5 abierto. Pruebas Chromium 320/390/430 px Normal/Estudio y OBS-GATE; pendiente aceptación iPhone.

### VIS-LAYOUT-03 — publicación confirmada
PR #122 fusionada en 9810b840d99bc68ef26f8efd3930db4a34aa1920; CI #866 y Wiki Build #896 SUCCESS, 349/349, Chromium escritorio 24/24 y móvil 6/6 (320/390/430 px Normal/Estudio), ambos OBS-GATE OK. Pages #635 y Wiki Build #897 SUCCESS con OBS-GATE. Pendiente aceptación física Safari iPhone; VIS-LAYOUT-02 cerrado y TT-06.5 abierto.

### ECO-TOUCH-01
Incidencia física iPhone: menú nativo de selección superpuesto a Eco. Barra inferior sin foco automático y captura semántica antes de activar acción; escritorio conserva KEY-01. Pendiente CI, OBS-GATE y aceptación física. TT-06.5 sigue abierto; VIS-LAYOUT-03 conserva aceptación pendiente independiente.

## DEVICE-TCL-01 — plataformas prioritarias (2026-12-08)
Por decisión del usuario, Windows/Chrome y TCL NXTPAPER 14/Android/Chrome son plataformas prioritarias de aceptación de estudio; iPhone/Safari se mantiene como compatibilidad y regresión, sin invalidar criterios físicos históricos de TT-06.5. Medir viewport CSS, DPR, orientación, capacidades de entrada y geometría real; no identificar el dispositivo por UA ni inferir dimensiones CSS de la resolución física. Priorizar horizontal/vertical, selección Eco, Piper, plegado/flotabilidad, luego contraste monocromático y lápiz; PWA/offline y manuscrita quedan como investigación posterior, no promesas. Laboratorio local voluntario `/laboratorio-dispositivo/`, informe saneado sin UA, textos seleccionados, tokens, URLs privadas ni envío automático. OBS-GATE obligatorio. No cerrar TT-06.5; VIS-LAYOUT-03 pendiente de aceptación propia.

### ECO-TOUCH-01 — aceptación física iPhone
Usuario confirma explícitamente 8/8 OK (selección Markdown y TreeTable, barra inferior, tiradores, lectura selección, bucle, desde aquí y cierre). PR #123, producción bdc5de8529e3ebb75665c8ff8d776a4a00f461d8; CI #871, Pages #637 y Wiki Build #901 SUCCESS; 349/349 build y 67/67 OBS-GATE, Chromium táctil ambas representaciones PASS. No extrapolar a Android ni cerrar TT-06.5.

### DEVICE-TCL-01 — integración y publicación confirmadas (2026-12-08)
PR #124 fusionada en b7451ab6cb5e888320b3c032e2fb1acb39a38814. CI #872 y Wiki Build #902 SUCCESS; producción CI #873 (48024105267), Wiki Build #903 (48024105161), Pages #638 (48024105097) build/deploy SUCCESS; 349/349 build, 68/68 OBS-GATE, cero fallos. Chromium táctil simulado 1200×800 horizontal y 800×1200 vertical PASS, no equivale a medición física TCL. Laboratorio https://pablogonzalezruiz.github.io/AstroXmind/laboratorio-dispositivo/; solicitar JSON separados por orientación, prueba Piper primera y repetida, entradas reales y contraste manual. El informe conserva última ejecución Piper, por lo que guardar primera y segunda si se comparan tiempos. Sin envío automático. Pendiente aceptación física TCL y verificación HTTP independiente. ECO-TOUCH-01 iPhone 8/8 OK registrado; TT-06.5 ABIERTO. VIS-LAYOUT-03 aceptación independiente pendiente.


## DEVICE-TCL-02B — Integración en curso (2026-12-08)
PR #125: perfil Estudio inicial automático en viewport 600–1100 px salvo selección explícita; orientación sin recarga, panel derecho en horizontal y preferencias persistentes, vertical usa menús móviles cerrados al entrar. Roboto preferente en Android. Regresión Chromium 699×981, 1049×535 y escritorio añadida; CI/OBS-GATE pendientes. No afirmar continuidad de audio físico ni posición exacta hasta pruebas específicas. TT-06.5 abierto.


## DEVICE-TCL-02C — Regresión Eco durante rotación
Añadida prueba Chromium con worker simulado y PCM sintético de 30 s, controlador Eco y WebAudio reales. Verifica identidad de tabla, dock y celda activa, reproducción/pausa, velocidad y preferencias de ambos paneles. No acredita síntesis DaveFX ni posición geométrica exacta. Pendiente ejecución CI; no cerrar TT-06.5.


## DEVICE-TCL-02C.3 — Anclaje de posición (2026-12-08)
CI #883 y Wiki Build #913, laboratorio independiente, ambos OBS-GATE y regresión Eco PCM confirmados OK en 64a1c692. Se añade anclaje semántico de celda Eco o contenido visible antes de rotación, ajuste de scroll tras reflow sin sustituir DOM ni reiniciar audio y prueba de intersección de celda activa con viewport libre de cabecera. Nueva revisión pendiente de CI. No implica igualdad de posición en píxeles ni aceptación física; TT-06.5 abierto.


### DEVICE-TCL-02C.4 — Corrección de limpieza
CI #884 FAIL en pruebas DOM: cancelAnimationFrame ausente en doble de navegador; Build #914 y OBS-GATE wiki OK. Se protege cancelación opcional, callbacks tras desmontaje y rotaciones superpuestas; regresión inducida de limpieza añadida. Pendiente nueva CI/Chromium, no fusionar todavía ni cerrar TT-06.5.


## DEVICE-TCL-02D — Publicación y aceptación física pendiente (2026-12-08)
PR #125 fusionada en `bd2383ab3c0947fdc412d9001e69d93bd7c30532`; head validado `62edb15e9114495ac800a66eb4d35c372427d93c`. CI #885 y Wiki Build #915 success; producción CI #886 (48040995317), Wiki Build #916 (48040995358), Pages #640 (48040995307), laboratorio independiente y los tres OBS-GATE success. Logs producción: DEVICE-TCL-02C.3 vertical 699×981, cabecera 103, celda top 127.515625; horizontal 1049×535, cabecera 64, celda top 88.15625; separación relativa 24.515625/24.15625 px. DEVICE-TCL-02C PCM sintético, identidad nodo, reproducción/pausa, preferencias ambos paneles PASS; C.4 limpieza PASS. No acredita síntesis física DaveFX, contraste físico, posición horizontal ni igualdad universal de píxeles. Aceptación agrupada TCL pendiente: (1) Alto contraste en color/tinta; (2) XMind Color provisional y persistencia; (3) Roboto, legibilidad y tamaño; (4) vertical Estudio y acceso manual a paneles; (5) horizontal y recuperación de preferencias independientes; (6) rotación en lectura/pausa, mismo nodo visible, plegado y controles Eco. Piloto https://pablogonzalezruiz.github.io/AstroXmind/fuentes/piloto-layout-v2/; banco de contraste https://pablogonzalezruiz.github.io/AstroXmind/laboratorio-contraste/; diagnóstico https://pablogonzalezruiz.github.io/AstroXmind/laboratorio-dispositivo/. No repetir pruebas físicas aceptadas ni KEY-03. TT-06.5 permanece ABIERTO. No inferir aceptación física de CI. Pages #640 deploy success; comprobación HTTP independiente pendiente.


## TCL-FIX-01/02/03 — Incidencias físicas (2026-12-08)
Usuario TCL confirma TCL-02.01 alto contraste OK, 02.02 XMind Color OK, 02.03 tipografía funcional OK con petición de campo numérico y botones −/+. TCL-02.05 FAIL: sinopsis derecha no abre en horizontal; sospecha de ambos paneles inicialmente ocultos. 02.04 vertical y 02.06 Eco pendientes. No repetir 01/02. Se añade stepper accesible, reglas explícitas de geometría para panel derecho y regresión Chromium con almacenamiento limpio, contenido visible, expansión independiente y persistencia tipográfica. Pendiente validar y publicar; TT-06.5 abierto.


## TCL-FIX-06 — Publicación de correcciones y aceptación física focalizada (2026-12-08)
PR #126 fusionada en `41d3e060fd33d6e7ed2a5474c6683f461beff2c0`, head validado `a7fc067dc2a32d8d7c8b03b50e0ccad9ba2827e3`. CI #889 y Build #919 SUCCESS; producción CI #890 (48045934383), Build #920 (48045934690), Pages #642 (48045934320) build/deploy SUCCESS; laboratorio independiente, Chromium y los tres OBS-GATE SUCCESS. Evidencia específica docs/observability/evidence/tcl-fix-01-03.json conserva contrato y limita archivos al cambio. Chromium horizontal 1049×535: panel izquierdo 300 px, central 557 px, derecho 192 px; al cerrar derecho central 749 px, al cerrar izquierdo central 857 px; enlaces sinopsis 168 px. Selector numérico 14–28 px con −/+ de 1 px, edición directa y persistencia. Conservación Eco PCM sintético y anclaje visible. Aceptación física previa TCL-02.01 y 02.02 OK definitivos; NO repetir. 02.03 funcional OK antes de mejora, ahora verificar únicamente control numérico, botones y persistencia; 02.04 vertical pendiente; 02.05 horizontal FAIL anterior, corrección publicada pendiente de comprobación física; 02.06 Eco/rotación pendiente. Piloto https://pablogonzalezruiz.github.io/AstroXmind/fuentes/piloto-layout-v2/?mode=study. Si preferencias antiguas ocultan paneles, abrir ambos manualmente y probar independencia; para arranque por defecto usar sesión nueva sin almacenamiento previo (pestaña incógnito nueva). No borrar preferencias personales innecesariamente. No equiparar CI a aceptación física ni síntesis real. TT-06.5 ABIERTO. Confirmación HTTP independiente no realizada.


## DEVICE-TCL-02 — Aceptación física agrupada (2026-12-08)
Pablo confirma expresamente desde TCL NXTPAPER 14 los seis criterios del formulario CHAIN-01: 01 Alto contraste OK; 02 XMind Color OK; 03 Tipografía OK; 04 Vertical OK; 05 Horizontal OK; 06 Lectura Eco OK. 6/6 OK, 0 FAIL, sin observaciones. Se da por aceptado DEVICE-TCL-02 en el alcance del formulario enviado; el resultado horizontal sustituye el FAIL anterior declarado. Última publicación funcional registrada: PR #126, Pages #642; el formulario utilizado no identifica explícitamente el número de despliegue ni certifica individualmente los botones −/+ (03 comprueba tamaño y persistencia), por lo que no atribuir evidencia específica adicional sin confirmación. No repetir los seis criterios aceptados. TT-06.5 permanece ABIERTO. Mantener pendientes independientes (incluida aceptación de exportación nativa XMind y VIS-LAYOUT-03 si aún no consta cierre), sin generalizar resultados a otras plataformas ni a todo el corpus.


## TCL-FONT-01 — Apariencia integrada en TreeTable (2026-12-08)
Por petición del usuario, cada TreeTable monta controles propios dentro del frame (normal, fullscreen nativo y fallback), con único almacén por documento y preferencias locales compartidas; no reconstruir DOM ni detener Eco. Controles no legibles, acceso teclado y tamaño 14–28 con stepper. Chromium comprueba controles dentro de frame, cambios durante lectura PCM sintética, sincronización y persistencia. Pendiente CI, OBS-GATE y aceptación física focalizada; DEVICE-TCL-02 aceptado 6/6 y TT-06.5 abierto.


### TCL-FONT-01B — Cobertura explícita de fullscreen
Se fuerza rechazo de requestFullscreen en una segunda entrada y se comprueba cambio de perfil, tamaño, nodo Eco y continuidad. Se registra modalidad de la primera entrada para no confundir fullscreen nativo con fallback. Pendiente nueva CI. DEVICE-TCL-02 aceptado, TT-06.5 abierto.


### TCL-FONT-01D — Corrección OBS-GATE
Wiki Build #924 compilación OK, OBS-GATE FAIL por aserción estática del stepper anterior: state.size ahora store.state.size. Se actualiza la aserción sin relajar límites. CI #894 aún no completada; logs parciales no disponibles (404). Pendiente nueva validación y publicación.


### TCL-FONT-01F — Corrección de superposición fallback
CI #895 llega a salida del fullscreen alternativo y falla por cabecera de página interceptando el botón. Se oculta chrome de página exclusivamente mientras el fallback está activo, sin mover DOM ni modificar sesión Eco, y se verifica restauración después de salida. Pendiente nueva CI/OBS-GATE. DEVICE-TCL-02 aceptado; TT-06.5 abierto.


## TCL-FONT-01 — Integración y publicación (2026-12-08)
PR #127 fusionada en 1f342db8a117bc9a938a63f0d43034e7d66dfcbb, head bf4612010a1eff4047d3367e00aad2d63da5689b. CI #896 y Wiki Build #926 SUCCESS, laboratorio y ambos OBS-GATE OK. Chromium confirmó modalidad nativa, fallback forzado, salida real, restauración de cabecera, estado compartido, persistencia y Eco PCM sintético. Producción Wiki Build #927 (48052090236) y Pages #645 (48052090328) build/deploy y OBS-GATE SUCCESS; CI #897 (48052090429) SUCCESS. Evidencia producción: 2026-12-08T11:43:07.8950554Z [TCL-FONT-01-FALLBACK] {"insideFrame":true,"forcedFallback":true,"eco":true} 2026-12-08T11:43:08.0414071Z [TCL-FONT-01] {"insideFrame":true,"fullscreenMode":"native","shared":true,"persisted":true,"eco":true} 2026-12-08T11:43:08.3796407Z [OBS-GATE] OK . Aceptar físicamente solo TCL-FONT-01: acceso a controles en fullscreen, cambio de perfil, tamaño numérico y −/+, continuidad Eco, salida/restauración, persistencia. Piloto https://pablogonzalezruiz.github.io/AstroXmind/fuentes/piloto-layout-v2/?mode=study. No repetir DEVICE-TCL-02 aceptado 6/6; TT-06.5 permanece ABIERTO. HTTP independiente no comprobado; PCM sintético no sustituye audio físico. No declarar aceptación física hasta respuesta del usuario.


## TCL-FONT-01 — Aceptación física (2026-12-08)
Pablo confirma en formulario CHAIN-01 PR #127 / Pages #645: 01 disponibilidad en pantalla completa OK, 02 perfil cromático OK, 03 tamaño numérico y botones −/+ OK, 04 lectura Eco durante cambio OK, 05 salida y restauración OK, 06 persistencia OK. 6/6 OK, cero FAIL, sin observaciones. TCL-FONT-01 CERRADO en el alcance probado. DEVICE-TCL-02 conserva aceptación 6/6; no repetir ambos bancos. TT-06.5 permanece ABIERTO: no extrapolar estas pruebas a todos los casos ni otros entornos. No se requieren correcciones funcionales derivadas de este formulario.


## TT-06.5 — Matriz consolidada (2026-12-08)
Consultar [auditoría por dispositivo](audits/2026-12-08-tt065-matriz.md) para casos 01–42, evidencia y cola. No repetir KEY-03, W 04–14, DEVICE-TCL-02 ni TCL-FONT-01. Próximo banco mixto W y regresiones automatizables, después TCL. TT-06.5 permanece ABIERTO.


## ECO-MIXED-QA-01 (2026-12-08)
Regresión Chromium sobre banco compilado, controlador y WebAudio reales, worker PCM sintético: orden 15 segmentos, apartado 12, identidad anchor/local, cancelación con respuesta tardía, indicador seeking, cambio de tabla y restauración. Pendiente ejecución CI; no afirmar éxito ni aceptación física. No modificar Aurora, no repetir KEY-03 ni bancos TCL aceptados. TT-06.5 abierto.


## ECO-MIXED-QA-04 / ECO-LIFECYCLE-01 (2026-12-08)
PR #128 fusionada 5a48d55f0ad8fe60ede24065e8004c7dd8ac3a87; CI #901 (48054280076), Wiki Build #931 (48054280041), laboratorio y ambos OBS-GATE SUCCESS. Logs Chromium [ECO-MIXED-QA-01] order 15, section 12, identity/cancel/seeking/switch/restored true, PCM sintético. Cobertura automática adicional 19/20/29/30/37/42 y ECO-LOAD-SEEK; no modificar estados físicos. Producción CI #902, Build #932, Pages #649 pendiente confirmación definitiva al registrar. ECO-LIFECYCLE-01 añade regresiones de deadline real acelerando sólo Date.now, error inducido de síntesis, informe diagnóstico real, reintento, navegación/retorno y recarga durante síntesis. Pendiente CI; no afirmar cobertura física de suspensión, llamadas ni audio real. No modificar Aurora; TT-06.5 abierto.


## ECO-LIFECYCLE-03 / ECO-IDENTITY-01 (2026-12-08)
PR #128 producción CI #902, Build #932, Pages #649 y tres OBS-GATE SUCCESS, logs 15/12 y restantes criterios true. PR #129 merge 1e250c393419dc363aea2b1c68b313dfaa5d967b, CI #903 y Build #933 SUCCESS con ambos OBS-GATE; logs temporizador, fallo síntesis, informe, reintento, navegación y recarga true. Producción #904/#934/#650 pendiente confirmación al preparar rama. Cobertura automática casos 28/31/35 parcial/39, sin alterar aceptación física. ECO-IDENTITY-01 comprueba identidad en plegado y cambio de vista, conserva regresión DOM de duplicados, simula Chromium offline con fallo de worker frío y recreación al volver online. No equivale a descarga ONNX real ni a aceptación física. TT-06.5 abierto; Aurora intacta.


## ECO-PREVIEW-02 (2026-12-08)
PR #128/#129 producción CI #902/#904, Build #932/#934, Pages #649/#650 y tres OBS-GATE por revisión SUCCESS; logs 15/12 y ciclo de vida true. PR #130 merge dc34859679a050678bea158df33402ca6d09bf41, CI #905 y Build #935 SUCCESS, producción Build #936 y Pages #651 SUCCESS con OBS-GATE; CI #906 pendiente al iniciar esta tarea. ECO-PREVIEW-02: regresión navegador editor real sin credenciales, lectura de texto local, plegado independiente, reconstrucción y reenganche, cierre normal y Escape, respuesta tardía y cero escrituras interceptadas. Inspección demuestra desconexión elimina controles Eco pero reconexión no reinstala; Escape nativo no ejecuta closeDialog y dock en body queda fuera de modal. Correcciones focalizadas: reinstalar controlador al reconectar, limpiar preview al evento close y alojar dock en dialog abierto. Pendiente CI; no afirmar aceptación física; TT-06.5 abierto; Aurora intacta.


## ECO-PREVIEW-04 (2026-12-08)
Wiki Build #937 compilación OK, OBS-GATE rechazó evidencia porque tests/layout-chromium.test.mjs estaba en files (reservado a código funcional); se conserva en tests. No se relaja el gate ni las aserciones. PR #128–130 confirmadas en producción: CI #902/#904/#906, Build #932/#934/#936, Pages #649/#650/#651, laboratorio, Chromium y tres OBS-GATE por revisión SUCCESS. Logs de producción 15/12, ciclo de vida e identidad true. PCM sintético; estados físicos inalterados. PR #131 pendiente de validación. TT-06.5 abierto.


## ECO-PREVIEW-08
CI #908 Chromium FAIL en línea 398: diálogo seguía abierto tras Escape en textarea. El contrato preexistente installEditorKeys consume Escape para permitir Tab de navegación; no es defecto de cierre nativo. Se conserva ese contrato y se añade aserción explícita de que Escape en textarea no cierra ni cancela síntesis; se comprueba cierre nativo real desde botón Cerrar enfocado, con confirmación de edición sucia, respuesta tardía y limpieza íntegra. No se amplía timeout ni se elimina criterio. Pendiente revalidación.


TT065-AUTO-AUDIT: matriz de 42 casos ampliada con cobertura técnica separada de física; nuevo Chromium cross-representation y sidebar table pendiente CI. PR #131 validada antes de merge, producción pendiente de confirmación. No repetir aceptaciones; TT-06.5 abierto.


SEM-OBJ-03: Build #944 y OBS-GATE SUCCESS, CI #914 Chromium en ejecución al inicio. Integrar acceso publicado sin ambigüedad, metadatos invisibles en preview, verificación hashes en guardado/OBS-GATE. Pendiente CI de nueva revisión y Pages. AI-INBOX/TT-06.5 abiertos aplazados; Aurora intacta.


SEM-LAB-01 — prioridad actual: aislar entrenamiento del agente antes de integración. PR #134 permanece borrador sin fusionar. Laboratorio PC /sem-lab/ con texto literal, PMD editable y TreeTable real en tres columnas, comprobación literal y prompt copiable. Ejemplo manual etiquetado. Sin ejecución LLM integrada todavía, sin guardar, sin PAT; copiar petición a ChatGPT y pegar PMD. No modificar Aurora ni TT05. AI-INBOX y TT-06.5 abiertos aplazados.


SEM-PERSIST-01 — piloto Art69 desde Markdown estándar original, fuente literal separada de notas BOE y PMD independiente con identidad/hash/revisión. AI.NORM normaliza bruto a Markdown estándar sin cambiar contenido; fuente bruta/referencia preservada si existe. AI.SEM modos desde cero (predeterminado) / conservar estructura; ejecución ChatGPT manual copiable, no API. Tres paneles desde componente; guardado mediante PAT existente y seguimiento publicación. PR #134 suspendida. AI-INBOX y TT-06.5 abiertos aplazados. No Aurora.


SEM-VIS-02 — aceptación física SEM-PERSIST-01: acceso publicado OK con defecto visual (captura: solapamiento cabeceras, recorte de preview). Producción PR #136 merge a694e4cd, CI #923 / Wiki Build #953 / Pages #656 SUCCESS. Corrección exclusiva de vista modal semántica, tres columnas con scroll independiente, estado separado de botón Editar elaboración, confirmación de descarte PMD y restauración del editor normal. Pendiente CI/Pages y aceptación física; no alterar Art69 ni Aurora.


### TT-WRAP-01B.1 — aceptación física (2026-12-09)
- OK confirmado por Pablo en Original, Alto contraste y XMind Color (provisional), tras PR #155 y Pages #48273478371, commit 9fcac5b88560ce672c65fa6197c83b16432a98d0.
- Los cuatro saltos internos permanecen en una única celda, sin etiquetas HTML visibles.
- Siguiente: TT-WRAP-01B.2, exportación XMind y reimportación, verificar título nativo, identidad y estructura.


- **TT-FONT-01 (mejora menor diferida):** Pablo observa que los controles de tamaño de fuente no producen efecto en el perfil Original del importador XMind, aunque funcionan en otros perfiles. Revisar la precedencia CSS y hacer efectivo el ajuste también en Original, conservando el tamaño inicial nativo; comprobar los tres perfiles. Incorporar en un próximo desarrollo con despliegue previsto, sin bloquear TT-WRAP ni abrir una publicación funcional exclusiva.


### TT-WRAP-01B.2 — aceptación física (2026-12-09)
- Pablo confirma OK en exportación sin edición, apertura XMind Desktop y reimportación AstroXmind con saltos conservados.
- Siguiente: TT-WRAP-01B.3, editar saltos en PMD mediante `<br />`, añadir y eliminar saltos dentro del mismo nodo, comprobar previsualización, exportación y reimportación; conservar identidad y estructura.


### TT-WRAP-01B.3 — aceptación física definitiva (2026-12-09)
- OK confirmado por Pablo mediante capturas de XMind Desktop y reimportación AstroXmind: título editado con tres renglones, sin br literal ni saltos duplicados.
- PR #156, merge 08ab68273e804bfbbf5c2f5335cac1d26c0b0edd. CI superado tras reintento por fallo transitorio de descarga Piper; Wiki Build superado. Publicación confirmada físicamente por usuario.
- TT-WRAP-01A y TT-WRAP-01B.1/B.2/B.3 aceptados. Siguiente: retomar SEM-FIX y TT-ALIGN según dependencias; TT-FONT-01 diferido para próximo despliegue funcional.


### 2026-12-09 — Aceptación física PR #160 · Artículo 76

**10/10 OK.** Usuario confirma descripción temática, descriptores blancos y mayúsculas, numeración original, editorial con fondo negro, capitalización visual, alineación superior derecha de El y Sus conclusiones, BR y jerarquía, Eco lee cabecera y omite descriptores, cotejo literal satisfactorio. Sin fallos pendientes. TT-ALIGN-01 y elaboración semántica Art76 aceptadas; SEM-WRAP-01 jerarquía y BR aceptados. PR #160 merge 552e5059c72987edd9b5325710e75f327a90cfef; CI 48290605356, Wiki 48290952278, Pages 48290952481 success. Usuario anuncia mejora posterior aún sin especificar; no anticipar cambios. Esta aceptación no cierra SEM-PERSIST-01 ni TT-06.5 global.


### TT-BORDER-03 / TT-GRAY-01 (2026-12-09)
- TT-BORDER-03: aceptación visual del usuario («muy bien») con captura del artículo 76 tras Pages #48304952205, commit 03a42505. Perímetro de cabecera aceptado; no implica aceptación independiente de plegado.
- TT-GRAY-01: PR #164, gris estructural común #536274 para cabecera, descriptores y numeración original en estudio, incluidas variantes contraste/color. Numeración editorial y contenido legible conservados. Pendiente CI, Pages y aceptación física.


### TT-GRAY-01 — aceptación física (2026-12-09)
Usuario confirma «MUY BIEN» tras publicación de PR #164, merge 9bad4816c84330153de87683063f41de80473d5f. CI #48309149576, Wiki #48309478453 y Pages #48309478895 success. Paleta estructural aceptada globalmente; no se atribuyen pruebas individuales no comunicadas. Preservar prompt de análisis SEM Review y patrón artículo 76 como referencia de generación. TT-06.5 y SEM-PERSIST-01 permanecen abiertos.


### 2026-12-12 — XM-NATIVE-STYLE-02 / XM-NATIVE-LITERAL-01
Fondo negro #000000 aceptado físicamente; la reconstrucción manual de Art157 fue rechazada y no constituye referencia. Exportar exclusivamente el PMD seleccionado, conservar jerarquía, saltos, estilos de vista previa y numeración editorial. El laboratorio registra pmdSha256 y usa metadatos estructurales invisibles org.astroxmind.pmd.numbering sin marcador circular. Núcleo xmind-md-ts PR #5 fusionado en 0a9b5ec5e495a1da5f8539da6e59ff9823c359be tras CI #48972330356 verde en Linux, Windows y seguridad; 254/254 pruebas Linux en CI previo #48972075997. Workflow auxiliar eliminado. Pin actualizado en PR #214; integración, fidelidad estructural y publicación Pages pendientes de verificación. No atribuir aceptación física a la nueva exportación completa ni sustituir PMD por otra elaboración.


### 2026-12-12 — XM-NATIVE-STYLE-02 / XM-NATIVE-LITERAL-01: publicación
PR #214 fusionada en 9f5e8e27f72f842ca4aec3756332a9822ba549c6. CI PR #48972912934 y Wiki #48972912941 verdes; prueba real `Laboratory native ZIP preserves selected PMD identity, structural numbering, line breaks and styles` PASS. CI main #48973169480 verde, Wiki #48973317871 verde y Pages #48973317887 verde. El despliegue usa explícitamente el artefacto validado del mismo commit, incluye sem-lab/index.html y su JS FwPdh4Ry; Pages confirma URL https://pablogonzalezruiz.github.io/AstroXmind/. Laboratorio: https://pablogonzalezruiz.github.io/AstroXmind/sem-lab/. Pendiente aceptación física de la nueva exportación con el PMD exacto seleccionado; no confundir con aceptación previa del fondo negro. No se regeneran artículos ni se sustituye el PMD por otra elaboración.


### 2026-12-12 — XM-NATIVE-STYLE-03: publicación y aceptación pendiente
PR #215 fusionada en `d8ef2abb2e6720ee89c20ebe5b976a1d12f24f9c`. Causa: el escritor descriptivo imponía un perfil manuscrito, textura y cambios de título; la captura omitía las celdas numéricas independientes. El exportador del laboratorio conserva estilos efectivos y títulos tras el marcado descriptivo y captura las celdas numéricas identificadas. CI PR #48975109159 y Wiki #48975109089 PASS; prueba ZIP real PASS y Chromium real `default`, `contrast`, `color` 3/3 PASS (comparación de propiedades de color, relleno, familia, tamaño, peso y alineación con el archivo descargado; no equivale a renderizado XMind ni a comprobación exhaustiva de bordes). CI main #48975427367 PASS, Wiki #48975589636 PASS, Pages #48975589624 PASS. Artefacto validado ID 16617416210, SHA256 6e32c0589046953eb123694d287fbf88a3e107ed6f8a6cfe40509a5d42f2ea08; incluye `sem-lab/index.html` y `sem-lab.astro_astro_type_script_index_0_lang.a9g3tXMy.js`. Despliegue del commit exacto confirmado a las 12:43:33 UTC. URL https://pablogonzalezruiz.github.io/AstroXmind/sem-lab/. Fondo exterior negro #000000; CSS, paletas, pin y artículos intactos. Pendiente aceptación física Desktop y TCL con PMD seleccionado, especialmente contraste, bordes y apariencia real. No atribuir aceptación física a Chromium.


### 2026-12-12 — XM-NATIVE-STYLE-03: aceptación física XMind Color
Pablo registra 8/8 OK en artículo 157: fondo exterior negro, colores iguales al laboratorio, texto legible, descriptores sin texturas extrañas, tipografía y tamaño, numeración original, bordes y alineación, saltos de línea. Captura aportada en conversación: image(20261212-124807).webp, muestra cabecera, descriptor D, numeración estructural y editorial legibles, celdas azules y fondo negro. Aceptación del perfil XMind Color; dispositivo no especificado. No extrapolar aceptación física a Clásico, Alto contraste ni persistencia tras guardado/reapertura. Congelar comportamiento aceptado; ninguna modificación funcional. Pendiente comprobar esos extremos separadamente si procede.


## XM-BASELINE-01 — Referencia arquitectónica aceptada (2026-12-12)
La exportación del laboratorio semántico de PR #215, merge d8ef2abb2e6720ee89c20ebe5b976a1d12f24f9c, constituye la referencia oficial de comportamiento. Aceptación física Art157 XMind Color 8/8, registro 583a0144b11aae8634c58eee8ff0375d4f787b67; Chromium real default/contrast/color 3/3. El PMD seleccionado es la única fuente de contenido; conservar hash, texto, jerarquía, saltos, numeración original estructural invisible, numeración editorial y metadatos descriptivos. La apariencia efectiva seleccionada se traslada sin paletas inventadas, estilos impuestos ni texturas añadidas; únicamente el fondo exterior negro #000000. La semántica no puede sobrescribir título, tipografía, colores, bordes ni alineación. Esta regla prevalece sobre estilos descriptivos históricos incompatibles. Mantener compatibilidad de lectura de archivos antiguos y separar creación nueva de restauración no destructiva de archivos existentes. No alterar la versión aceptada hasta demostrar equivalencia.
Plan de convergencia: (1) inventariar rutas de creación/exportación/importación y contratos PMD en AstroXmind, xmind-md-ts y referencia Python xmind-md; (2) trasladar preservación de estilos/títulos al escritor descriptivo del núcleo TS con pruebas de regresión, mantener recursos y compatibilidad histórica; (3) consolidar API compartida de exportación nueva con identidad/hash y numeración estructural, sin introducir CSS o dependencias DOM en núcleo; Astro captura estilos efectivos y entrega datos neutrales; (4) migrar consumidores de forma incremental, incluyendo scripts/tt-native-create.mjs, que aún genera marcador original histórico, preservando IDs deterministas y restauración de archivos antiguos; (5) probar equivalencia ZIP, Chromium de tres perfiles, CI Linux/Windows y seguridad, y aceptar físicamente guardado/reapertura Desktop/Android antes de cambiar pin; (6) actualizar contratos, hojas de ruta y prompts PMD, sin regeneración masiva ni publicación de paquetes no autorizada. Mantener laboratorio publicado como referencia durante migración. No declarar equivalencia de motores hasta pruebas. No atribuir aceptación física a otros perfiles ni persistencia aún no probada.


## WORK-XM-CORE-02 — Punto de reanudación para Work (2026-12-12)

Autorización de Pablo: continuar autónomamente la unificación de los motores tomando como referencia obligatoria XM-BASELINE-01, exportación del laboratorio PR #215 aceptada físicamente en XMind Color 8/8. No repetir auditorías ni solicitar intervención para comprobaciones automatizables.

### Estado exacto de partida
- AstroXmind referencia funcional: d8ef2abb2e6720ee89c20ebe5b976a1d12f24f9c. Aceptación física registrada en 583a0144b11aae8634c58eee8ff0375d4f787b67. Chromium original default/contrast/color 3/3.
- xmind-md-ts XM-CORE-01 PR #6 fusionada en 4ad26d34ad237ff45d2bee3cb47a7b33b227ba3b.
- XM-CORE-02: xmind-md-ts PR #7, rama feature/xm-core-02, candidato 1214f7a3c46fff0a36c1ec5a61a02d7c93e3277c. CI 48978113600 Linux, Windows y seguridad PASS; 257/257 pruebas. API createNativeTreeTable implementada. Todavía no fusionada.
- Banco comparativo AstroXmind PR #216, rama test/xm-core-02-equivalence, head fbb8f92ad9e957627d8990c70c3fa93d50ae1d8b. CI 48978794631, job 150646395910, paso 12 de equivalencia Chromium en curso en última consulta; Wiki 48978794636 en curso. Verificar HEAD y resultados vigentes antes de operar.
- Banco compara escritor alimentado desde ZIP de referencia y recorrido independiente PMD → semanticLabRows → propiedades efectivas Chromium → API nueva, tres perfiles. Normaliza IDs generados, compara JSON, recursos, manifest, metadata, hash, títulos LF, jerarquía, numeraciones, estilos y bordes.
- Incidencias anteriores resueltas: Prettier, TS2322, apt Microsoft HTTP403, empaquetado ESM dynamic require process. Última corrección empaqueta únicamente lector y creador nativos, no todo core-api.
- Pin AstroXmind permanece 0a9b5ec5e495a1da5f8539da6e59ff9823c359be. Laboratorio y artículos intactos.

### Mandato de ejecución autónoma
1. Consultar resultados vigentes de ambas PR y logs completos de fallos pertinentes. No cerrar fases por mera compilación: exigir los seis resultados reales de equivalencia. Corregir fallos de prueba, infraestructura o escritor sin rebajar aserciones; registrar causa y revisión. Verificar CI de cada revisión funcional exacta. Si resulta práctico, usar terminal/cloud computer de Work para ejecutar pruebas localmente y reducir ciclos de CI.
2. Cuando equivalencia y CI estén verdes, registrar evidencias con commits y ejecuciones, retirar borrador y fusionar PR #7 con expected head. Verificar CI de main. Consolidar banco de pruebas PR #216 sin introducir cambios funcionales inadvertidos. No fusionar si faltan evidencias.
3. Continuar XM-CORE-03: preparar migración incremental de semantic-lab-xmind.mjs y tt-native-create.mjs a la API común; mantener adaptación de PMD y captura de estilos fuera del núcleo; ampliar pruebas de equivalencia con perfiles, jerarquías y numeraciones variadas. Mantener restauración tt05-bridge/workspace no destructiva, no sustituirla por creación. Revisar CLI y generadores consumidores. Python xmind-md es referencia histórica de solo lectura durante esta fase: documentar divergencias y estrategia de convergencia; no duplicar lógica ni atribuir capacidades inexistentes.
4. XM-CORE-04: verificar candidato integral en rama aislada, compatibilidad de lectura antigua, integridad literal, hash, IDs, recursos, LF, metadatos estructurales invisibles, editorial, descriptores y estilos. Mantener fondo exterior negro exclusivamente en creación AstroXmind. No imponer paletas ni temas. Proteger 8/8 físico aceptado.
5. Preparar XM-CORE-05: actualizar pin y publicación únicamente tras equivalencia demostrada y puertas de aceptación pertinentes. No regenerar artículos, no modificar PMD, no publicar paquetes ni cambiar reglas del laboratorio. No afirmar aceptación física de perfiles/dispositivos no probados.
6. Registrar punto de parada estable en docs/09-continuation.md y contratos/roadmap del núcleo, evidencias exactas y siguiente paso. Revisar trabajos concurrentes y automatización AstroXmind antes de modificar ramas. No fusionar ramas antiguas indiscriminadamente.
7. Puerta física independiente que requiere al usuario: guardado/reapertura Desktop y Android, copiar/pegar tabla entre XMind distintos y comprobar persistencia de extensiones org.astroxmind.pmd.numbering, recursos descriptivos, IDs, estilos y reversibilidad. No asumir transferencia de hash PMD de documento ni conservación de extensiones. Preparar instrucciones y archivos de prueba, no declarar PASS sin evidencia. Si es bloqueo real, completar antes todos los trabajos independientes y devolver un único bloque de aceptación.

Criterio de parada: alcanzar versión candidata unificada verificable y lista para aceptación física, o documentar un bloqueo real no resoluble con herramientas disponibles. No detenerse entre pasos por el mero hecho de terminar una respuesta o de lanzar una CI. No prometer ejecución en segundo plano desde un chat normal. Mantener CHAIN-01 como mecanismo de reanudación cuando sea necesario.

### WORK-XM-CORE-02: cierre certificado / XM-CORE-03
2026-12-12: xmind-md-ts PR #7 fusionada en 9a64de8a6661a51b64bad8c17099f8813a454f3e tras CI 48978113600 (257/257, Linux/Windows/seguridad PASS), equivalencia Chromium 48978794631 (6/6: default, contrast, color, ambos recorridos) y Wiki 48978794636 PASS. CI del merge aún no aparece en consulta. Pin productivo intacto. XM-CORE-03: adaptar laboratorio en rama aislada; TT05 histórico exige distinguir numeración integrada de estructural, conservar identidad determinista y restauración byte a byte; no reemplazar fixture histórico sin pruebas de compatibilidad. Persistencia física pendiente.
