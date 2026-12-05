# H-TREETABLE / TT-02 — Contrato semántico y consolidación

Fecha: 05-12-2026. Referencia de aceptación: Piloto-159-TreeTable-V14.html, artículo 159; original Piloto-159-V10-Normalizado(1).xmind. El usuario acepta V14 y descarta la columna de agrupación V11. No publicar los originales privados. La aceptación del prototipo no acredita la implementación oficial ni su round-trip PMD.

## Inventario comprobado

- `examples/astro-component-lab/src/components/TreeTable.astro`: invoca buildTreeTableRows y renderTreeTableHtml, importa CSS y cliente.
- `tree-table-model.ts`: parseo de lista única, anotaciones finales, resolución heredada de numbering/tiered/start, collapsible/folded/class/id, preorden, rowspan/colspan. Render compartido SSR/editor; actualmente el número es un span dentro de la celda. Las claves preorden no son identidades persistentes.
- `examples/astro-component-lab/src/catalog/components.json`: catálogo v1; inspector y transformación contextual dependen de él. Mantener compatibilidad con las propiedades existentes y actualizar esquema, inspector, preview y pruebas conjuntamente.
- Núcleo TS es el propietario del códec nativo; Astro es consumidor de una proyección, no un segundo códec. Contrastar contratos reales antes de fijar la serialización PMD.

## Contrato de destino v1 (diseño, no API implementada)

Modelo neutral: identidad estable de documento y nodo, padre y orden explícitos, título original y fragmentos inline, rol content/descriptor/heading, readable boolean resuelto localmente, numeración estructural opcional, procedencia de numeración native/editorial, grupo de enumeración explícito, propiedades nativas opacas conservadas, estilo y estado visual independientes. El ID nativo y el id de referencia pueden tener espacios de nombres diferentes; no reemplazar uno con otro ni derivar identidad persistente de fila o título.

| Propiedad candidata | Ámbito | Regla |
|---|---|---|
| role | nodo | content por defecto; descriptor y heading explícitos, sin inferir por mayúsculas/color |
| readable | nodo | por defecto false para descriptor y true para content/heading; override explícito local; no hereda a hijos |
| numbering/tiered/start | nodo | preservar contrato existente, contador y origen; distinguir número original, heredado y editorial |
| numberingLayout | tabla | inline clásico, separate para estudio |
| foldMode | nodo | branch convencional o numbered; no confundir con folded |
| folded | nodo | conservar contrato clásico; estudio desplegado inicialmente |
| floating | tabla/nodo | estudio activo; restringido a límites de celda y rama |
| enumerationCase | tabla | original o capitalize, solo efecto visual |
| descriptorCase | tabla | original o uppercase, solo efecto visual |
| profile | tabla | classic por defecto durante migración; study opt-in hasta aceptación |

Nombres y sintaxis candidatos sujetos al cotejo del esquema y PMD. No cambiar defaults históricos de forma silenciosa. Los marcadores descriptivos se resuelven mediante catálogo nativo del archivo, no por ID fijo universal ni por nombre de texto; conservar IDs y recursos originales incluso si existen varios equivalentes reconocidos. Conservar configuración nativa de numeración, sufijos, reglas de reinicio, herencia y extensiones desconocidas. Si un formato no está soportado, diagnóstico y conservación, nunca inventar números. La numeración editorial del apartado 3 del prototipo requiere declaración explícita y no se atribuirá al original. Números literales dentro de títulos y texto permanecen legibles. Una enumeración no se infiere solo por hijos o lista Markdown ordenada: asociación explícita a grupo de hermanos y padre; pueden existir hijos no enumerados antes, entre o después, y grupos anidados. No alterar los números al plegar. No convertir mayúsculas de presentación en texto original; si XMind no admite efecto equivalente, conservar literal y registrar limitación; cualquier materialización editorial es explícita.

## Proyección y comportamiento V14

Encabezado general horizontal sin duplicar raíz. Numeración independiente con mismo rowspan que contenido; nodos sin número abarcan la columna reservada mediante colspan cuando corresponda. Cuadrícula rectangular sin huecos ni solapamientos, no crear celdas vacías artificiales. Degradado de al menos seis niveles según V14, descriptores en mayúsculas, alineación superior izquierda, capitalización visual de elementos enumerados. No dividir palabras; evitar inicio de línea con conjunciones y/e/o/u y preposiciones de/desde/para/por dentro de celda cuando sea viable, sin mover texto entre nodos ni romper literal. Saltos visuales normalizados sin perder originales. Permitir scroll horizontal si ancho mínimo excede viewport. Flotabilidad de descriptores y padres de ramas, indicador discreto debajo del texto alineado derecha, sin ancho reservado y con área táctil accesible. Plegado numbered oculta solo miembros directos del grupo y sus subárboles; el resto permanece visible. Varias enumeraciones independientes requieren controles inequívocos. Recalcular geometría y recuperar espacio, mantener foco y anclaje del nodo al plegar/desplegar. Control de pantalla completa; teclado y aria-expanded. V14 congelada; desplazamiento inicial desde padre flotante y flotabilidad móvil son incidencias menores pendientes, no comprometer regresiones por ellas.

## Contrato de lectura y navegación

Proyección de lectura pura, derivada del árbol en preorden, con segmentos {documentId,nodeId,text}; incluir títulos legibles; excluir controles, numeraciones estructurales y descriptores no legibles, no sus descendientes por defecto. No leer innerText de la tabla ni usar estado de DOM como fuente. No duplicar celdas fusionadas. Normalización para voz y pausas conserva significado, orden y conjunciones. No inventar conectores. Cada segmento se vincula a su celda real mediante identidad estable. Plegado es exclusivamente visual: desplegar ancestros/grupo cuando el cursor alcance un segmento oculto, antes del resaltado; mantener reproducción continua y no volver a plegar automáticamente. Evitar ocultar el fragmento activo. Selección semántica desde árbol lateral, no añadir controles a las celdas. Seleccionar texto de tabla, apartado, tema o convocatoria recupera todos los segmentos legibles del subárbol sin límites visuales; límites definidos antes del bucle. Menú contextual: leer selección, bucle, leer a partir de aquí, copiar texto, anular selección. Conservar selección manual nativa si viable, no depender de ella.

TT-07 revisa NAV-XMIND-01: un motor, registro de perfiles declarativos, árbol y recorrido derivados de misma jerarquía ordenada; elegir nodo muestra todos sus descendientes en lectura continua, no solo documento individual. Carga progresiva por lotes amplios y unidades completas; precarga por scroll o cursor de voz; salto directo a nodo sin cargar intermedios; sincronizar árbol y resaltado. Selección explícita de bloque sin límite de carga visual. Enlaces externos XMind con perfil y nodo persistente, sin token en URL ni procedencia obligatoria; autorización futura real contra recurso protegido, credencial por navegador, no confiar solo en existencia del token ni protección CSS/JS sobre Pages público.

## Hoja de ruta y puertas

- TT-01: V14 aceptada; reconstrucción experimental abrió en Desktop según usuario. No equivale al códec oficial.
- TT-02: contrato documental e inventario; pendiente cotejo de sintaxis PMD y representación de propiedades en TS durante implementación.
- TT-03: modelo, render SSR/editor, catálogo/esquema/inspector, cliente y CSS. Pruebas de regresión de perfiles clásico y estudio, orden/identidad, celdas, grupos mixtos y anidados, lectura pura sin audio, plegado real, foco/anclaje, pantalla completa.
- TT-04: documentación del componente, ejemplos básicos y completos, laboratorio 30 ítems con apartados posteriores, FrameEjemplo editable; artículo 159 como proyección autorizada, nunca original privado. CI/build/Pages verificados y enlaces reales; aceptación desktop/móvil.
- TT-05: XMind→PMD→Astro→XMind oficial; comparación de IDs, padres, orden, literal, marcadores, recursos y numeración; abrir/guardar/reimportar Desktop. No certificar si faltan pruebas.
- TT-06: lectura real, entonación, resaltado, despliegue, selección y bucle; Windows/iOS/Android.
- TT-07: perfiles y motor de navegación continuo integrado con lector.

Criterio transversal: REUSE-01, DIST-01, ninguna alteración de expedientes privados, datos o originales; no desplazar ni eliminar backlog anterior. Pruebas y publicación según autorización vigente. No afirmar CI, implementación o publicación por este documento.

## TT-03.7 · Enumeraciones generalizadas y reversibles · 05-12-2026

Requisito añadido por el usuario: tras estabilizar el componente actual, ampliar la numeración arábiga a los sistemas de enumeración nativos realmente soportados por XMind. Investigar mediante muestras Desktop numeración alfabética mayúscula/minúscula, romana, viñetas y otras variantes, prefijos/sufijos, inicio, reinicio, herencia y combinaciones jerárquicas; no afirmar soporte antes de inspeccionar archivos. Separar contador, formato, etiqueta resultante, procedencia y texto literal. Reutilizar geometría de celdas independientes y plegado de enumeraciones. Los marcadores estructurales de enumeración quedan fuera del texto legible por defecto, sean números, letras o símbolos; preservar números y letras que formen parte del contenido. Diferenciar enumeración nativa de prefijo literal: detectar candidatos con evidencia contextual, conservar original y exigir transformación explícita ante ambigüedad; no convertir indiscriminadamente. El núcleo TS debe preservar la configuración nativa y extensiones desconocidas en la ida y vuelta; nunca sustituir formatos no soportados por arábigos silenciosamente. Preparar ejemplos wiki y fixtures XMind con enumeraciones mixtas, niveles y hermanos sin numerar; cotejar importación, render, exportación y apertura/guardado Desktop. No bloquear TT-03.2 ni alterar V14; ejecutar como ampliación TT-03.7 tras TT-03.6, antes de certificar TT-05. Estado: requisito registrado, no implementación.
