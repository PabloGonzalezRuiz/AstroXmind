# PMD compacto TreeTable — contrato de implementación
2026-12-10. Baseline Astro f810688964d387abb587821a528394cae900edf7; núcleo da322a39c85a583df1020c8d2f07d68e88767965. Auditoría estática; no cambia el comportamiento.
## Autoría y sintaxis
Una lista Markdown raíz no vacía, ordenada o desordenada según catálogo, sublistas para hijos. Perfil de generación: guion y dos espacios por nivel, un nodo por línea física, sin componente MDX ni front matter en respuesta; el consumidor envuelve en TreeTable. Anotación final de texto plano [clave=valor; otra=valor]; separadores ; o ,; espacio antes de anotación, excepción de transporte id=ref-xm-... sin espacio. Solo se interpreta como metadata si contiene asignación reservada conocida; una anotación reconocida rechaza claves desconocidas, repetidas, mal formadas o sin cierre; texto entre corchetes no reconocido puede permanecer literal. No asumir rechazo universal de cualquier corchete. Valores no contienen espacios. Etiqueta no vacía. El render procesa Markdown a HTML y admite etiquetas inline seguras (b,strong,i,em,code,kbd,samp,sub,sup,del,ins,span,br y enlaces de protocolos/rutas permitidos); la generación legislativa limita HTML a br. treeBreakMarkdown traduce br no escapado en línea de lista con guion a salto duro Markdown, conserva sangría; no habilita HTML arbitrario. La validación generativa es más estrecha que la capacidad de render.
## Propiedades de nodo (catálogo y resolución real)
| Clave | Valores/defecto | Herencia y restricción |
|---|---|---|
| numbering | none (defecto), arabic, roman-upper, roman-lower, alpha-upper, alpha-lower | padre; none corta rama |
| tiered | true/false, false | padre; requiere numeración activa para declaración explícita; visible en modo path |
| numberingOrigin | editorial/original, editorial | local; no inferir por texto |
| start | entero 1..9007199254740991, ausente | local; reinicia contador entre hermanos; requiere numeración activa |
| collapsible | true/false, false | padre/componente; solo efectivo con hijos plegables |
| folded | true/false, false | padre/componente; efectivo si plegable |
| class | token CSS o none, ausente | explícito > nivel > padre; none reinicia |
| id | ^ref-[a-z][a-z0-9-]*$, ausente | local; único; no confundir key de preorden con identidad |
| role | content/descriptor/heading, content | local |
| readable | auto/true/false, auto | local; auto excluye descriptor |
| foldMode | auto/branch/numbered, auto | padre/componente; auto study numbered, classic branch |
Romana limitada a 3999; letras A..Z, AA..; formato arábigo. Los contadores se resuelven por grupo de hermanos. Catálogo declara equals arabic en condiciones start/tiered, motor comprueba numeración activa; discrepancia documentada: la prueba existente `TT05 editorial counters: roman, alphabetic, mixed paths and reading isolation` exige start=4 y tiered=true en romano, start=26 en alfabético, verifica IV.z., IV.aa. y límite 3999. Prevalece comportamiento del motor para el contrato descriptivo; corregir catálogo normativo aparte tras evaluar consumidores. No cambiar comportamiento en PMD-AI-02B.
## Propiedades de componente
numbering=none/siblings/path (none) controla presentación, no activa contador; numberingLayout=inline/separate (study separate, classic inline); profile=classic/study (classic); collapsible y folded boolean false; levelClasses mapa nivel:Clase, separadores ; o , y niveles enteros únicos; descriptorCase=auto/original/uppercase, enumerationCase=auto/original/capitalize, floating=auto/true/false; foldMode=auto/branch/numbered. Study auto activa mayúsculas de descriptor, capitalización visual y flotación; no modifica literal. La geometría rowspan/colspan se deriva del árbol, no se escribe manualmente.
## Numeración y lectura
Original literal marcado: prefijo de número (incluidas variantes reconocidas por regex), se separa de la etiqueta visual sin perder lectura; número solo con hijos admite formatos definidos en el modelo; prefijo ambiguo se conserva y diagnostica. Original automático requiere formato explícito distinto de none sin prefijo literal; doble prefijo/conflicto y start/tiered sin contador activo se rechazan. Editorial automática no se lee. Plegado numbered opera sobre hijos con casilla de numeración dedicada, independientemente de procedencia, y conserva no enumerados. El perfil semántico legis exige cabecera hermana legible y descriptor único hijo no legible, numeración original literal como padre, descriptores editoriales no legibles, preservación de texto/orden/puntuación y saltos naturales. Son reglas de transformación, no requisitos universales del parser. renderLab reconstruye mediante treeReadingSegments, excluye cabecera editorial Artículo N y normaliza espacios; inspectProposal añade forma, cabecera y numeración original; admite cabecera histórica no legible, por lo que conformidad generativa estricta requiere capa adicional con pruebas.
## Puente/editor TT05
scripts/tt05-bridge.mjs projectTreeTableForAstro usa exportNativeTreeTablePmd, envuelve lista en TreeTable study/path/collapsible y adapta contador arábigo nativo original verificado a contador explícito. restoreTreeTableFromAstro verifica una tabla, imports, propiedades, cantidad, id ref-xm, padre/nivel, atributos explícitos; solo título plano (br se convierte a LF) y origen original editables. Rechaza cambios de topología, atributos no soportados y títulos ricos. src/lib/tt05-workspace.mjs importa y exporta localmente usando el puente; no promete creación XMind arbitraria desde una lista nueva.
## Evidencia
Código: examples/astro-component-lab/src/components/tree-table-model.ts (3fe1d1a397e6cdadee114918299ff7daf6fb99c3), ../catalog/components.json; src/lib/tree-break-markdown.mjs, semantic-lab.mjs, semantic-batch-review.mjs, tt05-workspace.mjs, scripts/tt05-bridge.mjs, scripts/prepare-tt05-core.mjs. Tests/component-catalog.test.mjs: dependencias, clases, lectura, romanos/alfabéticos, contadores mixtos, plegado, referencia ligada, cabecera; tests/tt05-bridge.test.mjs: edición y LF; tests/tt05-workspace.test.mjs: bundle real, import/export, recursos e identidad; tests/semantic-agent.test.mjs y semantic-lab.test.mjs. Inspección de fuentes y nombres de casos, no nueva ejecución. No abrir PMD histórico Art159.
## Sincronización
Motor: contrato documental y transporte en xmind-md-ts docs/pmd-implemented-contract.md, PR #2 contra fix/tt-wrap-01-pinned. Astro posee el perfil compacto y su catálogo. No duplicar reglas: manifiesto versionado fija código y referencia documental; cambios de pin/catálogo/render/puente obligan a revisar contrato y pruebas cruzadas. Guardia automática local por blobs Git y pin mediante scripts/pmd-contract-check.mjs; integración en npm run check. Verificar CI antes de declarar operativa. Próxima fase: proyección IA sin datos esperados. No mover pin ni fusionar 640 commits históricos. El contrato anterior docs/43-tree-table-consolidacion.md se conserva como historial; las decisiones vigentes se cotejan con código. El pipeline convergente está descrito en contrato del núcleo; queda pendiente inventario exhaustivo de consumidores y equivalencia de perfiles.

## Editor MDX
src/lib/wiki-editor-mdx.mjs splitEditorMdx reconoce componentes conocidos y aliases, separa front matter/imports y cercas; no ejecuta JS/MDX editado. treeProperties admite únicamente propiedades de catálogo conocidas, sin repetición, con valores entre comillas. Un bloque sin cierre se marca unclosed. El editor utiliza el mismo buildTreeTableRows y renderTreeTableHtml; no es otro lenguaje. El contrato de salida IA permanece lista compacta, no JSX ejecutable.


## PMD-AI-02D — matriz normativa compacta

El perfil compacto no utiliza front matter, directivas :::pmd ni style_overrides del perfil documental. La generación legislativa emite una lista, no MDX ejecutable. La conformidad se evalúa separadamente de la capacidad de importación nativa.

| ID | Regla | Verificador / evidencia | Ejemplo o condición |
|---|---|---|---|
| C01 | Anotación final reservada, claves únicas | tree-table-model.ts; component-catalog.test.mjs | numbering=arabic; start=2 |
| C02 | Contadores activos, herencia y corte | mismo; node numbering dependencies | numbering=none corta contador heredado |
| C03 | Formatos romanos y alfabéticos | TT05 editorial counters | IV.z., IV.aa.; romano máximo 3999 |
| C04 | Origen original y editorial independiente | TT-03.7 original labels | original conserva literal, editorial no se lee |
| C05 | Descriptores y lectura local | TT-03.1; treeReadingSegments | role=descriptor, readable=auto |
| C06 | Casillas dedicadas y plegado selectivo | TT-03.2, TT-03.4, TT05 mixed selective folding | no plegar indiscriminadamente hijos sin número |
| C07 | Cabecera y contenido legislativo | semantic-batch-review.mjs inspectProposal | cabecera editorial separada del literal; compatibilidad histórica no equivale a conformidad estricta |
| C08 | Transporte vinculado, identidad y edición limitada | scripts/tt05-bridge.mjs; tests/tt05-bridge.test.mjs | ref-xm, título plano y marcador original; no alterar topología |
| C09 | Saltos dentro de nodo | src/lib/tree-break-markdown.mjs | br como salto visual; sin introducir palabras |
| C10 | Estilo visual sin cambiar lectura | TT-03.3 study presentation | mayúsculas de descriptor y capitalización visual |

Ejemplo sintético compacto (pendiente fixture independiente):

```markdown
- Documento [role=heading]
- Apartado [numbering=arabic; numberingOrigin=editorial]
  - DESCRIPCIÓN [role=descriptor; numbering=none]
  - Texto de ejemplo. [numbering=none]
```

Variantes negativas derivadas de reglas del parser: repetir numbering dentro de una anotación reconocida; start=0 en contador compacto; id no conforme; repetir un ID; añadir clave desconocida a una anotación reconocida. No equiparar estas reglas con las de listas Markdown documentales (start=0 permitido allí). No declarar que el ejemplo sintético ha sido ejecutado. Para generación legislativa se aplica además el reglamento semántico vigente, que preserva literal, orden y puntuación; no deducirlo de este ejemplo genérico.

Contrato documental coordinado: xmind-md-ts commit 5102a7ecd396cf9937408a8497c6f39b2e4fb190, docs/pmd-implemented-contract.md. Baseline de comportamiento permanece da322a39.
