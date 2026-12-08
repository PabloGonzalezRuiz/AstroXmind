# DEVICE-TCL-02 — Alto contraste y orientación

Aprobado por Pablo el 08-12-2026. Dos perfiles cromáticos independientes: Alto contraste para Windows y TCL en modo color o tinta, y XMind Color; conservar perfiles existentes. No asumir que el navegador detecta el modo físico NXTPAPER.

Diagnóstico físico DEVICE-TCL-01: viewport CSS horizontal 1049×535, vertical 699×981; pantalla CSS 1050×700 y 700×1050 respectivamente, DPR 2.29. Dedo y lápiz observados, cinco puntos táctiles. Piper reutilizado: inicio de audio 3909.2 ms horizontal (cancelación voluntaria), 4393.2 ms vertical (finalización OK, total 10163 ms). Primera carga ~17 s según medición manual, no conservada como medición de etapa. Teclado, selección, pantalla completa y contraste físico aún pendientes. No publicar JSON originales.

Perfil cromático independiente del modo de página: blanco sobre grises neutros desde oscuro hacia menos oscuro por profundidad, objetivo 7:1, mínimo 4.5:1 tras aprobación visual de cinco niveles; separar numeración, descriptores, foco y lectura activa mediante contornos y estructura, sin alterar semántica ni texto. Paleta candidata en config/profiles/device-tcl.json, no definitiva hasta prueba física.

Perfil de distribución optativo: vertical Estudio, ambos paneles cerrados al entrar o girar; acceso manual a ambos. Horizontal restaura preferencias de paneles; panel derecho podrá ser desplegable si no cabe. No recargar ni sustituir DOM de una sesión Eco activa al girar; conservar nodo, plegado, posición y audio. Verificar comportamiento del modo de página existente antes de integrar; no afirmar que la conservación ya funciona. No alterar Aurora ni KEY-03. OBS-GATE obligatorio, Chromium a dimensiones medidas y escritorio, prueba física TCL color y tinta. TT-06.5 permanece abierto.

Estado: banco independiente inicial; integración en wiki, controles y publicación pendientes.

## Revisión aprobada en conversación (08-12-2026)
Escala de cinco niveles #080808, #202020, #383838, #505050 y #686868, con blanco; profundidades adicionales conservan último color. El objetivo 7:1 no se alcanza en todos los niveles; mínimo 4.5:1. Roboto en Android y Segoe UI en Windows mediante lista de fuentes locales con fallback del sistema, 1.125rem (18px con raíz 16px), peso normal 400, negrita 700, interlineado 1.5. Tamaño configurable en integración futura. XMind Color se autoriza como segundo perfil; colores del banco son propuesta provisional, no extraídos de mapa original. Configuración de fondo y borde por nivel, texto global inicial; falta personalización completa de texto por nivel, esquema y consumo en TreeTable. No afirmar equivalencia visual con mapas originales. 

## DEVICE-TCL-02A — Integración inicial
Selector global opt-in en documentos TreeTable, persistencia local del perfil y tamaño 14–28 px nominales; CSS por profundidad con límite en nivel 4. No reconstruye tablas. Validación CI y Chromium pendiente; orientación y fuentes específicas por plataforma pendientes. TT-06.5 abierto.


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


## TCL-FONT-01 — Integración y publicación (2026-12-08)
PR #127 fusionada en 1f342db8a117bc9a938a63f0d43034e7d66dfcbb, head bf4612010a1eff4047d3367e00aad2d63da5689b. CI #896 y Wiki Build #926 SUCCESS, laboratorio y ambos OBS-GATE OK. Chromium confirmó modalidad nativa, fallback forzado, salida real, restauración de cabecera, estado compartido, persistencia y Eco PCM sintético. Producción Wiki Build #927 (48052090236) y Pages #645 (48052090328) build/deploy y OBS-GATE SUCCESS; CI #897 (48052090429) SUCCESS. Evidencia producción: 2026-12-08T11:43:07.8950554Z [TCL-FONT-01-FALLBACK] {"insideFrame":true,"forcedFallback":true,"eco":true} 2026-12-08T11:43:08.0414071Z [TCL-FONT-01] {"insideFrame":true,"fullscreenMode":"native","shared":true,"persisted":true,"eco":true} 2026-12-08T11:43:08.3796407Z [OBS-GATE] OK . Aceptar físicamente solo TCL-FONT-01: acceso a controles en fullscreen, cambio de perfil, tamaño numérico y −/+, continuidad Eco, salida/restauración, persistencia. Piloto https://pablogonzalezruiz.github.io/AstroXmind/fuentes/piloto-layout-v2/?mode=study. No repetir DEVICE-TCL-02 aceptado 6/6; TT-06.5 permanece ABIERTO. HTTP independiente no comprobado; PCM sintético no sustituye audio físico. No declarar aceptación física hasta respuesta del usuario.


## TCL-FONT-01 — Aceptación física (2026-12-08)
Pablo confirma en formulario CHAIN-01 PR #127 / Pages #645: 01 disponibilidad en pantalla completa OK, 02 perfil cromático OK, 03 tamaño numérico y botones −/+ OK, 04 lectura Eco durante cambio OK, 05 salida y restauración OK, 06 persistencia OK. 6/6 OK, cero FAIL, sin observaciones. TCL-FONT-01 CERRADO en el alcance probado. DEVICE-TCL-02 conserva aceptación 6/6; no repetir ambos bancos. TT-06.5 permanece ABIERTO: no extrapolar estas pruebas a todos los casos ni otros entornos. No se requieren correcciones funcionales derivadas de este formulario.
