# TT-05 — Ida y vuelta XMind / PMD / AstroXmind

## Guardar como · Work 06-12-2026

La descarga preparada ofrece el nombre base editable, extensión fija `.xmind` o `.pmd.md`, enlace explícito y cancelación. Los nombres vacíos, separadores, caracteres incompatibles y nombres reservados de Windows se rechazan localmente; no se comunica el nombre al registro. El Blob permanece disponible hasta editar, cancelar, cerrar o generar otra copia. `ok` acredita solicitud al navegador, nunca escritura física. Check local sin errores, 239 páginas compiladas con telemetría de compilación desactivada y 334/334 pruebas de build, incluidas 5/5 TT-05. Pendientes CI/Pages y aceptación Desktop/navegador de la entrega.

## TT-05 · Numeración nativa y marcador gris · 06-12-2026

Contrato vigente, sustituye la propuesta de celdas físicas en XMind: numeración automática nativa para ambas procedencias; punto gris v0.5 distingue original legible de editorial no legible. Wiki mantiene celdas independientes y plegado aceptado. Núcleo cdd25c0 con CI verde; puente actualizado para contador compartido y edición sin duplicar número. Banco Desktop original inspeccionado: 5 originales, 6 editoriales, CRC correcto, marcador SHA-256 verificado. Banco reducido reproducible añadido a CI, sin publicar archivo íntegro ni identificadores privados. Pruebas de esta integración y apertura Desktop del resultado pendientes; formatos nativos no arábigos pendientes. TT-05 no cerrado.


## Corte vigente TT-05 · 06-12-2026

**TT-05 · Plegado por celda — ACEPTADO (06-12-2026).** Pablo confirma en la wiki publicada el anclaje y los cinco grupos: originales (3), editoriales (4), mixto (4), largo (20), sin numeración (0); quedan visibles las observaciones sin número y no hay botón en el grupo sin números. Replegado estable. Base funcional `a323e79c8ffcff824cb229ad1f72979b4853a836`: [CI #700](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182695), [Build #733](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182693), [Pages #550](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182717) correctos; 333/333, cero fallos. [Banco publicado](https://pablogonzalezruiz.github.io/AstroXmind/componentes/tree-table/#tt05-banco-plegado). La prueba móvil espera la alerta real de solapamiento con límite de 2 s, sin eliminar la aserción.

**Contrato vigente:** en `foldMode=numbered` se pliega todo hijo con celda propia de numeración, sin importar procedencia ni formato; los hijos sin celda quedan visibles. No modificar plegado explícito de rama ni perfil clásico. La procedencia solo determina estilo y lectura: original negro negrita sobre transparente y legible; editorial blanco sobre negro y no legible. **TT-05 general sigue abierto:** siguiente, normalizar entrada/salida XMind: aceptar contadores automáticos nativos de entrada y materializar sus valores, formato y jerarquía; exportar ambas procedencias como celdas físicas editables, sin numeración automática de salida ni metadatos adicionales de procedencia; recuperar tipo por estilo en reimportación. Comprobar formatos alternativos y archivo guardado en Desktop, identidad, texto, estilos, recursos y jerarquía. No certificar esta normalización hasta pruebas reales; no repetir la aceptación de plegado. TT-06 lectura real después del cierre y autorización; OBS-GATE transversal, telemetría remota aplazada.

Los apartados anteriores se conservan como historial cuando discrepan de este corte.


## Estado vigente y siguiente actuación · 06-12-2026

Interfaz local entregada y primeras exportaciones editadas abiertas correctamente en Desktop según aceptación del usuario. No repetir las comprobaciones ya acreditadas; queda ampliar el cotejo de archivos editados, reimportación y patrones nativos alternativos. Verificar conservación de identidad, texto, numeración estructural separada, marcadores y estilos; registrar fallos mediante el colector local y añadir regresiones conforme a OBS-GATE. La aceptación de todos los formatos no está certificada. Telemetría remota y beta pública aplazadas, no bloqueantes. Tras cierre del alcance TT-05 y autorización expresa, TT-06 lectura real y TT-07 navegación. Consultar [orden vigente](03-roadmap.md) y ofrecer botón de activación del siguiente paso al usuario.


## Interfaz local TT-05 UI · 06-12-2026

Abrir [XMind · Importar y exportar](https://pablogonzalezruiz.github.io/AstroXmind/xmind/) (también enlazada desde FrameEjemplo), seleccionar el archivo `.xmind` local (máximo 32 MiB), elegir hoja/tabla nativa y editar la lista en el mismo editor de prácticas con previsualización, plegado y sincronización. Descargar PMD o XMind reconstruido; el archivo original queda en memoria, no se transmite ni se guarda en GitHub. Cambiar archivo/tabla o cerrar requiere confirmación si se modificó el MDX. Los errores no descartan la edición. Los títulos planos y marcador original son los cambios reversibles admitidos; se rechaza estructura o estilo no soportado. El PMD necesita el original vinculado, no es un mapa autónomo.

El núcleo de navegador se construye con dependencias bloqueadas desde el commit TS `4cef7f151070d6189c3f8b040d2154050c4e35bf`, mediante `npm run prepare:tt05` (prebuild/predev; Node 24). Se empaquetan únicamente las funciones de lectura y restauración necesarias, sin adaptadores Node ni acceso remoto. Asset JavaScript local versionado, ~138 KiB y licencias de dependencias incluidas; no publicar originales ni artefactos privados. La prueba automatizada usa el bundle real y la página compilada: selección de dos tablas, ida/vuelta intacta, título y marcador, bloqueo de cambios no soportados, confirmación, cierre y cero llamadas de red. Ensayo privado con V2 guardada Desktop: 50 referencias, descarga intacta byte a byte; edición de `PRUEBA TT-05`→`PRUEBA INTERFAZ` conserva resto de JSON y ocho entradas, cero diagnósticos. Pendiente aceptación manual en navegador/guardar nueva copia en Desktop y formatos automáticos no arábigos.

## TT-05 · validación Desktop V2 · 06-12-2026

V2 guardada en Desktop recibida y cotejada el 06-12-2026: 51/51 IDs, rutas, padres/orden, títulos, 11 asignaciones de marcadores y extensiones intactos; 50 nodos TreeTable. Propiedades de estilo y tema idénticas; regenerados 15 IDs de estilos de nodos, IDs del tema/hoja, revisionId y miniatura; manifiesto solo reordenado. Nueve entradas ZIP, recursos PNG idénticos, CRC y diagnósticos correctos. Reimportación V2 y vuelta sin cambio idéntica por bytes; segundo ensayo de edición en memoria PRUEBA TT-05→PRUEBA TT-05 V2 preserva todo el resto del JSON y ocho entradas. TS CI #652 y Astro CI #671, Build #704, Pages #521 y auditoría #32 correctos. Cierre de la validación Desktop del alcance vinculado, sin certificar todavía UI ni formatos automáticos no arábigos. Siguiente: integración de importación/exportación en interfaz TT-05, previa autorización.


## Alcance de la primera entrega (06-12-2026)

El núcleo [TS `4cef7f1`](https://github.com/PabloGonzalezRuiz/xmind-md-ts/blob/feature/native-treetable-pmd/docs/native-treetable-pmd.md) crea PMD 1.0 vinculado al archivo original, con IDs y padres explícitos. El puente Astro `scripts/tt05-bridge.mjs` utiliza el mismo parser y modelo TreeTable del editor, asigna referencias estables a cada nodo y traduce cambios de título plano o procedencia de enumeración a un plan por ID. No usa números de fila como identidad. El escritor incorpora solo esos cambios en una copia del XMind original; rechaza cambios estructurales, títulos enriquecidos, estilos nuevos y propiedades no soportadas. Formatos automáticos desconocidos quedan opacos y diagnosticados.

```mermaid
flowchart LR
  A[Original XMind] --> B[PMD vinculado]
  B --> C[MDX TreeTable]
  C --> D[Edición por ID]
  D --> B
  B --> E[Copia XMind]
  A --> E
```

## Reproducir de forma local

Compilar el núcleo TS de la rama indicada con `npm ci` y `npm run build`. En AstroXmind, con dependencias instaladas, usar Node 24, apuntando al `dist/src/core-api.js` de confianza:

```sh
node scripts/tt05-bridge-cli.mjs export /ruta/core-api.js original.xmind HOJA RAIZ salida
node scripts/tt05-bridge-cli.mjs restore /ruta/core-api.js original.xmind HOJA RAIZ restaurado salida.mdx
```

La primera operación produce `salida.pmd.md` y `salida.mdx`. Editar la lista MDX, conservando las anotaciones `id=ref-xm-…` y el enlace a la misma fuente; la segunda devuelve `restaurado.xmind` y su PMD. No sobreescribe archivos existentes. El MDX puede probarse en una copia temporal de FrameEjemplo (no guardar contenido privado en repositorio público). La UI de selección/importación/exportación integrada queda pendiente; no se exige para la prueba local. No convertir este perfil vinculado en PMD autónomo sin diseñar transporte de recursos y preservar el mapa completo.

## Evidencia del piloto real

- 50 nodos asociados a referencias, 51 en la hoja completa, nueve entradas ZIP; diagnósticos cero.
- Ida/vuelta sin cambios: archivo idéntico byte a byte.
- Edición desde MDX: único nodo de ensayo `PRUEBA`→`PRUEBA TT-05`; igualdad del JSON restante completo, incluidos IDs, padres, estilos, marcadores, extensiones y otras propiedades; ocho entradas restantes idénticas por hash. Dos restauraciones editadas tienen las nueve entradas lógicamente idénticas; pueden variar fechas ZIP. CRC correcto.
- Entregables privados `TT-05-Piloto-159-Editado.xmind`, `.pmd.md` y `.mdx`. La prueba no cambia el literal del artículo ni publica el mapa. Pendiente abrir/guardar con XMind Desktop 26.05 y cotejar el archivo devuelto; implementar formatos alternativos y UI integrada antes de certificar el alcance general. TT-06 lectura real permanece pendiente.

## Ampliación de validación TT-05 · 06-12-2026

Añadida regresión con bundle real para reimportación de copia editada, comparación completa de content.json, identidades/rutas, recursos y rechazo de PMD vinculado a revisión anterior. Pendiente resultado CI. El pin actual solo proyecta numeral-arabic con tiered opcional; otros patrones se conservan opacamente con ENUM_NATIVE_UNMAPPED, no se declara fidelidad visual. No se repite aceptación Desktop anterior ni se certifica una nueva copia privada no recibida.

## Motor editorial ampliado

TreeTable admite roman-upper, roman-lower, alpha-upper y alpha-lower, con contador compartido entre hermanos, inicio explícito, herencia y ruta mixta por segmentos. Romano clásico hasta 3999; alfabético biyectivo A–Z, AA…; numeración editorial excluida de TTS. No son identificadores XMind: el pin TS permanece intacto y solo se proyecta numeral-arabic confirmado. Los demás patrones nativos siguen opacos y diagnosticados. La exportación vinculada no permite editar la numeración automática. Pendiente CI y validación física.

CI, Wiki Build y Pages del commit 3f312c8f correctos. Preparada aceptación visual en TreeTable (sección Aceptación TT-05) y FrameEjemplo estudio-enumeraciones; pendiente despliegue de esta nueva muestra y aceptación física.

## Corrección de plegado selectivo TT-05

Prueba física: los grupos heredaban foldMode=branch y ocultaban contenido común. Se explicita foldMode=numbered en cada grupo; los prefijos originales conservan su representación y lectura, pero en aquel contrato histórico no eran objetivos de plegado (sustituido por el criterio vigente de celda propia). Regresión del modelo y del cliente compilado para los cuatro grupos, subárboles mixtos y reapertura. Pendiente CI y nueva aceptación física.


## TT-05 · Cambio de contrato 06-12-2026
Pablo acepta los cinco casos del simulador V2. Plegado selectivo por presencia de celda de número, original o editorial; texto no numerado permanece. Lectura independiente. Se mantiene el plegado explícito de rama y el perfil clásico. Nueva especificación XMind pendiente: aceptar contadores nativos de entrada y materializarlos en salida; ambas procedencias como celdas físicas, editorial blanco sobre negro y original negro negrita transparente. No usar metadatos de procedencia adicionales. No certificar exportación ni Desktop por esta entrega de plegado.

## Continuidad TT-05 · 2026-12-06 (16:55 CET)

El contrato histórico anterior queda sustituido en lo relativo a columnas artificiales: ambas procedencias usan numeración nativa XMind, original marcada, editorial sin marcador; contador compartido y proyección de celda en wiki. Banco real arábigo reexportado: comparación previa satisfactoria (27 nodos, 5 originales, 6 editoriales, dos PATATA). Desktop final y formatos restantes no certificados.


## HYBRID-EDIT-01 · Punto de entrada XMind de la elaboración constitucional

En el menú lateral (…) de la tabla árbol de una elaboración con raíz única y registro LEG-MIRROR no validado: **Descargar XMind (punto de entrada)** y **Subir XMind**. También se ofrecen desde la propia tabla. Las notas nativas de la raíz contienen `AstroXmind:article-roundtrip:1` y JSON con documentId (navegación), representationId, path, revision, review, sourceHash, bodyHash y projectionHash. El archivo puede renombrarse. La identidad permite localizar el destino sin interpretar títulos ni nombres de archivo. No contiene credenciales. Conservar las notas, marcadores de descripción, numeración original y una hoja con una única raíz TreeTable.

La importación usa el lector y proyección nativos del núcleo fijado, no el escritor vinculado TT-05 que impide cambiar topología. Admite edición de ramas; comprueba identidad y revisión, literal y numeración; abre el editor semántico con vista previa y exige Guardar PMD usando la conexión GitHub existente. La transición LEG-MIRROR mantiene el BOE y el historial; una elaboración validada queda protegida. Si la proyección no cambia, no crea revisión. No se envía el archivo a servicios externos. La persistencia real de las propiedades al guardar con XMind Desktop queda pendiente de aceptación física.

**Edición nativa del punto de entrada:** los estilos de tema `mainTopic`, `subTopic` y `level3` incluyen `fo:text-align=left` para solicitar alineación izquierda al crear temas nuevos. Se mantiene el fondo de hoja original y no se cambian estilos explícitos de los tópicos existentes ni la exportación del laboratorio. El valor se verifica en el ZIP; el comportamiento de Enter en XMind Desktop queda pendiente de prueba física.

**Compatibilidad de versión (Vana 27.01.05089, comparación privada del artículo 59):** el punto de entrada original omitía `dataStructureVersion` y `layoutEngineVersion`; el guardado nativo declara `3` y `5`. El punto de entrada reutiliza la misma declaración DL que el experimento moderno, sin falsificar el fabricante. No se modifican los artículos, la importación, los estilos ni el núcleo. El aviso de guardado de las nuevas descargas queda pendiente de aceptación física. No se publican los archivos privados.


**Importación de copia editada (21-12-2026):** la copia privada del artículo 59 guardada en Desktop contiene 51 tópicos y cinco extensiones `org.xmind.ui.numbering` con contenido exactamente `{"tiered":false}`. El núcleo fijado las diagnosticaba como `ENUM_NATIVE_UNMAPPED`. En el punto de entrada se proyectan como ausencia de contador, únicamente cuando la extensión es única y no contiene patrón ni otras propiedades. Cualquier otra numeración no soportada sigue bloqueada. Prueba local con el archivo real: literal BOE intacto y transición de revisión 2 a 3 en memoria, conservando el cuerpo anterior en historial; ninguna publicación del artículo. La UI muestra progreso indeterminado, resultado o error aun cuando se inicia desde el lateral y exige Guardar PMD. Regresión pública sintética con el mismo formato de contador, evento de archivo, error, vista previa y persistencia simulada. No se publica el XMind privado ni se modifica el pin.

**HYBRID-EDIT-01 · publicación y scroll (21-12-2026):** la primera edición real del artículo 59 eliminó un descriptor que la regresión esperaba encontrar en el artículo vivo. Se fija la entrada de esa prueba en una copia de la revisión pública anterior (8c63a5369a0e6b5e56e1711c957cb9e0f04e690d), fuera de la colección de documentos. El panel semántico conserva un área mínima para las tres columnas, con desplazamiento vertical exterior y propio de la vista previa; la regresión Chromium cubre un viewport de altura reducida. No modifica ningún documento de estudio.


## RAMA-01–06 · Edición masiva XMind (piloto Título IX)

En el árbol lateral del Título IX (Constitución) se ofrecen Descargar rama XMind e Importar rama XMind. El archivo contiene un índice de identidad y una hoja TreeTable por cada artículo 159–165; el índice es de control, no una operación de reorganización editorial. Se lee una única revisión Git de los siete documentos mediante la conexión existente. Cada hoja reutiliza el contrato de identidad de HYBRID-EDIT-01; el índice añade identidad de rama, rutas, SHA de blob y hash del texto completo. Reordenar hojas es admisible; una hoja ausente, duplicada, ajena, una revisión obsoleta o un literal incompatible bloquean el lote entero.

Las tablas antiguas con cabecera separada y literal verificado se adaptan en memoria a la raíz única, sin modificar los documentos ni crear revisiones si no hay edición. Solo los artículos cambiados pasan a LEG-MIRROR mediante la transición compartida, preservando el literal y el cuerpo anterior. Las elaboraciones validadas no se sustituyen. No se mueve, renombra, crea ni elimina ningún elemento del árbol de navegación. La raíz Título IX se representa como índice, no como documento editable.

El diálogo ofrece progreso, comparación anterior/propuesta por artículo y confirmación de Guardar. Antes de guardar se recupera una nueva instantánea de GitHub, se verifica toda la rama y se construye un árbol sobre el commit vigente, con solo los archivos modificados. Se crea y comprueba un único commit y se actualiza main sin force; un cambio concurrente bloquea la actualización. Si GitHub no confirma el último paso, comprobar el repositorio antes de repetir. La publicación sigue el CI y Pages vigentes. No se necesitan secretos nuevos ni servicios intermediarios.

Regresiones con copia pública congelada del Título IX (base b2d7d6a): exportación de 8 hojas, importación intacta, dos cambios y cinco intactos, segundo ciclo sobre registros nuevos, reordenación, rechazo de faltas/duplicados/literal/revisión, simulación Git de un único commit sin escrituras ante conflictos y vista previa sin persistencia automática. El guardado real se reserva al operador; el guardado y reapertura de un XMind multihoja desde Desktop requieren aceptación física.


**BRANCH-EXPORT-01.** El conversor de PMD a XMind materializa Alto contraste por defecto desde `config/profiles/device-tcl.json` (incluido fondo negro, texto blanco, profundidad, bordes y tipografía); un estilo completo de la vista previa prevalece, y las propiedades ausentes de un estilo parcial reciben valores de contraste. La selección inicial de perfil es Alto contraste; Original y XMind Color siguen siendo seleccionables. Los valores temáticos de los nodos nuevos incluyen alineación izquierda, sin prometer herencia nativa del padre. El piloto nativo 56 y el índice de rama usan las mismas reglas; las restauraciones XMind vinculadas conservan el archivo original. El índice es la hoja activa, con enlaces `xmind:#<id de raíz>` a cada artículo ([contrato TopicData.href de xmind-model](https://github.com/xmindltd/xmind-model/blob/master/src/models/topic.ts)). Los cambios visuales del índice no se importan. Las notas incluyen además motor documental, versión 2 y padre del piloto; archivos anteriores válidos siguen admitidos por su identidad previa. No hay creación automática de documentos ni ampliación del piloto. Prueba física en XMind pendiente.


## XMIND-UNIVERSAL-01 · Intercambio documental (21-12-2026)

El alcance del piloto RAMA-01–06 se generaliza a todo nodo publicado con hijos. La ruta de origen procede del índice de navegación construido a partir del fichero real, no del slug ni del nombre del mapa. La raíz y todos sus descendientes se incluyen en la instantánea, también los índices sin tablas. El índice XMind v2 refleja la jerarquía y enlaza cada hoja de cada tabla; varias tablas pueden pertenecer a un mismo documento. El índice es de control y navegación: modificarlo no crea, mueve ni elimina documentos. Los XMind v1 del Título IX siguen admitidos si sus revisiones coinciden.

Cada tabla canónica TreeTable ofrece el punto de entrada en la vista publicada y su menú lateral. Los ejemplos generados y las correspondencias ambiguas no son documentos editables. Se reutiliza el núcleo fijado, el escritor común, DL y Alto contraste por defecto; prevalece el estilo seleccionado desde una vista que lo permite. Las notas de raíz vinculan motor, documento, ruta, tabla y hashes; las tablas sin registro semántico usan identidad inicial por documento y posición, fijada mediante un comentario MDX invisible al primer cambio. Nunca se reescribe una tabla por una importación intacta.

El importador de tablas genéricas conserva las anotaciones y etiquetas Markdown originales cuando no se editan, y permite editar texto simple y reorganizar, insertar o quitar celdas. Rechaza transformaciones ambiguas de etiquetas enriquecidas o multilínea y cambios de numeración no soportados; las elaboraciones legales no compatibles con la proyección LEG-MIRROR y las validadas se exportan pero quedan protegidas ante cambios. Los registros semánticos requieren verificar literal y conservar historial. La propuesta individual se revisa y guarda explícitamente en el editor; en rama se comprueban todas las identidades y revisiones, se previsualizan cambios y se actualizan exclusivamente los documentos cambiados mediante un único commit no forzado. El índice no está autorizado para modificar metadatos de navegación.

Próxima fase, solicitada por Pablo: **XMIND-RAMA-CREACION-01**. Diseñar y probar en rama sintética un índice editable con nuevas hojas vinculadas: distinguir sustitución, alta e inserción entre hermanos, reservar identificadores con el mecanismo vigente, validar padre y orden, presentar diferencias y guardar los nuevos ficheros, cambios de navegación y registro de IDs en una sola operación atómica. No simular nuevos artículos del BOE: los nuevos documentos de estudio tienen identidad propia; una reforma oficial requiere el circuito de fuente. No confundir la eliminación de una hoja con el borrado de un documento. Esta fase no forma parte del intercambio v2.
