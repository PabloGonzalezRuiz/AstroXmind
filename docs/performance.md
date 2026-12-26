# Desarrollo y rendimiento · 0.5

## Inicio

[WORK-CLEAN](work-clean.md) documenta la medición de módulos con npm run audit:architecture, las pruebas públicas y las regresiones XMind.

Desde la raíz, usar Node 24 y `npm run dev:status`. El comando no instala ni accede a GitHub. Leer el SHA, comprobar la vigencia de origin/main antes de integrar, consultar sólo los apartados pertinentes de [contexto](work-context.json). El sufijo # en ese índice indica texto a buscar. Si faltan dependencias ejecutar npm ci. Los identificadores de tareas y sus resultados viven en la PR. No repetir lecturas de históricos o consultas por paso.

| Modo | Uso | Comprobación |
|---|---|---|
| FAST | Sólo los seis archivos enumerados en scripts/work.mjs | npm run check:fast comprueba índice, archivos históricos y regresiones de herramientas |
| UNIT | Solo archivos de prueba de las ocho familias de check | Ejecución de las familias afectadas sin compilar |
| STANDARD | Contenido, componente, estudio, laboratorio, navegación o Eco reconocidos | Familias relacionadas sin compilar en local |
| FULL | Rutas desconocidas, dependencias, cambios transversales, incertidumbre e integración funcional | npm run check:full ejecuta fast, check, build con regresiones renderizadas e integridad semántica |

Para elegir automáticamente usar `npm run check:affected`. La comparación local incluye el ancestro común, índice, archivos sin seguimiento y bajas. Sin base válida se intenta FULL y se debe resolver cualquier fallo de Git antes de integrar. La integridad semántica de transiciones opera sobre commits. Para validar una rama completa usar OBS_BASE con el SHA de la base de la PR. En local los cambios sin commit no acreditan esas transiciones. Los modos locales no sustituyen CI ni las pruebas específicas de dispositivo. Usar npm run dev para iterar y npm run build para producir el sitio. Evitar lanzar simultáneamente procesos que escriban en public/generated o dist.

## Verificación por impacto

En local, `npm run check:affected` ejecuta las familias seleccionadas en paralelo, hasta cuatro archivos a la vez. STANDARD no genera dist. Comprueba los contratos relacionados, sin certificar la geometría, los estilos ni el resultado de compilar MDX. Para verificar el sitio completo en local, ejecutar `npm run check:full`. La PR sigue compilando todo cambio de producto o contenido. Los pushes de main conservan la validación completa del sitio y el laboratorio.

En PR, solo FAST y UNIT omiten la construcción. Las pruebas experimentales de XMind se reservan para el motor, la tabla, el laboratorio semántico y cambios de alcance incierto. El CSS de TreeTable conserva la prueba de barra y el editor en navegador. Una modificación aislada del editor semántico conserva Chromium sin preparar los motores candidatos. Los módulos reconocidos de Eco conservan navegador y laboratorio. Los scripts de navegación reconocidos conservan el sitio. Ambos evitan la suite nativa incluso si se adjuntan su prueba unitaria asociada y evidencia. Una ruta desconocida activa FULL.

Medición local sobre eaac3b0f con Node 24, 250 páginas recién compiladas y dependencias instaladas. Las 355 regresiones con idénticos nombres pasaron de 55,53 a 17,75 s sobre el mismo dist. Cinco pruebas de vista previa se ejecutan en un archivo independiente. Los casos de geometría, plegado y lectura extraen una vez las tablas y barras publicadas, con ventanas aisladas. Los casos de página completa mantienen el documento completo. Las cifras son observaciones puntuales, no un límite de CI.

## Consolidación de #225

La clasificación está en [work.mjs](../scripts/work.mjs). En PR de contenido se conserva la validación y compilación del sitio y se evita instalar y compilar el laboratorio independiente. Las rutas inciertas activan la cobertura completa. Wiki valida los contratos de PR y conserva el paquete manual. Se elimina la segunda descarga y subida del mismo sitio tras integrar. Ver [publicación](19-operations-and-verification.md).

Comparación local con Node 24, mismas dependencias y árbol, sin Astro ni build. Navegación y 271 pruebas en ocho familias consecutivas frente a un proceso de pruebas con concurrencia cuatro. Orden A/B/B/A, 14,43 / 5,19 / 4,89 / 12,08 s. Medias de 13,26 a 5,04 s. Se conservan las familias individuales. La ejecución [previa](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49623546312) tardó 174 s en el trabajo principal, incluido el sitio. El tiempo local no estima minutos facturados.

Recuperación previa en 1cd097f6 de #225 y abbfa208 de main. Ver [WORK-CLEAN](work-clean.md) para la comparación de módulos. Revertir la integración desde una rama temporal con git revert -m 1 sobre el commit de fusión tras revisar cambios posteriores.

## Compilación de navegación

Medición local frente a `10453537`, una ejecución de `astro build` por versión con dependencias preparadas. Las 250 páginas pasaron de 58,82 a 39,79 s (−32 %). En 234 documentos se redujeron de 702 a 234 los análisis de página completa para referencias, grafo y exportación. La revisión semántica lee los metadatos una vez en vez de dos. El DOM se mantiene en memoria hasta terminar las exportaciones.

Coincidieron 841 de 848 archivos byte a byte, incluidos `navigation.json` y `references.json`. En los otros siete se comprobó la igualdad al normalizar el UUID aleatorio de FrameEjemplo y el orden de bloques CSS contiguos. El tiempo es una muestra local, sin estimación de facturación.

## Puntos de control históricos

- A · PERF-01/02. Base 33b41d8. En #221 CI y Wiki tardaron 111 y 87 s en PR, 117 y 15 s tras fusionar. Ejecuciones concurrentes, no sumar como espera. La [auditoría previa](stability/close-00.md) documenta la duplicación.
- B · PERF-03/05. Tres entradas de 450 815 bytes en total, con 463 repeticiones de líneas no vacías entre 1 294. Ahora 3 708 bytes. El [manifiesto](perf-history.json) conserva longitud, líneas y SHA-256 de los textos previos en su directorio original. La lectura adicional depende del dominio. No implica ahorro equivalente de cuota.
- C · PERF-06/09. Preparación inicial TT05 19,61 s y Piper 23,41 s en paralelo con check. TT05 reutilizado 0,34–0,60 s. Piper caliente 0,79–0,87 s. Piper ya evitaba descargar el modelo válido. Se evitan siete reescrituras de runtime comprobando bytes. Modelo y runtime dañados restaurados en copia aislada. Artículo 56 conserva validación y generación completa, 1,20 s. No se cachean índices ni referencias por su dependencia del árbol completo.
- D · PERF-10/12. [Inventario base](stability/coverage.json) de 44 archivos más tests/work.test.mjs. En la base, 265 pruebas de check y 355 tras build. Duración de las familias en segundos, navegación 0,48, catálogo 4,19, transformación 1,19, programa 0,69, editor 0,55, estudio 0,17, semántica 4,39, seguridad 1,94. Agrupar con concurrencia tres dio 14,63 s con carga concurrente. Sin mejora demostrada, se mantienen los grupos. Cuatro comprobaciones nuevas de selección, Git y caché.
- E · PERF-13/16. En PR funcional el sitio y astro-xmind-site pasan a CI. Wiki comprueba las herramientas independientemente. Requerir ambos resultados. Las PR exclusivamente de mantenimiento pueden omitir instalaciones y compilación del sitio y del laboratorio. El contenido publicado, los prompts y los manifiestos canónicos quedan fuera de esa excepción. Los pushes de main conservan las comprobaciones completas. Pages valida origen y SHA. Nunca promover un artefacto de PR. Se mantiene la compilación manual de Windows.
- F · FAST, STANDARD y FULL. Probar con npm run check:fast. Los escenarios de CSS, TreeTable, página, semántica y XMind ejercitan la selección por rutas, sin alterar los contenidos de producción.
- G · PERF-17/19. Usar dev:status para diagnóstico agrupado y dev:cost para antecedentes. Sin repetir controles verdes del mismo SHA y configuración. Al interrumpir seguir el formato de [continuidad](09-continuation.md).
- H · PERF-20/21. Una muestra local de npm ci 31 s, check 35,01 s, semantic:check 0,78 s y FAST 1,47 s. En los dos builds locales Astro produjo 250 páginas y pasaron 355 pruebas. El tiempo total pasó de 203,74 s a 130,70 s, de los que Astro consumió 100,49 y 58,08 s. El primer build coincidió con la reorganización de documentos de mantenimiento ajenos al sitio. La caché de Astro y la carga concurrente variaron. Comparar las ejecuciones de la PR perf/work-05 y del SHA fusionado para cifras remotas. No atribuir a cachés todo el efecto del calentamiento local.

## Integridad y reversión

La clave de recursos depende de SO, arquitectura, Node, scripts, pin y prueba de integridad. El commit TS fija sus dependencias y esbuild. Sólo se acepta la pareja de motor y licencias previamente certificada para Linux x64 Node 24, con receta exacta. Ante fallo recompilar desde el commit fijado y verificar licencias. Para renovar la prueba comparar dos reconstrucciones limpias y actualizar scripts/tt05-proof.json tras revisión. No confiar en hashes obtenidos de una caché. Los modelos usan SHA-256 propios. No cachear node_modules, datos de usuario ni el sitio final. Medir restauración y guardado antes de extender a Chromium. No se alteran las dependencias, motores o permisos.

Para forzar reconstrucción apartar localmente los ficheros generados de TT05 y Piper y volver a preparar. Para volver a la infraestructura previa revertir la PR en rama separada, ejecutar CI completa y comprobar la publicación del SHA esperado. Los hashes de la fase 0 se verifican en 33b41d8. La etiqueta y la fase 1 quedan fuera.

## Enero Lite · escalabilidad del corpus importado

La CI 51943523348 agotó el heap tras generar las 1.624 rutas de LEG-06. Las páginas estáticas repetían el índice entero y el árbol completo de documentos importados. Se publica la referencia a `navigation.json` (ya generado y validado); el diálogo de ramas lo solicita sólo cuando se necesita y mantiene el índice en memoria de la página. En desarrollo sigue disponible el índice inline actualizado. Si la primera importación requiere cargarlo, el usuario pulsa Seleccionar XMind una vez cargado; los fallos no guardan nada.

Para documentos del almacén plano `estudio-documentos/<id hexadecimal>`, el árbol conserva cada padre visible y enlazado desde su nivel, desplegando hijos del documento actual y de sus antecesores. La jerarquía, los identificadores, las migas, las referencias y la exportación completa no cambian. Las otras secciones conservan su política anterior. Se comprueba cada página contra el índice. No se aumenta el límite de memoria ni se deshabilitan comprobaciones.
