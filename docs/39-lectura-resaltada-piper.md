# Lectura completa sincronizada con Piper

## Eco compartido · 16 de diciembre de 2026

El núcleo de [Eco](../src/lib/eco/eco-reading.mjs) coordina una lectura activa por ventana. Markdown, legislación, TreeTable y Aurora usan [Piper local](../src/lib/eco/piper-player.mjs) con DaveFX y los perfiles de CONFIG-01. Si no hay soporte o falla la carga o síntesis, solo se admite como respaldo una voz española marcada como local por el dispositivo. Sin ella se comunica el error. La página de preguntas y el índice de Aurora conservan su interfaz propia.

La wiki y el laboratorio independiente compilan los mismos módulos de `src/lib/eco/`. Ambos usan `scripts/prepare-piper.mjs`, que comprueba el SHA del modelo y reutiliza los archivos locales disponibles. La inferencia se ejecuta en el navegador. El laboratorio requiere sus dependencias de npm y acceso inicial a los activos si no están preparados.

Aurora conserva el árbol de apartados, la selección por pulsación prolongada y el temporizador personalizado. En Historia, «Usar narración sincronizada» permite aplicar a la selección el MP3 y las marcas originales por frase. El reproductor MP3 sigue disponible directamente. Al iniciar una modalidad se detiene la otra. En Android, cuando Media Session está disponible, se comunica el estado con el título genérico «Eco · AstroXmind». El texto y los identificadores editoriales no cambian.

## ECO-CACHE-01 · Diseño de audio persistente (2026-12-07)

Especificación canónica: [ECO-CACHE-01](47-eco-cache-audio.md). Diseño documentado, no implementado, posterior a la estabilización TT-06.5. Tres modalidades: generación automática al revisar y al modificar contenido previamente inscrito; manual autorizada desde árbol (página/apartado/descendientes); bajo demanda durante escucha, IndexedDB y publicación compartida opcional por lotes autorizados. Estados independientes de desarrollo, revisión humana, inscripción y audio; iconos accesibles y cobertura real. Claves por texto normalizado y perfil/receta, identidad persistente para manifiesto, deduplicación y regeneración incremental, fallback dinámico sin audio obsoleto. No ampliar permisos PAT ni publicar material privado; evaluar almacenamiento y costes con piloto medido, no decidir proveedor aún. Mantener Aurora intacta. OBS-GATE transversal. Prioridad actual: NORM-01, UI-01 / TT-06.5.15 y criterios restantes de R6-MD/KEY-01/02 y mixto/síntesis; KEY-03 aceptada, no repetir.


## TreeTable · DaveFX dinámico local

Modelo `es_ES-davefx-medium` de Piper (misma voz que Aurora), versión de origen `375a0fe641dea077c2a47b4e9a056d6da521eed3`; `scripts/prepare-piper.mjs` verifica SHA-256 y prepara activos del propio sitio. Dependencias fijadas: `@diffusionstudio/piper-wasm@1.0.0` (fuente y receta: https://github.com/diffusion-studio/piper-wasm), `onnxruntime-web@1.22.0` (fuente: https://github.com/microsoft/onnxruntime), fonemización eSpeak NG (fuente/licencia: https://github.com/espeak-ng/espeak-ng). El modelo tiene ficha pública: https://huggingface.co/rhasspy/piper-voices/blob/v1.0.0/es/es_ES/davefx/medium/MODEL_CARD. La inferencia se ejecuta en worker local con un hilo, WebAudio se desbloquea en el clic y se conserva la semántica TreeTable. Los activos se cargan bajo demanda; el modelo no se guarda en Git. No se envían textos ni se usa voz del sistema. El usuario debe aceptar voz y comportamiento físico; no cambiar el reproductor MP3 de Aurora.

## Auditoría histórica · H-ASTRO-01 · 30-11-2026

Base funcional integrada: [ad2d846](https://github.com/PabloGonzalezRuiz/AstroXmind/commit/ad2d8461d1b48b9cfa11b59da24ea08d2b6c0398), PR #67; base documental previa a esta auditoría: cebf41c. [Informe y hoja de ruta canónica](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/main/docs/audits/2026-11-30-h-astro-01.md). Los estados, cifras y prioridades fechados inferiores son históricos cuando discrepan de esta sección.

NAV-01–08 publicados según registros; CTX-01–05 y ED-01–04C integrados, ED-05 con aceptación editorial registrada y simulación sintética; CALL-05 programa TAI 2025 LIBRE aceptado (202 nodos editoriales + raíz técnica, 192 IDs oficiales, 37 fragmentos según continuidad), revisión documental/CPS pendiente. Catálogo con plantilla v6, vista plana y plegable; falta aceptación privada integrada. Aurora H-AURORA-01 cerrada por aceptación del usuario, mantenimiento únicamente; #63 restaura lector, #64 selección en dos pasos, #65 corrige arranque de bucle, #67 test con citas. No certificar validaciones móviles ni integración IA externa. No extraer componentes todavía.

Orden vigente: (0) QA-BASE: confirmar CI/Build/Pages del SHA, ejecutar check/build y diagnosticar reconstrucciones; (1) IDX-01/UX-CONTEXTO-01: aceptación privada de catálogo y operaciones reversibles; (2) CALL-05 restante: fuentes/CPS; (3) TEM-01/02: corpus y conversión trazable; (4) PISTAS-01 y EXAM-01; (5) LINK-01; (6) TEST-01, evaluar reutilización de test Aurora sin modificarlo; (7) COVER-01, aceptación integral TAI 2025; (8) PROG-03, segunda convocatoria; (9) backlog autorizado, incluida evaluación de Eco/tarjetas; (10) DIST-01/02 al final. REUSE-01 transversal. No importar datos ni avanzar sin puertas de aceptación.

Evidencia de esta auditoría: historial de commits, documentación de continuidad, package.json y búsqueda de incidencias/PR abiertos (sin resultados). Consultas de estados y ejecuciones para ad2d846 no devolvieron resultados; no equivale a CI verde ni fallo. No se ejecutó build, no se comprobó Pages ni almacén privado en esta sesión. No modificar código ni datos privados en el cierre documental.


Contrato Eco vigente: toque breve navega; pulsación prolongada ofrece Seleccionar texto; selección explícita abre menú común. #63 revierte Wake Lock; #65 corrige inicio de bucle, aceptación física pendiente.


## AURORA-07 · Pronunciación de títulos

La numeración inicial de títulos se verbaliza antes de sintetizar: «1.» se lee «Punto uno», «3.2.» se lee «Punto tres dos». Las marcas temporales conservan el texto literal y se regeneran junto con la narración. Los años y números dentro del texto permanecen sin cambios.

## AURORA-06 · Indicadores de página silenciosos

Los indicadores «Página N de M» nunca se narran. Si un cambio de página divide una frase dentro de dos párrafos, se sintetiza como una sola frase con DaveFX y ambos fragmentos visuales comparten su índice temporal. Se preservan los separadores y la paginación originales; no cambia el contrato de selección de Eco.

## Hito AURORA-05 · Eco (28-11-2026) — aceptado

Versión funcional de referencia: [c1c6a17](https://github.com/PabloGonzalezRuiz/AstroXmind/commit/c1c6a17eda25ffa3163247431b62f4707a356dd1), PR #47, CI y Build correctos. Pablo confirma la entrega. [Abrir Historia](https://pablogonzalezruiz.github.io/AstroXmind/aurora/republica-y-guerra-civil/).

### Contrato vigente

- Toque en Sinopsis: desplazamiento al título y de la barra de audio, selección visible azul de todo el apartado hasta antes del siguiente encabezado de nivel igual o superior y menú contextual. Incluye todos los descendientes. Pulsación prolongada o clic secundario y árbol Eco comparten el comportamiento de selección.
- Leer desde aquí: desde el comienzo del rango hasta el final del documento. Leer texto seleccionado: una vez, dentro del rango. Leer texto seleccionado en bucle: repetir ese intervalo hasta detener o elegir otra lectura.
- La selección visual temporal es independiente del resaltado original y de las notas. En Historia, con la narración sincronizada, las selecciones de texto se ajustan a los límites de frase de las marcas Piper; no se promete precisión por palabra.
- Componente compartido: `src/components/navigation/StudyReader.astro`. Narración sincronizada: `ReadingSync.astro`, con MP3 y marcas específicos de Historia. El motor común identifica la voz local de respaldo cuando la usa. El menú se sitúa en el body para evitar que el índice fijo lo cubra.

### Evidencia y pendientes

| Prueba en producción | Resultado |
| --- | --- |
| Apartado 3 | 1.093 palabras; incluye 3.1, 3.2 y 3.3, excluye 4 |
| Apartado 3.2 | 215 palabras; acaba en «acusado de rebelión», excluye 3.3 |
| Selección nativa y visual | Rango y resaltado azul presentes |
| Iniciar lectura en bucle y detener | Estado DaveFX · Repetición y audio reproduciéndose; detención correcta |
| CI y compilación | Correctos |

No se verificó un ciclo íntegro cronometrado ni la pulsación prolongada en hardware Android/iPhone. Pendientes: dicha prueba, precisión por palabra, generación DaveFX para otros documentos y subrayado editable persistente. Este hito no altera el desarrollo TAI.

## AURORA-01 · Biblioteca de apuntes

AURORA-02: el menú incluye «Leer texto seleccionado en bucle», que repite el rango exacto hasta detener la narración, iniciar otra lectura o salir de la página. El botón de detener queda visible durante la reproducción. El árbol lateral centra el documento activo cuando queda fuera de su zona visible, sin mover el contenido principal.

La carpeta `src/content/docs/aurora/` contiene los apuntes de Aurora. El índice `/aurora/` lista automáticamente los documentos de la carpeta publicados en el árbol. Historia conserva su ID, anotaciones, MP3 y marcas; su nueva ruta es `/aurora/republica-y-guerra-civil/` y la ruta anterior redirige. Todos los documentos de la carpeta reciben los controles de estudio compartidos. Las dos opciones contextuales leen desde el comienzo exacto de la selección o exclusivamente su rango, excluyendo notas y etiquetas de página. Utilizan la síntesis del navegador en castellano, no las marcas de frase de Piper: la voz depende del dispositivo. El audio Piper completo sigue disponible en Historia. El subrayado editable persistente y las marcas Piper por palabra quedan como ampliaciones posteriores. No se modifica el catálogo TAI.

## Estado histórico previo a la publicación · 28-11-2026

**HIST-LECT-02 — corrección y audio verificados localmente; pendiente de integración y despliegue.**

- Página publicada: https://pablogonzalezruiz.github.io/AstroXmind/republica-y-guerra-civil/
- Última versión de lectura confirmada en main: PR #40, merge `a533cf4e800cd29dcbcc4babe947c18545da882d`. Lee únicamente el texto marcado; contiene el defecto señalado por Pablo.
- Presentación previa: seis páginas numeradas con separadores; anotaciones originales en las páginas 1, 2, 3 y 6, y resaltado editorial en las páginas 4 y 5, sin fotos originales de estas dos últimas.
- Corrección recuperada en `5549b541649d4d8ae9cb44004f1872ef506b6078`: MP3 de 14:02, 128 fragmentos, tres pruebas específicas superadas, incluida la comparación íntegra con el HTML. No considerar cerrada la incidencia hasta verificar el despliegue.

### Requisito de aceptación

Leer todo el texto impreso original en orden, incluidas palabras y frases sin resaltar, con Piper `es_ES-davefx-medium` (castellano peninsular). Excluir notas manuscritas, controles del reproductor y etiquetas artificiales de página. Mantener las anotaciones, numeración, URL y texto original; los resaltados de estudio no afectan a qué se narra.

### Próximo paso histórico

1. Recuperar o completar el extractor de lectura íntegra y cotejar su salida con el texto original de las seis páginas.
2. Regenerar juntos el MP3 y las marcas temporales; ajustar el resaltado activo para abarcar también el texto sin marcas de estudio.
3. Actualizar la prueba para exigir cobertura textual completa, orden, ausencia de notas y duplicados, y sincronización.
4. Ejecutar compilación y pruebas, integrar los archivos coherentes, comprobar el despliegue y probar la reproducción en la misma URL. Registrar el commit, la duración y los resultados reales antes de cerrar HIST-LECT-02.

## Funcionamiento corregido
El documento de Historia conserva su Markdown, numeración y anotaciones. El reproductor utiliza un MP3 pregenerado con Piper `es_ES-davefx-medium` (castellano de España). Lee todo el texto original, marcado o sin marcar, y omite las notas manuscritas y etiquetas visuales de página. Las marcas superpuestas no duplican palabras. El resaltado activo amarillo es temporal e independiente de los colores de estudio.

El lector permite reproducir, pausar, buscar por tiempo, avanzar/retroceder por fragmento, cambiar velocidad y desactivar el seguimiento de pantalla. Verifica que las marcas temporales coinciden con el HTML compilado antes de habilitar el audio. No ejecuta el modelo en el dispositivo ni requiere servicio de voz en línea.

## Regeneración

Desde la raíz, con Node, Piper, FFmpeg y el modelo ONNX descargado por separado:

```sh
npx astro build
python scripts/generate-reading-audio.py dist/aurora/republica-y-guerra-civil/index.html /ruta/es_ES-davefx-medium.onnx public/audio/republica-y-guerra-civil
npm run build
```

El MP3 y las marcas se versionan juntos; el modelo no se incluye en el repositorio. Los datos de este documento no forman parte del motor genérico ni de futuras instalaciones limpias. El extractor, reproductor y prueba son reutilizables; los ficheros de audio y marcas pertenecen al documento concreto. La prueba integrada verifica el cotejo literal, el orden, los tiempos y que el reproductor no aparece en otros documentos.
