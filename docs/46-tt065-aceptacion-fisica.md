# TT-06.5 · Banco de aceptación física Eco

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


Estado: ejecución parcial en Windows Chrome; ver actualización operativa y registro #93. Fecha: 06-12-2026. Base funcional: 9dc82be8ac3fd483d25d4a9a5535a4330ace4848. Antes de empezar confirmar Pages de esta revisión o sucesora y anotar SHA, navegador/versión, sistema/versión, dispositivo, orientación y fecha. No usar datos privados ni guardar cambios de producción. Cada caso se registra por dispositivo con OK / FAIL / BLOQUEADO / NO APLICA, evidencia saneada y pasos reproducibles. Ninguna prueba automatizada equivale a aceptación física.

## Entornos y URLs

- W: Windows, Chrome actualizado, ratón y teclado. I: iPhone, Safari, táctil. A: Android, Chrome, táctil. Ejecutar todos salvo aquellos expresamente limitados.
- T: https://pablogonzalezruiz.github.io/AstroXmind/componentes/tree-table/ (Resultado, ejemplo editable, perfil estudio, banco de numeración y plegado).
- M: https://pablogonzalezruiz.github.io/AstroXmind/fuentes/legislacion/000_constitucion-1978/1830-articulo-159/ (Markdown legal; no presupone elaboración TreeTable).
- X: documento de Fuentes que contenga realmente Markdown y TreeTable visibles. Si no existe publicado, marcar BLOQUEADO y crear fixture MDX sintético bajo el procedimiento de navegación; no inventar URL ni alterar legislación.
- E: vista previa de editor del laboratorio T, sin guardar.
- N: documento con raíz nativa ref-xm, o fixture sintético si no existe publicado. No confundir referencias HTML ordinarias con identidad nativa.
- Control Aurora: página previamente utilizada por Pablo, no modificar datos ni audio histórico. Si no está accesible, marcar BLOQUEADO.

## Casos

| ID | Entorno/página | Acción | Resultado esperado |
|---|---|---|---|
| 01 | W I A / T | Primera lectura con caché fría | DaveFX local, progreso visible o fallo diagnosticado; sin voz del navegador |
| 02 | W I A / T | Segunda lectura con caché caliente | Reutilización sin recargar página; anotar tiempos medidos sin umbral inventado |
| 03 | W I A / T | Leer tabla completa | Orden semántico correcto; un único audio |
| 04 | W I A / T | Leer contador original | Se pronuncia si pertenece al texto original |
| 05 | W I A / T | Leer contador editorial | No se pronuncia; seleccionar solo el contador no reproduce contenido ajeno |
| 06 | W I A / T | Leer descriptor no legible | Se omite, incluidos rótulos visuales |
| 07 | W I A / T | Plegar rama y leer tabla | Revela nodos necesarios; restaura plegado al finalizar |
| 08 | W I A / T | Detener en nodo antes plegado | Restaura plegado y elimina resaltado |
| 09 | W I A / T | Seleccionar palabra dentro de celda | Audio exclusivo de la palabra seleccionada |
| 10 | W I A / T | Seleccionar dentro de texto con énfasis/enlace | Límites exactos y sin controles |
| 11 | W I A / T | Selección entre dos celdas, con número original y editorial | Extremos parciales, orden semántico; no lee editorial |
| 12 | W I A / T | Seleccionar desde mitad de frase y Leer desde aquí | Comienza en el carácter seleccionado y sigue hasta final |
| 13 | W I A / T | Leer selección en bucle y detener tras dos repeticiones | Exactamente la selección cada vez, sin audio residual |
| 14 | W / T M | Botón derecho sobre selección | Menú Eco; selección no perdida al pulsar acción |
| 15 | W / T M | Mayús+F10, Tab, Enter y Escape | Acceso al menú, foco usable, cierre sin audio involuntario |
| 16 | I A / T M | Selección táctil, ajustar asas, elegir acción | Rango correcto; menú nativo no impide uso de Eco |
| 17 | W I A / M | Leer documento | Orden de párrafos/listas sin leer controles ni procedencia |
| 18 | W I A / M | Leer selección parcial y desde selección | Coincide con texto marcado |
| 19 | W I A / X | Leer documento mixto | Prosa, tabla, prosa; ninguna celda duplicada |
| 20 | W I A / X | Leer apartado con tabla y subapartados | Incluye descendientes, no siguiente apartado hermano |
| 21 | W I A / X | Iniciar lectura desde tabla del árbol lateral | Solo esa tabla; nodo activo sincronizado |
| 22 | W I A / M X | Avanzar entre encabezados | Apartado activo correcto y scroll lateral no mueve ventana por sí solo |
| 23 | W I A / T M | Pausa y reanudar | Detiene audio; reanuda desde comienzo del segmento, sin duplicar sesiones |
| 24 | W I A / T M | Anterior/siguiente, también en pausa | Segmento correcto y resaltado coherente |
| 25 | W I A / T M | Cambiar velocidad | Voz a velocidad elegida sin segunda sesión |
| 26 | W I A / T M | Desactivar y reactivar seguimiento | No fuerza scroll mientras desactivado; resaltado sigue |
| 27 | W I A / T | Pantalla completa, girar dispositivo, salir | Dock usable, texto no tapado, plegado conservado |
| 28 | W I A / T M | Temporizador 5 minutos | Detención al vencimiento, limpia sesión; anotar suspensión del navegador |
| 29 | W I A / T X | Iniciar otra tabla durante lectura | Cancela sesión anterior, restaura estado y resalta nueva |
| 30 | W I A / X | Detener durante tabla mixta | Restaura todas las tablas visitadas, limpia árbol y texto |
| 31 | W I A / T M | Recarga/navegar a otra página durante audio | No queda audio huérfano; sin prometer continuidad entre documentos |
| 32 | W I A / T M | Cambiar pestaña/app y volver | Registrar si continúa, pausa o se interrumpe; no certificar segundo plano |
| 33 | I A / T M | Bloquear pantalla y desbloquear | Registrar comportamiento real y capacidad de recuperación |
| 34 | W I A / T M | Interrupción del audio por otro medio/llamada simulada segura | Registrar recuperación; no doble audio |
| 35 | W I A / T | Fallo de carga: sin conexión antes de primera carga (perfil de prueba) | Mensaje saneado, sin bloqueo permanente; reintento tras recuperar conexión |
| 36 | W / E | Editar y plegar vista previa sin guardar; leer | No altera publicado; estado de lectura local |
| 37 | W I A / N | Plegar/desplegar y cambiar vista | Identidad raíz estable si existe referencia única; no cambia con prefijo de vista |
| 38 | W / N | Copia de tabla con identidad duplicada, solo fixture local | No declara ambas persistentemente identificadas |
| 39 | W I A / T M | Fallo/parada y abrir diagnóstico local | Código estable sin texto leído, token, URL privada ni identificador personal |
| 40 | W I A / Aurora | Comprobar reproducción histórica y menú propio | Sin regresión ni modificaciones de datos |
| 41 | W I A / X | Selección parcial que atraviesa Markdown y tabla | Exploratoria; registrar limitación actual, no dar por soportada |
| 42 | W I A / N | Tabla sin raíz única/ref-xm | Fallback explícitamente local, no persistencia falsa |

## Criterios de cierre

Obligatorios: 01–31, 35–40 cuando aplicables, con evidencia de los tres entornos; cualquier fallo de audio doble, lectura editorial/descriptiva, pérdida de selección, restauración, privacidad, navegación o resaltado bloquea el cierre de la capacidad afectada. Casos 32–34 y 41 exploratorios: documentar resultado y limitaciones, no prometer continuidad en segundo plano ni selección mixta exacta. Caso 42 verifica degradación deliberada; no exige inventar IDs. No cerrar TT-06.5 si falta un entorno o fixture necesario. TT-07, Matrix/Tree y navegación entre páginas tienen sus propias puertas.

## Registro de ejecución (copiar por entorno)

| ID | Dispositivo/navegador | SHA | Estado | Observado / esperado | Evidencia saneada / código |
|---|---|---|---|---|---|
| 01 | | | NO EJECUTADO | | |

Pablo puede informar por lotes, p. ej. W 01–08 OK; W 09 FAIL: lee frase completa. No incluir contenido privado ni credenciales. Registrar defecto, prioridad, reproducción, revisión correctora y revalidación; no sustituir resultados físicos con CI.

## DEVICE-TCL-01 — plataformas prioritarias (2026-12-08)
Por decisión del usuario, Windows/Chrome y TCL NXTPAPER 14/Android/Chrome son plataformas prioritarias de aceptación de estudio; iPhone/Safari se mantiene como compatibilidad y regresión, sin invalidar criterios físicos históricos de TT-06.5. Medir viewport CSS, DPR, orientación, capacidades de entrada y geometría real; no identificar el dispositivo por UA ni inferir dimensiones CSS de la resolución física. Priorizar horizontal/vertical, selección Eco, Piper, plegado/flotabilidad, luego contraste monocromático y lápiz; PWA/offline y manuscrita quedan como investigación posterior, no promesas. Laboratorio local voluntario `/laboratorio-dispositivo/`, informe saneado sin UA, textos seleccionados, tokens, URLs privadas ni envío automático. OBS-GATE obligatorio. No cerrar TT-06.5; VIS-LAYOUT-03 pendiente de aceptación propia.

### ECO-TOUCH-01 — aceptación física iPhone
Usuario confirma explícitamente 8/8 OK (selección Markdown y TreeTable, barra inferior, tiradores, lectura selección, bucle, desde aquí y cierre). PR #123, producción bdc5de8529e3ebb75665c8ff8d776a4a00f461d8; CI #871, Pages #637 y Wiki Build #901 SUCCESS; 349/349 build y 67/67 OBS-GATE, Chromium táctil ambas representaciones PASS. No extrapolar a Android ni cerrar TT-06.5.


## DEVICE-TCL-02 — Aceptación física agrupada (2026-12-08)
Pablo confirma expresamente desde TCL NXTPAPER 14 los seis criterios del formulario CHAIN-01: 01 Alto contraste OK; 02 XMind Color OK; 03 Tipografía OK; 04 Vertical OK; 05 Horizontal OK; 06 Lectura Eco OK. 6/6 OK, 0 FAIL, sin observaciones. Se da por aceptado DEVICE-TCL-02 en el alcance del formulario enviado; el resultado horizontal sustituye el FAIL anterior declarado. Última publicación funcional registrada: PR #126, Pages #642; el formulario utilizado no identifica explícitamente el número de despliegue ni certifica individualmente los botones −/+ (03 comprueba tamaño y persistencia), por lo que no atribuir evidencia específica adicional sin confirmación. No repetir los seis criterios aceptados. TT-06.5 permanece ABIERTO. Mantener pendientes independientes (incluida aceptación de exportación nativa XMind y VIS-LAYOUT-03 si aún no consta cierre), sin generalizar resultados a otras plataformas ni a todo el corpus.


## TCL-FONT-01 — Aceptación física (2026-12-08)
Pablo confirma en formulario CHAIN-01 PR #127 / Pages #645: 01 disponibilidad en pantalla completa OK, 02 perfil cromático OK, 03 tamaño numérico y botones −/+ OK, 04 lectura Eco durante cambio OK, 05 salida y restauración OK, 06 persistencia OK. 6/6 OK, cero FAIL, sin observaciones. TCL-FONT-01 CERRADO en el alcance probado. DEVICE-TCL-02 conserva aceptación 6/6; no repetir ambos bancos. TT-06.5 permanece ABIERTO: no extrapolar estas pruebas a todos los casos ni otros entornos. No se requieren correcciones funcionales derivadas de este formulario.


## TT-06.5 — Matriz consolidada (2026-12-08)
Consultar [auditoría por dispositivo](audits/2026-12-08-tt065-matriz.md) para casos 01–42, evidencia y cola. No repetir KEY-03, W 04–14, DEVICE-TCL-02 ni TCL-FONT-01. Próximo banco mixto W y regresiones automatizables, después TCL. TT-06.5 permanece ABIERTO.
