# DEVICE-TCL-02 — Alto contraste y orientación

Aprobado por Pablo el 08-12-2026. Un único perfil cromático de alto contraste para Windows y TCL en modo color o tinta; conservar perfiles existentes. No asumir que el navegador detecta el modo físico NXTPAPER.

Diagnóstico físico DEVICE-TCL-01: viewport CSS horizontal 1049×535, vertical 699×981; pantalla CSS 1050×700 y 700×1050 respectivamente, DPR 2.29. Dedo y lápiz observados, cinco puntos táctiles. Piper reutilizado: inicio de audio 3909.2 ms horizontal (cancelación voluntaria), 4393.2 ms vertical (finalización OK, total 10163 ms). Primera carga ~17 s según medición manual, no conservada como medición de etapa. Teclado, selección, pantalla completa y contraste físico aún pendientes. No publicar JSON originales.

Perfil cromático independiente del modo de página: blanco sobre grises neutros desde oscuro hacia menos oscuro por profundidad, mínimo 7:1; separar numeración, descriptores, foco y lectura activa mediante contornos y estructura, sin alterar semántica ni texto. Paleta candidata en config/profiles/device-tcl.json, no definitiva hasta prueba física.

Perfil de distribución optativo: vertical Estudio, ambos paneles cerrados al entrar o girar; acceso manual a ambos. Horizontal restaura preferencias de paneles; panel derecho podrá ser desplegable si no cabe. No recargar ni sustituir DOM de una sesión Eco activa al girar; conservar nodo, plegado, posición y audio. Verificar comportamiento del modo de página existente antes de integrar; no afirmar que la conservación ya funciona. No alterar Aurora ni KEY-03. OBS-GATE obligatorio, Chromium a dimensiones medidas y escritorio, prueba física TCL color y tinta. TT-06.5 permanece abierto.

Estado: banco independiente inicial; integración en wiki, controles y publicación pendientes.
