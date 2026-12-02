# G0.2 · Auditoría xmind-md-ts — 02-12-2026

Auditoría estática de código, ramas y evidencias GitHub. El usuario considera TypeScript el futuro del desarrollo; se adopta como dirección preferente de diseño, sin autorizar por ello cambios de código, merge, migración o release. La decisión de responsabilidades se concreta en G0.6 tras G0.3. Fuentes: [G0.1 Python](2026-12-02-g0-1-python.md), [XM-PMD-01](../xmind-pmd-converter-requirements.md), [XM-ID-01](../xmind-copy-identity-contract.md), [XM-RISK-01](../xmind-research-limitations.md).

## 1. Bases y calidad comprobadas

Repositorio [xmind-md-ts](https://github.com/PabloGonzalezRuiz/xmind-md-ts), MIT en rama activa. Main 6aca81b59dbfcfc13034e7e1115c70f7691c5035 contiene documentación, schema y tipos; sin runtime. Rama activa [feature/aud-003-runtime-schema, ecf6c09](https://github.com/PabloGonzalezRuiz/xmind-md-ts/tree/ecf6c094d44b3a6b5d4ef9fe796b0a4f62fba522) contiene código, pruebas y workflows. Ramas auxiliares observadas: feature/phase-3-project-scaffold (43a0060), phase-4-markdown-parser (d31892b), phase-5-semantic-validation (954216e), phase-6-style-engine (0053010). No se inspeccionó exhaustivamente su contenido ni divergencia. Sin PR abiertos en consulta.

| Workflow del SHA activo | Resultado | Evidencia |
|---|---|---|
| CI | FAILURE Ubuntu/Windows, paso Lint; auditoría de dependencias success | [43584479145](https://github.com/PabloGonzalezRuiz/xmind-md-ts/actions/runs/43584479145) |
| Distribución | FAILURE, verificación completa | [43584479156](https://github.com/PabloGonzalezRuiz/xmind-md-ts/actions/runs/43584479156) |
| Preflight | FAILURE, verificación completa | [43584479200](https://github.com/PabloGonzalezRuiz/xmind-md-ts/actions/runs/43584479200) |
| SDK probe | SUCCESS Ubuntu/Windows | [43584479157](https://github.com/PabloGonzalezRuiz/xmind-md-ts/actions/runs/43584479157) |

Causa probable de lint: se inspeccionaron scripts/probe-xmind-generator.js y eslint.config.js; el script usa process (3 referencias), Buffer y console sin imports explícitos ni configuración global Node para JS. La continuidad del 14-11 documenta exactamente esos cinco no-undef en el SHA anterior 7a19517. En HEAD se verificó el fallo del paso Lint, no el log completo; confirmar mensajes exactos antes del parche. No concluir que las pruebas del HEAD pasen o fallen: el pipeline se detiene antes. Las cifras históricas 124/129 tests no son conteos reejecutados. DP-001–006 corregidos según auditoría histórica, no revalidados en HEAD. No publicar. Versión package 0.1.0, private:true, Node >=24, TypeScript 6.0.3, ESM, lockfile v3 (302 entradas, no equivale a 302 dependencias runtime).

## 2. Componentes reutilizables

- spec/ir-v1.schema.json (Draft 2020-12), tipos generados y control de sincronización.
- src/markdown/parser.ts: unified/remark, front matter YAML, Markdown GFM, directivas xmind, diagnósticos; IDs explícitos o generados por ruta estructural. No parser PMD 1.0 de Python ni estructura Matrix.
- src/validation/schema-validator.ts: AJV2020 strict, coerceTypes/removeAdditional/useDefaults false. Excelente base para validar modelo neutral sin mutar; no es validador del JSON nativo.
- src/validation/semantic-validator.ts y complete-validator.ts: referencias, IDs, grupos, assets y diagnósticos. Validación léxica de rutas no sustituye seguridad del lector ZIP ni resolución real de symlinks.
- src/styles/style-engine.ts y catalog.ts: cascada por propiedad, system/map/styleSet/role/namedStyle/override/topic/inline, herencia de sets, procedencia por propiedad, null restablece defaults, arrays se reemplazan. 24 casos it observados en test/style-engine.test.ts; no pruebas ejecutadas aquí. Reusar para autoría neutral, no materializar estilo nativo durante transporte.
- src/adapters/json: serialización IR. src/adapters/svg: layout y render de nodos, relaciones, límites y resúmenes; escape XML y comprobaciones de hipervínculo/color. No renderer Matrix ni prueba de seguridad/fidelidad completa.
- src/cli/main.ts: parse, validate, export; markdown/json como entrada; JSON/XMind/SVG salida; stdin/stdout y códigos de salida. No XMind como entrada ni modo PMD específico.
- src/index.ts exporta funciones internas; package.json exports:{} y alcance CLI-only explícito. Para integrarlo como biblioteca, hay que diseñar exports públicos, tipos y pruebas de consumo. No importar dist interno como contrato estable.

## 3. Modelo IR y brechas

IR TS 1.0.0: irVersion, document, sheet (única), assets array, styleSets array, extensions namespaced. Topic id,title,role,children,content,notes,labels,markers,hyperlink,style,sourcePosition,extensions. Sheet rootTopic, relationships, boundaries, summaries, settings. No kind nativo, no estructura compuesta tipada ni múltiples hojas. Summary/Boundary topicIds; Relationship sourceTopicId/targetTopicId. Schema cerrado en objetos normalizados. Comparación Python: snake_case y otras formas, IR 1.1 en rama arquitectura, TopicStructure tree_table, catálogo y PMD 1.0. No asumir interoperabilidad por compartir el nombre IR 1.0. No copiar JSON entre implementaciones sin mapeo y pruebas. IDs implícitos TS dependientes de ruta estructural no sirven como identidad permanente al reordenar; preservar IDs explícitos/nativos y reconciliar según XM-ID-01.

## 4. Adaptador XMind actual: límites comprobados en código

Usa xmind@2.2.33 vía createRequire y APIs Workbook/Topic/Marker/Zipper. Genera un libro nuevo de una hoja, crea IDs SDK y mapa local IR→SDK; no importa ni conserva IDs existentes. Jerarquía, notas, marcadores de catálogo SDK, enlaces de hijos, etiquetas colapsadas en cadena. Omite etiquetas/hipervínculo de raíz con warning. Aplana contenido enriquecido a nota. Summary usa primer y último ID, mismo padre, distintos extremos; revisar contigüidad y pertenencia exacta antes de usar para edición protegida. Rechaza relaciones, boundaries, estilos y assets como errores en modo strict; compatible permite pérdidas. Strict no bloquea todas las pérdidas, pues warnings de aplanamiento/etiquetas/raíz siguen permitidos. No exporta Matrix, recursos gráficos propios ni campos opacos. Tres casos it en test/xmind-adapter.test.ts: export básico, rechazo strict, compatible con diagnóstico. No usar para round-trip fiel. El SVG tampoco es sustituto de códec nativo.

## 5. Seguridad, SDK y empaquetado

Lockfile confirma xmind 2.2.33 → uuid 3.4.0, jszip 3.10.1 transitiva; minimatch 10.2.6 dev. Auditoría histórica PROD-SEC-001 moderada y DEV-SEC-001 abierta; no se ejecutó npm audit nuevo ni se descargaron dependencias. El job security audit success no prueba ausencia de vulnerabilidades. No aplicar npm audit fix ni overrides mayores a ciegas.

Estudio previo xmind-generator 1.0.1: prototipo aislado usa jszip 3.10.1 explícito por defecto upstream de dependencia runtime; pruebas históricas de ZIP, jerarquía, etiquetas array, Summary y Relationship pasaron con workaround, no Desktop ni fidelidad de Matrix/estilos/IDs. No sustituir automáticamente el SDK. Para fidelidad, preferencia técnica provisional: códec propio sobre ZIP/JSON con biblioteca ZIP revisada y dependencia directa, preservar entradas y bytes, no reconstruir siempre desde IR. SDK/generador opcionales para creación nueva si aportan valor, tras validación de seguridad. La investigación nativa justifica esta hipótesis, no certifica el escritor propio.

## 6. Cobertura CV preliminar

| CV | Estado TS |
|---|---|
| 01–03 | SDK genera ZIP; sin lector de producción, varias hojas ni preservación de entradas |
| 04–05 | AJV sin coerción, árbol neutral; no transporte nativo ni categorías de hijos |
| 06–07 | Validación IDs, mapa SDK y notas; IDs nuevos, pérdida de estructura/etiquetas |
| 08 | Relaciones en IR y SVG, no exportadas a XMind |
| 09 | Summary parcial por SDK, Boundary solo IR/SVG; no preservación de descriptor/nodo nativo |
| 10–11 | Marcadores catálogo SDK; assets modelados, no incrustados |
| 12 | Motor de estilos avanzado, no mapeo XMind; herencia nativa pendiente |
| 13–14 | Matrix inexistente; tablas Markdown no equivalentes |
| 15–16 | Extensiones IR y schema; sin preservación opaca; PMD Python no portado |
| 17–18 | Validación estructural y semántica; sin transacciones ni import idempotente |
| 19–20 | Sin diff/reconciliación; smoke Desktop histórico AUD-009, versión/SO no registrados |
| 21–23 | SVG existente; visor web, edición y catálogo no implementados en TS |
| 24–25 | Cascada y roles; reglas de marcadores y procedimientos pendientes |
| 26–28 | Validaciones de entrada/URI y diagnósticos; lector ZIP seguro, compatibilidad y auditoría actual pendientes |

## 7. Arquitectura objetivo propuesta para G0.6

TypeScript como motor preferente; Python como referencia, corpus de conformidad, migración y comparación (no mantener dos motores completos salvo necesidad). Núcleo puro sin node:fs/path/module, contratos y diagnósticos; adaptador ZIP byte-oriented (Uint8Array), lectura y escritura seguras, entradas opacas y hash; adaptadores Node y navegador separados. API pública versionada y CLI como consumidor. AstroXmind consume proyecciones y operaciones tipadas sin duplicar parsers ni modificar datos nativos directamente. Parser actual, schema y semantic-validator tienen imports node:path/node:module: requieren desacoplamiento para navegador; no afirmar compatibilidad web actual. AstroXmind package/runtime se verificará en G0.3, incluido requisito Node 24 del TS. Definir contrato PMD común contrastando IR 1.1 Python, TS y sintaxis real wiki; mantener IR neutral separado de native workbook y mapping de identidad. Elegir nombre/versionado final tras G0.3–G0.6.

## 8. Plan de recuperación propuesto (no ejecutado)

TS-REC-01 confirmar logs y corregir solo imports Node del probe (process, Buffer, console) o configuración acotada; ejecutar verify, CI Ubuntu/Windows, distribución, preflight. No desactivar lint global.
TS-REC-02 auditar dependencias actuales y licencias; decidir backend nativo vs SDK, pruebas de seguridad. Mantener publicación NO-GO.
TS-REC-03 inventariar API pública y desacoplar núcleo/Node/navegador; contrato versionado y prueba consumidor AstroXmind.
TS-REC-04 comparar y migrar PMD/IR usando fixtures compartidos Python/TS; no romper compatibilidad IR 1.0.
TS-REC-05 MATRIX-01: modelo nativo preservado + proyección, columnas labels/leading-column, varias hojas en transporte, campos opacos, fixtures sintéticos, round-trip y diagnóstico. Seguir puertas G1–G5.
Orden final tras G0.3/4/5/6. No merge ni release sin autorización y verificación. G0.2 cerrada en alcance estático; ninguna corrección funcional ejecutada.

## Fuentes
Código fijado al [SHA ecf6c09](https://github.com/PabloGonzalezRuiz/xmind-md-ts/tree/ecf6c094d44b3a6b5d4ef9fe796b0a4f62fba522): package.json, package-lock.json, spec/ir-v1.schema.json, src/index.ts, src/cli/main.ts, src/markdown/parser.ts, src/validation/{schema-validator,semantic-validator}.ts, src/styles/style-engine.ts, src/adapters/{xmind/xmind-adapter,svg/svg-adapter}.ts, scripts/probe-xmind-generator.js, eslint.config.js, tests indicados. Documentación histórica: docs/project-audit-and-continuation.md, docs/aud-010-xmind-sdk-replacement-study-2026-11-12.md, docs/security-dependency-audit-2026-11-12.md. No se repitió build/test, npm audit, Desktop, ni se consultó log completo. G0.3 siguiente.
