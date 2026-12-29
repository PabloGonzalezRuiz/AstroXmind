---
navigation:
  id: Fuentes.Database.Theory
  parent: Fuentes
  order: 44430
title: "Bases de datos — síntesis editorial"
slug: fuentes/tecnologia/database-theory
---

[Fuente candidata](https://www.ibm.com/think/topics/database). Síntesis parcial ampliable; localizadores editoriales y contraste de examen pendientes.

## Anomalías y normalización

Redundancia puede causar anomalías de inserción, actualización y borrado. 1FN exige valores atómicos; 2FN elimina dependencias parciales de atributos no primos; 3FN restringe dependencias transitivas mediante su condición formal.

## Tipos NoSQL

Documentos, clave-valor, familias de columnas y grafos; elección según consultas y modelo de datos.

## Bases de datos de objetos

Persisten objetos con identidad y estado; los sistemas objeto-relacionales amplían el modelo relacional con tipos complejos.

## Identidad de objeto

OID distingue objetos independientemente de sus valores; dos objetos con estado igual pueden tener identidad diferente.

<span id="ref-kb-oql"></span>

## OQL

Object Query Language: lenguaje declarativo de consulta de objetos asociado a ODMG; admite navegación por propiedades y colecciones.

<h2 id="ref-kb-nosql-types-contraste">Bases de datos NoSQL y Cypher</h2>

Neo4j es una base de datos de grafos de propiedades; utiliza Cypher, lenguaje declarativo de consulta de patrones de nodos y relaciones. Diferenciar el modelo de grafos de documentos, clave-valor y familias de columnas.

Fuentes: [Referencia 1](https://neo4j.com/docs/cypher-manual/current/introduction/).

<h2 id="ref-kb-db-anomalies-contraste">Anomalías de concurrencia y normalización</h2>

No confundir anomalías de modificación del diseño relacional con fenómenos de lectura por concurrencia:
- <span id="ref-kb-db-dirty-read"></span>Lectura sucia: datos de una transacción aún no confirmada.
- <span id="ref-kb-db-nonrepeatable-read"></span>Lectura no repetible: releer la misma fila produce datos distintos por cambios confirmados de otra transacción.
- <span id="ref-kb-db-phantom-read"></span>Lectura fantasma: repetir una consulta por criterio devuelve un conjunto de filas diferente.
- “Lecturas hundidas” no es uno de estos fenómenos (alternativa no correcta del examen). Véase [aislamiento](doc:Fuentes.PostgreSQL.SQL#ref-kb-sql-transactions-contraste).


✅ 2023 P42 B (seleccionar la INCORRECTA). El listado de fenómenos de aislamiento de PostgreSQL, basado en el estándar SQL, incluye además anomalía de serialización (resultado de transacciones confirmadas que no equivale a ningún orden de ejecución serial). No incluye «lecturas hundidas». No afirmar que la lista agota todas las anomalías posibles de sistemas de bases de datos. Las tres definiciones anteriores se conservan; el alcance de niveles de aislamiento se estudia en [SQL: aislamiento](doc:Fuentes.PostgreSQL.SQL#ref-kb-sql-transactions-contraste). [PostgreSQL 18 §13.2](https://www.postgresql.org/docs/18/transaction-iso.html). II.5, III.3. [Volver a la pregunta 42](doc:TAI.Examen.Y2023.S1#ref-q-06e5335c524784682ad974bdd18bf5358931f5104c408e2f0827cf892bd13250) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

Fuentes: [Referencia 1](https://www.postgresql.org/docs/current/transaction-iso.html).

<h2 id="ref-kb-object-db-types-contraste">Requisitos de bases de datos orientadas a objetos</h2>

En el manifiesto OODBMS de Atkinson et al. (1989), requisitos obligatorios incluyen objetos complejos, identidad, encapsulación, tipos o clases, herencia, extensibilidad, persistencia, consultas, concurrencia y recuperación. Los tipos no deben ser un conjunto fijo; la extensibilidad es esencial. Una identidad de objeto es independiente de valores de atributos.

Fuentes: [Referencia 1](https://www.cs.cmu.edu/afs/cs/user/clamen/OODBMS/Manifesto/htManifesto/Manifesto.html).

✅ Convocatoria 2023 · teoría ordinaria · pregunta 34 B (seleccionar la característica NO obligatoria). El manifiesto de Atkinson y otros propone requisitos de un SGBDOO, entre ellos tipos o clases, extensibilidad, objetos complejos e identidad. No es una norma ISO que obligue a que todo producto implemente exactamente el mismo esquema. [Manifiesto original](https://www.cs.cmu.edu/afs/cs/user/clamen/OODBMS/Manifesto/htManifesto/Manifesto.html). II.5. [Volver a la pregunta 34](doc:TAI.Examen.Y2023.S1#ref-q-3ffe94f7907ac1931b199318dafaf766f444d05b028b4d1db9f01ce12863d7fb) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-object-db-complex">Objetos complejos</h3>

⚠ Distractor 2023 P34 A (requisito real). El modelo permite formar objetos a partir de otros mediante constructores; el manifiesto cita como mínimos conjuntos, listas y tuplas, y exige operaciones adecuadas sobre la composición. [Complex objects](https://www.cs.cmu.edu/afs/cs/user/clamen/OODBMS/Manifesto/htManifesto/node3.html).

<h3 id="ref-kb-object-db-extensibility">Extensibilidad de tipos</h3>

✅ Respuesta oficial 2023 P34 B (afirmación falsa). El sistema proporciona tipos predefinidos y debe permitir definir nuevos tipos con sus operaciones; el manifiesto requiere utilizarlos sin diferencia de estatus frente a los predefinidos. No exige que el conjunto de constructores de tipos también sea extensible. Un conjunto de tipos de datos fijo no es requisito; es lo contrario de la extensibilidad. [Extensibility](https://www.cs.cmu.edu/afs/cs/user/clamen/OODBMS/Manifesto/htManifesto/node10.html).

<h3 id="ref-kb-object-db-schema">Esquema orientado a objetos: clases o tipos</h3>

⚠ Distractor 2023 P34 D. En una formulación clásica, el esquema se modela como clases/tipos organizados y relacionados entre sí, con atributos, operaciones, relaciones de herencia y restricciones. El manifiesto exige soportar tipos o clases, pero no expresa que todo esquema deba incluir «únicamente» un conjunto desnudo de clases/tipos. Thieme y Siebes definen una jerarquía de clases para el modelo estudiado, incluyendo restricciones y métodos en cada clase. D es una simplificación didáctica dependiente del modelo, no una exigencia universal acreditada. No modificar la respuesta oficial B. [Types and Classes](https://www.cs.cmu.edu/afs/cs/user/clamen/OODBMS/Manifesto/htManifesto/node6.html) · [Thieme y Siebes (1995), §2](https://ir.cwi.nl/pub/177/0177D.pdf#page=2). [Volver a la pregunta 34](doc:TAI.Examen.Y2023.S1#ref-q-3ffe94f7907ac1931b199318dafaf766f444d05b028b4d1db9f01ce12863d7fb) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-object-identity-contraste">Identidad de objeto (OID) generada por el sistema</h2>

El OID identifica un objeto aunque cambien sus atributos o coincidan sus valores con los de otro; es generado/gestionado por el sistema y no deriva necesariamente del estado del objeto ni de una variable del programa. La exposición del identificador depende de la implementación.

Fuentes: [Referencia 1](https://www.cs.cmu.edu/afs/cs/user/clamen/OODBMS/Manifesto/htManifesto/Manifesto.html).

⚠ Distractor 2023 P34 C (requisito real): el objeto tiene identidad independiente de su valor, diferenciando identidad de igualdad de estado. [Object identity en el manifiesto](https://www.cs.cmu.edu/afs/cs/user/clamen/OODBMS/Manifesto/htManifesto/node4.html). [Volver a la pregunta 34](doc:TAI.Examen.Y2023.S1#ref-q-3ffe94f7907ac1931b199318dafaf766f444d05b028b4d1db9f01ce12863d7fb) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-ansi-sparc">Arquitectura de tres esquemas ANSI/SPARC</h2>

⚠ 2023 P37 ANULADA. Sin respuesta oficial ni peso histórico de respuesta correcta; se conserva el contraste conceptual. [Informe del grupo ANSI/X3/SPARC NBSIR 85-3173, §2.2 y 4.1.1](https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nbsir85-3173.pdf#page=19).

| Nivel | Función |
| --- | --- |
| Externo | Vistas de los usuarios o aplicaciones; seleccionan la información que necesitan. |
| Conceptual (lógico global) | Estructura común de datos, relaciones y restricciones, independiente de vistas particulares y almacenamiento. |
| Interno (físico) | Representación almacenada y mecanismos de acceso, orientados a eficiencia. |

El mapeo externo/conceptual e interno/conceptual favorece independencia de datos. «Contextual» no es un cuarto nivel ni el nombre del conceptual; «interno» no equivale al esquema lógico global. Tanto C como D son cuestionables en la formulación ofrecida. No se presupone que ese sea el motivo administrativo de la anulación. II.5, III.1; referencia de contexto, no respuesta puntuable. [Volver a la pregunta 37](doc:TAI.Examen.Y2023.S1#ref-q-550bfa011834a28d09ab1ea6eea39b42de04771bce5850bbe572d06c22b36fbe) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-redis">Redis · almacén de datos en memoria</h2>

⚠ 2023 supuesto II P4 B. El literal oficial «Reddis» se conserva; la documentación del producto **Redis** acredita un almacén de estructuras de datos en memoria, útil como base de datos NoSQL clave-valor/caché y mensajería, con opciones de persistencia en disco. No equivale al servidor de monitorización solicitado. [Redis: introducción](https://redis.io/docs/latest/get-started/) · [tipos NoSQL](doc:Fuentes.Database.Theory#ref-kb-nosql-types-contraste). No afirmar que no exista alguna herramienta externa con nombre parecido. [Volver a la pregunta 4](doc:TAI.Examen.Y2023.S5#ref-q-3157e080bb305ac14bf305ca2ad311762eb159ac407463c8e6e7cb9bed33f986) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-influxdb">InfluxDB · datos de series temporales</h2>

⚠ 2023 supuesto II P8 A. Base de datos optimizada para mediciones por tiempo (métricas, sensores, eventos); permite almacenar, consultar y procesar series temporales. [InfluxDB v2](https://docs.influxdata.com/influxdb/v2/). Puede alimentar paneles de Grafana, no sustituye al proxy-caché HTTP. [Volver a la pregunta 8](doc:TAI.Examen.Y2023.S5#ref-q-1f79967e5d043e588ae0277a4ee92e13b7208d3ce8f97f2c40e076eb0e9cd873) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
