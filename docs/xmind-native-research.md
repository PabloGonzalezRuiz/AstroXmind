# Laboratorio de interoperabilidad XMind — referencia técnica

Fecha: 2026-12-01. Estado: investigación en curso. Alcance: XMind Desktop, archivos nativos y conversión PMD/AstroXmind. No es una especificación oficial de XMind. Resultados registrados a partir de las auditorías de sesión; no generalizar a otras versiones sin repetir las pruebas.

## Índice
- XM-COPY-01: copia entre documentos, identidad y estilos.
- XM-IMAGE-01: recursos gráficos y dimensiones.
- XM-MATRIX-01: matrices y persistencia.
- Próximas pruebas y requisitos del conversor.

## XM-COPY-01
Método: abrir dos documentos independientes, seleccionar una rama de 55 nodos, copiar y pegar en el nodo central del destino, guardar y comparar los archivos nativos.
| Propiedad | Resultado registrado |
|---|---|
| Jerarquía, títulos y orden | 55/55 conservados |
| Identificadores nativos | 0/55 conservados; regenerados |
| Marcadores personalizados | 55/55 conservados |
| Notas e identificadores AstroXmind contenidos en ellas | 55/55 conservados |
| Estilos heredados | Adaptación al tema de destino (rojo a azul en la raíz de la rama) |

### Copiar estilo
Seleccionar nodo origen, Ctrl+Alt+C; seleccionar nodo destino, Ctrl+Alt+V; guardar y comparar. El nodo seleccionado recuperó el estilo; los 54 descendientes no cambiaron en sus propiedades almacenadas, aunque visualmente heredaron el nuevo color. La auditoría registró 21 propiedades explícitas en destino. IDs, notas y marcadores permanecieron intactos.
Implicación: distinguir identidad del concepto, identidad de aparición e ID nativo. No asumir que pegar estilo aplica formato recursivo. Resolver herencia y estilos explícitos por separado.

## XM-IMAGE-01
Método: insertar JPG local, guardar, copiar nodo a otro documento y comparar recurso y metadatos. Después sustituir por ilustración predefinida y guardar; realizar redimensionamiento en una copia.
- JPG de prueba: 979 × 685 píxeles, 67.437 bytes. Copia binaria idéntica, misma huella SHA-256, referencia y asociación al nodo; ID nativo regenerado.
- En las muestras, los recursos se almacenan en resources/ con nombre basado en SHA-256; image.src contiene la referencia xap:resources/...
- Sustitución por ilustración SVG de 15.154 bytes: mismo nodo y marcadores, referencia nueva y recurso JPG anterior eliminado al guardar en esa muestra. No demuestra que se elimine un recurso aún utilizado por otros nodos.
- Redimensionamiento manual del JPG: image.width = 129.0868002609784 e image.height = 90.32120345124639; proporción conservada. La imagen sin ajuste no tenía dimensiones explícitas.
- Pendiente: copia entre documentos de SVG y de dimensiones explícitas.
Implicación: conservar bytes, tipo, referencia, dimensiones opcionales; deduplicar por contenido y no eliminar recursos todavía referenciados.

## XM-MATRIX-01
Auditoría previa de guardado nativo v0.2: 393/393 IDs, 29/29 recursos de marcadores, 7/7 hojas y 4/4 matrices conservados; títulos, jerarquía, orden, notas y asociación de celdas a columnas sin cambios registrados. Nueve definiciones de estilo modificadas internamente; cotejo detallado pendiente. Esto demuestra persistencia de guardado, no copia de Matrix ni reversibilidad PMD.
Contrato provisional: [Matrix en PMD](41-matrix-pmd.md).

## Registro de pruebas
- [x] 1.1 Preparación de documentos.
- [x] 1.2 Copia de rama.
- [x] 2.1 Jerarquía y contenido.
- [x] 2.2 Identificadores.
- [x] 2.3 Marcadores.
- [x] 2.4 Estilos heredados y copia de estilo.
- [x] 2.5 Notas e imágenes: pruebas básicas, con reservas indicadas.
- [x] 2.6 Relaciones, Summary y Boundary.
- [x] 3.1 Copia de Matrix.
- [ ] 3.2 Auditoría final.
Progreso de pruebas principales: 9/10, no equivale a certificación completa.

### Próximo experimento 2.6.A
En una copia de prueba, crear relación entre dos nodos con etiqueta REL.TEST; guardar. Comparar IDs de extremos, etiqueta, geometría y estilo. Copiar ambos extremos juntos y después solo uno para determinar remapeo y referencias huérfanas. Repetir para Summary y Boundary; después Matrix completa y parcial.

## Protocolo reproducible
Registrar versión exacta de Desktop, SO, archivo de origen/destino (hash), pasos, cambios visuales, diferencias JSON y hashes de recursos. Abrir .xmind como ZIP, inspeccionar entradas JSON y recursos sin modificar originales. Comparar por ruta estructural y por identidad propia, no únicamente por ID nativo. Clasificar cada resultado como observado, inferido o pendiente. Crear fixtures sintéticos sin datos personales, imágenes privadas ni temario; publicar únicamente fixtures autorizados. No se han adjuntado binarios originales a esta referencia.

## Aplicación al proyecto
Convertir cada hallazgo en requisito y prueba de regresión de XMind ↔ PMD ↔ XMind. Prioridad: Matrix y árboles XMind como fuente preferente; filtrado DOCX RAW aplazado. Mantener esta referencia independiente del estado operativo y actualizarla tras cada experimento.

## XM-REL-01 — Relaciones (2.6.A/B)
XMind Desktop 27.01.05089, muestras del 01-12-2026. Comparación directa de content.json y comprobación ZIP de AX.RELATION.TEST, AX.RELATION.COPY y AX.RELATION.COPY.V2. Cada hoja contiene 60 nodos. La relación se almacena en la colección de hoja `relationships`, con `id`, `end1Id`, `end2Id`, `title`; no hay geometría ni estilo explícitos en esta muestra. Guardar una copia completa conserva IDs de hoja, raíz, relación y extremos. Copiar la rama completa a un mapa nuevo regenera todos esos IDs, mantiene REL.TEST y resuelve ambos extremos a los nodos correctos. Requisito del conversor: remapear referencias a partir del mapa de IDs de la operación, sin perder relaciones internas. Pendiente 2.6.C: copiar solo uno de los extremos y comprobar si la relación desaparece, queda huérfana o se transforma. Después Summary y Boundary. Progreso principal 7/10.


### XM-REL-01 · 2.6.C — Copia parcial
Inspección directa de AX.RELATION.PARTIAL.xmind: ZIP íntegro; una hoja con raíz, cuatro temas predeterminados y el nodo copiado La Corona. (ID a67580c0-a03e-4e8c-9ce6-cfb2ad800f65). Conserva marcador y nota de identidad de origen. La propiedad de hoja `relationships` está ausente: REL.TEST no se conserva al copiar únicamente un extremo. Requisito para copia de ramas: conservar relaciones internas remapeando ambos extremos; omitir relaciones externas incompletas. No extrapolar a operaciones de movimiento dentro de una hoja ni a importaciones parciales que deban preservar relaciones preexistentes. Próxima prueba 2.6.D: Summary nativo; después Boundary. Progreso de fase 3/5; plan principal 7/10.


## XM-SUMMARY-01 — Summary nativo (2.6.D)
Inspección directa de AX.SUMMARY.TEST.xmind (ZIP íntegro, content.json). El padre Tm.01 contiene cinco hijos attached y `summaries: [{"id":"f0b4d4d3-536f-4907-ac63-f95436dc2c17","range":"(3,4)","topicId":"6a8c7362-f56c-49fe-8f56-bb6c58a55210"}]`. Los índices 3 y 4 corresponden a La Corona y Funciones constitucionales del Rey, respectivamente (base cero en esta muestra). `children.summary` contiene el nodo con ese topicId y título SUMMARY.TEST. No hay estilo explícito en el descriptor ni en el nodo de resumen. Requisito: preservar descriptor y nodo especial, representar miembros mediante identidades estables y recalcular rango al reordenar; validar contigüidad y no ampliar silenciosamente el ámbito. Pendiente comprobar copia a otro documento y reordenación nativa; después Boundary. No se certifica todavía round-trip PMD.


### XM-SUMMARY-01 · D.2 — Copia de los miembros sin su padre
AX.SUMMARY.COPY.xmind: ZIP íntegro; el nuevo padre Tema central contiene cuatro temas predeterminados y los dos miembros copiados, en posiciones 4 y 5 (base cero). `summaries` contiene id `459fee4f-50e7-4803-9efc-ad4d24c28750`, range `(4,5)` y topicId `605269df-82ee-4700-a7b4-a6178969a887`, que corresponde a `children.summary` con título SUMMARY.TEST. Frente al descriptor original registrado, ambos IDs son nuevos y el intervalo pasa de `(3,4)` a `(4,5)`. Se conserva visualmente el resumen, incluso sin copiar el padre original. Notas y marcadores presentes en ambos miembros. Próxima prueba: reordenar un miembro y verificar qué ámbito conserva XMind. El usuario observa además intermitencia de Ctrl+C/pegar; el menú contextual puede servir de alternativa, sin diagnóstico causal confirmado.


### XM-SUMMARY-01 · D.3 — Inserción por reordenación
Inspección directa de AX.SUMMARY.REORDER.xmind: ZIP íntegro. `summaries[0]` conserva id `459fee4f-50e7-4803-9efc-ad4d24c28750` y topicId `605269df-82ee-4700-a7b4-a6178969a887`; rango ahora `(3,5)` frente a `(4,5)` registrado en la copia. Hijos attached en orden: Tema principal 1, 2, 3, La Corona, Tema principal 4, Funciones constitucionales del Rey. El nodo intercalado queda incluido visualmente y por intervalo. `children.summary` conserva título SUMMARY.TEST. Comportamiento observado: expansión del intervalo al intercalar un hermano; no extrapolar a todas las operaciones de reordenación. Para AstroXmind distinguir modo de compatibilidad nativa (intervalo continuo) de edición semántica protegida (advertir de cambios de miembros); decisión de política pendiente. D.1–D.3 completadas; siguiente Boundary.


## XM-BOUNDARY-01 — Boundary nativo (2.6.E.1)
Inspección directa de AX.BOUNDARY.TEST.xmind: ZIP íntegro. El rootTopic contiene `boundaries: [{"id":"42ac4121-3b54-46c9-86e3-e5211be64a49","range":"(0,1)","title":"BOUNDARY.TEST"}]`. Los índices 0 y 1 corresponden a Tema principal 1 y 2. A diferencia de Summary, el título reside directamente en el descriptor, sin topicId ni nodo especial asociado en esta muestra. Summary previo conserva rango `(3,5)` e identificadores. No hay estilo explícito en el descriptor Boundary. Reutilizar lógica de intervalos y validación de hermanos, diferenciando representación del título. Pendiente comprobar copia de ambos miembros sin padre y reordenación. No se certifica todavía round-trip PMD.


### XM-BOUNDARY-01 · E.2 — Copia de miembros sin padre
Comparación directa de AX.BOUNDARY.TEST.xmind y AX.BOUNDARY.COPY.xmind: ambos ZIP íntegros. El nuevo rootTopic (be5bc44f7058bc0b744dabd0b0) tiene seis hijos attached: cuatro predeterminados y los dos copiados. Boundary conserva título BOUNDARY.TEST, cambia id de 42ac4121-3b54-46c9-86e3-e5211be64a49 a 41bde6d3-7171-4e81-a1d0-b84b1fc03ab0 y rango de `(0,1)` a `(4,5)`. Los dos miembros tienen nuevos IDs y el intervalo apunta exclusivamente a ellos, no a los temas predeterminados homónimos. La captura confirma conservación visual. Requisito: remapear por identidad y posición, no por título. Pendiente E.3: intercalar un hermano y comprobar expansión del intervalo.


### XM-BOUNDARY-01 · E.3 — Inserción por reordenación
AX.BOUNDARY.REORDER.xmind: verificación ZIP correcta y lectura directa de content.json. El descriptor conserva id `41bde6d3-7171-4e81-a1d0-b84b1fc03ab0`, título BOUNDARY.TEST y cambia de `(4,5)` (copia registrada) a `(3,5)`. Los hijos en índices 3, 4 y 5 son respectivamente Tema principal 1 (4a6a18c5-80ed-4668-8acd-ecf6240ac245), Tema principal 4 (4738306ca99bad497a95b80df9) y Tema principal 2 (774dfb60-275a-4303-b71e-0d0a314256b6). La captura confirma inclusión del hermano intercalado. Igual que Summary, en esta operación el intervalo continuo se amplía. Fase 2.6 completada según alcance previsto; 8/10 pruebas principales. Siguiente 3.1: copia de Matrix entre documentos. No implica certificación de todas las operaciones ni round-trip PMD.


### XM-MATRIX-01 · 3.1.A — Matrix completa como rama
Comparación directa de content.json de TAI.LBR.2025V3 · Directorio.xmind y AX.MATRIX.COPY.xmind, ZIP íntegros. Se copió AX.PROCESSORS (94.Procedimientos), no 92.Reglas de formato. La Matrix queda anidada como rama ordinaria, conserva structureClass `org.xmind.ui.spreadsheet`, extensión de columnas (Procedimiento, Activo, Estado), 9 filas en idéntico orden, 18 celdas con sus labels y títulos, 9 markerId idénticos y nota de esquema. Los 28 IDs de tópicos (raíz + filas + celdas) se regeneran. La propiedad `class: topic` de la raíz original desaparece en destino. La captura confirma representación tabular y marcadores; el color se adapta al tema de destino. Requisito: admitir Matrix en cualquier nodo, no solo raíz de hoja. Pendiente 3.1.B: copiar filas sin raíz a mapa nuevo; verificar si se conserva contexto de columnas. No se verificó aquí fidelidad de estilos explícitos ni conversión PMD.


### XM-MATRIX-01 · 3.1.B — Copia parcial de filas
Inspección directa de AX.MATRIX.PARTIAL.xmind: ZIP íntegro; raíz `org.xmind.ui.map.clockwise`, cuatro temas predeterminados y dos ramas ART y NUM. Cada rama conserva su marcador y dos hijos attached: título `false` con `labels: ["Activo"]` y título `pending-implementation` con `labels: ["Estado"]`. No hay estructura spreadsheet ni definición de columnas en las ramas copiadas. La captura muestra etiquetas y ramas convencionales. Se conserva el contexto nominal de las celdas, no la Matrix ni el encabezado de la primera columna Procedimiento. Requisito: permitir reconstrucción mediante etiquetas y esquema explícito, sin inferir automáticamente una Matrix de cualquier rama etiquetada. Pendiente 3.1.C: reordenar columnas de Matrix completa y verificar asociación de valores. 3.1.D: formatos personalizados.


### XM-MATRIX-01 · 3.1.C — Reordenación de columnas
Comparación directa de AX.MATRIX.COPY.xmind y AX.MATRIX.REORDER.xmind: ambos ZIP íntegros. La definición `extensions[provider=org.xmind.ui.spreadsheet]` de columnas pasa de leading-column Procedimiento, column Activo, column Estado a column Estado, column Activo, leading-column Procedimiento. Los nueve subárboles de fila (`children`) son exactamente iguales en JSON, con sus 18 celdas, IDs, títulos, labels y marcadores; todas las propiedades de la raíz Matrix salvo extensions son idénticas. La columna principal conserva su tipo leading-column aunque aparezca al final de la definición. Requisito: conservar el orden declarado y el tipo de columna por separado; resolver asociación de celdas por labels, no por índice. No se aportó captura para confirmar el orden visual efectivo. Siguiente 3.1.D: estilos explícitos de celdas y encabezados.


### XM-MATRIX-01 · 3.1.D — Estilos explícitos y orden visual
AX.MATRIX.STYLES.xmind: ZIP íntegro; inspección directa del content.json. Cuatro nodos con style.properties: ART/Estado `fill-pattern: solid` (sin color explícito svg:fill); NUM/Estado `fo:color: #E32C2DFF`; FMT/Estado `fo:font-weight: 700`; ART (nodo de fila) `fo:text-decoration: line-through underline`. La captura confirma relleno, texto rojo, negrita y decoración. No se verificó un estilo independiente del encabezado de columna. El usuario no pudo modificar anchura; no concluir que XMind no lo admite. La definición de columnas permanece Estado, Activo, leading-column Procedimiento, pero la captura muestra Procedimiento, Estado, Activo: leading-column se presenta a la izquierda en esta muestra independientemente de su posición declarada. Requisito: conservar orden nativo y proyectar columna principal primero, aplicar estilos por nodo y resolver valores heredados; no inventar anchuras. Fase 3.1 completada en alcance básico, con reservas sobre encabezados y dimensiones; 9/10 principales. Pendiente 3.2 auditoría final y verificación round-trip como fase de implementación separada.
