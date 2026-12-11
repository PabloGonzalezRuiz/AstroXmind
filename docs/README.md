## MET-01 — Metodología permanente de desarrollo (2026-12-11)

Consultar y aplicar [Ingeniería experimental verificable](met-01-ingenieria-experimental.md). Contrato transversal: medir antes de optimizar, separar generación y evaluación, diagnosticar causas, conservar regresiones y verificar generalización antes de escalar. Complementa SEM-BLIND-01, CHAIN-01, DEV-COST y los contratos vigentes; no cambia prioridades, permisos, aprobaciones ni la política OBS diagnóstica.

# Documentación de AstroXmind

## Corte vigente TT-05 · 06-12-2026

**TT-05 · Plegado por celda — ACEPTADO (06-12-2026).** Pablo confirma en la wiki publicada el anclaje y los cinco grupos: originales (3), editoriales (4), mixto (4), largo (20), sin numeración (0); quedan visibles las observaciones sin número y no hay botón en el grupo sin números. Replegado estable. Base funcional `a323e79c8ffcff824cb229ad1f72979b4853a836`: [CI #700](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182695), [Build #733](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182693), [Pages #550](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182717) correctos; 333/333, cero fallos. [Banco publicado](https://pablogonzalezruiz.github.io/AstroXmind/componentes/tree-table/#tt05-banco-plegado). La prueba móvil espera la alerta real de solapamiento con límite de 2 s, sin eliminar la aserción.

**Contrato vigente:** en `foldMode=numbered` se pliega todo hijo con celda propia de numeración, sin importar procedencia ni formato; los hijos sin celda quedan visibles. No modificar plegado explícito de rama ni perfil clásico. La procedencia solo determina estilo y lectura: original negro negrita sobre transparente y legible; editorial blanco sobre negro y no legible. **TT-05 general sigue abierto:** siguiente, normalizar entrada/salida XMind: aceptar contadores automáticos nativos de entrada y materializar sus valores, formato y jerarquía; exportar ambas procedencias como celdas físicas editables, sin numeración automática de salida ni metadatos adicionales de procedencia; recuperar tipo por estilo en reimportación. Comprobar formatos alternativos y archivo guardado en Desktop, identidad, texto, estilos, recursos y jerarquía. No certificar esta normalización hasta pruebas reales; no repetir la aceptación de plegado. TT-06 lectura real después del cierre y autorización; OBS-GATE transversal, telemetría remota aplazada.

Los apartados anteriores se conservan como historial cuando discrepan de este corte.


## Punto de entrada vigente · 06-12-2026

[OBS-01 — Observabilidad transversal](45-observabilidad.md) es la prioridad inmediata, con TT-05 UI validada funcionalmente y ampliaciones nativas pendientes. Revisar [continuidad](09-continuation.md) y [hoja de ruta](03-roadmap.md) antes de avanzar.

## Punto de entrada vigente · 05-12-2026

[Auditoría consolidada](audits/2026-12-05-state-handoff.md) · [Hoja de ruta](03-roadmap.md) · [Estado](04-project-status.md) · [Tareas](05-task-register.md) · [Incidencias](06-issues-and-risks.md) · [Pruebas](07-test-and-audit.md) · [Decisiones](08-decisions.md) · [Continuidad](09-continuation.md). El corte actualizado en continuidad prevalece sobre el histórico. TT-03.8/04 en aceptación; TT-05 después, previa autorización.

## Dirección vigente · TS-CORE · 02-12-2026

El usuario establece ocho fases en este orden: TS-CORE-01 conocimiento XMind, 02 reparación CI TypeScript, 03 inventario reutilizable AstroXmind, 04 parser PMD Python, 05 separación CLI/núcleo, 06 códec nativo, 07 conformidad, 08 integración progresiva. [Hoja de ruta canónica](https://github.com/PabloGonzalezRuiz/xmind-md-ts/blob/73d445fbb9cf59698065ff3105b654c6ad933d2f/docs/ts-core-roadmap.md) y [laboratorio transferido](https://github.com/PabloGonzalezRuiz/xmind-md-ts/tree/73d445fbb9cf59698065ff3105b654c6ad933d2f/docs/research/xmind). Siete documentos copiados con igualdad de contenido y blob SHA verificada. TypeScript motor preferente; Python referencia; AstroXmind consumidor. G0.1–G0.3 conservados; G0.4–G0.7 se integran en TS-CORE-03/06, sin darlos por cerrados. Siguiente TS-CORE-02 tras sincronización documental. Mantener TreeTable, editores, navegación, identidades, catálogo y persistencia; programa aceptado solo lectura; TEM-RAW-01 aplazado. Este orden prevalece sobre prioridades históricas incompatibles. No modificar código ni datos privados en TS-CORE-01.


## Cierre de jornada 01-12-2026 · Reanudar 02-12-2026

[Auditoría de estado y plan de mañana](audits/2026-12-01-end-of-day.md). Base auditada `a0a1942`: CI, Wiki Build y Pages completados con éxito según Actions; no se repitió compilación local ni aceptación visual. H-XMIND-01 cerrado documentalmente; Matrix y conversor pendientes de implementación. Primera tarea mañana: G0, inventariar código, ramas, versiones, pruebas y contratos de xmind-md, xmind-md-ts y AstroXmind; definir responsabilidades y plan de reutilización antes de MATRIX-01. No iniciar importaciones privadas ni reactivar TEM-RAW-01. Revisar estado de Actions del nuevo HEAD al reanudar. Las prioridades inferiores son históricas cuando discrepan.


## Continuidad vigente · 01-12-2026 · XM-COPY-01

Investigación nativa básica documentada; auditoría final 3.2.1–3.2.7 completada. [Hito H-XMIND-01](audits/2026-12-01-h-xmind-01.md): cierre documental de la investigación básica; siguiente G0 antes de implementar MATRIX-01. Consultar [laboratorio](xmind-native-research.md), [catálogo JSON](xmind-json-property-catalog.md), [identidad](xmind-copy-identity-contract.md), [requisitos](xmind-pmd-converter-requirements.md) y [riesgos](xmind-research-limitations.md). Son contratos propuestos y evidencia empírica, no implementación certificada.

Orden vigente: cerrar auditoría documental, G0 (contrastar PMD y repositorios conversores, inventario de empaquetado y seguridad), MATRIX-01/G1 (códec y fixtures sintéticos), MATRIX-02/G2 (renderizador y aceptación visual), MATRIX-03/G3 (round-trip y guardado Desktop), G4 (ampliación a documento completo según alcance), G5 (motor de reglas/procedimientos e integración controlada). Primer caso visual: 92.Reglas de formato. Mantener TreeTable sin regresiones. No escribir catálogo aceptado ni publicar originales privados. TEM-RAW-01 queda aplazado, no eliminado. Este orden prevalece sobre todas las prioridades históricas inferiores; conservar su evidencia. No declarar CI, Pages, build o reversibilidad comprobados por cambios documentales.


**Investigación técnica reutilizable:** [Laboratorio de interoperabilidad XMind](xmind-native-research.md) — experimentos, resultados, reproducción y pruebas pendientes.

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


**Normativa editorial TEM-01:** consultar y mantener [Criterios de transformación editorial](40-criterios-transformacion-editorial.md) antes de segmentar o estructurar textos para la wiki. Registro de reglas acordadas; no implica crear un laboratorio ni una interfaz.

## Auditoría vigente · H-ASTRO-01 · 30-11-2026

Base funcional integrada: [ad2d846](https://github.com/PabloGonzalezRuiz/AstroXmind/commit/ad2d8461d1b48b9cfa11b59da24ea08d2b6c0398), PR #67; base documental previa a esta auditoría: cebf41c. [Informe y hoja de ruta canónica](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/main/docs/audits/2026-11-30-h-astro-01.md). Los estados, cifras y prioridades fechados inferiores son históricos cuando discrepan de esta sección.

NAV-01–08 publicados según registros; CTX-01–05 y ED-01–04C integrados, ED-05 con aceptación editorial registrada y simulación sintética; CALL-05 programa TAI 2025 LIBRE aceptado (202 nodos editoriales + raíz técnica, 192 IDs oficiales, 37 fragmentos según continuidad), revisión documental/CPS pendiente. Catálogo con plantilla v6, vista plana y plegable; falta aceptación privada integrada. Aurora H-AURORA-01 cerrada por aceptación del usuario, mantenimiento únicamente; #63 restaura lector, #64 selección en dos pasos, #65 corrige arranque de bucle, #67 test con citas. No certificar validaciones móviles ni integración IA externa. No extraer componentes todavía.

Orden vigente: (0) QA-BASE: confirmar CI/Build/Pages del SHA, ejecutar check/build y diagnosticar reconstrucciones; (1) IDX-01/UX-CONTEXTO-01: aceptación privada de catálogo y operaciones reversibles; (2) CALL-05 restante: fuentes/CPS; (3) TEM-01/02: corpus y conversión trazable; (4) PISTAS-01 y EXAM-01; (5) LINK-01; (6) TEST-01, evaluar reutilización de test Aurora sin modificarlo; (7) COVER-01, aceptación integral TAI 2025; (8) PROG-03, segunda convocatoria; (9) backlog autorizado, incluida evaluación de Eco/tarjetas; (10) DIST-01/02 al final. REUSE-01 transversal. No importar datos ni avanzar sin puertas de aceptación.

Evidencia de esta auditoría: historial de commits, documentación de continuidad, package.json y búsqueda de incidencias/PR abiertos (sin resultados). Consultas de estados y ejecuciones para ad2d846 no devolvieron resultados; no equivale a CI verde ni fallo. No se ejecutó build, no se comprobó Pages ni almacén privado en esta sesión. No modificar código ni datos privados en el cierre documental.

## H-AURORA-01 · Cierre de fase (30-11-2026)

Fase Aurora aceptada por el usuario y congelada funcionalmente. Base de código: [`ad2d846`](https://github.com/PabloGonzalezRuiz/AstroXmind/commit/ad2d8461d1b48b9cfa11b59da24ea08d2b6c0398), PR #67. No introducir nuevas funcionalidades ni refactorizar Aurora en este cierre. [Acta y criterios de reutilización](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/main/docs/audits/2026-11-30-hito-aurora.md). La hoja de ruta general de AstroXmind conserva sus prioridades; la extracción de componentes Aurora queda aplazada hasta autorización expresa.

**ED-03 v2:** [nuevo laboratorio de paneles blancos y tipos explícitos](37-ed03-v2.md). ED-04 sigue pendiente.

**ED-03 (25-11-2026):** prototipo independiente de tres paneles preparado para publicar, con datos exclusivamente ficticios; correcciones NUM y ORD, asignación explícita de IDs, vista reactiva, exportación local y reordenación. 168 pruebas principales locales correctas. Pablo autoriza integración del PR #12 y publicación tras CI. No se guarda en el expediente ni se modifica el almacén privado. ED-04 (persistencia, plantilla, correspondencias y guardado real) y ED-05 (aceptación) pendientes. [Prototipo](36-ed03-prototipo.md).

**Cierre de auditoría H-EDITOR-01 (24-11-2026; reanudar 25-11):** producción main `58a2b56` operativa, CI/Build/Pages correctos (144 pruebas principales de la última entrega). Rama `feature/ed-01-editor-contract`, base funcional auditada `fe583def05d6581d169cfb66f054552803d18589`, [PR #12 en borrador](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/12), CI y Build correctos; 20 pruebas específicas reproducidas localmente. ED-01/02/02B implementados en rama, no publicados. **Siguiente ED-03, previa autorización de Pablo:** editor independiente de tres paneles; incorporar regresiones para nivel sin segmento de numeración (colisión con padre) y reordenación a posición ocupada (ajuste atómico de hermanos). Conservar IDs, evidencia, historial y separación entrada/ocurrencia/concepto. ED-04 persistencia y plantilla, ED-05 aceptación; CALL-05 y PROG-03 después. Expediente TAI 2025 LIBRE sigue REVISION, borrador 192 nodos/37 fragmentos, MD y YAML coherentes; PDF/CPS intactos. No aceptar ni importar corpus o preguntas. Los estados anteriores son históricos. [Auditoría de cierre](audits/2026-11-24-h-editor-01.md).

**PROG-02 (24-11-2026):** generación local YAML/MD reversible implementada y probada con la fuente oficial de TAI 2025 (33 temas, 192 nodos, 37 fragmentos, páginas PDF 45–47; cotejo independiente de 5.387 caracteres no blancos correcto). 141 pruebas principales locales, check/build correctos. El candidato no está aceptado ni guardado en el expediente; permanece REVISION. [Contrato y resultados](34-generacion-programa.md). Siguiente CALL-05: revisión guiada, fidelidad de F02/F03 y reprocesamiento no destructivo que preserve CPS; después PROG-03, temario y preguntas bloqueados hasta aceptación.

**Reanudación H-TEM-01 · PROG-01 (24-11-2026):** contrato YAML v1, esquema, validador y fixtures sintéticos implementados; 10 pruebas nuevas correctas, check/build local correctos (133 pruebas principales). [Contrato PROG-01](33-programa-oficial.md). Siguiente PROG-02: generación reversible YAML/Markdown con verificación literal y de cobertura; después CALL-05 y PROG-03. Expediente privado intacto; sin importación ni acceso nuevo. La aceptación del diseño y el flujo real sigue pendiente.

**Hito de continuidad H-TEM-01 (23-11-2026; reanudar 24-11):** base funcional `0758632`, CI/Build/Pages correctos y 123 pruebas principales locales; dos integraciones adicionales de reconstrucción fallan en el entorno temporal, pendiente diagnóstico. El expediente 2025 libre sigue en REVISION, con año/modalidad explícitos y CPS separado. Próximo trabajo PROG-01: definir esquema canónico del programa desglosado (YAML), conceptos permanentes, ocurrencias versionadas y asociaciones múltiples; Markdown anidado como vista editable. Después PROG-02, CALL-05 y PROG-03; no reiniciar ni importar datos hasta validar. Las prioridades anteriores son históricas. [Auditoría y criterios de aceptación](audits/2026-11-23-hito-temario.md).

Índice de mantenimiento contrastado con base funcional main `da19c5ba05c5ab2fd12353c3f86e22c49fedd78e` el 19-11-2026. Este directorio está en GitHub, pero no se convierte en páginas de la wiki. Las páginas de usuario viven en src/content/docs.

**Prioridad vigente (23-11-2026):** flujo privado de gestión documental. Primero validar autenticación y autorización para habilitar el menú privado; después alta de convocatoria por nombre, alta de edición por año y asistente secuencial de la edición 2025. Primer hito: recepción de PDF oficial, carpeta propia, extracción y validación de metadatos, nombre canónico sin modificar el original y enlace de acceso protegido. Detenerse tras F00 para aceptación. F01–F05 y temario quedan bloqueados; no publicar documentación privada ni credenciales. La especificación detallada y el prompt de conversión se conservan en los documentos maestros privados de continuidad.

La [propuesta de editor contextual](28-contextual-component-editor.md) detalla una prioridad anterior de la [hoja de ruta](03-roadmap.md). El [editor vigente](27-editor-github-pages-pat.md) ya permite edición y guardado GitHub.

## Leer según la tarea

| Necesidad | Documento |
|---|---|
| Reanudar con una IA u otro colaborador | [Prompt maestro](00-master-prompt.md) y [continuidad](09-continuation.md) |
| Entender toda la aplicación y sus módulos | [Arquitectura completa](02-architecture.md) |
| Instalar desde cero o reproducir un SHA | [Manual de reconstrucción limpia](10-manual-reconstruccion.md) |
| Saber qué se construyó y por qué | [Historia de desarrollo](18-development-history.md) y [222 commits](history/commits-through-2cdba36.md) |
| Operar, comprobar CI/Pages y recuperar | [Operación y verificación](19-operations-and-verification.md) |
| Saber qué está publicado y qué falta | [Estado](04-project-status.md), [hoja de ruta](03-roadmap.md), [tareas](05-task-register.md) |
| Revisar riesgos y decisiones | [Riesgos](06-issues-and-risks.md), [decisiones](08-decisions.md) y ADRs |
| Usar el lenguaje TreeTable | [Contrato de autoría](10-declarative-language-architecture.md) |
| Comprender la fase Navegación | [Plan y alcance](13-navigation-phase.md) |
| Identidad, reserva de IDs y pertenencia | [Contrato documental](14-navigation-contract.md) |
| Componente contextual y jerarquía plana | [Navegación contextual](15-contextual-navigation.md) |
| Referencias y destinos plegados | [Contrato NAV-03](16-document-references.md) |
| Ver qué se autorizó/publicó | [Registro de publicación](17-navigation-publication.md) |
| Publicación de esta ampliación | [Registro de entrega](21-navigation-ordering-publication.md) |
| Orden opcional, fechas YAML y numeración | [Ampliación de navegación](20-navigation-ordering.md) |
| Localizar módulos NAV-01 a NAV-08 | [Guía del runtime](24-navigation-runtime.md) |
| Probar referencias entrantes y salientes | [NAV-04](23-reference-relations.md) |
| Auditoría actual | [Estado del 22-11-2026](audits/2026-11-22-project-audit.md) |
| Editor contextual | [Catálogo, transformaciones e inspector](28-contextual-component-editor.md) |
| Banco de pruebas universal | [FrameEjemplo: contrato, catálogo y validación](29-frame-ejemplo.md) |
| Detalle de pruebas y evidencias | [Validación](07-test-and-audit.md) y [auditoría documental](audits/2026-11-17-architecture-documentation.md) |
| Contexto XMind/MarkXMind pendiente | [XMind y presets](11-xmind-json-defaults.md), [MarkXMind](12-markxmind-compatibility.md) |

## Precedencia y fuentes de verdad

El código/configuración del SHA actual y su resultado comprobado determinan lo disponible. Estado/continuidad/arquitectura describen la versión vigente auditada; contratos definen uso; roadmap expresa trabajo futuro. Informes en audits/ y ADRs conservan decisiones/evidencias de su contexto y no prueban por sí solos que un prototipo siga activo.

Hay dos instalaciones npm, una única implementación TreeTable y un árbol lógico derivado del YAML. No confundir archivo/carpeta con parent, una referencia con parentesco, artefacto de build con despliegue, ni dist con una descarga autónoma offline.

NAV-01 a NAV-08 y el editor completo están publicados; CTX-01/02/03/04/05 implementados; CTX-06 espera autorización. [Hoja de ruta](03-roadmap.md).
