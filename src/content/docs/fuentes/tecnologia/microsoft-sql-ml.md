---
navigation:
  id: Fuentes.Microsoft.SQLML
  parent: Fuentes
  order: 44440
title: "SQL Server — Machine Learning Services"
slug: fuentes/tecnologia/microsoft-sql-ml
---

[Fuente candidata](https://learn.microsoft.com/en-us/sql/machine-learning/sql-server-machine-learning-services). Síntesis parcial ampliable; localizadores editoriales y contraste de examen pendientes.

<span id="ref-kb-sql-server-ml"></span>

## Machine Learning Services

Permite ejecutar scripts R y Python junto a datos SQL Server mediante servicios externos configurados; disponibilidad depende de versión e instalación.

✅ Convocatoria 2023 · teoría ordinaria · pregunta 35 B. Machine Learning Services permite ejecutar scripts de Python y R con datos relacionales dentro de SQL Server para análisis y aprendizaje automático, mediante procedimientos como `sp_execute_external_script` y la configuración correspondiente. Desde SQL Server 2022 los runtimes se instalan de forma separada del instalador SQL Setup; no extrapolar disponibilidades a todas las ediciones/versiones. [Microsoft: Machine Learning Services](https://learn.microsoft.com/en-us/sql/machine-learning/sql-server-machine-learning-services). Programa II.6. [Volver a la pregunta 35](doc:TAI.Examen.Y2023.S1#ref-q-8654f2c5441b7d67483d7464d14f611a71f9e8906a0a16ba95912d223770fe73) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-sql-replication">Replicación en SQL Server</h2>

⚠ Distractor 2023 P35 A. Conjunto de tecnologías para copiar y distribuir datos y objetos entre bases, y sincronizarlas para mantener coherencia. Microsoft distingue replicación de instantánea, transaccional y de mezcla. No es ejecución de scripts R/Python para ML. [SQL Server Replication](https://learn.microsoft.com/en-us/sql/relational-databases/replication/sql-server-replication?view=sql-server-ver17). Programa IV.2 y III.3. [Volver a la pregunta 35](doc:TAI.Examen.Y2023.S1#ref-q-8654f2c5441b7d67483d7464d14f611a71f9e8906a0a16ba95912d223770fe73) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-sql-server-dqs">Data Quality Services (DQS)</h2>

⚠ Distractor 2023 P35 C. Producto de calidad de datos basado en conocimiento; mediante una base de conocimiento permite corregir, normalizar, enriquecer y detectar duplicados. [Microsoft DQS](https://learn.microsoft.com/en-us/sql/data-quality-services/data-quality-services?view=sql-server-ver16). **Retirado en SQL Server 2025 (17.x)**; Microsoft indica que sigue dando soporte en versiones 2022 y anteriores conforme a la documentación. [Funcionalidad retirada](https://learn.microsoft.com/en-gb/sql/database-engine/discontinued-database-engine-functionality-in-sql-server?view=sql-server-ver17). Conservar la definición histórica y la distinción con ML; sin peso activo como funcionalidad de SQL Server 2025, no inferir que la calidad de datos sea obsoleta. Programa II.5. [Volver a la pregunta 35](doc:TAI.Examen.Y2023.S1#ref-q-8654f2c5441b7d67483d7464d14f611a71f9e8906a0a16ba95912d223770fe73) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-sql-server-engine">SQL Database Engine</h2>

⚠ Distractor 2023 P35 D. Servicio fundamental del sistema gestor que almacena, procesa y protege los datos, atiende las operaciones sobre las bases y controla el acceso y el procesamiento de transacciones. [Microsoft SQL Database Engine](https://learn.microsoft.com/en-us/sql/database-engine/sql-database-engine?view=sql-server-ver17). Programa II.5. [Volver a la pregunta 35](doc:TAI.Examen.Y2023.S1#ref-q-8654f2c5441b7d67483d7464d14f611a71f9e8906a0a16ba95912d223770fe73) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

Las descripciones coinciden estrechamente con las introducciones oficiales de las cuatro funciones; es una evidencia de correspondencia documental, no una atribución demostrada del origen elegido por el tribunal.

<h2 id="ref-sqlml-2023-r3">Contraste de reserva 2023</h2>

2023 reserva 3 C. RevoScaleR proporciona análisis escalable en R; revoscalepy es su contraparte Python. MicrosoftML aporta algoritmos de aprendizaje automático; sqlrutils integra scripts R en procedimientos T-SQL. MicrosoftML y sqlrutils se documentan para SQL Server 2016–2019; desde 2022 los runtimes se instalan separadamente. [Microsoft Learn](https://learn.microsoft.com/es-es/sql/machine-learning/sql-server-machine-learning-services).
