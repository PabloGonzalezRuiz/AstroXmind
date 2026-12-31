> **Histórico** · Las fechas, prioridades y estados siguientes corresponden al corte original. Consultar el [índice operativo](saneamiento/README.md).

# Verificación y auditoría vigentes

## Corte vigente TT-05 · 06-12-2026

**TT-05 · Plegado por celda — ACEPTADO (06-12-2026).** Pablo confirma en la wiki publicada el anclaje y los cinco grupos: originales (3), editoriales (4), mixto (4), largo (20), sin numeración (0); quedan visibles las observaciones sin número y no hay botón en el grupo sin números. Replegado estable. Base funcional `a323e79c8ffcff824cb229ad1f72979b4853a836`: [CI #700](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182695), [Build #733](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182693), [Pages #550](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182717) correctos; 333/333, cero fallos. [Banco publicado](https://pablogonzalezruiz.github.io/AstroXmind/componentes/tree-table/#tt05-banco-plegado). La prueba móvil espera la alerta real de solapamiento con límite de 2 s, sin eliminar la aserción.

**Contrato vigente:** en `foldMode=numbered` se pliega todo hijo con celda propia de numeración, sin importar procedencia ni formato; los hijos sin celda quedan visibles. No modificar plegado explícito de rama ni perfil clásico. La procedencia solo determina estilo y lectura: original negro negrita sobre transparente y legible; editorial blanco sobre negro y no legible. **TT-05 general sigue abierto:** siguiente, normalizar entrada/salida XMind: aceptar contadores automáticos nativos de entrada y materializar sus valores, formato y jerarquía; exportar ambas procedencias como celdas físicas editables, sin numeración automática de salida ni metadatos adicionales de procedencia; recuperar tipo por estilo en reimportación. Comprobar formatos alternativos y archivo guardado en Desktop, identidad, texto, estilos, recursos y jerarquía. No certificar esta normalización hasta pruebas reales; no repetir la aceptación de plegado. TT-06 lectura real después del cierre y autorización; OBS-GATE transversal, telemetría remota aplazada.

Los apartados anteriores se conservan como historial cuando discrepan de este corte.

## OBS-01 · 06-12-2026

Pruebas de catálogo de fases, códigos saneados, captura de error/rechazo/recurso, límites, borrado, correlación, deduplicación, agregados y metadatos CI; integración TT-05 con bundle real reproduce referencia ausente y alternativa de descarga, sin red ni contenido en el informe. Pendiente verificar artefactos remotos y aceptación del usuario. [Procedimiento](45-observabilidad.md).

Verificación local: `npm run check` (siete pruebas OBS incluidas), compilación de 239 páginas usando bundle fijado disponible y 329 regresiones de HTML generado correctas; ensayo adicional de compositor simulado confirma aviso de recorte detrás de barra con espacio para etiqueta. Núcleo TS aabead4: 239/239 y `npm run verify` completo. Verificar prebuild que recupera el pin, laboratorio separado y CI/Pages remotos.

## TT-05 UI · diagnóstico de descarga · 06-12-2026

Prueba de enlace real con bundle y página compilada: simular supresión de clic, verificar Blob del tamaño correcto, enlace visible y persistente, consola local de reconstrucción, revocación al editar. El mensaje «preparada» confirma bytes disponibles, no garantiza que el navegador haya guardado el archivo. Captura de Pablo solo muestra 404 favicon; no certifica que se completara la conversión. Favicon añadido; falta aceptación manual.

## TT05-UI-IDENTITY · 06-12-2026

MDX privado del usuario: 50 nodos/50 referencias reconocidas tras corregir lectura de anotación adyacente; título PATATA intacto. Prueba UI del bundle validó selección/reemplazo de texto sin perder ID, preservación de prefijo original, ausencia de espacio tolerada, y rechazo explícito de ID realmente ausente. Publicación/aceptación pendientes.

## TT-05 UI · 06-12-2026

239 páginas, 328 pruebas renderizadas; nueva prueba de página `/xmind/` y bundle real con fixture de dos tablas, edición y marcador, rechazo de cambios no soportados y cero llamadas de red. Check sin errores/advertencias. Ensayo privado V2: 50 celdas, exportación intacta por bytes y edición única conserva las ocho entradas no modificadas y resto de JSON. No se publica el archivo privado. Pendiente CI remoto/aceptación manual.

## TT-05 · validación Desktop V2 · 06-12-2026

V2 guardada en Desktop recibida y cotejada el 06-12-2026: 51/51 IDs, rutas, padres/orden, títulos, 11 asignaciones de marcadores y extensiones intactos; 50 nodos TreeTable. Propiedades de estilo y tema idénticas; regenerados 15 IDs de estilos de nodos, IDs del tema/hoja, revisionId y miniatura; manifiesto solo reordenado. Nueve entradas ZIP, recursos PNG idénticos, CRC y diagnósticos correctos. Reimportación V2 y vuelta sin cambio idéntica por bytes; segundo ensayo de edición en memoria PRUEBA TT-05→PRUEBA TT-05 V2 preserva todo el resto del JSON y ocho entradas. TS CI #652 y Astro CI #671, Build #704, Pages #521 y auditoría #32 correctos. Cierre de la validación Desktop del alcance vinculado, sin certificar todavía UI ni formatos automáticos no arábigos. Siguiente: integración de importación/exportación en interfaz TT-05, previa autorización.


## TT-05 · 06-12-2026

TS local 237/237 pruebas, verify completo e instalación limpia. Astro check correcto y 14 pruebas de catálogo, puente integrado programáticamente con núcleo real. Piloto 159: 50 referencias y 51 nodos; vuelta sin edición idéntica por bytes. Edición única con resto de content.json idéntico, otras ocho entradas por SHA y CRC correcto. Pendiente Desktop y verificación remota de entregas. [Evidencia](44-tree-table-roundtrip.md).

## Cierre TT-03.8 / TT-04 · 06-12-2026

Pablo confirma el 06-12-2026 que funciona la flotación del artículo 159 en FrameEjemplo (iPhone). TT-MOBILE-02 y TT-03.8/TT-04 cerradas por aceptación funcional: base `b6f8a75`, CI #669, Build #702 y Pages #519 correctos; 327 pruebas renderizadas. Siguiente tarea **TT-05 — round-trip oficial XMind ↔ PMD ↔ AstroXmind**, previa autorización. Mantener validación de guardado Desktop y formatos nativos pendientes; no adelantar TT-06. Las prioridades inferiores son históricas cuando discrepan.


## TT-MOBILE-02 · 05-12-2026

Base `4279462`: CI #668, Build #701, Pages #518 correctos; usuario reporta corte móvil en FrameEjemplo artículo 159. Verificado en Chrome que la previsualización tiene scrollport vertical de 70vh. Corrección: viewport estrecho usa scroll de página; listeners directos y cálculo desde offsetTop no transformado cuando pertenece a la celda. Nueva regresión JSDOM de FrameEjemplo comprueba número y contenido, ambos bajo el límite de las barras ante scroll interno sin captura exterior y geometría transformada atrasada. 327/327 pruebas renderizadas, check sin errores/advertencias. No acredita Safari físico, aceptación pendiente.

## TT-03.8 / TT-04 · 05-12-2026

TS `1995feb`: `npm run verify` completo local, 234 pruebas, API portátil, ejemplos e instalación limpia; prueba de funciones de enumeraciones desde paquete instalado. Astro: `npm run check` sin errores/advertencias (1 sugerencia); 13 pruebas de catálogo, 326 pruebas renderizadas y 238 páginas compiladas. Artículo 159: lectura concatena todos los apartados exactamente contra texto legal guardado, normalizando espacios únicamente; cinco originales, cero diagnósticos. FrameEjemplo: 12 ejemplos; prueba de selección y resaltado de ambas celdas. CI/Pages de esta nueva entrega y aceptación visual aún por confirmar.

## Aceptación TT-03.7 · 05-12-2026

Astro `7df945f`: CI #666, Build #699 y Pages #516 correctos. TS `6fc0ba4`: CI #650, 234/234 pruebas, lint, tipos, build y navegador correctos; fracaso final en verify:package por docs/native-writer.md. Aceptación expresa de Pablo registrada; no equivale a apertura/guardado Desktop comprobado.


## TT-03.7 · 05-12-2026

TT-MOBILE-01: CI #665, Build #698 y Pages #515 correctos en `1f00f7a`, aceptación física posterior de Pablo. TT-03.7: `npm run check` local correcto; compilación 238 páginas y 325/325 pruebas renderizadas tras ajustar los recuentos de ejemplos; 12/12 pruebas de catálogo, incluida enumeración mixta, diagnóstico y lectura. TS: 234 pruebas completas, tipos/lint/build; 4 pruebas específicas después de integrar roles descriptivos. XRB v0.4: 44 iconos (43 intactos + nuevo). Piloto 159 privado: 51 IDs/títulos/rutas, cinco prefijos marcados, CRC y diagnósticos correctos. Pendiente aceptación Desktop y wiki visual.

## TT-MOBILE-01 · Regresión de barra real · 05-12-2026

Prueba física negativa de Pablo tras `ecb21be`. Las dos pruebas anteriores falseaban la geometría del host mediante un elemento artificial; con HTML real y `nav` fijo, ambas fallan antes de corregir. Tras medir el elemento fijo real y omitir barras ocultas, pasan ambas y el conjunto 325/325; check sin errores ni advertencias. Aceptación iPhone aún pendiente.

## Regresión TT-MOBILE-01 · 05-12-2026

La prueba nueva falla antes de corregir (110 != 154 px) ante cambio de viewport sin scroll documental y pasa tras escuchar `visualViewport.resize/scroll`; comprueba también offsetTop. Check local correcto (0 errores/advertencias, 1 sugerencia); build local correcto (238 páginas, 325/325 pruebas). No sustituye una prueba física iPhone; aceptación abierta.

## Evidencia vigente · 05-12-2026

Base funcional `5ce18d596390bbea38336835e2c01fa927bf26f5`: [CI #662](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47552846729), [Build #695](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47552846704), [Pages #512](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47552846716), todos completados con éxito. CI incluye instalación bloqueada, check/build y laboratorio independiente. Historial y diffs confirman TT-03.1–03.6 y regresión de TOC móvil. No se repitieron pruebas locales ni aceptación iPhone/XMind/audio en la auditoría. [Informe y puertas de aceptación](audits/2026-12-05-state-handoff.md). Los estados inferiores no prevalecen frente a esta evidencia fechada.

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

Auditoría actual: [22-11-2026](audits/2026-11-22-project-audit.md), main b78362d, 101 pruebas correctas y CI/Pages success. Aceptación visual de FrameEjemplo y Acciones en iPhone pendiente. Los registros inferiores conservan sus fechas originales.

[Auditoría vigente del editor y propuesta contextual](audits/2026-11-19-editor-contextual.md). Base `da19c5b`: 79 pruebas, CI y Pages correctos; atajos comprobados en navegador. Las cifras siguientes son históricas; [NAV-08](audits/2026-11-18-nav08-handoff.md).


Revisión auditada el 18-11-2026: main `f3e2259d76ff62c2949b29a01292cd988b4b3e99`. [Informe](audits/2026-11-18-application-state.md). Los informes anteriores conservan sus resultados históricos.

| Comprobación local repetida | Resultado |
|---|---|
| npm ci | Instalación bloqueada correcta, sin cambiar lockfile |
| npm run check | 43 pruebas de dominio/referencias/ordenación; Astro check de 43 archivos sin errores, avisos ni hints |
| npm run build | Diez páginas más 404; catorce referencias validadas; 16 pruebas HTML/DOM correctas |
| npm run test:navigation:ordering | Una integración Astro real con orden ausente/duplicado y fechas separadas por 1 ms; correcta |
| npm run test:references:rebuild | Una integración con dos builds, caché y renombrado; correcta |

Total 61 pruebas; CI estándar ejecuta 59, las otras dos se lanzan explícitamente. Runtime local de esta auditoría: Node 24.22.3/npm 11.9.0; CI usa Node 22. Las regresiones comprueban ordinales consecutivos y la jerarquía real, además de invariancia frente a filesystem/ledger y exactitud de timestamps YAML.

## Evidencia remota y pública

[CI 44130965495](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/44130965495), [Wiki Build 44130965520](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/44130965520) y [Pages 44130965464](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/44130965464): completed/success, todos sobre f3e2259.

Diez páginas HTTP 200 el 18-11; navigation.json versión 2 con 1, 1.1, 2, 3, 3.1 y descendientes; references.json con catorce referencias. No se ejecuta ni se atribuye un despliegue nuevo a esta revisión documental.

## Límites y pendientes

jsdom comprueba bundles reales, DOM, foco/pestañas y apertura selectiva de celdas plegadas; no acredita layout, scroll real, fullscreen nativo o táctil. La inspección pública de hoy comprueba rutas e índices; no sustituye pruebas visuales. La validación completa de fragmentos se repite en build local.

Laboratorio: preparar raíz primero; check sin tsconfig propio puede alcanzar middleware raíz. Mantener deuda de aislamiento. Árboles grandes, listas múltiples, accesibilidad móvil y locales requieren revisión específica. No se repite ni remedia npm audit en este encargo; el workflow informativo previo no equivale a ausencia de vulnerabilidades.

NAV-04 debe probar contexto/ancla de cita y exclusión de código raw; NAV-05/07, retorno/foco/teclado; NAV-06, rama completa y salida sin red. Estas funciones ya están publicadas. La [auditoría más reciente](audits/2026-11-18-nav08-handoff.md) marca el alcance comprobado.

Laboratorio repetido el 18-11 tras preparar la raíz: npm ci correcto, Astro check de 43 archivos sin errores/avisos/hints y build de una página correcto. Se conserva la deuda de aislamiento TypeScript; no se modifica su configuración.

## Continuidad TT-05 · 2026-12-06 (16:55 CET)

Evidencia de sesión: banco real original/exportado, 27 nodos, 5 originales, 6 editoriales, dos cambios PATATA; jerarquía e IDs de nodos conservados según comparación previa. CI núcleo 47662227571; AstroXmind CI 47667194067, Wiki Build 47667194051, Pages 47667194063, reportadas correctas. Pendiente prueba física Desktop; no se reejecutan aquí. No publicar archivos privados.
