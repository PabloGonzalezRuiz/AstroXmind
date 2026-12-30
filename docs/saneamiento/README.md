# AstroXmind · Estado y continuidad

30 de diciembre de 2026 · Rama de trabajo `lab/astro-saneamiento-01` · [Código y contenidos integrados](https://github.com/PabloGonzalezRuiz/AstroXmind/commit/579fab8a363c026b955f072fe5a43e8144337a3c) · Sin despliegue. Tomar este índice como punto de partida. Para estudiar, abrir **TAI-Enero-2027-Unificado.xmind**, hoja 01, o ir a [Aprobado estratégico](../../src/content/docs/tai/aprobado-estrategico.md) en la wiki local. Los materiales privados se entregan aparte.

## Qué está integrado

| Objetivo | Resultado | Evidencia y límite |
|---|---|---|
| TAI | Se conservaron las tres convocatorias de a71eda27, se incorporaron las fuentes de b5989c08 y las cuatro partes de 12b6c063. Se verificaron los ocho blobs de origen del catálogo. | [786 claves editoriales](../tai-kb/unify-2023-2024-2026/catalog-index.json), [estrategia](../tai-kb/unify-2023-2024-2026/strategy-2027.md), [GSI](../tai-kb/gsi-crossmatch-01.md), [tribunal](../tai-kb/tribunal-crosswalk-01.md) y [novedades](../tai-kb/new-topics-sources-01.md). Mantener separadas frecuencia histórica y vigencia. |
| Wiki | Se recuperaron seis enlaces de retorno y 16 destinos de una copia local de cdcaf20. 506 enlaces en la portada, incluidos 505 destinos de contenido y un índice de convocatorias. El núcleo sigue siendo de 193 referencias. | [Registro de destinos](destinos.json) con SHA-256, marcas y equivalencias de IDs anteriores. Conserva los 489 destinos de la recuperación y los 358 de estudio de CHAIN-LITE-29. Las ampliaciones y el contexto histórico no aumentan el núcleo. |
| XMind | El SHA-256 de ACCEPT-01 coincide con [la aceptación original](../tai-kb/unify-2023-2024-2026/enero-2027-recovery/accept-01/accept-01.json). Se retienen sus 168 hojas, 19.788 temas e hipervínculos. Se incorporan siete hojas de la wiki, siete accesos y 106 enlaces por clave única a las fichas originales. | [Huella, entradas y cruces](mapa.json). 175 hojas, 23.315 temas, 13.898 enlaces internos resueltos, 342 marcas en destinos de la wiki. Las marcas son indicios de examen. El texto de las siete hojas es una proyección literal y puede mostrar Markdown. |
| Navegación e importación | EL-INT-03 y cambios recuperados de #245, #248 y 3b01f920. Identidad, persistencia, originales por partes, exportación por disco y transición legislativa. | Se mantienen los controles de rama y el modo experimental. Los corpus de ensayo permanecen separados para evitar conflictos de identidad. [Originales por SHA-256](originales.json). |
| Estudio | Se recuperaron los 15 archivos aplazados de #245, incluidos banco, seguimiento, simulacros y cola local deshabilitada. | [22 ejercicios complementarios](../tai-kb/practicos/index.md) de #2 y sus soluciones, con 44 enlaces. Se conserva la licencia. No se integra la antigua configuración del sitio. |
| Biología y PMD | La base ya contiene las tres ramas de Biología. Se integraron el piloto y las pruebas de #253. | [Perfil didáctico](../semantic-prompt-didactic.md). Los perfiles existentes y el pin TS 0a9b5ec5e495 se mantienen. |

## Dónde retomar el temario

Se compararon los textos después de normalizar espacios, saltos HTML y entidades. Coinciden las 2.700 opciones de los 675 UID con el banco unificado. Se reutiliza la aceptación de plantillas definitivas para los 405 grupos, incluidos 12 anulados. Conservar las respuestas históricas del banco como historial. Las cifras de enlaces no certifican la exactitud de la explicación ni la vigencia.

| Examen | Opciones con enlace directo | Sin enlace | Casos al agrupar A/B | Con nota localizada |
|---|---:|---:|---:|---:|
| 2023 | 540/540 | 0 | 0 | 0 |
| 2024 | 432/1.080 | 648 | 326 | 324 |
| 2026 | 250/1.080 | 830 | 417 | 409 |
| Total | 1.222/2.700 | 1.478 | 743 | 733 |

1. Usar [pendientes.json](pendientes.json) como cola única. Cada fila contiene ID de grupo, pares de UID y letra sin enlace, y punteros a notas de [2024](../tai-kb/2024-full-close.json) o [2026](../tai-kb/recover-kb-03.json). Agrupación por texto coincidente dentro del mismo grupo. Resolver primero con las notas, sin regenerarlas. En los diez casos sin nota directa, cuatro son variantes B y seis corresponden a las preguntas A3 y A5 de 2026. Consultar [las unidades del cierre](../tai-kb/distractors-close.json) y revisar las variantes por separado. Una alternativa alterada puede necesitar una explicación en lugar de un destino propio.
2. Verificar los destinos a nivel de concepto y vigencia antes de promoverlos. [Opciones](opciones.json) registra UID, ID de origen, enlaces por orden A–D y letras con diferencias de texto. Las prioridades antiguas W24, N26 y RECOVER-KB quedan sustituidas por esta lista.
3. Probar apertura, lectura y retorno de enlaces del mapa en XMind de Windows y TCL. El lector TS validó el archivo completo con límites locales de entrada y JSON de 64 MiB, sin diagnósticos. El lector predeterminado limita esos valores a 32 y 8 MiB. Usar la copia ligera de siete hojas del respaldo para el importador predeterminado. No se modificaron límites de producción.

## Archivo y cierre propuesto

- #249, #251, #253 y #257 tienen sus commits en la candidata. #256 es el piloto sustituido, con los siete artículos presentes. Se propone cerrar estas cinco PR cuando se acepte la candidata y se vuelva a comprobar cada SHA. Mantener sus referencias hasta entonces.
- #245 y #248 aportan el código integrado de forma selectiva. #250 contiene el ensayo legislativo. Conservar los tres como fuentes de pruebas hasta resolver la convivencia de los corpus. #2 conserva además el sitio histórico. #1 requiere una decisión independiente sobre dependencias. Se mantienen los borradores, la automatización, el archivo histórico y los laboratorios JSON separados.
- La tabla de ramas identifica las 15 puntas de AstroXmind incluidas por ascendencia, entre ellas main y la base de recuperación. Excluir main, la candidata y cualquier rama operativa de un posible archivo. No se cerraron PR, borraron ramas ni modificaron los repositorios auxiliares.

## Inventario reproducible

Corte anterior a la creación de la candidata. Los recuentos se hacen por repositorio y pueden compartir ancestros. Los artefactos de Actions se inventariaron por metadatos. Los binarios de cada ejecución no forman parte del respaldo.

| Repositorio | Ramas | PR | Commits alcanzables | Artefactos | SHA de commits |
|---|---:|---:|---:|---:|---|
| [AstroXmind](AstroXmind.json) | 30 | 248 | 4.156 | 2.245 | [Lista](AstroXmind-commits.txt) |
| [xmind-md-ts](xmind-md-ts.json) | 21 | 8 | 831 | 414 | [Lista](xmind-md-ts-commits.txt) |
| [xmind-md](xmind-md.json) | 3 | 1 | 828 | 1 | [Lista](xmind-md-commits.txt) |

Cada JSON contiene las rutas de documentación con su blob, etiquetas y lanzamientos. En branches se registra SHA, ascendencia, rutas cambiadas desde el ancestro común, rutas con diferencia residual y cuántas de ellas son código. En pulls figuran número, estado, rama, SHA, base, título y ascendencia. En actions/artifacts figuran ID, nombre, caducidad booleana, commit y bytes. Diferencias residuales incluyen mejoras posteriores y no implican trabajo perdido.

## Verificación

La versión de código integrada corresponde al árbol `cee4771bf01cbf8b2246b80d5367255b13b5fb56`. Se utilizó Node 24, las dependencias del mismo package-lock, el motor TS y las licencias verificados por hash. Se corrigieron la conexión de Sidebar al índice compartido y el escape de espacios del ensayo ARN. Las pruebas del piloto comprueban literalidad, descriptores silenciosos y rechazo de mutaciones.

El archivo privado **AstroXmind-Respaldo-20261230.zip** incluye tres bundles Git con historia completa de las referencias inventariadas, un índice privado de 331 archivos por nombre, la proyección ligera, ACCEPT-01 y las plantillas. En 24 copias locales se identificaron 167 diferencias en archivos controlados. 144 versiones estaban en Git, 22 se conservaron aparte y una era una eliminación local. No se aplicaron versiones antiguas de dependencias ni de flujos de CI. El inventario por nombre puede omitir materiales con otros nombres o archivos no controlados.

Se comprobaron los 3.449 recibos legislativos de 6ea5e424 y los 29 de 3b01f920. Con el recuperador original se extrajeron y verificaron por SHA-256 49 originales distintos, 19.550.056 bytes. El PDF BOE-A-2007-19814 es común a ambos. Los identificadores de los dos ensayos solo son válidos en su espacio de origen.

**Resultado final** · La compilación local con límite de 2.240 MiB produjo 412 páginas y 396 exportaciones por rama. Pasaron 541 de 541 pruebas posteriores, sin omisiones. La verificación aislada del editor también pasó. Se cotejaron las 4.781 referencias, 506 enlaces estratégicos, 505 hashes de fuente y 675 UID en las 18 secciones HTML. [Resultados de navegación](wiki.json). No se ha ejecutado un despliegue. Los archivos ZIP superaron la comprobación de integridad.

| Entrega privada | SHA-256 |
|---|---|
| TAI-Enero-2027-Unificado.xmind | `0d1241ad3fcdad858194b1c11b70fd1992f86e4e8ecc851ceb284a1626ed5590` |
| AstroXmind-Wiki-Local.zip | `6b1edbaa95e6a97a4796f91176c18b74902660712f34fe5a7a3408c69a893170` |
| AstroXmind-Respaldo-20261230.zip | `3fefad58df54a67df569844648aa67344770e7e94072e1d05a9c23b4d67f72d1` |
