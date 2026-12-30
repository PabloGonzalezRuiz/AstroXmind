> **Histórico** · Las fechas, prioridades y estados siguientes corresponden al corte original. Consultar el [índice operativo](saneamiento/README.md).

# Decisiones vigentes

## Corte vigente TT-05 · 06-12-2026

**TT-05 · Plegado por celda — ACEPTADO (06-12-2026).** Pablo confirma en la wiki publicada el anclaje y los cinco grupos: originales (3), editoriales (4), mixto (4), largo (20), sin numeración (0); quedan visibles las observaciones sin número y no hay botón en el grupo sin números. Replegado estable. Base funcional `a323e79c8ffcff824cb229ad1f72979b4853a836`: [CI #700](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182695), [Build #733](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182693), [Pages #550](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182717) correctos; 333/333, cero fallos. [Banco publicado](https://pablogonzalezruiz.github.io/AstroXmind/componentes/tree-table/#tt05-banco-plegado). La prueba móvil espera la alerta real de solapamiento con límite de 2 s, sin eliminar la aserción.

**Contrato vigente:** en `foldMode=numbered` se pliega todo hijo con celda propia de numeración, sin importar procedencia ni formato; los hijos sin celda quedan visibles. No modificar plegado explícito de rama ni perfil clásico. La procedencia solo determina estilo y lectura: original negro negrita sobre transparente y legible; editorial blanco sobre negro y no legible. **TT-05 general sigue abierto:** siguiente, normalizar entrada/salida XMind: aceptar contadores automáticos nativos de entrada y materializar sus valores, formato y jerarquía; exportar ambas procedencias como celdas físicas editables, sin numeración automática de salida ni metadatos adicionales de procedencia; recuperar tipo por estilo en reimportación. Comprobar formatos alternativos y archivo guardado en Desktop, identidad, texto, estilos, recursos y jerarquía. No certificar esta normalización hasta pruebas reales; no repetir la aceptación de plegado. TT-06 lectura real después del cierre y autorización; OBS-GATE transversal, telemetría remota aplazada.

Los apartados anteriores se conservan como historial cuando discrepan de este corte.

## OBS-01 · 06-12-2026

Contrato de diagnóstico por lista permitida, fases y códigos estables, registro efímero sin datos personales ni contenido, informe local explícito y canal beta voluntario. No introducir recogida remota ni servicio de almacenamiento hasta acordar destino y política. OBS-GATE obligatorio para toda fase nueva o modificada. [Contrato](45-observabilidad.md).

## TT-05 UI · 06-12-2026

Interfaz separada en `/xmind/` utiliza el editor de prácticas, sin token ni persistencia en GitHub. Bundle local compilado desde SHA fijo del núcleo y lockfile, con licencias de componentes; sin código Node en el navegador. Archivos y cambios solo en memoria; exportar descarga una copia.

## TT-05 · 06-12-2026

Usar parser PMD 1.0 existente y extensión explícita vinculada a SHA de XMind; el mapa original conserva recursos y propiedades no mapeadas. Identidad de nodo no derivada de una fila. No ejecutar edición genérica sin verificar alcance, ni publicar mapa privado. La primera entrega acepta títulos planos y marcador original; otras modificaciones se rechazan explícitamente.

## TT-03.8 / TT-04 · 05-12-2026

Mantener lista estricta de paquete TS, incorporar solo la ruta pública `docs/native-writer.md` ya declarada en package.json. Separar ejemplos públicos sintéticos/literales de originales privados. Artículo 159 es laboratorio de proyección del texto oficial conservado, no una importación del mapa privado ni aprobación editorial del temario. Una celda numérica y su contenido comparten identidad y selección en editor. TT-05/06 conservan puertas independientes.

## Aceptación TT-03.7 · 05-12-2026

Pablo da por buena TT-03.7 en el alcance entregado. Se permite pasar a la estabilización TT-03.8/04 previa autorización, sin declarar verificación física Desktop ni soporte de formatos automáticos aún no cotejados.


## TT-03.7 · 05-12-2026

TT-MOBILE-01 aceptada por Pablo. Marcador Enumeración original identifica por SHA-256 de recurso, no por el nombre ni por aspecto; XRB v0.4 lo incorpora al grupo Procesamiento. El título literal se mantiene íntegro y el escritor experimental modifica solo asignación de marcador. El adaptador conserva formatos nativos no reconocidos sin convertirlos a arábigos. La proyección wiki solo separa prefijos explícitos, conserva ambiguos con diagnóstico y no duplica el contador. No adelantar certificación TT-05/06.

## Decisiones consolidadas · 05-12-2026

V14 congelada; TT-03.1–03.6 integradas, estabilizar móvil antes de ampliar. TT-03.7: el marcador personalizado Enumeración original conserva el prefijo literal en el mismo nodo XMind; se proyecta en celda propia en wiki y se lee una vez. Editorial automática no legible. Esta rectificación sustituye la propuesta de nodo/celda literal adicional en XMind. Lectura prima sobre plegado visual. Motor de navegación único con perfiles declarativos. TM-CONV aplazada hasta pruebas de lectura y estabilización; descriptor como función semántica y cabeceras nativas como hipótesis por comprobar. [Contrato](43-tree-table-consolidacion.md) y [orden vigente](audits/2026-12-05-state-handoff.md). No publicar originales ni cambiar catálogo aceptado.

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



**Hito de continuidad H-TEM-01 (23-11-2026; reanudar 24-11):** base funcional `0758632`, CI/Build/Pages correctos y 123 pruebas principales locales; dos integraciones adicionales de reconstrucción fallan en el entorno temporal, pendiente diagnóstico. El expediente 2025 libre sigue en REVISION, con año/modalidad explícitos y CPS separado. Próximo trabajo PROG-01: definir esquema canónico del programa desglosado (YAML), conceptos permanentes, ocurrencias versionadas y asociaciones múltiples; Markdown anidado como vista editable. Después PROG-02, CALL-05 y PROG-03; no reiniciar ni importar datos hasta validar. Las prioridades anteriores son históricas. [Auditoría y criterios de aceptación](audits/2026-11-23-hito-temario.md).

Decisión de diseño: catálogo de conceptos independiente, nodos versionados con padre único, relaciones muchos a muchos, procedencia y revisión manual; conservar oficial literal y usar Markdown como vista, no como única fuente de verdad.

Referencia publicada: 2cdba36, 17-11-2026. [Arquitectura](02-architecture.md), [historia](18-development-history.md), [registro de commits](history/commits-through-2cdba36.md). Los ADRs conservan su contexto; el estado operativo actual se resume aquí.

| Decisión | Resultado vigente |
|---|---|
| Astro/Starlight/MDX, salida estática | Wiki pública en GitHub Pages; evaluar arquitectura privada antes de servir recursos protegidos |
| Edición desde la wiki | Editor GitHub publicado; menú y acceso privado pendientes de implementación |
| Flujo privado documental | Alta por nombre y año; asistente secuencial para 2025 hasta F00; no avanzar sin aceptación |
| Fuente única del componente | TreeTable en laboratorio, importado por wiki; dos paquetes/lockfiles, no workspaces |
| Lista MDX y corchetes literales | Lenguaje actual; no reactivar directivas/Pandoc heredados |
| Herencia explícita | Numeración/tiered/collapsible/folded heredables; start e id locales; clase explícita > nivel > padre > defecto |
| Fuente única de demos | Import componente + ?raw, con Resultado/Código |
| Identidad neutral por proyecto | IDs reservados permanentes, independientes de título/URL |
| Jerarquía YAML | Padre único y orden, independientes de carpetas; raíz única, sin ciclos |
| Árbol y red de citas distintos | Una referencia no convierte destino en descendiente ni lo añade a una futura impresión de rama |
| NAV-01/02/03 | Implementados y publicados, con pruebas y evidencia por SHA |
| Recorrido global preorden | Anterior/siguiente entra en ramas; hermanos tienen controles propios |
| Destino explícito ref-nombre | Estabilidad frente a cambios de título, unicidad por página, sin ID heredado de nodo |
| Resolución también al renderizar | Corrige enlaces Markdown cacheados; validación de HTML final permanece obligatoria |
| Revelado de celdas desprendidas | Abrir antecesores necesarios sin desplegar ramas ajenas |
| Incrementos autorizados | NAV-04 requiere aprobación propia; un encargo documental no autoriza código ni publicar |
| Summary/Boundary | Aplazados; no adoptada compatibilidad completa MarkXMind |
| XMind y offline | Fixtures/objetivos separados; sin exportador .xmind ni HTML autónomo ya disponible |
| Biblioteca AST-027 | Último hito; no paquete npm o repositorio nuevo en este encargo |

Se mantiene el historial de las alternativas exploradas, incluidas galerías semánticas y prototipos de enlaces. No atribuir NAV-04 al producto actual por un prototipo antiguo con ese nombre. El hallazgo reciente de tipado del laboratorio se registra como deuda, sin introducir una corrección funcional en una tarea solo documental.

## Continuidad TT-05 · 2026-12-06 (16:55 CET)

Contrato vigente: numeración XMind nativa para ambas procedencias, marcador gris original v0.5 y compatibilidad antigua, editorial sin marcador; contador compartido, proyección independiente y títulos nativos sin prefijos duplicados. Mantener plegado aceptado y política TTS independiente. Nombre de exportación editable por el usuario.
