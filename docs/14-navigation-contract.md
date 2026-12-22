# NAV-01 · Contrato del árbol documental

**Estado vigente (18-11-2026):** NAV-01/02/03 y ampliación de ordenación publicados en main f3e2259, con CI/build/Pages y HTTP verificados. Las menciones a «en rama/no publicado» o permisos de las secciones históricas se refieren al cierre original de cada paso. Estado operativo actual: [04](04-project-status.md), arquitectura [02](02-architecture.md) y [operación 19](19-operations-and-verification.md).

Registro histórico de implementación: NAV-01 se preparó el 17-11-2026 sobre base 5f1a33f con planificación 3b14131; posteriormente quedó publicado (ver estado vigente arriba). No hay UI de navegación nueva en NAV-01.

## Metadatos canónicos

```yaml
---
title: Derechos fundamentales
navigation:
  id: doc-000042
  parent: doc-000010
  order: 20
---
```

El ejemplo ilustra el formato: para usar un ID real hay que reservarlo primero y que su padre exista. No copiar esos números arbitrarios en producción. id y parent son obligatorios. En la ampliación actual, order es opcional; también se admiten created y modified como timestamps ISO con milisegundos. No se admiten otras claves. [Contrato de ordenación](20-navigation-ordering.md).

| Campo | Contrato |
|---|---|
| id | Cadena hexadecimal de 12 caracteres en minúsculas para nuevas reservas (entre comillas en YAML); se conservan los formatos históricos doc- seguido de seis dígitos y los IDs semánticos. Única dentro del proyecto e identidad editorial inmutable. No codifica título, carpeta, padre ni profundidad. |
| parent | ID del padre directo o null explícito para la única raíz. No se deduce de directorios. |
| order | Opcional, entero seguro no negativo. Los omitidos van al final; duplicados comparten número. Desempate por fecha YAML y después ID. |
| created / modified | Fechas ISO con tres decimales y zona; created tiene prioridad, modified es fallback. Opcionales, no heredables. |
| title | Título visible habitual del frontmatter. Se puede cambiar sin renombrar el ID. |

## IDs y generación

navigation-ids.json conserva todos los IDs emitidos, incluidos los que no tienen página activa o pertenecen a páginas eliminadas. No borrar entradas para reutilizarlas. El generador reserva de forma monotónica el siguiente número libre y escribe el registro con un bloqueo exclusivo y reemplazo atómico. No cambia IDs existentes, no inventa títulos y no crea páginas.

```sh
npm run --silent navigation:id
```

La salida es el nuevo ID reservado. Copiarlo al YAML del documento y guardar ambos archivos en el mismo cambio. El validador rechaza IDs no reservados o duplicados; si dos ramas de Git asignan el mismo ID de forma independiente, resolver la colisión antes de integrar. Unicidad es dentro del proyecto, no entre proyectos ajenos. No hace falta que los IDs sean consecutivos en documentos activos. El nuevo espacio hexadecimal se agota en ffffffffffff; las reservas históricas permanecen intactas. El bloqueo es local al registro, no distribuido entre ramas.

## Árbol actual

| Documento | ID | Padre | Orden |
|---|---|---|---|
| Inicio | doc-000001 | null | 0 |
| Guía de componentes | doc-000002 | doc-000001 | 10 |
| TreeTable | doc-000003 | doc-000002 | 10 |
| Laboratorio | doc-000004 | doc-000001 | 20 |

Las URLs existentes permanecen iguales. La posición lógica de TreeTable es bajo la guía aunque su archivo esté en componentes/. Todos los documentos podrían estar en una carpeta plana sin cambiar relaciones; hay pruebas que reconstruyen y mueven ramas desde YAML real en esa situación.

## Mover una rama

Cambiar solo navigation.parent de la raíz de la rama traslada todos sus descendientes lógicos. No modificar parent en los descendientes, sus IDs ni sus rutas. Cambiar order es opcional si se desea otra posición entre los nuevos hermanos. No se admite mover una rama dentro de sí misma ni de sus descendientes.

Ejemplo con IDs del árbol actual: cambiar parent de la guía doc-000002 a doc-000004 mueve la guía y TreeTable bajo Laboratorio; TreeTable conserva parent doc-000002. Es un ejemplo de operación, no el árbol guardado en esta rama.

## Instrucciones de reconstrucción para IA

1. Leer el frontmatter de todos los documentos del ámbito; no usar su orden físico, títulos ni carpetas para inferir parentesco.
2. Crear un mapa por navigation.id y comprobar unicidad y reserva del ID.
3. Localizar la raíz con parent null; conectar el resto por ID exacto.
4. Rechazar padres ausentes, autopadres, ciclos, raíces extra y order inválido; no reparar ni adivinar automáticamente.
5. Ordenar primero hermanos con order; en empates y entre los que lo omiten, usar created o modified del YAML. Fecha ausente después de conocida; ID como desempate final.
6. Recorrer el árbol en preorden; la rama de un documento es él y todos sus descendientes. Las referencias cruzadas no añaden hijos.
7. Conservar IDs al cambiar título, archivo o URL. Para trasladar una rama, editar solo parent de su raíz.

## Ámbito y publicación

Solo páginas de src/content/docs con las extensiones Markdown/MDX admitidas por Starlight; no docs/ de mantenimiento, src/examples ni nombres de archivo que empiezan por _. Los borradores se validan, pero se excluyen del registro público; un documento público no puede depender de un padre borrador. La raíz debe ser pública. Esta primera versión es para la configuración de idioma raíz y salida estática del proyecto actual. Antes de añadir idiomas/routing personalizado, adaptar el resolver y probar la coincidencia con las rutas generadas.

## Comandos y registro

```sh
npm run navigation:check
npm run test:navigation
npm run check
npm run build
```

Check valida el árbol, ejecuta las pruebas y después Astro check. Build valida independientemente en astro:build:start; también falla si se salta check. En astro:build:done verifica que cada ruta del registro tiene HTML generado y escribe dist/navigation.json. No añade páginas HTML ni cambia los cuatro enlaces actuales. El JSON es salida derivada, no una segunda fuente para editar.

El build usa base, trailingSlash y formato de salida de Astro. navigation:check comprueba la estructura con URLs relativas al ámbito por defecto; el registro final usa la base de publicación. El pipeline de seguridad y los workflows existentes no se cambian; CI ejecutará las comprobaciones mediante npm run check/build cuando corresponda. No se han lanzado Actions de la rama como parte de NAV-01.

## API disponible

src/lib/navigation/index.mjs expone buildNavigationIndex, getNode, getParent, getChildren, getAncestors y getDescendants. getAncestors devuelve de raíz a padre; getDescendants usa preorden y admite includeSelf para obtener una rama completa. Las consultas retornan nodos con identidad, título, URL, padre, orden, hijos y antecesores. El índice se congela para evitar cambios accidentales durante consultas.

Scripts: navigation-content.mjs lee YAML y construye el registro; navigation-integration.mjs conecta validación/emisión con Astro; navigation.mjs ofrece check y reserva de IDs. No se añadieron dependencias npm ni servidor externo. La interfaz gráfica padre/hijos/breadcrumbs corresponde a NAV-02, ya autorizado e implementado en esta rama; ver docs/15-contextual-navigation.md.

Cambiar la URL mantiene identidad y pertenencia, pero NAV-01 no crea redirecciones ni reescribe enlaces Markdown literales a una ruta antigua. Esa resolución de referencias corresponde a NAV-03.

## Evolución NAV-02

La ausencia de UI descrita arriba corresponde al alcance original de NAV-01. NAV-02 ya implementa esa UI en la misma rama, sin publicarla. El registro incluye ahora cinco documentos nuevos de prueba (doc-000005…9), todos en una carpeta plana. Ver [contrato contextual](15-contextual-navigation.md). La interfaz sigue leyendo el mismo registro; no hay otro árbol editable. El build también prueba el HTML contextual de cada página.

## Evolución NAV-03

La rama añade doc-000010 (Navegación), padre doc-000001 y order 30. La serie doc-000005 cambia su parent a doc-000010; el resto de sus relaciones se conserva. Diez documentos de contenido en rama. Identidad y árbol no cambian por añadir referencias: las citas no crean parentesco. [Contrato de referencias](16-document-references.md).

## NAV-MODEL-01 (alcance histórico inicial)

La reserva transaccional se amplía en NAV-TRANSACTION-02.

Las nuevas reservas usan 12 caracteres hexadecimales, empezando en `000000000001` y avanzando desde el máximo hexadecimal emitido. Escribir siempre los IDs y referencias hexadecimales entre comillas en YAML para evitar coerción numérica. El registro conserva su versión y todos los IDs previos. No se migran documentos existentes. El almacenamiento plano por colección es el objetivo para altas futuras, no una migración de archivos actuales. La reconciliación y la reserva transaccional entre ramas quedan pendientes.

## NAV-RECONCILE-01 (alcance histórico inicial)

Los pendientes de esta sección describen el punto de partida; consultar NAV-TRANSACTION-02 y NAV-RECONCILE-02 para el estado actual.

`src/lib/navigation/reconcile.mjs` expone `reconcileNavigation(entries, changes, { reservedIds })`. Valida el árbol inicial y el candidato con el mismo buildNavigationIndex. Cada cambio declara id, parent y order; las altas requieren create con title y url, y una identidad reservada. Los cambios se aplican en memoria, admitiendo padres nuevos declarados posteriormente. Devuelve entries, index y operations ordenadas por identidad. No modifica la entrada ni persiste archivos. Las omisiones no implican borrado; los documentos existentes conservan contenido y URL. Rechaza duplicados, altas sobre IDs existentes, IDs desconocidos sin reserva y árboles inválidos. La reserva debe corresponder a altas nuevas, no a IDs históricos retirados; esta comprobación corresponde a la futura transacción. La adaptación XMind, asignación de rutas planas, control de concurrencia y persistencia atómica siguen pendientes. Pruebas sintéticas añadidas, ejecución CI aún no certificada.

## NAV-TRANSACTION-02 / XMIND-RAMA-CREACION-01 (experimental, 21-12-2026)

Ámbito: **identidad documental**, no identidad local de celdas TreeTable ni identidad de representaciones semánticas. No migrar ni editar documentos reales durante estas pruebas. La rama de desarrollo continúa PR #245 sobre main cea1a769. Las secciones anteriores de este contrato se conservan; se amplía la reconciliación, no el protocolo publicado v2.

- `identity.mjs`: el mismo validador de registro, serialización y asignador hexadecimal para CLI y transacción. Los IDs YAML están obligatoriamente tipados como cadenas; los históricos se conservan. Se rechazan agotamiento, duplicados y reservas desconocidas. El registro no reutiliza IDs retirados.
- `document-source.mjs`: parser YAML, metadatos de navegación y resolución de ruta compartidos con scripts de construcción y editor. Las rutas no codifican la jerarquía.
- `document-transaction.mjs`: instantánea completa de documentos y registro; candidato puro y determinista con `files`, `index`, `reserved` y `aliases`. Altas en `src/content/docs/estudio-documentos/<id>.md`; título y ruta independientes. Se reserva primero y se resuelven todos los padres y enlaces Markdown `doc:@alias` antes de construir archivos. `order:null` explícito en una actualización elimina el orden editorial (no el documento); el alta exige entero no negativo. Nunca se borran páginas por omisión. Mover una rama cambia solo el padre de su raíz, manteniendo rutas, descendencia, IDs de documento y contenido. Renombrar cambia el título sin alterar ruta. Se conserva metadata ajena y cuerpo literal, aunque la serialización YAML puede normalizar espacios o comillas.
- Copia lógica `copyDocumentBranch`: FORK de todos los documentos y referencias internas, conservando referencias externas, con IDs nuevos reservados en el mismo lote. Admite Markdown simple, sin recursos, enlaces relativos, HTML, registros semánticos ni fragmentos `ref-*`; se rechazan MDX complejos, borradores y fuentes protegidas. La copia no pretende trasladar una celda TreeTable entre representaciones. No se pierde silenciosamente material no compatible.
- `github-atomic.mjs`: servicio único de árbol/commit/ref para el intercambio masivo existente y la nueva transacción documental. Verifica cada archivo del commit antes de publicar; head comprobado antes de preparar y antes de PATCH no forzado. Si se pierde la respuesta, consulta el head: solo confirma si coincide exactamente con candidato; en otro caso devuelve `GIT_PUBLICATION_UNCONFIRMED` con SHA candidato, sin repetir la mutación. Objetos Git sin ref pueden quedar huérfanos temporalmente tras fallo, pero ningún documento se publica parcialmente. El PATCH no forzado impide pisar un avance concurrente; **no** es CAS estricto contra un force-push/rebobinado concurrente externo. La rama debe impedir esos movimientos para garantía absoluta.
- `document-persist.mjs`: restringe persistencia experimental a `dev/nav-sandbox-*` explícito, nunca main. Lee árbol Git completo sin truncar, SHA de blobs y ledger de una única revisión; antes del guardado revalida inventario y hashes SHA-1 Git de todos los bytes, recalcula el plan y exige coincidencia con el revisado. Un único árbol incluye todos los cambios más el registro; commit común, anotación de revisión para ficheros existentes y verificación previa. Revisión obsoleta bloquea el lote, no hay rebase automático. La instantánea completa cuesta una lectura por página (234 publicadas en esta base más los borradores si existen), agrupadas de ocho en ocho; la verificación no vuelve a descargar el contenido. No hay guardado automático.

### Índice XMind editable, separado del intercambio de contenido

`xmind-navigation.mjs`: una hoja de gráfico de árbol nativo (lógica derecha), perfil Alto contraste, versión DL. La raíz contiene el manifiesto `AstroXmind:navigation-roundtrip:1` con revisión base, identidad de raíz y vínculo entre cada identidad documental y su ID nativo; las notas de cada tópico existente contienen `AstroXmind:navigation-node:1`. Reordenar o mover nodos existentes dentro de la rama genera cambios de parent/order; cambiar su etiqueta cambia el título. Los nodos nuevos sin notas se convierten en altas Markdown vacías con título y reserva transaccional. En grupos alterados se reasignan los órdenes a 10,20,30…; los grupos intactos conservan su numeración exacta. La raíz exportada mantiene su padre externo. Un tópico preexistente perdido o copiado, nota incoherente, hoja extra, revisión anterior, destino ajeno o borrador invisible impide el lote. No se interpretan estilos o enlaces del índice como contenido, ni se borra nada por omisión. Importación de índices v1/v2 de RAMA sigue siendo solo de contenido; no se les concede nueva autoridad.

Punto de entrada local, de solo lectura (usar el núcleo fijado de `npm run prepare:tt05`):

```sh
node scripts/navigation-xmind.mjs export doc-000010 mapa.xmind
node scripts/navigation-xmind.mjs review doc-000010 mapa-editado.xmind
node scripts/navigation-xmind.mjs --fixture export Root prueba.xmind
node scripts/navigation-xmind.mjs --fixture review Root prueba-editada.xmind
```

El primero usa HEAD Git, no el árbol de trabajo; el segundo emite propuesta sin publicar. El fixture no contiene datos de estudio. Prueba física Windows primero y Android después: abrir original sin avisos, guardar una copia sin cambios (debe dar cero); mover B bajo C, cambiar A por «A revisado», añadir hijo Nuevo y guardar copia (deben conservarse IDs existentes, asignarse solo uno nuevo y cambiar el padre de B); duplicar A con nota copiada o eliminar B (debe rechazarse). Reutilizar la misma entrada sin datos privados. El guardado real en Desktop/Android no está certificado por las pruebas ZIP.

### Puntos de entrada y continuación

| Entrada | Estado |
|---|---|
| Editor PAT (página y HYBRID-EDIT-01) | parser/identidad común; CAS por blob de una página, no se sustituye por transacción masiva aún. |
| Editor/Laboratorio semántico y TreeTable | conversor fijado, perfiles y validadores existentes; identidades locales no se confunden con navigation.id. |
| Menú lateral ramo, RAMA-01–06 / BRANCH-EXPORT-01 / XMIND-UNIVERSAL-01 | exportación v1/v2 y revisión de tablas conservadas; guardado usa el servicio Git atómico compartido. |
| CLI nuevo | índice editable con alta/traslado/reordenación y revisión local; no persiste. |
| Servicio transaccional documental | integrado en diálogo lateral experimental opt-in; pruebas con Git simulado, falta comprobar operación deliberada en rama de ensayo real. |

El menú experimental solo aparece con PUBLIC_AX_NAV_EXPERIMENT=1 al compilar/ejecutar Astro. Exige una rama GitHub de ensayo existente dev/nav-sandbox-* (no main ni la rama de desarrollo activa), permite descargar, revisar parent/order y títulos/altas, y exige un clic explícito para confirmar. No crea automáticamente la rama ni ejecuta escrituras sin revisión. Siguiente checkpoint: validar CI/Wiki del HEAD y físico Windows/Android, y probar el diálogo en una rama de ensayo sin documentos ajenos. Después, diseñar traslado/copia de subárboles PMD entre representaciones con remapeo de fragmentos y enlaces entrantes y garantía LEG-MIRROR; no mezclar scopes ni aplanar recursos/estilos opacos. No tratar esta intervención como certificación de reimportación diferencial de cualquier XMind externo ni como fusión/despliegue autorizado.


## NAV-RECONCILE-02 · Blindaje y restauración histórica (PR #245, experimental)

Continuación del mismo motor documentario, sobre main 7a54e47 (saneamiento #246). No cambia el esquema del registro, el formato de índice XMind v1 ni el pin del núcleo.

- La validación de ámbito es común a reorganización, alta, copia, importación XMind y recuperación. Protege fuentes y Aurora mediante ruta física, URL y ascendencia lógica, también si un slug oculta el origen o se intenta mover/reordenar un ancestro. Rechaza editar borradores y cambiar la posición cuando hay hermanos borradores invisibles. No interpreta campos de operación desconocidos como borrados ni cambios de ruta.
- Al copiar/crear Markdown simple se admiten referencias a fragmentos TreeTable existentes con ancla explícita y única verificada por el modelo común; las referencias a bloques nuevos admitidos del lote se verifican tras reservar IDs. El cuerpo, URL, ID y anclas de documentos existentes se conservan al reorganizar; otras clases de ancla o recursos relativos permanecen fuera del alta simple.
- Lectura y guardado ligados a la rama de ensayo exacta, revisión Git e inventario completo. Verificación de bytes SHA-1 Git tanto al leer como antes de escribir, colisión con cualquier entrada Git (directorio, archivo no documental o ancestro no directorio), rutas superpuestas, revisión obsoleta y avance no forzado. El marcador de revisión conserva BOM y CRLF. Un conflicto entre última lectura y PATCH se rechaza sin reintentar. No se afirma CAS contra rebobinados forzados externos.
- Restaurar jerarquía (título, padre y orden) **hacia delante** en un nuevo commit, nunca reset/force, borrado o restauración de cuerpos. `planDocumentNavigationRestore(current,historical,ids)` exige IDs publicados en ambos estados, mismo árbol raíz y registro histórico incluido en el actual. Conserva los documentos posteriores, originales, cuerpos, URLs, registro de reservas y referencias; desactiva cualquier alta/baja implícita. La selección usa el nodo y descendientes actuales presentes en el histórico; no recupera antiguas ramas fuera de esa selección. Si una estructura anterior ya no es válida, exige resolverla, no adivina.
- En el diálogo experimental, introducir el SHA completo de un commit antecesor, pulsar «Revisar restauración de jerarquía», cotejar valores anteriores/propuestos y guardar explícitamente. La lectura comprueba ancestro Git y SHA de cada archivo; el guardado revalida el histórico y candidato sin volver a descargar los archivos, usa la misma transacción atómica y registra el SHA histórico en el mensaje. Si se altera la selección/revisión, se invalida la propuesta. Pruebas con Git simulado y JSDOM; no se ha escrito en una rama real de ensayo.
- Alternativa de revisión local sin escritura, con ancestro comprobado por Git y selección explícita:

```sh
node scripts/navigation-xmind.mjs restore SHA_COMPLETO ID [ID…]
```

**Límite:** no es una restauración de contenido ni una fusión a tres bandas de celdas/representaciones. La edición XMind heterogénea de contenido existente (#243/#244), remapeo de fragmentos durante traslados entre representaciones y aceptación física Desktop/TCL permanecen en la hoja de ruta. No se ha modificado contenido real.

### Evidencia automatizada del checkpoint de reconciliación

En la rama #245 sincronizada con main saneado (`7a54e47e`): 8 controles rápidos, 315 pruebas unitarias (67 de navegación), Astro check sin errores ni avisos, build de 250 páginas y 368 pruebas renderizadas; comprobación semántica correcta. Compilaciones normal y opt-in verificadas: los asistentes y recuperación histórica solo aparecen con la activación experimental. Las regresiones aisladas `test:references:rebuild` y `test:navigation:ordering` pasan sobre compilaciones Astro reales: renombrado físico del destino conservando ID y enlaces tras reconstrucción con caché persistente, y orden/etiquetas coherentes con el índice. El auxiliar incorpora `experiments/` para reproducir los imports del laboratorio durante el build; no se modifica contenido real (solo copias sintéticas en directorios temporales). Las acciones CI/Wiki vinculadas al SHA de entrega y la aceptación física se registran en PR #245.

## NAV-CONTENT-01 · extensión de contenido de PR #245 (22-12-2026)

[Contrato v2 monohoja, guía y fixture físico](navigation-content-exchange.md). Complementa los checkpoints anteriores, que describen v1 e importación inicial. El mismo planificador valida identidad documental y de bloque, contenido reversible, copia compatible, reordenación, traslado de bloques sin pérdida de anclas, alta y recuperación histórica selectiva. La persistencia comparte registro, instantánea Git y contratos de aprobación. Se mantienen los ámbitos protegidos y la restricción de rama de ensayo. No se certifican matrices nativas, traslado de anclas, conversiones incompatibles ni aceptación física.
