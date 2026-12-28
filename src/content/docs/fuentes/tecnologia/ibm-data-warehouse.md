---
navigation:
  id: Fuentes.IBM.DataWarehouse
  parent: Fuentes
  order: 45230
title: "IBM — almacenes de datos e inteligencia de negocio"
slug: fuentes/tecnologia/ibm-data-warehouse
---

[Fuente de referencia](https://www.ibm.com/es-es/think/topics/data-warehouse). Esqueleto documental parcial de laboratorio: recuperación de contenido de ACCEPT-01; no es transcripción literal ni certificación semántica. Los localizadores externos y la vigencia se revisan antes de aprobar el recorrido.

<h2 id="ref-p-bi">Inteligencia de negocio (BI)</h2>

- Procesos y herramientas para transformar datos en información útil para decisiones
- integración, análisis, visualización y reporting.
- Distinguir BI descriptiva/diagnóstica de predicción ML
- calidad, indicadores y gobierno de datos.

[Referencia 1](https://www.ibm.com/es-es/think/topics/data-warehouse) · Novedad de programa; sin frecuencia histórica atribuida.

<h2 id="ref-p-oltp-olap">OLTP frente a OLAP</h2>

| Aspecto | OLTP | OLAP |
| --- | --- | --- |
| Finalidad | Operación y transacción | Análisis y decisión |
| Datos | Actualizados, operativos | Históricos, agregaciones |
| Patrón | Escrituras frecuentes; transacciones cortas | Consultas complejas; lectura analítica |
| Diseño habitual | Normalización | Modelado dimensional |
| Unidad vinculada | Transacciones ACID (III.3) | Hechos, dimensiones y cubos (II.6) |

[Referencia 1](https://www.ibm.com/es-es/think/topics/data-warehouse) · Novedad de programa; sin frecuencia histórica atribuida.

<h2 id="ref-p-etl-elt">ETL y ELT</h2>

- Extract, Transform, Load
  - extraer, transformar y cargar
- ELT carga primero y transforma en destino.
- Limpieza, deduplicación, integración y calidad
- distinguir cargas completas, incrementales y CDC.

[Referencia 1](https://www.ibm.com/es-es/think/topics/etl) | [Referencia 2](https://www.ibm.com/es-es/think/topics/data-warehouse) · Novedad de programa; sin frecuencia histórica atribuida.

<h2 id="ref-p-data-warehouse">Data warehouse</h2>

- Almacén integrado, orientado a temas, histórico y estable para análisis
- centraliza datos de múltiples fuentes.
- Distinguir DW analítico de base operacional OLTP y data lake
- modelado y actualización por procesos de integración.

[Referencia 1](https://www.ibm.com/es-es/think/topics/data-warehouse) · Novedad de programa; sin frecuencia histórica atribuida.

<h2 id="ref-p-data-mart-lake">Data mart, data lake y lakehouse</h2>

- Data mart
  - subconjunto orientado a área
- data lake
  - almacén flexible de datos en formatos diversos, a menudo crudos
- lakehouse combina enfoques de lake y warehouse.
- Diferenciar esquema al leer/escribir, gobierno, calidad y propósito.

[Referencia 1](https://www.ibm.com/es-es/think/topics/data-warehouse) · Novedad de programa; sin frecuencia histórica atribuida.

<h2 id="ref-p-kpi-dashboard">KPI y cuadros de mando</h2>

- KPI
  - indicador cuantificable del progreso de un objetivo, con definición, unidad, objetivo y periodo
- dashboard visualiza indicadores y tendencias.
- Distinguir métrica general de KPI
- evitar visualizaciones engañosas y validar fuentes.

[Referencia 1](https://www.ibm.com/es-es/think/topics/data-warehouse) · Novedad de programa; sin frecuencia histórica atribuida.
