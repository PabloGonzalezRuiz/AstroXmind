> **Histórico** · Las fechas, prioridades y estados siguientes corresponden al corte original. Consultar el [índice operativo](saneamiento/README.md).

# Registro de tareas

## Corte operativo Work · 2026-12-07

WORK-00: base `9cea836c8e0d8cd81de21aeb063ee647bf3958b6` confirmada en origin/main, CI #790, Build #823, Pages #605 success; OBS-GATE de los tres workflows y laboratorio independiente correctos. #93 abierta; KEY-03 conserva aceptación. [Checkpoint Work](audits/2026-12-07-work-checkpoint.md). P1 ECO-FIXTURE-01 en preparación; no cambia el contador físico.
[Auditoría y cola de ejecución](audits/2026-12-07-work-handoff.md). Base 4f20547, CI #789 / Build #822 success, Pages #604 pendiente en consulta. KEY-03 OK, TT-06.5 abierto, ECO-CACHE-01 diseño solamente. Prioridad: fixtures y automatización Eco, corregir regresiones demostradas, agrupar aceptación física pendiente, continuar trabajo independiente sin falsear puertas. Esta referencia actualiza los cortes históricos TT-05 del registro y riesgos. No alterar prioridad ni datos privados. OBS-GATE obligatorio.


## Corte Work · TT-05 · 06-12-2026

Pablo autoriza ejecutar de forma consecutiva todo trabajo automatizable sin pedir revisiones intermedias. No simular aceptación física ni publicar datos privados. Contrato vigente: contador nativo en XMind para ambas procedencias; marcador gris v0.5 identifica original legible; sin marcador, editorial no legible. La wiki conserva celdas independientes y plegado aceptado. Las propuestas históricas de celdas físicas en XMind quedan sustituidas.

Guardar como: implementado para XMind y PMD, nombre editable, extensión fija, descarga explícita, validación de nombres y cancelación que conserva edición. Check local y 5/5 pruebas TT-05 sobre bundle/página compilados correctos. OBS-GATE: `DOWNLOAD_NAME_INVALID` y `USER_CANCELLED`, sin guardar nombres. Pendiente comprobar CI/Pages y aceptación Desktop/navegador; no confundir solicitud de descarga con guardado físico. Formatos nativos no arábigos requieren muestra auténtica antes de afirmar mapeos. TT-06 se prepara en lo independiente de la aceptación de TT-05; no declarar cierre anticipado.

## Corte vigente TT-05 · 06-12-2026

**TT-05 · Plegado por celda — ACEPTADO (06-12-2026).** Pablo confirma en la wiki publicada el anclaje y los cinco grupos: originales (3), editoriales (4), mixto (4), largo (20), sin numeración (0); quedan visibles las observaciones sin número y no hay botón en el grupo sin números. Replegado estable. Base funcional `a323e79c8ffcff824cb229ad1f72979b4853a836`: [CI #700](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182695), [Build #733](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182693), [Pages #550](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182717) correctos; 333/333, cero fallos. [Banco publicado](https://pablogonzalezruiz.github.io/AstroXmind/componentes/tree-table/#tt05-banco-plegado). La prueba móvil espera la alerta real de solapamiento con límite de 2 s, sin eliminar la aserción.

**Contrato vigente:** en `foldMode=numbered` se pliega todo hijo con celda propia de numeración, sin importar procedencia ni formato; los hijos sin celda quedan visibles. No modificar plegado explícito de rama ni perfil clásico. La procedencia solo determina estilo y lectura: original negro negrita sobre transparente y legible; editorial blanco sobre negro y no legible. **TT-05 general sigue abierto:** siguiente, normalizar entrada/salida XMind: aceptar contadores automáticos nativos de entrada y materializar sus valores, formato y jerarquía; exportar ambas procedencias como celdas físicas editables, sin numeración automática de salida ni metadatos adicionales de procedencia; recuperar tipo por estilo en reimportación. Comprobar formatos alternativos y archivo guardado en Desktop, identidad, texto, estilos, recursos y jerarquía. No certificar esta normalización hasta pruebas reales; no repetir la aceptación de plegado. TT-06 lectura real después del cierre y autorización; OBS-GATE transversal, telemetría remota aplazada.

Los apartados anteriores se conservan como historial cuando discrepan de este corte.

## OBS-01 · 06-12-2026

OBS-01.1 inventario y contrato inicial implementados; OBS-01.2 registro local y copiar/descargar; OBS-01.4 pruebas de contrato, privacidad y regresión TT-05; OBS-01.5 canal voluntario público y agregación local; OBS-01.3 y panel privado remoto pendientes de acuerdo. Ver [cobertura y trabajo pendiente](45-observabilidad.md); no cerrar hasta aceptación física y ampliación de códigos internos. OBS-GATE transversal obligatorio.

## TT-05 · interfaz · 06-12-2026

Interfaz local implementada, check/build y prueba automatizada de bundle real; solicitar prueba de usuario abrir V2, editar nodo de ensayo, descargar y guardar en Desktop. Pendiente formatos no arábigos y aceptación antes de cierre TT-05; TT-06 posterior.

## TT-05 · validación Desktop V2 · 06-12-2026

V2 guardada en Desktop recibida y cotejada el 06-12-2026: 51/51 IDs, rutas, padres/orden, títulos, 11 asignaciones de marcadores y extensiones intactos; 50 nodos TreeTable. Propiedades de estilo y tema idénticas; regenerados 15 IDs de estilos de nodos, IDs del tema/hoja, revisionId y miniatura; manifiesto solo reordenado. Nueve entradas ZIP, recursos PNG idénticos, CRC y diagnósticos correctos. Reimportación V2 y vuelta sin cambio idéntica por bytes; segundo ensayo de edición en memoria PRUEBA TT-05→PRUEBA TT-05 V2 preserva todo el resto del JSON y ocho entradas. TS CI #652 y Astro CI #671, Build #704, Pages #521 y auditoría #32 correctos. Cierre de la validación Desktop del alcance vinculado, sin certificar todavía UI ni formatos automáticos no arábigos. Siguiente: integración de importación/exportación en interfaz TT-05, previa autorización.


## TT-05 · 06-12-2026

Primer hito implementado: XMind→PMD→Astro→PMD→XMind con edición vinculada. Pendiente apertura/guardado Desktop, cotejo, patrones automáticos alternativos e integración interfaz. No iniciar TT-06.

## Cierre TT-03.8 / TT-04 · 06-12-2026

Pablo confirma el 06-12-2026 que funciona la flotación del artículo 159 en FrameEjemplo (iPhone). TT-MOBILE-02 y TT-03.8/TT-04 cerradas por aceptación funcional: base `b6f8a75`, CI #669, Build #702 y Pages #519 correctos; 327 pruebas renderizadas. Siguiente tarea **TT-05 — round-trip oficial XMind ↔ PMD ↔ AstroXmind**, previa autorización. Mantener validación de guardado Desktop y formatos nativos pendientes; no adelantar TT-06. Las prioridades inferiores son históricas cuando discrepan.


## TT-03.8 / TT-04 · 05-12-2026

Implementación y pruebas locales completas en el alcance de estabilización y documentación; solicitar aceptación visual tras verificar publicación. Tarea siguiente TT-05, no iniciada. Validación Desktop y formatos automáticos no arábigos quedan como ampliación pendiente del códec, no se confunden con aprobación de wiki.

## Aceptación TT-03.7 · 05-12-2026

TT-03.7: cierre funcional por aceptación expresa de Pablo del alcance implementado. Registrar seguimiento de aceptación Desktop, formatos automáticos no arábigos y empaquetado TS en estabilización. Siguiente TT-03.8/04, previa autorización.


## TT-03.7 · 05-12-2026

TT-MOBILE-01: cerrada por aceptación iPhone (1f00f7a). TT-03.7: primera entrega implementada y probada localmente, falta aceptación del marcador y catálogo v0.4, cotejo de guardado y mapeo de enumeración automática no arábiga. TT-03.8/04 queda a continuación.

## Cola operativa · 05-12-2026

[Registro priorizado con puertas de cierre](audits/2026-12-05-state-handoff.md#orden-de-ejecución-vigente). TT-03.1–03.6: integradas y verificadas por CI; aceptación móvil pendiente. TT-MOBILE-01: primera tarea abierta; TT-03.7: pendiente implementación del marcador; TT-03.8/04: estabilización y aceptación; TT-05–07: pendientes; PILOTO-QT-01: validación Desktop e incremento; TREETABLE-AI-01: investigación abierta. Mantener backlog histórico y no confundir requisitos con entregas.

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


## Auditoría vigente · H-ASTRO-01 · 30-11-2026

Base funcional integrada: [ad2d846](https://github.com/PabloGonzalezRuiz/AstroXmind/commit/ad2d8461d1b48b9cfa11b59da24ea08d2b6c0398), PR #67; base documental previa a esta auditoría: cebf41c. [Informe y hoja de ruta canónica](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/main/docs/audits/2026-11-30-h-astro-01.md). Los estados, cifras y prioridades fechados inferiores son históricos cuando discrepan de esta sección.

NAV-01–08 publicados según registros; CTX-01–05 y ED-01–04C integrados, ED-05 con aceptación editorial registrada y simulación sintética; CALL-05 programa TAI 2025 LIBRE aceptado (202 nodos editoriales + raíz técnica, 192 IDs oficiales, 37 fragmentos según continuidad), revisión documental/CPS pendiente. Catálogo con plantilla v6, vista plana y plegable; falta aceptación privada integrada. Aurora H-AURORA-01 cerrada por aceptación del usuario, mantenimiento únicamente; #63 restaura lector, #64 selección en dos pasos, #65 corrige arranque de bucle, #67 test con citas. No certificar validaciones móviles ni integración IA externa. No extraer componentes todavía.

Orden vigente: (0) QA-BASE: confirmar CI/Build/Pages del SHA, ejecutar check/build y diagnosticar reconstrucciones; (1) IDX-01/UX-CONTEXTO-01: aceptación privada de catálogo y operaciones reversibles; (2) CALL-05 restante: fuentes/CPS; (3) TEM-01/02: corpus y conversión trazable; (4) PISTAS-01 y EXAM-01; (5) LINK-01; (6) TEST-01, evaluar reutilización de test Aurora sin modificarlo; (7) COVER-01, aceptación integral TAI 2025; (8) PROG-03, segunda convocatoria; (9) backlog autorizado, incluida evaluación de Eco/tarjetas; (10) DIST-01/02 al final. REUSE-01 transversal. No importar datos ni avanzar sin puertas de aceptación.

Evidencia de esta auditoría: historial de commits, documentación de continuidad, package.json y búsqueda de incidencias/PR abiertos (sin resultados). Consultas de estados y ejecuciones para ad2d846 no devolvieron resultados; no equivale a CI verde ni fallo. No se ejecutó build, no se comprobó Pages ni almacén privado en esta sesión. No modificar código ni datos privados en el cierre documental.

## H-AURORA-01 · Cierre de fase (30-11-2026)

Fase Aurora aceptada por el usuario y congelada funcionalmente. Base de código: [`ad2d846`](https://github.com/PabloGonzalezRuiz/AstroXmind/commit/ad2d8461d1b48b9cfa11b59da24ea08d2b6c0398), PR #67. No introducir nuevas funcionalidades ni refactorizar Aurora en este cierre. [Acta y criterios de reutilización](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/main/docs/audits/2026-11-30-hito-aurora.md). La hoja de ruta general de AstroXmind conserva sus prioridades; la extracción de componentes Aurora queda aplazada hasta autorización expresa.

## Punto de continuidad vigente · 27-11-2026

Auditoría consolidada en [hoja de ruta H-CATALOGO-01](03-roadmap.md#auditoría-vigente--27-11-2026--h-catalogo-01). Base auditada main ec1c44c: PR #36 fusionado, CI #412 y Build #445 correctos en rama; despliegue exacto pendiente de comprobación. ED-04B/C integrados, programa TAI 2025 LIBRE aceptado según continuidad (202 nodos editoriales + raíz técnica), revisión documental y CPS pendientes. Próximo IDX-01/UX-CONTEXTO-01: validación visual privada, contexto completo y numeración v6, simulación reversible sin perjudicar nodos compartidos. Después cerrar CALL-05 restante, TEM-01/02, PISTAS-01, EXAM-01, LINK-01, TEST-01, COVER-01. Segunda convocatoria/PROG-03 y distribución DIST-02 permanecen aplazadas. Las prioridades inferiores son históricas. No se ha modificado código ni datos privados en esta auditoría.


**Decisión vigente · 26-11-2026 (aprobada por Pablo): estrategia de primera convocatoria completa.** ETAPA 1: completar TAI 2025 LIBRE de extremo a extremo: cerrar ED-04B (PR #16 validado, fusión aún pendiente de autorización), ED-04C, ED-05, CALL-05, TEM-01, TEM-02, PISTAS-01, EXAM-01, LINK-01, TEST-01 y COVER-01. ETAPA 2: tras aceptación integral de TAI 2025, incorporar una segunda convocatoria real (año/modalidad a decidir) y ejecutar PROG-03: reutilizar corpus y conceptos, reconciliar ocurrencias, alias y nombres históricos, conservar evidencia y preguntas, verificar traslados, renumeraciones, altas/bajas y divisiones/fusiones sin duplicar estadísticas. Mantener desde ahora los contratos de identidad, versiones, relaciones múltiples y diseño portable; las pruebas sintéticas de coexistencia durante ED-05 siguen siendo válidas, pero no son alta de una segunda convocatoria real ni adelanto de PROG-03. ETAPA 3: terminado el desarrollo funcional y backlog aprobado, resolver DIST-01 y ejecutar DIST-02, distribución limpia, como último hito. No refactorizar distribución ahora. Esta decisión sustituye cualquier orden histórico que sitúe PROG-03 antes del corpus o DIST antes del cierre funcional.

**ED-03 (25-11-2026):** prototipo independiente de tres paneles preparado para publicar, con datos exclusivamente ficticios; correcciones NUM y ORD, asignación explícita de IDs, vista reactiva, exportación local y reordenación. 168 pruebas principales locales correctas. Pablo autoriza integración del PR #12 y publicación tras CI. No se guarda en el expediente ni se modifica el almacén privado. ED-04 (persistencia, plantilla, correspondencias y guardado real) y ED-05 (aceptación) pendientes. [Prototipo](36-ed03-prototipo.md).

**Cierre de auditoría H-EDITOR-01 (24-11-2026; reanudar 25-11):** producción main `58a2b56` operativa, CI/Build/Pages correctos (144 pruebas principales de la última entrega). Rama `feature/ed-01-editor-contract`, base funcional auditada `fe583def05d6581d169cfb66f054552803d18589`, [PR #12 en borrador](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/12), CI y Build correctos; 20 pruebas específicas reproducidas localmente. ED-01/02/02B implementados en rama, no publicados. **Siguiente ED-03, previa autorización de Pablo:** editor independiente de tres paneles; incorporar regresiones para nivel sin segmento de numeración (colisión con padre) y reordenación a posición ocupada (ajuste atómico de hermanos). Conservar IDs, evidencia, historial y separación entrada/ocurrencia/concepto. ED-04 persistencia y plantilla, ED-05 aceptación; CALL-05 y PROG-03 después. Expediente TAI 2025 LIBRE sigue REVISION, borrador 192 nodos/37 fragmentos, MD y YAML coherentes; PDF/CPS intactos. No aceptar ni importar corpus o preguntas. Los estados anteriores son históricos. [Auditoría de cierre](audits/2026-11-24-h-editor-01.md).

**PROG-02 (24-11-2026):** generación local YAML/MD reversible implementada y probada con la fuente oficial de TAI 2025 (33 temas, 192 nodos, 37 fragmentos, páginas PDF 45–47; cotejo independiente de 5.387 caracteres no blancos correcto). 141 pruebas principales locales, check/build correctos. El candidato no está aceptado ni guardado en el expediente; permanece REVISION. [Contrato y resultados](34-generacion-programa.md). Siguiente CALL-05: revisión guiada, fidelidad de F02/F03 y reprocesamiento no destructivo que preserve CPS; después PROG-03, temario y preguntas bloqueados hasta aceptación.

**Reanudación H-TEM-01 · PROG-01 (24-11-2026):** contrato YAML v1, esquema, validador y fixtures sintéticos implementados; 10 pruebas nuevas correctas, check/build local correctos (133 pruebas principales). [Contrato PROG-01](33-programa-oficial.md). Siguiente PROG-02: generación reversible YAML/Markdown con verificación literal y de cobertura; después CALL-05 y PROG-03. Expediente privado intacto; sin importación ni acceso nuevo. La aceptación del diseño y el flujo real sigue pendiente.

**Hito de continuidad H-TEM-01 (23-11-2026; reanudar 24-11):** base funcional `0758632`, CI/Build/Pages correctos y 123 pruebas principales locales; dos integraciones adicionales de reconstrucción fallan en el entorno temporal, pendiente diagnóstico. El expediente 2025 libre sigue en REVISION, con año/modalidad explícitos y CPS separado. Próximo trabajo PROG-01: definir esquema canónico del programa desglosado (YAML), conceptos permanentes, ocurrencias versionadas y asociaciones múltiples; Markdown anidado como vista editable. Después PROG-02, CALL-05 y PROG-03; no reiniciar ni importar datos hasta validar. Las prioridades anteriores son históricas. [Auditoría y criterios de aceptación](audits/2026-11-23-hito-temario.md).

| ID | Tarea | Estado |
|---|---|---|
| PROG-01 | Esquema de conceptos, nodos, correspondencias y preguntas | Próximo |
| PROG-02 | Derivados YAML y MD anidado editable | Pendiente |
| PROG-03 | Correspondencias entre versiones validadas | Pendiente |
| QA-REBUILD | Diagnóstico de dos integraciones temporales | Pendiente |

Auditado el 23-11-2026 sobre main `ce797d60`. [Evidencias](audits/2026-11-23-procesado.md). [Estado](04-project-status.md) y [hoja de ruta](03-roadmap.md).

| ID/área | Tarea | Estado real |
|---|---|---|
| PRIVATE-01 | Menú privado autenticado y autorizado | Publicado y confirmado por Pablo; almacén privado creado |
| CALL-01 | Alta y renombrado de oposición con ID permanente y URL amigable | Alta y listado confirmados; renombrado pendiente de prueba manual |
| CALL-02 | Alta anual y subida del PDF oficial; resumen acumulativo | Confirmada recepción y resubida TAI 2025 |
| DOC-F00 | Asistente de recepción, metadatos, nombre y enlace del PDF | Ejecutada; revisión pendiente |
| DOC-F01–F05 | Conversión y validación documental | F01/F02/F03/F05 ejecutadas; F04 opcional; revisión pendiente |
| CALL-03 | Procesamiento TAI 2025 y reinicio controlado | Ejecutado; revisión pendiente |
| CALL-03-UX | Scroll y resaltado del botón | Implementado; prueba visual pendiente |
| CALL-04 | Criterios CPS separados | Cargado y verificado en GitHub; prueba visual pendiente |
| CALL-05 | Revisión integral y rectificaciones | Pendiente |
| TEM-01/02, PISTAS-01, EXAM-01, LINK-01, TEST-01, COVER-01 | Temario, pistas, exámenes, enlaces, simulacros y cobertura | Pendientes; orden en hoja de ruta |
| FRAME-01 | Banco reutilizable, catálogo y reset | Publicado; verificación automatizada correcta, aceptación manual pendiente |
| FRAME-02 | Editor vertical en lectura y etiqueta compacta en edición | Aplazado; verificar estado real de entrega |
| MOBILE-01 | Acciones en iPhone | Corrección publicada en b78362d; prueba manual pendiente |
| AST-034 | Fase Navegación | Completada; NAV-01 a NAV-08 publicados y confirmados |
| NAV-01 | Identidad/padre/orden e índice validado | Publicado |
| NAV-02 | Migas, contexto, árbol y serie plana | Publicado |
| NAV-02 (corrección) | Numeración consecutiva por grupos de order, sin prefijos 10/30.30 | Publicado en f3e2259; ver registro 22 |
| NAV-02 (ampliación) | Order opcional, fechas YAML con milisegundos y números heredados | Publicado; ver registros 21/22 |
| NAV-03 | Referencias, destinos, componente y demo | Publicado |
| NAV-04 | Enlaces salientes/backlinks automáticos con contexto | Ida y vuelta verificada por el usuario en Windows. Cuatro citas y destinos distintos verificados. Publicado y confirmado por el usuario |
| NAV-05 | Retorno exacto y recorrido reciente de sesión | Retorno a la cita de TreeTable confirmado en Windows y en la wiki pública |
| NAV-06 | Impresión/descarga de ramas, HTML autónomo primero | Publicado y confirmado por el usuario en la wiki pública |
| NAV-07 | Consulta lateral/vista previa | Publicado y confirmado por el usuario |
| NAV-08 | Grafo local | Publicado y confirmado en la wiki |
| AST-017/022/025/026/028 | Clases, corchetes, numeración, plegado/folded | Publicados |
| AST-030/031/032/033 | Demos, corte de numeración, fullscreen/centrado | Publicados |
| AST-029/012 | Robustez/regresiones de lenguaje | Robustez y guía de plegado publicadas. Guía verificada en HTML |
| AST-003.5 | Seguridad/dependencias/licencias | Auditoría de ambos lockfiles preparada en rama; remediación en seguimiento, PR #1 separado |
| AST-018 | Summary/Boundary | Aplazados |
| AST-023 | Presets/exportación XMind | Sin implementar |
| AST-024 | Publicación de temario | Aplazada; PR #2 separado |
| Editor/persistencia | [Edición y guardado desde la wiki](27-editor-github-pages-pat.md) | Publicado y comprobado; edición de demos externas pendiente |
| AST-035 | [Investigación de patrones de edición Astro](26-astro-editing-patterns.md) | Informe disponible |
| CTX-01 a CTX-07 | [Editor contextual y catálogo](28-contextual-component-editor.md) | Prioridad anterior, aplazada; CTX-01/02/03/04/05 implementados; CTX-06 espera autorización |
| Explorador | Arrastre persistente y recálculo de numeración | Prioridad 2, tras el editor |
| TreeTable | Evaluar movimientos persistentes de nodos | Prioridad 3, condicionada al explorador |
| HIST-01 | Historial de versiones por documento (consulta, diferencias y posible restauración) | Aplazado por Pablo. Prioridad 4, después de editor/explorador/TreeTable; borrador conservado en `96c2930`, retirado de la versión activa; requiere autorización |
| AST-027 | Distribución de biblioteca de componentes | Último hito; catálogo interno anticipado en CTX |
| DOC-002 | Arquitectura completa, historia, instalación y continuidad | Documentación integral publicada; conciliación de estado del 18-11 preparada en rama |

No reasignar IDs de tareas antiguos. Catorce demos y referencias a nodos ya existen; los backlinks están publicados y la exportación HTML por rama está publicada y la biblioteca sigue pendiente. PR #4 de documentación antigua sigue abierto y no se fusiona por actualizar estos documentos.

## Continuidad TT-05 · 2026-12-06 (16:55 CET)

Pendientes TT-05: aceptación Desktop; nombre editable de exportación XMind/PMD; certificación romana y alfabética; análisis de IDs de tema visual; cierre y paso a TT-06. No reasignar IDs existentes; conciliar con registro antes de crear otros.
