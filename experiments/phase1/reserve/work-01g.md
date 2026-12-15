# WORK-FASE-01G · Compatibilidad XMind · 15-12-2026

Base e550cd02d103e5608d5827f11096062fc896e378. [PR #225](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/225) registra el SHA de entrega y los controles remotos. Continúa [01F](work-01f.md) y [#218](https://github.com/PabloGonzalezRuiz/AstroXmind/issues/218). #216 cerrada, #217 independiente. Sin integración, cambio del pin, promoción ni fase 2.

## Matriz y procedencia · G.1–2

[Notas oficiales](https://xmind.com/changelog) de Desktop 27.01.05089, 17 de noviembre. [Google Play](https://play.google.com/store/apps/details?id=net.xmind.doughnut) actualizado el 4 de diciembre. No se pudo confirmar la compilación Android actual instalada ni una regla oficial para el aviso. Registrar versión desde la aplicación al probar. Las cadenas internas de creator no identifican por sí solas la versión instalada.

| Evidencia local, sin incorporar documentos | Observación de ingeniería inversa | Falta comprobar |
|---|---|---|
| Desktop, plataforma principal | 11 archivos con creator Vana 27.01.05089, 10 únicos. Directorios ZIP vacíos, versiones 3 y 5. activeSheetId en 5. Un par editado conserva 27/27 IDs y orden con dos títulos distintos. | Abrir, guardar, reabrir y copiar la candidata en Windows |
| Android, aceptación final TCL | Un guardado conserva hoja, 26/26 IDs, orden, padres, extensiones y marcadores, con un título cambiado. Aparecen versiones 3 y 5, creator, revisión, tema, zonas, XML y miniatura. Muestra nativa con android.version 26.01.03433 y modifier. | Aviso, guardado y edición en la versión efectiva de TCL |
| Controles | El original carece de ambas versiones. El perfil estilizado tiene el mismo árbol pero cambian estilos y extensiones. Un recibo anterior verifica fuente, ZIP e inventario. | No hay un par idéntico editado en las dos aplicaciones |

17 XMind, 15 hashes distintos, dos pares idénticos. Cuatro referencias SHA-256 coincidentes. Se compararon inventarios, orden ZIP, contenido, manifiesto, recursos, metadatos, claves opacas y referencias. El lector real abre 17/17. Inventario 01F estricto 2/17, diagnóstico 17/17. Este admite además directorios vacíos con atributo 16, atributo de archivo 0x01800000 y descriptores DEFLATE con firma, CRC y tamaños comprobados. Sin ampliar recuperación. Solo se versionan pruebas sintéticas.

## Generación, identidad y devolución · G.3–5

[Generador y comparador](../calibration/modern.mjs) sobre el exportador semántico y núcleo verificado. A sin versiones, D solo dataStructureVersion "3", L solo layoutEngineVersion "5", DL ambas. D y L son sondas diagnósticas. Misma fuente, árbol, IDs y bytes de cada entrada salvo metadata.json. No inventar creator, modifier, revisión, tema o versión de aplicación. Si DL conserva el aviso, evaluar por separado clase de hoja, hoja activa, revisión o compatibilidad XML antes de proponer cambios. Un aviso ausente no demuestra fidelidad.

Extensión de laboratorio org.astroxmind.lab.identity con tableId, knowledgeId, appearanceId, rol, lectura, origen, etiqueta cuando existe y hash de fuente. Se asigna al crear la base y se conserva entre variantes. No enlaza automáticamente exportaciones independientes. Copias de nodo, rama y tabla sencilla reservan IDs nuevos en memoria, remapean relaciones internas e informan extremos parciales. Se bloquean marcadores con recursos y dependencias desconocidas. Cuatro ensayos locales cruzados con documentos nativos de ambos clientes, en los dos sentidos, sin ejecutar el portapapeles. titleUnedited booleano se conserva. Los directorios vacíos se excluyeron al construir las copias temporales. No son escrituras de retorno.

[HYBRID-EDIT-01](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/79bb04eeebd0dd4ac872c7c5205847d42edf3a4f/docs/hybrid-edit-01.md) sigue aplazado. Exportar por punto de entrada, contrastar base, wiki vigente y edición, revisar altas recursivas, copias, conflictos, movimientos y ausencias dentro del alcance. Sin borrados implícitos. No asignar identidad definitiva por posición, texto o ID nativo. Una aparición perdida o duplicada exige revisión.

Directorio de confianza por exportación, creación exclusiva. Conservar fuente, original, recibo y cada entrada recibida por separado. Solo exact y repacked devuelven fuente tras verificar hashes e inventario. Únicas diferencias toleradas para recuperación: bytes del contenedor dentro del perfil 01F con nombres y bytes descomprimidos idénticos. Ningún metadato JSON ignorado. Comparación no excluyente de versión, técnica, aspecto, texto, estructura, identidad, referencias, marcadores, extensiones, recursos, manifiesto y pérdidas posibles. Campos opacos o serialización distinta también exigen revisión. Cambiar IDs puede parecer baja más alta. No inferir intención. Un recibo manipulado junto con el almacén no autentica el origen.

## Regresión y paquete · G.6–8

Node 24.24.0, artefacto Linux 16858424025 y tar verificados contra [registro](private-consumer-real.md), lock, receta, licencia y núcleo 0a9b5ec5 cotejados. Superposición de módulos pertinentes de la rama. El artefacto no contiene .git, por lo que work status depende del checkout y se contrastó HEAD por GitHub. Desde la raíz con dependencias preparadas:

~~~sh
node scripts/prepare-tt05-core.mjs
node --test experiments/phase1/calibration/modern.test.mjs experiments/phase1/calibration/source-recovery.test.mjs tests/semantic-lab.test.mjs
node experiments/phase1/calibration/modern-pack.mjs /tmp/ax-nuevo
node experiments/phase1/calibration/modern-pack.mjs /tmp/ax-nuevo/DL /ruta/copia.xmind
~~~

38/38 nuevas, 32/32 recuperación y 20/20 laboratorio locales. Los siete fallos por rutas de catálogo al ejecutar desde el subdirectorio desaparecen desde la raíz. Build Astro de 250 páginas. Chromium local sin ejecutable, navegador remoto sin conexión a la vista previa. CI de la rama solicita también Chromium de tres perfiles para el exportador existente, separado de la prueba de formato.

[Fuente sintética](../calibration/modern-sample.mjs) cubre patrones de 13, 40, 157 y 159. K3 explícito, cinco niveles, alineación superior, negritas, puntuación, saltos, ordinales, letras, herencia y numeración editorial. El plan general incluye números originales. speech filtra únicamente celdas independientes en laboratorio, sin modificar Eco. Cinco archivos con ida y vuelta exacta por el puente real. El recibo recupera sintaxis PMD, la proyección por sí sola no. El paquete privado contiene controles, destino, recibos, instrucciones, registro y sumas. No se distribuye desde GitHub.

## Consolidación · G.9

01H pendiente. Comparar primero copias guardadas en Windows con sus bases concretas y después TCL una sola vez. Registrar versión, aviso literal, aspecto y comportamiento al reabrir. Revisar IDs, recursos y pérdidas antes de proponer integración. Para revertir, retirar el cambio de laboratorio y sus pasos de CI sin modificar exportaciones ni el pin. No activar la reserva ni sustituir el exportador estable.
