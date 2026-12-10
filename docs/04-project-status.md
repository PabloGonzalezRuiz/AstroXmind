## Punto de control vinculante — auditoría 2026-12-10

Consultar [auditoría y hoja de ruta operativa](audits/2026-12-10-pmd-ai-checkpoint.md), commit 90267da8. Prevalece sobre las prioridades históricas incompatibles. P0.1 PMD-AI-BANCO-01: completar catalog.json, examples.md y validation.md; tres de seis documentos verificados presentes. Después PACK, EVAL (Promptfoo offline), TRIAL, RULES, PROVIDERS y GENERALIZE. Protocolo aislado, Harmony solo para GPT-OSS, JSON Schema, reglas generales y controles independientes; GitHub Models excluido. No reproducir Art159 histórico, no lotes ni releases, no mover pin ni modificar Aurora o aprobados. Astro CI 48650874189 y Wiki 48650874030 verdes para 01bddb35; TS main 9015c22a con CI/licencias/preflight verdes. Pages de Astro main no comprobado en esta auditoría. PR antiguas requieren reconciliación, no fusión indiscriminada. No reiniciar investigación general.

## SEM-BLIND-01 — principio maestro de generación ciega (2026-12-10)

Un prompt GENERAL debe producir un resultado INDIVIDUAL sin conocer el PMD esperado. Aplicar el [protocolo obligatorio](./semantic-blind-regression.md): congelar propuesta antes de consultar el histórico, comparar, inferir causas generalizables, versionar el único reglamento y repetir regresiones con reserva independiente. ChatGPT, GPT-OSS, Gemini y futuros motores comparten reglas y criterios. Prioridad de la línea de optimización semántica; no modifica aprobaciones ni autoriza publicación. Estado: protocolo documentado, auditoría estática parcial, primera iteración pendiente.

## LEG-HEADER-01 — cierre técnico 2026-12-09

100 artículos normalizados; PR #151 fusionada en 770df3057cc1925daed7ff3aa40bd1ba5d611b8a. CI #967, Wiki #997 y Pages #669 SUCCESS. Artefacto 16259971355, SHA256 750f1739bb4438114877da63d2926f543c157d0134c334d08dbd0eff6a0a79f2 verificado en logs de Wiki y Pages. Aceptación física pendiente; no repetir auditoría. Siguiente: SEM-REVIEW-CATALOG-01 tras aceptación; TT-06.5 y SEM-PERSIST-01 abiertos, PR #134 suspendida, Aurora intacta. OBS diagnóstico no bloqueante.

## DOC-SYNC-01 — prioridad operativa 2026-12-09

Consultar [hoja de trabajo consolidada](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/fix/leg-header-01/docs/2026-12-09-workplan.md). Prevalece sobre prioridades históricas incompatibles. LEG-HEADER-01C primero: migración controlada con reviewSources, inventario de 100 candidatos, checkpoint df7fbbf7 (30 comunicados, elegibilidad y literalidad global aún pendientes). Cabecera editorial única, fuente BOE byte a byte, proteger elaboraciones e identidades; comparación y copia sin duplicación. DEV-COST y CHAIN-01 vigentes; OBS diagnóstico no bloqueante; controles críticos obligatorios. Aurora intacta, TT-06.5 y SEM-PERSIST-01 abiertos, PR #134 suspendida. No Work/Codex. No publicar ni declarar aceptación sin evidencia. Coordinar por HEAD y no sobrescribir cambios concurrentes.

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

# Estado real de AstroXmind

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

## Corte Work · TT-05 · 06-12-2026

Pablo autoriza ejecutar de forma consecutiva todo trabajo automatizable sin pedir revisiones intermedias. No simular aceptación física ni publicar datos privados. Contrato vigente: contador nativo en XMind para ambas procedencias; marcador gris v0.5 identifica original legible; sin marcador, editorial no legible. La wiki conserva celdas independientes y plegado aceptado. Las propuestas históricas de celdas físicas en XMind quedan sustituidas.

Guardar como: implementado para XMind y PMD, nombre editable, extensión fija, descarga explícita, validación de nombres y cancelación que conserva edición. Check local y 5/5 pruebas TT-05 sobre bundle/página compilados correctos. OBS-GATE: `DOWNLOAD_NAME_INVALID` y `USER_CANCELLED`, sin guardar nombres. Pendiente comprobar CI/Pages y aceptación Desktop/navegador; no confundir solicitud de descarga con guardado físico. Formatos nativos no arábigos requieren muestra auténtica antes de afirmar mapeos. TT-06 se prepara en lo independiente de la aceptación de TT-05; no declarar cierre anticipado.

## Corte vigente TT-05 · 06-12-2026

**TT-05 · Plegado por celda — ACEPTADO (06-12-2026).** Pablo confirma en la wiki publicada el anclaje y los cinco grupos: originales (3), editoriales (4), mixto (4), largo (20), sin numeración (0); quedan visibles las observaciones sin número y no hay botón en el grupo sin números. Replegado estable. Base funcional `a323e79c8ffcff824cb229ad1f72979b4853a836`: [CI #700](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182695), [Build #733](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182693), [Pages #550](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182717) correctos; 333/333, cero fallos. [Banco publicado](https://pablogonzalezruiz.github.io/AstroXmind/componentes/tree-table/#tt05-banco-plegado). La prueba móvil espera la alerta real de solapamiento con límite de 2 s, sin eliminar la aserción.

**Contrato vigente:** en `foldMode=numbered` se pliega todo hijo con celda propia de numeración, sin importar procedencia ni formato; los hijos sin celda quedan visibles. No modificar plegado explícito de rama ni perfil clásico. La procedencia solo determina estilo y lectura: original negro negrita sobre transparente y legible; editorial blanco sobre negro y no legible. **TT-05 general sigue abierto:** siguiente, normalizar entrada/salida XMind: aceptar contadores automáticos nativos de entrada y materializar sus valores, formato y jerarquía; exportar ambas procedencias como celdas físicas editables, sin numeración automática de salida ni metadatos adicionales de procedencia; recuperar tipo por estilo en reimportación. Comprobar formatos alternativos y archivo guardado en Desktop, identidad, texto, estilos, recursos y jerarquía. No certificar esta normalización hasta pruebas reales; no repetir la aceptación de plegado. TT-06 lectura real después del cierre y autorización; OBS-GATE transversal, telemetría remota aplazada.

Los apartados anteriores se conservan como historial cuando discrepan de este corte.

## OBS-01 · 06-12-2026

TT-05 UI aceptada funcionalmente por Pablo (descarga y apertura Desktop), alcance general aún abierto. Primera entrega de [observabilidad](45-observabilidad.md) implementada: registro local, fases TT-05 correlacionadas, fallos gestionados de editores y flujos web, informe CI, beta voluntaria y agregación offline. Pendientes validación de usuario, diagnóstico más fino del núcleo/CLI/layout y destino de recogida privada; sin envío automático.

## TT-05 · interfaz · 06-12-2026

Implementación de `/xmind/` local integrada con el editor compartido. Desktop V2 validada y round-trip UI reproducido con bundle real; pendiente aceptación manual de la nueva pantalla. No guarda ni importa al catálogo público. Formatos automáticos alternativos siguen pendientes.

## TT-05 · validación Desktop V2 · 06-12-2026

V2 guardada en Desktop recibida y cotejada el 06-12-2026: 51/51 IDs, rutas, padres/orden, títulos, 11 asignaciones de marcadores y extensiones intactos; 50 nodos TreeTable. Propiedades de estilo y tema idénticas; regenerados 15 IDs de estilos de nodos, IDs del tema/hoja, revisionId y miniatura; manifiesto solo reordenado. Nueve entradas ZIP, recursos PNG idénticos, CRC y diagnósticos correctos. Reimportación V2 y vuelta sin cambio idéntica por bytes; segundo ensayo de edición en memoria PRUEBA TT-05→PRUEBA TT-05 V2 preserva todo el resto del JSON y ocho entradas. TS CI #652 y Astro CI #671, Build #704, Pages #521 y auditoría #32 correctos. Cierre de la validación Desktop del alcance vinculado, sin certificar todavía UI ni formatos automáticos no arábigos. Siguiente: integración de importación/exportación en interfaz TT-05, previa autorización.


## TT-05 · 06-12-2026

Round-trip vinculado implementado y probado localmente en primera entrega: PMD 1.0, identificadores, representación TreeTable, edición limitada y preservación de fuente nativa completa. Pendiente Desktop y UI integrada. [Contrato y evidencia](44-tree-table-roundtrip.md).

## Cierre TT-03.8 / TT-04 · 06-12-2026

Pablo confirma el 06-12-2026 que funciona la flotación del artículo 159 en FrameEjemplo (iPhone). TT-MOBILE-02 y TT-03.8/TT-04 cerradas por aceptación funcional: base `b6f8a75`, CI #669, Build #702 y Pages #519 correctos; 327 pruebas renderizadas. Siguiente tarea **TT-05 — round-trip oficial XMind ↔ PMD ↔ AstroXmind**, previa autorización. Mantener validación de guardado Desktop y formatos nativos pendientes; no adelantar TT-06. Las prioridades inferiores son históricas cuando discrepan.


## TT-03.8 / TT-04 · 05-12-2026

Estabilización implementada: selección de número y contenido como nodo único en editor, documentación de perfil, ejemplo sintético y artículo 159 en FrameEjemplo, texto legal cotejado automáticamente. TS empaquetado corregido y verificado localmente en instalación limpia; CI remoto de la corrección por comprobar. TT-03.8/04 en aceptación visual. TT-05 round-trip oficial y TT-06 lectura real pendientes.

## Aceptación TT-03.7 · 05-12-2026

TT-03.7: primera entrega aceptada por Pablo; Astro CI #666, Build #699 y Pages #516 correctos. TS 234/234 pruebas, pero CI #650 falla en verify:package por discrepancia de documentación native-writer.md. El guardado Desktop y formatos automáticos no arábigos siguen sin evidencia.


## TT-03.7 · 05-12-2026

TT-MOBILE-01 aceptada físicamente en iPhone por Pablo. TT-03.7: proyección original/editorial implementada en wiki, puente TS experimental y catálogo XRB v0.4 preparados. Original conserva prefijo y semántica; editorial conserva contador arábigo. Formatos originales numéricos, alfabéticos, romanos y viñetas probados; numeración automática alternativa nativa pendiente de evidencia. Pendiente aceptación visual y guardar/reimportar Desktop. No equivale al round-trip general TT-05 ni al lector real TT-06.

## Estado auditado · 05-12-2026

[Informe integral](audits/2026-12-05-state-handoff.md). `5ce18d5` en main: CI #662, Build #695 y Pages #512 exitosos. TT-03.1–03.6 integradas con regresiones; corrección de límite TOC móvil publicada, aceptación Safari iOS pendiente. TT-03.7 solo documentada. TT-05/06/07 pendientes de integración y aceptación. Matrix y Directorio tienen aceptación experimental limitada; piloto pregunta-temario espera prueba Desktop. SOURCE-NAV-01 publicado, distinto de navegación continua. TREETABLE-AI-01 en rama de investigación, prompt provisional. COVER-01 no cerrado. Las secciones inferiores son históricas cuando discrepan.

## Prioridad funcional sobre perfeccionamiento técnico · 03-12-2026

Decisión explícita del usuario: adelantar el piloto de elaboración diaria pregunta → fragmento depurado → temario XMind formateado y vinculado; aplazar cualquier fase que no sea dependencia real de ese flujo. MATRIX-02A sigue como inicio inmediato, con alcance mínimo útil y sin exigir catálogo exhaustivo. Después: (1) seleccionar una pregunta y destino real en copia experimental; (2) recuperar y depurar fragmento, producir PMD/IR y aplicar estilos existentes, especialmente TreeTable; (3) exportar o actualizar XMind con el subconjunto necesario del escritor, conservar identidades y contenido existente; (4) referencias recíprocas pregunta/temario, pestaña de preguntas y verificación Desktop; (5) repetir con una segunda pregunta para comprobar incremento sin duplicación. Priorizar una entrega vertical utilizable sobre completar horizontalmente cada fase TS. No exigir sincronización general bidireccional, cobertura total de propiedades nativas, catálogo visual exhaustivo, DSL general, simulación avanzada de temas, npm ni auditoría final global para el piloto. Mantener validación mínima, copias, protección de datos y pruebas de no pérdida en el subconjunto utilizado; no aplazar controles imprescindibles. Integración completa Astro, automatización masiva y conformidad general siguen en backlog. El alcance exacto del escritor mínimo se determinará con el primer fixture; no afirmar que ya existe. Criterio: material nuevo listo para estudiar, no número de fases cerradas.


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

## Punto de continuidad vigente · 27-11-2026

Auditoría consolidada en [hoja de ruta H-CATALOGO-01](03-roadmap.md#auditoría-vigente--27-11-2026--h-catalogo-01). Base auditada main ec1c44c: PR #36 fusionado, CI #412 y Build #445 correctos en rama; despliegue exacto pendiente de comprobación. ED-04B/C integrados, programa TAI 2025 LIBRE aceptado según continuidad (202 nodos editoriales + raíz técnica), revisión documental y CPS pendientes. Próximo IDX-01/UX-CONTEXTO-01: validación visual privada, contexto completo y numeración v6, simulación reversible sin perjudicar nodos compartidos. Después cerrar CALL-05 restante, TEM-01/02, PISTAS-01, EXAM-01, LINK-01, TEST-01, COVER-01. Segunda convocatoria/PROG-03 y distribución DIST-02 permanecen aplazadas. Las prioridades inferiores son históricas. No se ha modificado código ni datos privados en esta auditoría.


**Decisión vigente · 26-11-2026 (aprobada por Pablo): estrategia de primera convocatoria completa.** ETAPA 1: completar TAI 2025 LIBRE de extremo a extremo: cerrar ED-04B (PR #16 validado, fusión aún pendiente de autorización), ED-04C, ED-05, CALL-05, TEM-01, TEM-02, PISTAS-01, EXAM-01, LINK-01, TEST-01 y COVER-01. ETAPA 2: tras aceptación integral de TAI 2025, incorporar una segunda convocatoria real (año/modalidad a decidir) y ejecutar PROG-03: reutilizar corpus y conceptos, reconciliar ocurrencias, alias y nombres históricos, conservar evidencia y preguntas, verificar traslados, renumeraciones, altas/bajas y divisiones/fusiones sin duplicar estadísticas. Mantener desde ahora los contratos de identidad, versiones, relaciones múltiples y diseño portable; las pruebas sintéticas de coexistencia durante ED-05 siguen siendo válidas, pero no son alta de una segunda convocatoria real ni adelanto de PROG-03. ETAPA 3: terminado el desarrollo funcional y backlog aprobado, resolver DIST-01 y ejecutar DIST-02, distribución limpia, como último hito. No refactorizar distribución ahora. Esta decisión sustituye cualquier orden histórico que sitúe PROG-03 antes del corpus o DIST antes del cierre funcional.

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

**Prioridad vigente (23-11-2026):** Procesado de Temarios. CALL-01 y CALL-02 confirmados funcionalmente; CALL-03 genera el expediente oficial TAI 2025, con F00/F01/F02/F03/F05 ejecutadas y estado REVISION (F04 opcional). CALL-04 incorpora criterios oficiales CPS como documento separado, persistencia confirmada. Siguiente: confirmar visualización del Paso 3 y CALL-05, revisar evidencia, bases, programa y reglas; no inventar cortes reales. No desbloquear el temario hasta aceptación del expediente documental. No publicar datos privados ni credenciales.

Auditoría actual: `ce797d60` (23-11-2026). [Evidencias](audits/2026-11-23-procesado.md). Paso 3 CPS y resaltado implementados; CPS incorporado y verificado en GitHub, visualización pendiente. Build/Pages históricos verificados; aceptación y CI del HEAD exacto pendientes de verificación.

CALL-04: documento oficial CPS de TAI 2025 incorporado al almacén privado; original y tres derivados comprobados. El analizador de producción se probó con el PDF real mediante PDF.js 5.6.205 en Node (la wiki usa 4.10.38); persistencia verificada en GitHub sin alterar PDF ni bases. Falta confirmar visualización en la wiki y probar la subida desde su interfaz. Siguiente: CALL-05, revisión integral, rectificaciones y cortes oficiales sin inventar datos. No desbloquear temario antes de aceptación.

**Auditoría del 22-11-2026:** HEAD de main `b78362d7809b0cbeeea0b994e520e51eec38987c`. CI, Wiki Build y Pages finalizados correctamente. La URL pública de TreeTable responde HTTP 200 y contiene diez FrameEjemplo. Comprobación local: 57 pruebas de dominio/catálogo/transformación y 44 de HTML/DOM, todas correctas; Astro check 71 archivos sin errores, avisos ni hints. [Evidencias](audits/2026-11-22-project-audit.md).

**Entrega FRAME-02 autorizada el 22-11-2026:** página exclusiva con marco vertical, editor superior y render inferior, declaración compacta y ID automático. Check/build locales correctos, 103 pruebas. Comprobar Pages y aceptación manual. Acciones bajo la navegación móvil de Starlight sigue pendiente de comprobación en iPhone. CTX-06/07 siguen pendientes tras FRAME-02.

Última entrega 19-11-2026: banco de pruebas universal FrameEjemplo. Las referencias Resultado/Código permanecen intactas; cada práctica permite seleccionar cualquiera de los diez ejemplos TreeTable, editarlo y restaurarlo. Sin persistencia ni cambios de los originales. [Contrato y verificación](29-frame-ejemplo.md). Consultar HEAD y Actions para confirmar el despliegue de esta entrega.

19-11-2026: editor de página completa con token persistente, configuración centralizada, carga automática y guardado directo en main aprobado por Pablo. El usuario confirmó el editor, vista MDX (`0561bae`) y sincronización de paneles (`a6d645a`). TreeTable inline editable con modelo compartido y sincronización por celda (`125f095`). Se añade teclado de edición: Tab/Mayús+Tab (dos espacios), Enter continúa listas y Esc+Tab permite navegar. Pendiente la edición de demos importadas como archivos independientes. [Prueba y configuración](27-editor-github-pages-pat.md).

Base funcional verificada el 19-11-2026 en main `da19c5ba05c5ab2fd12353c3f86e22c49fedd78e`. NAV-01 a NAV-08 publicados y confirmados. CI y Pages correctos; 79 pruebas. [Auditoría](audits/2026-11-19-editor-contextual.md).

| Área | Estado |
|---|---|
| Wiki | Astro, Starlight y MDX. Once documentos, catorce citas y demostraciones Resultado/Código. |
| Editor | Edición MD/MDX, guardado autenticado GitHub, sincronización bidireccional, TreeTable inline y teclado. |
| TreeTable | Fuente única compartida con el laboratorio. Anotaciones con diagnóstico de nodo, clases, numeración, varias sublistas, plegado global y barra flotante de pantalla completa. |
| NAV-01/02/03 | IDs estables, jerarquía separada de las carpetas, numeración y enlaces a documentos, secciones y nodos. |
| NAV-04/05 | Citas salientes y backlinks con contexto. Retorno con foco, scroll, pestañas y estado de las tablas. |
| NAV-06 | Once exportaciones HTML de rama. Impresión y PDF desde el navegador. |
| NAV-07 | Extracto lateral y apertura del documento completo con retorno al origen. |
| NAV-08 | Mapa de conexiones directas, SVG y lista navegable. Publicado y confirmado en la wiki. |

[Auditoría](audits/2026-11-18-maintenance-baseline.md) · [Guía del runtime](24-navigation-runtime.md) · [Hoja de ruta](03-roadmap.md) · [Registro de tareas](05-task-register.md)

La revisión de robustez está publicada. La guía de plegado está publicada y verificada en el HTML de la wiki. Seguridad y mantenimiento queda en seguimiento: se auditaron ambos lockfiles, y el flujo de doble ámbito está preparado en rama. Summary/Boundary queda aplazado y AST-027 sigue siendo el último hito.

**Prioridad anterior (aplazada).** Editor contextual, seguido de reordenación persistente en el explorador y evaluación del arrastre en TreeTable. [Plan CTX](28-contextual-component-editor.md). CTX-01/02/03/04/05 implementados: catálogo, transformación, menú e inspectores de apertura y nodo; CTX-06 espera autorización. Después del editor, explorador y evaluación de arrastre TreeTable, HIST-01 queda aplazado. La implementación preliminar fue retirada de la versión activa, conservada en Git (`96c2930`). Biblioteca interna anticipada; distribución pública al final.

Validación CTX-03: guardado real `34b56b9` de Pablo conservado. Se corrige el acoplamiento de una prueba al contenido editable y se añade espera de publicación con recarga automática, documentada en [guardado GitHub Pages](27-editor-github-pages-pat.md). La revisión del guardado añade marca YAML, comparación con el último commit que modificó el documento, verificación por lectura exacta y estados de sincronización; el despliegue de esta revisión anterior al historial fue comprobado en GitHub Actions (`45c249a`).

El prototipo `d87deba` es histórico. El editor vigente guarda directamente mediante GitHub Contents API; no requiere backend propio. [Contrato vigente](27-editor-github-pages-pat.md). Inspectores de apertura y nodos implementados con procedencia del modelo; la numeración de nodo activa automáticamente su presentación si estaba oculta. Las demostraciones TreeTable cuentan con referencia de solo lectura y copia de práctica restablecible sin guardar en GitHub; Acciones permanece flotante. Pendiente integración y extensibilidad.

**Separación de expedientes (23-11-2026):** la oposición tiene un listado de tarjetas por año/modalidad y un alta independiente. Tras crear el YAML F00 se abre el expediente; sus pasos comienzan con el PDF oficial (Paso 1), luego criterios CPS (Paso 2). No se ofrecen duplicados, tampoco F00 sin PDF. Consultar `docs/32-oposiciones.md`. Compilación local y 65 pruebas correctas; pendiente comprobación en Pages.

## Continuidad TT-05 · 2026-12-06 (16:55 CET)

TT-05 arábiga: núcleo cdd25c0, integración 8b5fc53; según sesión, CI, Wiki Build y Pages superados. Comparación del banco original y editado reportó 27 nodos, 5 originales, 6 editoriales, dos cambios PATATA, sin duplicación ni alteración jerárquica. Aceptación visual Desktop y otros formatos aún pendientes.

## TT-HEADER-02 / TT-NATIVE-CREATE-01 · 2026-12-08
PR #119 integrada en main `54c7ea64a0dc3a7cc8b93cabd7eee2b72620e6ad`; CI #850 y Build #880 satisfactorios, Pages #627 build+deploy y OBS-GATE satisfactorios; auditoría AST-003.5 #40 completada (no certifica ausencia de vulnerabilidades ni cumplimiento legal). Producción: 348/348 pruebas de build, 67/67 en OBS-GATE, cero fallos; generación ZIP con 31 topics (30 celdas y contenedor), reimportación con núcleo cdd25c0, fidelidad literal y reconstrucción binaria sin cambios verificadas. Rutas: `/fuentes/piloto-articulo-056/?mode=normal`, `?mode=study`, `/generated/pilotos/articulo-056.xmind`. Pendiente verificación HTTP independiente y aceptación física wiki/Desktop, guardado y reimportación del archivo guardado; no certificar conservación visual ni marcadores tras Desktop hasta cotejo. Artículo original intacto. No generalizar corpus, no repetir KEY-03 ni cerrar TT-06.5.

## VIS-LAYOUT-02 — aceptación física parcial (2026-12-08)
Usuario confirma en el piloto publicado doc-000231: 7/8 OK, cero FAIL. OK: ocultación izquierda completa, ocultación derecha independiente, índice estrecho y legible, anchura completa con ambos ocultos, restauración de ambos, persistencia al navegar y modo Estudio. Móvil PENDIENTE de aceptación física (Chromium 390px verificó ocultación de controles desktop, no toda la experiencia móvil). Sin observaciones ni discrepancias declaradas; no se requieren cambios funcionales por ahora. Escritorio aceptado. Pages #631 build/deploy SUCCESS; disponibilidad del piloto corroborada por prueba del usuario. Pages #632: build=success, deploy=success. Mantener TT-06.5 abierto; no generalizar corpus ni dar por aceptado el estilo TT-HEADER-02 mediante esta prueba de layout.

## VIS-LAYOUT-02 — cierre de aceptación física (2026-12-08)
Usuario confirma explícitamente móvil OK: 8/8 criterios, 0 FAIL, 0 pendientes. VIS-LAYOUT-02 CERRADO. Se conserva la aceptación de escritorio y evidencia Chromium de PR #121. La solicitud adicional de acceso diferenciado al índice derecho móvil corresponde a VIS-LAYOUT-03, pendiente e independiente; no queda anulada por el cierre de VIS-LAYOUT-02. TT-06.5 permanece ABIERTO. No generalizar corpus ni certificar estilo TT-HEADER-02 por esta aceptación.

### VIS-LAYOUT-03 — publicación confirmada
PR #122 fusionada en 9810b840d99bc68ef26f8efd3930db4a34aa1920; CI #866 y Wiki Build #896 SUCCESS, 349/349, Chromium escritorio 24/24 y móvil 6/6 (320/390/430 px Normal/Estudio), ambos OBS-GATE OK. Pages #635 y Wiki Build #897 SUCCESS con OBS-GATE. Pendiente aceptación física Safari iPhone; VIS-LAYOUT-02 cerrado y TT-06.5 abierto.

## DEVICE-TCL-01 — plataformas prioritarias (2026-12-08)
Por decisión del usuario, Windows/Chrome y TCL NXTPAPER 14/Android/Chrome son plataformas prioritarias de aceptación de estudio; iPhone/Safari se mantiene como compatibilidad y regresión, sin invalidar criterios físicos históricos de TT-06.5. Medir viewport CSS, DPR, orientación, capacidades de entrada y geometría real; no identificar el dispositivo por UA ni inferir dimensiones CSS de la resolución física. Priorizar horizontal/vertical, selección Eco, Piper, plegado/flotabilidad, luego contraste monocromático y lápiz; PWA/offline y manuscrita quedan como investigación posterior, no promesas. Laboratorio local voluntario `/laboratorio-dispositivo/`, informe saneado sin UA, textos seleccionados, tokens, URLs privadas ni envío automático. OBS-GATE obligatorio. No cerrar TT-06.5; VIS-LAYOUT-03 pendiente de aceptación propia.

### ECO-TOUCH-01 — aceptación física iPhone
Usuario confirma explícitamente 8/8 OK (selección Markdown y TreeTable, barra inferior, tiradores, lectura selección, bucle, desde aquí y cierre). PR #123, producción bdc5de8529e3ebb75665c8ff8d776a4a00f461d8; CI #871, Pages #637 y Wiki Build #901 SUCCESS; 349/349 build y 67/67 OBS-GATE, Chromium táctil ambas representaciones PASS. No extrapolar a Android ni cerrar TT-06.5.

### DEVICE-TCL-01 — integración y publicación confirmadas (2026-12-08)
PR #124 fusionada en b7451ab6cb5e888320b3c032e2fb1acb39a38814. CI #872 y Wiki Build #902 SUCCESS; producción CI #873 (48024105267), Wiki Build #903 (48024105161), Pages #638 (48024105097) build/deploy SUCCESS; 349/349 build, 68/68 OBS-GATE, cero fallos. Chromium táctil simulado 1200×800 horizontal y 800×1200 vertical PASS, no equivale a medición física TCL. Laboratorio https://pablogonzalezruiz.github.io/AstroXmind/laboratorio-dispositivo/; solicitar JSON separados por orientación, prueba Piper primera y repetida, entradas reales y contraste manual. El informe conserva última ejecución Piper, por lo que guardar primera y segunda si se comparan tiempos. Sin envío automático. Pendiente aceptación física TCL y verificación HTTP independiente. ECO-TOUCH-01 iPhone 8/8 OK registrado; TT-06.5 ABIERTO. VIS-LAYOUT-03 aceptación independiente pendiente.


## DEVICE-TCL-02B — Integración en curso (2026-12-08)
PR #125: perfil Estudio inicial automático en viewport 600–1100 px salvo selección explícita; orientación sin recarga, panel derecho en horizontal y preferencias persistentes, vertical usa menús móviles cerrados al entrar. Roboto preferente en Android. Regresión Chromium 699×981, 1049×535 y escritorio añadida; CI/OBS-GATE pendientes. No afirmar continuidad de audio físico ni posición exacta hasta pruebas específicas. TT-06.5 abierto.


## DEVICE-TCL-02C.3 — Anclaje de posición (2026-12-08)
CI #883 y Wiki Build #913, laboratorio independiente, ambos OBS-GATE y regresión Eco PCM confirmados OK en 64a1c692. Se añade anclaje semántico de celda Eco o contenido visible antes de rotación, ajuste de scroll tras reflow sin sustituir DOM ni reiniciar audio y prueba de intersección de celda activa con viewport libre de cabecera. Nueva revisión pendiente de CI. No implica igualdad de posición en píxeles ni aceptación física; TT-06.5 abierto.


## DEVICE-TCL-02D — Publicación y aceptación física pendiente (2026-12-08)
PR #125 fusionada en `bd2383ab3c0947fdc412d9001e69d93bd7c30532`; head validado `62edb15e9114495ac800a66eb4d35c372427d93c`. CI #885 y Wiki Build #915 success; producción CI #886 (48040995317), Wiki Build #916 (48040995358), Pages #640 (48040995307), laboratorio independiente y los tres OBS-GATE success. Logs producción: DEVICE-TCL-02C.3 vertical 699×981, cabecera 103, celda top 127.515625; horizontal 1049×535, cabecera 64, celda top 88.15625; separación relativa 24.515625/24.15625 px. DEVICE-TCL-02C PCM sintético, identidad nodo, reproducción/pausa, preferencias ambos paneles PASS; C.4 limpieza PASS. No acredita síntesis física DaveFX, contraste físico, posición horizontal ni igualdad universal de píxeles. Aceptación agrupada TCL pendiente: (1) Alto contraste en color/tinta; (2) XMind Color provisional y persistencia; (3) Roboto, legibilidad y tamaño; (4) vertical Estudio y acceso manual a paneles; (5) horizontal y recuperación de preferencias independientes; (6) rotación en lectura/pausa, mismo nodo visible, plegado y controles Eco. Piloto https://pablogonzalezruiz.github.io/AstroXmind/fuentes/piloto-layout-v2/; banco de contraste https://pablogonzalezruiz.github.io/AstroXmind/laboratorio-contraste/; diagnóstico https://pablogonzalezruiz.github.io/AstroXmind/laboratorio-dispositivo/. No repetir pruebas físicas aceptadas ni KEY-03. TT-06.5 permanece ABIERTO. No inferir aceptación física de CI. Pages #640 deploy success; comprobación HTTP independiente pendiente.


## TCL-FIX-01/02/03 — Incidencias físicas (2026-12-08)
Usuario TCL confirma TCL-02.01 alto contraste OK, 02.02 XMind Color OK, 02.03 tipografía funcional OK con petición de campo numérico y botones −/+. TCL-02.05 FAIL: sinopsis derecha no abre en horizontal; sospecha de ambos paneles inicialmente ocultos. 02.04 vertical y 02.06 Eco pendientes. No repetir 01/02. Se añade stepper accesible, reglas explícitas de geometría para panel derecho y regresión Chromium con almacenamiento limpio, contenido visible, expansión independiente y persistencia tipográfica. Pendiente validar y publicar; TT-06.5 abierto.


## TCL-FIX-06 — Publicación de correcciones y aceptación física focalizada (2026-12-08)
PR #126 fusionada en `41d3e060fd33d6e7ed2a5474c6683f461beff2c0`, head validado `a7fc067dc2a32d8d7c8b03b50e0ccad9ba2827e3`. CI #889 y Build #919 SUCCESS; producción CI #890 (48045934383), Build #920 (48045934690), Pages #642 (48045934320) build/deploy SUCCESS; laboratorio independiente, Chromium y los tres OBS-GATE SUCCESS. Evidencia específica docs/observability/evidence/tcl-fix-01-03.json conserva contrato y limita archivos al cambio. Chromium horizontal 1049×535: panel izquierdo 300 px, central 557 px, derecho 192 px; al cerrar derecho central 749 px, al cerrar izquierdo central 857 px; enlaces sinopsis 168 px. Selector numérico 14–28 px con −/+ de 1 px, edición directa y persistencia. Conservación Eco PCM sintético y anclaje visible. Aceptación física previa TCL-02.01 y 02.02 OK definitivos; NO repetir. 02.03 funcional OK antes de mejora, ahora verificar únicamente control numérico, botones y persistencia; 02.04 vertical pendiente; 02.05 horizontal FAIL anterior, corrección publicada pendiente de comprobación física; 02.06 Eco/rotación pendiente. Piloto https://pablogonzalezruiz.github.io/AstroXmind/fuentes/piloto-layout-v2/?mode=study. Si preferencias antiguas ocultan paneles, abrir ambos manualmente y probar independencia; para arranque por defecto usar sesión nueva sin almacenamiento previo (pestaña incógnito nueva). No borrar preferencias personales innecesariamente. No equiparar CI a aceptación física ni síntesis real. TT-06.5 ABIERTO. Confirmación HTTP independiente no realizada.


## DEVICE-TCL-02 — Aceptación física agrupada (2026-12-08)
Pablo confirma expresamente desde TCL NXTPAPER 14 los seis criterios del formulario CHAIN-01: 01 Alto contraste OK; 02 XMind Color OK; 03 Tipografía OK; 04 Vertical OK; 05 Horizontal OK; 06 Lectura Eco OK. 6/6 OK, 0 FAIL, sin observaciones. Se da por aceptado DEVICE-TCL-02 en el alcance del formulario enviado; el resultado horizontal sustituye el FAIL anterior declarado. Última publicación funcional registrada: PR #126, Pages #642; el formulario utilizado no identifica explícitamente el número de despliegue ni certifica individualmente los botones −/+ (03 comprueba tamaño y persistencia), por lo que no atribuir evidencia específica adicional sin confirmación. No repetir los seis criterios aceptados. TT-06.5 permanece ABIERTO. Mantener pendientes independientes (incluida aceptación de exportación nativa XMind y VIS-LAYOUT-03 si aún no consta cierre), sin generalizar resultados a otras plataformas ni a todo el corpus.


## TCL-FONT-01 — Integración y publicación (2026-12-08)
PR #127 fusionada en 1f342db8a117bc9a938a63f0d43034e7d66dfcbb, head bf4612010a1eff4047d3367e00aad2d63da5689b. CI #896 y Wiki Build #926 SUCCESS, laboratorio y ambos OBS-GATE OK. Chromium confirmó modalidad nativa, fallback forzado, salida real, restauración de cabecera, estado compartido, persistencia y Eco PCM sintético. Producción Wiki Build #927 (48052090236) y Pages #645 (48052090328) build/deploy y OBS-GATE SUCCESS; CI #897 (48052090429) SUCCESS. Evidencia producción: 2026-12-08T11:43:07.8950554Z [TCL-FONT-01-FALLBACK] {"insideFrame":true,"forcedFallback":true,"eco":true} 2026-12-08T11:43:08.0414071Z [TCL-FONT-01] {"insideFrame":true,"fullscreenMode":"native","shared":true,"persisted":true,"eco":true} 2026-12-08T11:43:08.3796407Z [OBS-GATE] OK . Aceptar físicamente solo TCL-FONT-01: acceso a controles en fullscreen, cambio de perfil, tamaño numérico y −/+, continuidad Eco, salida/restauración, persistencia. Piloto https://pablogonzalezruiz.github.io/AstroXmind/fuentes/piloto-layout-v2/?mode=study. No repetir DEVICE-TCL-02 aceptado 6/6; TT-06.5 permanece ABIERTO. HTTP independiente no comprobado; PCM sintético no sustituye audio físico. No declarar aceptación física hasta respuesta del usuario.


## TCL-FONT-01 — Aceptación física (2026-12-08)
Pablo confirma en formulario CHAIN-01 PR #127 / Pages #645: 01 disponibilidad en pantalla completa OK, 02 perfil cromático OK, 03 tamaño numérico y botones −/+ OK, 04 lectura Eco durante cambio OK, 05 salida y restauración OK, 06 persistencia OK. 6/6 OK, cero FAIL, sin observaciones. TCL-FONT-01 CERRADO en el alcance probado. DEVICE-TCL-02 conserva aceptación 6/6; no repetir ambos bancos. TT-06.5 permanece ABIERTO: no extrapolar estas pruebas a todos los casos ni otros entornos. No se requieren correcciones funcionales derivadas de este formulario.
