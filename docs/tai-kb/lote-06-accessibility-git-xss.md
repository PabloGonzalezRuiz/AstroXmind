# Lote 06 — Accesibilidad, Git y seguridad
Borrador no publicado. Convocatoria 2025, ordinario 23-05-2026, turno libre, supuesto I, no reserva.

## kb-html-semantics — Semántica HTML y WCAG
HTML semántico expresa estructura y relaciones programáticamente, no solo apariencia. main identifica contenido principal; header contenido introductorio o navegación; nav navegación principal; section sección temática normalmente con encabezado; article contenido autónomo; footer pie de sección o página. Usar jerarquía lógica h1–h6 y tablas para datos tabulares, no maquetación. Los landmarks permiten navegar con tecnologías de asistencia; section solo constituye landmark region cuando tiene nombre accesible. WCAG 2.1: 1.3.1 información y relaciones, 2.4.1 evitar bloques, 2.4.6 encabezados y etiquetas. Reutilizar kb-html-structure como contexto sin duplicar frecuencia. Fuente de consulta https://www.w3.org/TR/WCAG21/ y https://html.spec.whatwg.org/

## kb-aria-menu — Estado de menús accesibles
aria-expanded="true" comunica desplegado y false plegado; actualizar estado en el control al cambiar visibilidad. Preferir button nativo con nombre accesible; aria-controls puede identificar contenido controlado. Ejemplo: <button aria-expanded="false" aria-controls="opciones">Opciones</button>. Un desplegable de navegación ordinaria puede seguir patrón disclosure; no usar role=menu salvo implementar patrón de menú de aplicación con teclado y foco apropiados. aria-haspopup indica tipo de popup, no estado abierto; tabindex gestiona foco, alt alternativa textual de imágenes. ARIA no implementa comportamiento automáticamente. Relación contextual kb-js-dom. Fuente https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/ y https://www.w3.org/TR/wai-aria-1.2/#aria-expanded

## kb-git-fetch — Sincronización con remoto
git clone crea copia local y configura normalmente origin. git fetch descarga objetos y referencias, actualiza referencias de seguimiento remoto según refspec y registra resultados en FETCH_HEAD por defecto; no integra cambios en rama actual. git pull ejecuta fetch y luego integra según configuración (merge/rebase o fast-forward); git push envía objetos y actualiza referencias remotas autorizadas. Ejemplo git fetch origin; git log HEAD..origin/main permite inspeccionar commits remotos antes de integrar. No confundir origin/main con rama local main. Existen opciones que modifican comportamiento por defecto. Fuente https://git-scm.com/docs/git-fetch

## kb-web-xss — Prevención XSS
Cross-site scripting: contenido no confiable interpretado como código activo en navegador de víctima. Tipos habituales almacenado, reflejado y basado en DOM. Prevención: codificación de salida contextual (HTML, atributo, URL, JS), validación de entrada como defensa complementaria, sanitización de HTML cuando se admite marcado, APIs seguras como textContent y autoescape de plantillas. Evitar innerHTML con datos no confiables. CSP es defensa adicional, no sustituto de codificación. HTTPS, redundancia y motor de base de datos no eliminan XSS. No confundir con SQL injection (consultas parametrizadas) ni CSRF. Reutilizar kb-js-dom y kb-html-structure como contexto. Fuente https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html

## METADATA-01
| Unidad | Origen | ID modelo 1 | ID modelo 2 | Respuesta técnica | Evidencia |
|---|---|---|---|---|---|
| kb-html-semantics | directo | `Libre-2026-2026Libre1Mod1:supuesto i:0:17` | `Libre-2026-2026Libre1Mod2:supuesto i:0:17` | c | A texto/provisional; B UID recuperado previamente |
| kb-aria-menu | directo | `Libre-2026-2026Libre1Mod1:supuesto i:0:18` | `Libre-2026-2026Libre1Mod2:supuesto i:0:16` | a | A texto/provisional; B pendiente |
| kb-git-fetch | directo | `Libre-2026-2026Libre1Mod1:supuesto i:0:19` | `Libre-2026-2026Libre1Mod2:supuesto i:0:20` | d | B texto/opciones; A pendiente |
| kb-web-xss | directo | `Libre-2026-2026Libre1Mod1:supuesto i:0:20` | `Libre-2026-2026Libre1Mod2:supuesto i:0:19` | a | B texto/opciones; A pendiente |
Cada unidad: una pareja candidata, dos ocurrencias, un año efectivo, cero certificadas. Grupo provisional = pareja de IDs; código editorial pendiente de contrato histórico. UID recuperados A17 q-623c5ba8d53694af340404d17a31ad51ca61a39102e47245b02963a1aae7d064; A18 q-9b2d440f76519d7d3de5b2cca0f47aa1804a1b9c0880ddf1e4c7fd25677c006f; B17 q-bc9b4250bc189f06cc37321f0856de7d5998cdc112ff6c2189e4b4ebde7c3575 (recuperado lote anterior); B19 q-5079f2fe1c6f48eeadcabf9432adee6cffa468d1ac07945a5c067c0a5b66374b; B20 q-8f85831ca02ea179e18f49d4de59fc7a40dfb423aeada5de53230a56062f5bb2. Resto pendiente. Asociaciones candidatas III.8, III.9. Fuentes técnicas no abiertas; ejemplos no ejecutados; definitivas no cotejadas. Recorridos candidatos global y 2026: cuatro unidades directas. No sumar referencias contextuales como cobertura.

Siguiente lote: cinco reservas supuesto I A/B 1–5: GitHub Actions workflows, Catalina Tomcat, estructura Git, algoritmos voraces, CREATE USER Oracle. Registrar reserva=true y no equiparar a pregunta normal para puntuación.

## CERT-04B — Identidad verificada contra bank.json
Prevalece sobre pendientes anteriores. Parejas A/B del supuesto I ordinario.

| A/B | UID A | UID B | A provisional |
|---|---|---|---|
| 17/17 | q-623c5ba8d53694af340404d17a31ad51ca61a39102e47245b02963a1aae7d064 | q-bc9b4250bc189f06cc37321f0856de7d5998cdc112ff6c2189e4b4ebde7c3575 | c |
| 18/16 | q-9b2d440f76519d7d3de5b2cca0f47aa1804a1b9c0880ddf1e4c7fd25677c006f | q-3eeeb6ed7cdaa6f77a13dc1e8b35ea3ebed193f86bfe4aa6c6e425ecdf0ddfa5 | a |
| 19/20 | q-5f9665e3996129ca7ae42e748e31d4c343774041d08638dc285fc33716e45e78 | q-8f85831ca02ea179e18f49d4de59fc7a40dfb423aeada5de53230a56062f5bb2 | d |
| 20/19 | q-d5485d4967931032d07c56114ed08ca5968f17dfe98d8afd6aab8d5d2052d4c3 | q-5079f2fe1c6f48eeadcabf9432adee6cffa468d1ac07945a5c067c0a5b66374b | a |
Todas las parejas de esta tabla tienen duplicate_group idéntico.
