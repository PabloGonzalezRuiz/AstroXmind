# TAI-KB-PROSPECTIVE-06 — BI
27-12-2026. II.6. Borrador estudiable; claves provisionales; 🆕 asociación al epígrafe nuevo, 🎯 prioridad alta editorial salvo indicación; 🎓 coincidencia explícita INAP. No alterar frecuencia TAI ni asignar 👤 sin evidencia. GSI 25/49 referencias secundarias no certificadas, según gsi-01-candidates.md.
Fuentes consultadas:
K: https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/
K4: https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/four-4-step-design-process/
KG: https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/grain/
KS: https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/star-schema-olap-cube/
W: https://www.ibm.com/es-es/think/topics/data-warehouse
E: https://www.ibm.com/es-es/think/topics/etl
L: https://www.ibm.com/es-es/think/topics/elt
M: https://learn.microsoft.com/en-us/analysis-services/multidimensional-models-olap-logical-cube-objects/partitions-partition-storage-modes-and-processing
O: https://www.redbooks.ibm.com/redbooks/pdfs/sg247637.pdf p.41
I: https://buscadorcursos.inap.es/fichacurso/30835
INAP 30835, 7–11 abril 2025, 25h, Francisco Javier Garzón Barragán y Justo Serrano Jiménez; Power Query, estrella, DAX, visualización. Resolución 3/4 trimestre 2025 p.12 incluye DG250314 BI y DG250316 IA/LLM: https://www.inap.es/documents/10136/2423989/Resolucion_3_y_4_T_2025/31e59951-850b-7d76-c6d0-65d1241d5d2e . No vínculo CPS acreditado. Excluir resultados INAP Argentina.
## p-bi — Inteligencia de negocio 🆕 🎯 🎓
Procesos y herramientas para convertir datos en información útil para decisiones. Ejemplo: analizar tiempos de tramitación por provincia y mes. Flujo fuentes → integración → almacenamiento/modelo → análisis → visualización. No equivale exclusivamente a IA ni a una herramienta comercial. W,I.
## p-oltp-olap — OLTP frente a OLAP 🆕 🎯
OLTP registra operaciones concurrentes, normalmente cortas, con integridad transaccional; OLAP explora y agrega grandes conjuntos para análisis. Ejemplo alta de expediente frente a informe anual por organismo. Son perfiles de carga, no prohibiciones absolutas de escritura o lectura. W. Reutilizar kb-sql-transactions para ACID y aislamiento.
## kb-sql-transactions — ampliación propuesta, no nodo nuevo 🆕 🎯
Lectura sucia: observar cambios no confirmados; no repetible: releer fila y obtener valor distinto por cambios concurrentes confirmados; fantasma: cambia conjunto de filas que satisface predicado. GSI 49 candidato. Verificar identidad y fuente SQL específica antes de importar.
## p-olap-storage — ROLAP/MOLAP/HOLAP 🆕 🎯
En SSAS, MOLAP conserva copia de detalle y agregados en almacenamiento multidimensional; ROLAP mantiene detalle relacional y puede usar agregaciones relacionales; HOLAP conserva detalle en origen relacional y agregados multidimensionales. Compromisos de espacio, actualización y rendimiento. No afirmar superioridad universal. M.
## p-etl-elt — ETL y ELT 🆕 🎯 🎓
ETL transforma antes de cargar en destino; ELT carga y transforma en destino. Limpieza, deduplicación, homologación de códigos, validación y trazabilidad. Ejemplo convertir fechas y códigos de organismos. E,L; I acredita transformación Power Query, no siglas ELT explícitas.
## p-data-warehouse — Data Warehouse 🆕 🎯
Repositorio integrado para análisis histórico. Caracterización clásica: orientado a temas, integrado, variante en el tiempo y no volátil; no volatilidad no impide cargas o correcciones controladas. GSI 25 candidato. W; fuente original Inmon pendiente.
## p-data-mart-lake — Data Mart y Data Lake 🆕 🎯
Mart: conjunto analítico enfocado en área o proceso, dependiente o independiente del DW. Lake: almacena datos de formatos diversos, frecuentemente en forma original, con gobierno y catálogo necesarios. Schema-on-read frecuente en lake, no regla absoluta. W; fuente específica mart/lake pendiente.
## p-dimensional — Diseño dimensional 🆕 🎯 🎓
Proceso, granularidad, dimensiones y hechos son las cuatro decisiones en ese orden. Grano define significado de fila: un expediente o evento, no ambos indistintamente. Hechos miden; dimensiones contextualizan. Ejemplo fila por resolución, dimensiones fecha y organismo, medida duración. K4,KG,I.
## p-star-snowflake — Estrella y copo de nieve 🆕 🎯 🎓
Estrella: hecho central y dimensiones relacionadas directamente. Copo de nieve: normaliza parte de dimensiones en tablas relacionadas; reduce redundancia a cambio de más joins. K,KS,I (I acredita estrella, no copo explícito).
## kb-kimball-outrigger — ampliación propuesta, no nodo nuevo 🆕 🎯
Dimensión auxiliar referenciada desde otra dimensión; distinguir de dimensión degenerada (identificador de negocio en tabla de hechos sin tabla dimensional propia). TAI mayo 2026 A37, coincidencia conceptual registrada, no atribución de fuente al tribunal. K. Verificar clave real.
## p-fact-types — Hechos y agregación 🆕 🎯
Aditivos: sumables en todas dimensiones, p.ej. importes homogéneos. Semiaditivos: saldo sumable entre cuentas pero no fechas. No aditivos: ratios; recomputar a partir de componentes. Tablas de eventos, instantáneas periódicas y acumulativas de procesos. K.
## p-scd — Dimensiones lentamente cambiantes 🆕 🎯 (media)
Tipo 1 sobrescribe atributo; tipo 2 conserva versiones mediante filas distintas; tipo 3 añade atributo para valor anterior. Ejemplo cambio de adscripción de unidad administrativa. K. Profundización por proximidad a Kimball, no antecedente certificado.
## p-olap-cube — Cubos y operaciones 🆕 🎯
Dimensiones, jerarquías y medidas; roll-up agrega hacia nivel superior, drill-down desglosa, slice fija valor de dimensión, dice selecciona subconjunto multidimensional, pivot cambia orientación. Drill-through accede al detalle subyacente cuando disponible. Ejemplo año→mes drill-down. O,KS; distinción slice/dice y drill-through requiere fuente específica adicional.
## p-kpi-dashboard — KPI y cuadros de mando 🆕 🎯 🎓
KPI mide progreso hacia objetivo; no toda métrica es KPI. Definir fórmula, unidad, objetivo, periodicidad, responsable y fuente. Ejemplo porcentaje de expedientes resueltos en plazo = 100*resueltos en plazo/resueltos, definir periodo y exclusiones. Cuadro de mando reúne indicadores y permite detectar desviaciones; no prueba causalidad. I y resolución DG250314.
## p-powerbi — Power BI, Power Query y DAX 🆕 🎯 🎓
Power Query conecta y transforma datos; DAX expresa cálculos del modelo; medidas se evalúan según contexto de filtro, columnas calculadas se calculan por fila y se almacenan en modelos importados. Visualizaciones presentan resultados. I confirma temario; detalle técnico DAX pendiente de cotejo Microsoft.
## Continuidad
13 unidades candidatas nuevas (p-), 2 ampliaciones históricas (kb-). No certificar unicidad global. GSI 25/49 sin cotejo oficial; no sumar frecuencia. INAP formación acreditada, no tribunal. Prioridad SCD media; resto alta. Siguiente 07 comparar programas completos y detectar novedades no IA/BI; 08 auditoría, reconciliación y manifiesto de recorrido. Sin Codex, API de pago ni cambios de producción.
