---
navigation:
  id: Fuentes.Kimball.DimensionalModeling
  parent: Fuentes
  order: 45120
title: "Kimball — técnicas de modelado dimensional"
slug: fuentes/tecnologia/kimball-dimensional-modeling
---

[Fuente de referencia](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/). Esqueleto documental parcial de laboratorio: recuperación de contenido de ACCEPT-01; no es transcripción literal ni certificación semántica. Los localizadores externos y la vigencia se revisan antes de aprobar el recorrido.

<h2 id="ref-kb-kimball-outrigger">Dimensión outrigger (Kimball)</h2>

- Una dimensión referencia otra dimensión, por ejemplo producto que enlaza una dimensión de fabricante.
- Distinguir de hecho, dimensión degenerada y copo de nieve
- evitar normalización innecesaria en modelo dimensional.

[Referencia 1](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/) · Conocimiento histórico; relación con exámenes candidata.

<h2 id="ref-p-dimensional">Modelado dimensional</h2>

- Tabla de hechos contiene medidas y claves de dimensiones
- dimensiones describen quién, qué, cuándo, dónde
- granularidad = nivel de detalle de cada fila de hecho.
- Elegir granularidad antes de diseñar
- identificar medidas aditivas/no aditivas a nivel básico.

[Referencia 1](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/) · Novedad de programa; sin frecuencia histórica atribuida.

<h2 id="ref-p-star-snowflake">Esquema estrella y copo de nieve</h2>

| Aspecto | Estrella | Copo de nieve |
| --- | --- | --- |
| Centro | Tabla de hechos | Tabla de hechos |
| Dimensiones | Relativamente desnormalizadas | Normalizadas en varias tablas |
| Consulta | Comparar simplicidad y joins | Comparar normalización y joins |
| Relación | Outrigger: dimensión enlazada desde otra dimensión | Consultar unidad Kimball |

[Referencia 1](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/star-schema-olap-cube/) | [Referencia 2](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/) · Novedad de programa; sin frecuencia histórica atribuida.

<h2 id="ref-p-olap-cube">Cubos y operaciones OLAP</h2>

- Cubo representa medidas por dimensiones
- slice fija una dimensión, dice filtra varias, roll-up agrega, drill-down desglosa, pivot reorienta.
- Jerarquías
  - día-mes-año
- no confundir cubo lógico con formato físico de almacenamiento.

[Referencia 1](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/) · Novedad de programa; sin frecuencia histórica atribuida.
