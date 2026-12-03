---
navigation:
  id: doc-000004
  parent: doc-000001
  order: 20
title: Laboratorio de componentes Astro
description: Entorno aislado para editar componentes Astro y ver en vivo su resultado y errores.
---

# Laboratorio de componentes Astro

Este laboratorio abre un proyecto Astro pequeño en StackBlitz. Puedes editar el componente o el ejemplo MDX; la vista previa se actualiza con Vite y los errores aparecen en el panel de terminal.

[**Abrir el laboratorio editable en StackBlitz**](https://stackblitz.com/fork/github/PabloGonzalezRuiz/AstroXmind/tree/main/examples/astro-component-lab?startScript=dev)

## Qué incluye

- Un proyecto Astro independiente con el componente `TreeTable.astro`.
- Una página MDX con listas jerárquicas, clases por nivel y numeración gradual o entre hermanos.
- Vista previa y terminal para observar cambios y errores de compilación.
- El mismo componente que se usa en la prueba de TreeTable.

StackBlitz abre una copia de prueba de `examples/astro-component-lab`. Los cambios allí sirven para experimentar y no modifican el repositorio por sí solos.

## Prueba y archivos fuente

- [Ver la prueba TreeTable](../componentes/tree-table/).
- [Abrir TreeTable.astro](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/main/examples/astro-component-lab/src/components/TreeTable.astro).
- [Ver el MDX completo](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/main/src/content/docs/componentes/tree-table.mdx).

La wiki publica el resultado compilado. El MDX se edita en el repositorio o desde el enlace de edición de la página. El laboratorio StackBlitz es una copia independiente y no guarda cambios en el MDX de la wiki.

## Lenguaje TreeTable

Añade una anotación entre corchetes a la etiqueta, por ejemplo `[numbering=arabic; tiered=true; start=5]`. Sirve para numerar el nodo, sumar la ruta de antecesores y fijar, reiniciar o continuar desde un número. Se escribe directamente en MDX, sin escapes. Consulta el [ejemplo completo](../componentes/tree-table/).


## Matrix · catálogo visual provisional

[Ver el componente Matrix real y sus ejemplos por niveles](../componentes/matrix/). Se conserva este catálogo estático como referencia histórica.

Ejemplos sintéticos del contrato Matrix. Son tablas Markdown de referencia, no una ejecución de un componente Matrix: en esta rama todavía no existe dicho componente. La sangría representa niveles; no implica plegado ni herencia ejecutable.

### M01 · Matriz plana

| ID / Selector | Clase | Prioridad | Activo |
| --- | --- | ---: | :---: |
| R001 · TM | F03 | 10 | Sí |
| R002 · APT | F04 | 20 | No |

### M02 · Jerarquía y estilos por nivel

<div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%"><thead><tr style="background:#334155;color:#fff"><th scope="col">ID / Selector</th><th scope="col">Clase</th><th scope="col">Prioridad</th><th scope="col">Activo</th></tr></thead><tbody><tr style="background:#1e293b;color:#ffffff"><th scope="row" style="text-align:left;padding-left:0.6rem;color:inherit;background:inherit">Reglas</th><td style="color:inherit;background:inherit"></td><td style="color:inherit;background:inherit"></td><td style="color:inherit;background:inherit"></td></tr><tr style="background:#dbeafe;color:#1e3a8a"><th scope="row" style="text-align:left;padding-left:1.45rem;color:inherit;background:inherit">Temas</th><td style="color:inherit;background:inherit">F01</td><td style="color:inherit;background:inherit">10</td><td style="color:inherit;background:inherit">Sí</td></tr><tr style="background:#dcfce7;color:#14532d"><th scope="row" style="text-align:left;padding-left:2.3rem;color:inherit;background:inherit">Artículos</th><td style="color:inherit;background:inherit">F02</td><td style="color:inherit;background:inherit">20</td><td style="color:inherit;background:inherit">Sí</td></tr><tr style="background:#fef3c7;color:#78350f"><th scope="row" style="text-align:left;padding-left:3.15rem;color:inherit;background:inherit">Excepción</th><td style="color:inherit;background:inherit">F03</td><td style="color:inherit;background:inherit">30</td><td style="color:inherit;background:inherit">No</td></tr><tr style="background:#dbeafe;color:#1e3a8a"><th scope="row" style="text-align:left;padding-left:1.45rem;color:inherit;background:inherit">Bloques</th><td style="color:inherit;background:inherit">F04</td><td style="color:inherit;background:inherit">10</td><td style="color:inherit;background:inherit">Sí</td></tr></tbody></table></div>

Paleta provisional: raíz azul oscuro, nivel 1 azul claro, nivel 2 verde y nivel 3 ámbar. Colores de demostración mediante HTML/CSS, no estilos PMD ejecutables.

### M03 · Marcadores y combinaciones de reglas

| Selector (AND) | Clase | Prioridad | Activo |
| --- | --- | ---: | :---: |
| 🔖 TM | F01 | 10 | Sí |
| 🔖 TM + ★ | F02 | 20 | Sí |
| 🔖 TM + ★ | F03 | 30 | No |
| 🔖 APT | F04 | 0 | Sí |

Los símbolos son ilustrativos, no identificadores nativos de marcadores. La regla desactivada no debe ejecutarse; la prioridad mayor prevalece entre reglas activas compatibles con el selector.

### M04 · Celdas vacías, cero y falso

| ID | Texto | Prioridad | Activo |
| --- | --- | ---: | :---: |
| R010 | Texto largo con varias palabras | 0 | false |
| R011 | | 10 | true |
| R012 | Celda ausente (diagnóstico) | | |

Una celda ausente y una celda presente con título vacío deben distinguirse en el modelo, aunque su aspecto pueda coincidir.

### M05 · Orden y asociación por etiquetas

| ID | Clase | Prioridad | Activo |
| --- | --- | ---: | :---: |
| R020 | F03 | 10 | true |

Entrada conceptual: hijos en orden Activo, Clase, Prioridad. La salida respeta el orden de columnas declarado, asociando por etiqueta y conservando el orden original en el modelo nativo.

### M06 · Conflictos y validación

| Caso | Resultado esperado |
| --- | --- |
| Dos celdas con etiqueta Clase | Diagnóstico de ambigüedad; conservar ambas |
| Etiqueta desconocida | Diagnóstico; conservar datos |
| Columna duplicada | Diagnóstico; no reasignar silenciosamente |
| Reglas activas incompatibles con igual prioridad | Error del motor de reglas |
| ID, nota, estilo o extensión desconocida | Preservación en el modelo nativo |

### M07 · Combinaciones pendientes del componente real

- Colores por profundidad, clase explícita, herencia y excepción de estilo.
- Numeración local, gradual, reinicio y rama sin numeración.
- Plegado por rama, estado inicial y plegado global.
- Marcadores, notas, enlaces, texto largo y celdas vacías.
- Alineación por columna, encabezados y primera columna persistentes, pantalla completa y desplazamiento móvil.
- Varias matrices independientes y conservación de IDs, recursos y extensiones en round-trip.

Estas capacidades son objetivos de prueba, no prestaciones verificadas de Matrix. Las funciones de TreeTable no se consideran automáticamente disponibles en Matrix.

[Contrato Matrix y criterios de aceptación](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/main/docs/41-matrix-pmd.md).

## Matrix · reglas de formato reales (base v0.1)

Equivalente visual de las reglas recuperadas del manifiesto de identidades de la base experimental TAI.LBR.2025 v0.1. No es una extracción directa de la hoja V3 guardada en Desktop. Se reproducen los 16 selectores, clases y prioridades registrados, con los colores y tipografías de las clases originales. No se inventa el estado Activo, ausente en este manifiesto. Los códigos de marcador son texto, no los iconos nativos.

<div style="overflow-x:auto"><table><thead><tr><th scope="col">Selector</th><th scope="col">Clase / muestra</th><th scope="col">Prioridad</th></tr></thead><tbody><tr><th scope="row">CV</th><td><span style="display:inline-block;background-color:#284872;color:#ffffff;font-size:24pt;font-weight:800;border:1px solid #284872;border-radius:5px;padding:3px 8px">F01</span></td><td>10</td></tr><tr><th scope="row">BL</th><td><span style="display:inline-block;background-color:#4479ae;color:#ffffff;font-size:18pt;font-weight:700;border:1px solid #244E80;border-radius:5px;padding:3px 8px">F02</span></td><td>10</td></tr><tr><th scope="row">TM</th><td><span style="display:inline-block;background-color:#dceaf9;color:#234c80;font-size:16pt;font-weight:700;border:1px solid #4479ae;border-radius:5px;padding:3px 8px">F03</span></td><td>10</td></tr><tr><th scope="row">AP</th><td><span style="display:inline-block;background-color:#e4f2dc;color:#244a37;font-size:14pt;font-weight:500;border:1px solid #568e78;border-radius:5px;padding:3px 8px">F04</span></td><td>10</td></tr><tr><th scope="row">SA</th><td><span style="display:inline-block;background-color:#ffffff;color:#333333;font-size:13pt;font-weight:400;border:1px solid #568e78;border-radius:5px;padding:3px 8px">F05</span></td><td>10</td></tr><tr><th scope="row">RAW</th><td><span style="display:inline-block;background-color:#fff2a1;color:#222222;font-size:14pt;font-weight:500;border:1px solid #222222;border-radius:5px;padding:3px 8px">F06</span></td><td>20</td></tr><tr><th scope="row">PR</th><td><span style="display:inline-block;background-color:#eee4fa;color:#593579;font-size:14pt;font-weight:600;border:1px solid #9362b3;border-radius:5px;padding:3px 8px">F07</span></td><td>10</td></tr><tr><th scope="row">AP + RAW</th><td><span style="display:inline-block;background-color:#fff2a1;color:#222222;font-size:14pt;font-weight:500;border:1px solid #222222;border-radius:5px;padding:3px 8px">F06</span></td><td>30</td></tr><tr><th scope="row">F01</th><td><span style="display:inline-block;background-color:#284872;color:#ffffff;font-size:24pt;font-weight:800;border:1px solid #284872;border-radius:5px;padding:3px 8px">F01</span></td><td>100</td></tr><tr><th scope="row">F02</th><td><span style="display:inline-block;background-color:#4479ae;color:#ffffff;font-size:18pt;font-weight:700;border:1px solid #244E80;border-radius:5px;padding:3px 8px">F02</span></td><td>100</td></tr><tr><th scope="row">F03</th><td><span style="display:inline-block;background-color:#dceaf9;color:#234c80;font-size:16pt;font-weight:700;border:1px solid #4479ae;border-radius:5px;padding:3px 8px">F03</span></td><td>100</td></tr><tr><th scope="row">F04</th><td><span style="display:inline-block;background-color:#e4f2dc;color:#244a37;font-size:14pt;font-weight:500;border:1px solid #568e78;border-radius:5px;padding:3px 8px">F04</span></td><td>100</td></tr><tr><th scope="row">F05</th><td><span style="display:inline-block;background-color:#ffffff;color:#333333;font-size:13pt;font-weight:400;border:1px solid #568e78;border-radius:5px;padding:3px 8px">F05</span></td><td>100</td></tr><tr><th scope="row">F06</th><td><span style="display:inline-block;background-color:#fff2a1;color:#222222;font-size:14pt;font-weight:500;border:1px solid #222222;border-radius:5px;padding:3px 8px">F06</span></td><td>100</td></tr><tr><th scope="row">F07</th><td><span style="display:inline-block;background-color:#eee4fa;color:#593579;font-size:14pt;font-weight:600;border:1px solid #9362b3;border-radius:5px;padding:3px 8px">F07</span></td><td>100</td></tr><tr><th scope="row">F08</th><td><span style="display:inline-block;background-color:#fff2a1;color:#222222;font-size:16pt;font-weight:700;border:1px solid #222222;border-radius:5px;padding:3px 8px">F08</span></td><td>100</td></tr></tbody></table></div>

### Catálogo de formatos F00–F08

<div style="overflow-x:auto"><table><thead><tr><th scope="col">Clase</th><th scope="col">Muestra</th><th scope="col">Fondo</th><th scope="col">Texto</th></tr></thead><tbody><tr><th scope="row">F00</th><td><span style="display:inline-block;background-color:#ffffff;color:#222222;font-size:14pt;font-weight:400;border:1px solid #9ca3af;border-radius:5px;padding:3px 8px">Formato F00</span></td><td>#ffffff</td><td>#222222</td></tr><tr><th scope="row">F01</th><td><span style="display:inline-block;background-color:#284872;color:#ffffff;font-size:24pt;font-weight:800;border:1px solid #284872;border-radius:5px;padding:3px 8px">Formato F01</span></td><td>#284872</td><td>#ffffff</td></tr><tr><th scope="row">F02</th><td><span style="display:inline-block;background-color:#4479ae;color:#ffffff;font-size:18pt;font-weight:700;border:1px solid #244E80;border-radius:5px;padding:3px 8px">Formato F02</span></td><td>#4479ae</td><td>#ffffff</td></tr><tr><th scope="row">F03</th><td><span style="display:inline-block;background-color:#dceaf9;color:#234c80;font-size:16pt;font-weight:700;border:1px solid #4479ae;border-radius:5px;padding:3px 8px">Formato F03</span></td><td>#dceaf9</td><td>#234c80</td></tr><tr><th scope="row">F04</th><td><span style="display:inline-block;background-color:#e4f2dc;color:#244a37;font-size:14pt;font-weight:500;border:1px solid #568e78;border-radius:5px;padding:3px 8px">Formato F04</span></td><td>#e4f2dc</td><td>#244a37</td></tr><tr><th scope="row">F05</th><td><span style="display:inline-block;background-color:#ffffff;color:#333333;font-size:13pt;font-weight:400;border:1px solid #568e78;border-radius:5px;padding:3px 8px">Formato F05</span></td><td>#ffffff</td><td>#333333</td></tr><tr><th scope="row">F06</th><td><span style="display:inline-block;background-color:#fff2a1;color:#222222;font-size:14pt;font-weight:500;border:1px solid #222222;border-radius:5px;padding:3px 8px">Formato F06</span></td><td>#fff2a1</td><td>#222222</td></tr><tr><th scope="row">F07</th><td><span style="display:inline-block;background-color:#eee4fa;color:#593579;font-size:14pt;font-weight:600;border:1px solid #9362b3;border-radius:5px;padding:3px 8px">Formato F07</span></td><td>#eee4fa</td><td>#593579</td></tr><tr><th scope="row">F08</th><td><span style="display:inline-block;background-color:#fff2a1;color:#222222;font-size:16pt;font-weight:700;border:1px solid #222222;border-radius:5px;padding:3px 8px">Formato F08</span></td><td>#fff2a1</td><td>#222222</td></tr></tbody></table></div>

Vista estática HTML/CSS; no ejecuta reglas ni constituye todavía el componente PMD Matrix.
