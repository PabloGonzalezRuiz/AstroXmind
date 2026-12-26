# DOC-IMPORT-01 · Importación de documentos nuevos (experimental)

Base verificada de #245: `84d428342c3121d2b71dbc3ffad4be708c877a4e`; main `cea1a769642f966ac6a7024cb75333d32d1bdd09`. Complementa #243 y #244, no los cierra: edición de la hoja XMind heterogénea de documentos existentes sigue fuera de este alcance.

## Acceso y recorrido

1. Compilar la wiki experimental con `PUBLIC_AX_NAV_EXPERIMENT=1`. Desde las opciones de cualquier documento seleccionar «Importar documentos nuevos». No aparece en un build normal.
2. Cargar una rama GitHub **existente** `dev/nav-sandbox-*`. Se usa la conexión GitHub ya configurada. La selección de destino se reconstruye desde el inventario de esa revisión, no desde el árbol publicado. No enviar documentos privados a GitHub.
3. Elegir uno o varios archivos (640 KiB por original, 4 MiB por lote, 25 altas contando ramas, máximo 100 bloques y 120 000 caracteres derivados por documento). Crear ramas vacías, elegir padre y posición antes de un hermano o al final, incluidos padres provisionales del lote. La vista lista encabezados detectados e indentación; no convierte encabezados en documentos sin decisión editorial.
4. Cada bloque propone tipo según el AST Markdown/GFM: texto, lista simple (árbol), lista anidada compatible (TreeTable), tabla rectangular (matriz GFM). Los iconos son los de Eco. Cambiar tipo, texto o posición, añadir, quitar y reordenar bloques. Para texto simple puede proponerse una lista con el traductor local `AI.SEM` ya existente; si no es compatible, se mantiene el original. No se usa un prompt externo ni se modifica SEM-PROMPT-05 / JSON-05.
5. Revisar altas, IDs reservados, posición, cambios de orden necesarios y representación renderizada; comparar con la extracción inicial. El TreeTable se representa con el renderizador y catálogo existentes y se guarda como MDX con identidad de intercambio `documentId:bN`. Árbol = lista Markdown dentro de contenedor Eco; matriz = tabla GFM de filas/columnas explícitas (no se afirma reversibilidad con Matrix nativa). No se transforma automáticamente una tabla en árbol.
6. Cualquier edición invalida la revisión. Guardar exige la misma revisión de Git y el mismo plan determinista. No se guarda ni publica en main. No hay eliminación ni sustitución implícita de documentos. Fuentes y Aurora excluidas como destinos (incluyendo renumeración de hermanos protegidos). La regla común de [NAV-RECONCILE-02](14-navigation-contract.md#nav-reconcile-02--blindaje-y-restauración-histórica-pr-245-experimental) protege también reorganización, copia, borradores y ancestros; no existe un segundo filtro independiente de importación.

## Formatos

- MD/Markdown UTF-8: AST real; conserva BOM, YAML y bytes en el original; no importa identidad ajena. TXT UTF-8: texto literal escapado. PDF: extracción local con el lector existente, no OCR; requiere revisión de distribución y páginas sin texto.
- XMind de una hoja TreeTable: proyección PMD con el núcleo fijado y conversor compartido. Se conserva archivo nativo exacto, incluidos recursos, no se afirma equivalencia visual del derivado.
- DOCX, imágenes, XMind no compatible y demás formatos sin conversor general certificado: originales opacos con transcripción editable opcional y advertencia visible. No ejecutar MDX externo, código, HTML, cargar recursos remotos ni inferir estructura no comprobada.
- La modificación de bloque es explícita. Si su estructura no encaja en el destino se rechaza; no se aplana ni se persiste un resultado ambiguo.

## Identidad, integridad, trazabilidad

El plan usa `planNavigationTransaction` y `planDocumentTransaction`, el registro hexadecimal único y `saveDocumentTransaction` / `commitGitFiles`. No hay segundo asignador, almacenamiento local divergente ni transporte nuevo. Fechas ISO explícitas de alta, ID y ruta no repetidos, padre y orden; no se modifican cuerpos existentes. El plan mantiene órdenes existentes si hay hueco y presenta renumeraciones si resulta imprescindible. Un lote es una única transacción Git con verificación de blobs y avance no forzado del ref.

Cada documento importado incorpora en comentario YAML la ruta `imports/documents/<id>.json` y SHA-256. Recibo v1: bytes originales en Base64, nombre, tamaño, SHA-256, método, avisos, fecha, revisión base, documento, aliases del lote y bloques ordenados con identidad estable local, tipo, Markdown revisado y hash. El archivo queda fuera de las colecciones Astro; no se incorpora al sitio generado. Los originales se recuperan sin sobrescribir archivos:

```sh
node scripts/document-import-original.mjs imports/documents/000000000001.json original.md
```

Antes de persistir, recalcular huellas de original y bloques, verificar instantánea completa y colisiones con recibos previos. La integridad posterior se apoya en Git e historial; la identidad de un documento nuevo no sustituye la original del archivo externo. El formato de recibo registra la elaboración inicial, no es un segundo editor de contenido. Las referencias Markdown `doc:ID` y `doc:@alias` se resuelven tras reservar todos los IDs, aunque haya referencias hacia delante o recíprocas. Fragmentos `#ref-...` se admiten para destinos TreeTable explícitos comprobables con el modelo compartido; otros fragmentos no certificados y enlaces relativos se rechazan. El build sigue validando los destinos renderizados.

## Pruebas y aceptación

Fixtures sin documentos reales: lote con rama provisional y orden entre hermanos, dos documentos con referencias cruzadas y fragmentos, múltiples representaciones, bytes originales y huellas, cambio de tipo y rechazo de MDX/URLs inválidas, protección de ámbitos, ausencia de mutaciones previas, conflicto de revisión, un único avance no forzado en Git simulado y UI con revisión invalidada por edición. Proyección XMind sintetizada y fallback opaco. `npm run test:navigation` y `npm run build` las incluyen. No llamar a proveedores de pago, publicar ni fusionar.

Pendiente de aceptación física: verificar el diálogo con token en una rama de ensayo exclusivamente sintética, descarga/recuperación del original y aspecto de representaciones en Windows y TCL. Pendiente funcional no físico de #243/#244: importar/exportar nativamente una hoja XMind que mezcle bloques de documentos existentes, edición por identidad de bloque/celda, matriz nativa reversible, conversores generales DOCX/OCR, división automática en documentos por encabezados y otros fragmentos. No declararlos implementados.

## Evolución NAV-CONTENT-01 (22-12-2026)

El renderer de altas pasa a ser el mismo códec fuente que la [edición bidireccional de rama v2](navigation-content-exchange.md). Todos los tipos compatibles fijan su identidad en comentarios `ax-block`, no solo las tablas. El recibo de extracción conserva todas las huellas originales y no se modifica al editar más tarde la wiki. El tipo y bloque se pueden corregir, mover y volver a revisar sin cambiar el original; la selección por encabezados sigue siendo propuesta visual/editorial, no una división automática en documentos. No se añade ni modifica ningún proveedor.

## MVP-INT-01 · Lotes extensos

Hasta 512 altas por lote, manteniendo 640 KiB por original y 4 MiB de originales distintos. Los recibos de un mismo original exacto (nombre, tamaño, hash y bytes) comparten el primer recibo del lote: los restantes guardan `original.receipt` relativo al mismo directorio. El CLI de recuperación resuelve una sola referencia y verifica metadatos y SHA-256. Los recibos antiguos siguen siendo autónomos. No se reutilizan recibos de transacciones anteriores ni se habilita producción. La revisión y el commit atómico siguen siendo obligatorios.

### MVP-INT-01: estado de aceptación

- a61a7738: CI y Wiki Build correctos; ensayo sintético de 459 nodos.
- 70536651: límite del original 640 KiB; Ley 40/2015 requiere 616751 bytes.
- Pendiente: ejecutar corpus MVP-01 real (198 y 261 nodos), reconciliar documentos existentes y verificar guardado remoto en sandbox. No se certifica el cierre por pruebas sintéticas.
- El adaptador actual genera altas; no debe utilizarse para sustituir documentos existentes sin reconciliación explícita.

## ENERO-LITE-LEG-03 · Reintento de corpus BOE (experimental)

El adaptador MVP-01 identifica de forma explícita los PDF llamados BOE-A-año-número.pdf únicamente si la cabecera Markdown contiene la misma línea `Referencia:`. El recibo y el comentario YAML conservan norma, clave de unidad del árbol congelado, huella de versión (original, Markdown y árbol) y huella de bloques. No se asigna un segundo ID de navegación. La clave de unidad del árbol no se presume estable entre versiones de una norma.

- Reintento íntegro del mismo corpus: devuelve los IDs previamente asignados en `reused`, sin nuevas altas, archivos o renumeraciones; no mueve ni sobrescribe contenido editado. Los contenedores provisionales de ese reintento tampoco se duplican.
- Una versión, selección parcial, bloques distintos, mezcla de normas nuevas y ya importadas, o coincidencia de fuente anterior sin marca compatible exige reconciliación explícita. El planificador documental inferior también rechaza altas repetidas con marca de corpus. Una referencia BOE en fuentes legislativas protegidas bloquea la adopción automática. No se promete detectar toda equivalencia semántica en documentos antiguos sin procedencia ni se modifica el importador genérico para impedir copias deliberadas.
- La inserción antes de hermanos pendientes de orden preserva su rango ausente; insertar después de ellos sigue sujeto a las restricciones de renumeración y protección. La decodificación del original usa el mismo atob y mantiene tamaño, recodificación canónica y SHA.
- Evidencia local: 80/80 navegación (regresión de reintento, cambios, parcial, mezcla, legado, movimiento editorial y original grande). En ensayo real Ley 39/40 con la versión de desarrollo previa al endurecimiento final de validación, 459 nodos + 1 contenedor, 920 rutas de candidato, dos originales recuperados, cero documentos existentes modificados; segundo plan recupera 459 IDs y genera cero archivos. Los últimos ajustes de validación de nombre y detección de cabecera se cubren por la suite; no se ha escrito legislación real ni fusionado.
- Un ensayo de persistencia remota sintético no sustituye la aceptación física o la importación real en el sandbox. No actualizar fuentes existentes sin revisión de identidad y literal aplicable.

## ENERO-LITE-LEG-12 · corpus DOUE y textos extensos

El esquema de identidad admite explícitamente `DOUE-L-año-número` además de `BOE-A-año-número`, con coincidencia de nombre PDF y línea `Referencia:` en el Markdown y las mismas garantías de versión, marcas, reintento y reconciliación. No se convierte una referencia de otro tipo en corpus implícito. El límite común de Markdown derivado es 200.000 caracteres (antes 120.000); se comparte en separación, validación de bloques, fuente segura y recibos. Se mantienen los 100 bloques, 640 KiB de original, 4 MiB por lote y 950.000 bytes por recibo, y las prohibiciones de sintaxis ejecutable. No se altera ni se fragmenta el texto ni se crea un motor nuevo.

Prueba local de desarrollo RGPD y ENS: 193 unidades, dos originales (1.100.786 bytes), recibo máximo 775.037 bytes; plan sobre HEAD real de LEG-11 sin modificar documentos anteriores. Regresión de DOUE, literal superior a 120.000 caracteres, reintento y rechazo de exceso/identidad ajena. La validación remota del nuevo SHA es obligatoria antes de ampliar el corpus; no fusionar ni publicar.

## ENERO-LITE-LEG-13 · originales grandes sin compresión

Se mantiene el recibo Base64 antiguo para originales de hasta 640 KiB. Tamaño máximo del original revisado: 5 MiB; lote: 8 MiB de originales distintos. Si supera 640 KiB, el primer recibo almacena nombre, bytes, SHA-256 y número de partes. Los archivos `imports/documents/<id propietario>.original-NNN.b64` contienen segmentos consecutivos de la misma Base64 canónica, de hasta 600.000 caracteres, con nombres derivados exclusivamente del ID hexadecimal del nuevo propietario. Los demás recibos conservan su referencia anterior al propietario. No se modifican recibos históricos. Cada parte, recibo, alta y ledger entran en el mismo plan Git atómico y en el mismo SHA; las colisiones y revisión obsoleta abortan. El CLI existente reconstruye el original desde propietario o hijo, valida cantidad, tamaño y nombre de partes, Base64 canónica, SHA-256 global y huellas del recibo, rechazando faltas, corrupción y sobrescritura. No comprime ni recodifica el PDF. La escritura real en navegador de un lote de máximo tamaño queda sin aceptación física; el conector de ensayo divide las llamadas para preparar un árbol antes de mover el ref.

Prueba local: tres originales antes bloqueados, 6.759.776 bytes (máximo 4.681.651), 16 partes, 43 unidades, 103 rutas en el plan de altas; recibo máximo 37.436 bytes. 84/84 pruebas focalizadas, incluyendo original grande, fallo por parte ausente/alterada, recuperación CLI desde propietario/hijo, reimportación y persistencia Git atómica simulada. No fusionar ni publicar.
