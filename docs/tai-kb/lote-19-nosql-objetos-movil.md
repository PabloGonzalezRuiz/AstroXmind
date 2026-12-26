# Lote 19
Convocatoria 2025, examen ordinario 23-05-2026, libre, primera parte, reserva=false. Fuente bank.json, plantilla A provisional, B ausente.

## kb-ios-sandbox
Informática/Sistemas operativos/Móviles. Sandboxing aísla procesos y datos de aplicaciones mediante restricciones del sistema; acceso externo mediante permisos, entitlements y servicios autorizados. Jailbreak elimina restricciones; sideloading instala fuera del canal habitual; virtualización es otro mecanismo. Relación contextual kb-hypervisor-types, sin sumar frecuencia.

## kb-nosql-types
Informática/Bases de datos/NoSQL. Documentales (MongoDB, CouchDB), clave-valor (Redis), columnas anchas (Cassandra), grafos (Neo4j). Cypher consulta grafos mediante patrones, ejemplo MATCH (p:Persona)-[:CONOCE]->(q:Persona) RETURN q. Cassandra usa CQL; MongoDB usa su lenguaje de consultas. NoSQL no implica ausencia de esquema ni de transacciones. Dos preguntas directas, frecuencia 2, cuatro ocurrencias.

## kb-object-collections
Informática/Bases de datos/Orientadas a objetos. Array indexado, lista ordenada, bolsa (bag) sin orden y con duplicados, conjunto sin duplicados. Columna no es constructor de colección del modelo de objetos preguntado. Relacionar modelo relacional y estructuras de datos sin sumar frecuencia.

## kb-object-identity
Informática/Bases de datos/Orientadas a objetos. OID generado por sistema, identidad independiente del estado y atributos del objeto, estable durante su existencia lógica. Dos objetos pueden tener igual valor y distinta identidad. No confundir con clave primaria de negocio ni dirección física. Visibilidad concreta depende de implementación.

## kb-kimball-outrigger
Informática/Bases de datos/Modelado dimensional. Outrigger: dimensión referenciada por otra dimensión (p. ej. Cliente -> Geografía), no directamente por tabla de hechos en esa relación. En estrella típica hechos enlazan dimensiones; snowflake normaliza dimensiones en varias tablas. Kimball recomienda uso moderado de outriggers. Relacionar kb-sql-join y kb-relational-degree.

## METADATA-01
| Unidad | A | B | Provisional A | UID A | UID B |
|---|---|---|---|---|---|
| kb-ios-sandbox | 32 | 31 | a | q-734601419696337c6f8b6a0943b819e3e2064bd034f5dd3d49ba46ed2772bebe | q-43194b5decb3992f5793ba3a1b4ec252d1eb3c011db6936ee035884ecb470c0b |
| kb-nosql-types | 33 | 36 | d | q-045a6ab26173dedfabc81863846634810667aa564452a7efd1c4e0e8490f82df | q-b13f661bf228ad6032211c8d65da8e55cd41015094b107d9e10002bc7cb763c7 |
| kb-object-collections | 34 | 35 | a | q-f4cf3f096e4fcd09f6ac4adc14427c305dac3be45c6442886218d596efc002a0 | q-fbfd4cf8b4b5fa15102ace7b2224370beab9848782d5720de43f86a4d657ec04 |
| kb-object-identity | 35 | 34 | c | q-dd5725014a96693d1ff823e7415de89fcad08c9993728c806527bb5287992789 | q-a7ef0509b459a3e7b858d6c6e0a09617436849d34511306d377eac490f77e20e |
| kb-nosql-types | 36 | 33 | c | q-8815abff8e24068050cc6967fa9608562dd6c682ac8040c0a12e2d3c62459ff7 | q-5aae72d4774da9b0a40f0dbb784a8347a6c8dca9d8a97a982f74e88b3be38e2c |
| kb-kimball-outrigger | 37 | 39 | b | q-0f7ca55f691f34901e08eb4488c2d28dd9388ee0ce75f2342dc2d8445a5c6a98 | q-d2f87ef1c505b24a808bf12ec9dd09333069c03afbb1a83f78ab8e40c3db5536 |
IDs Libre-2026-2026Libre1Mod1:primera parte:0:N y Libre-2026-2026Libre1Mod2:primera parte:0:N. Seis hashes coincidentes, grupos por pareja, origen directo, frecuencia ordinaria 1 salvo NoSQL 2, reserva 0, un año, cero certificadas. Códigos editoriales pendientes. Asociaciones candidatas II.4/III.1/III.3/II.6; verificar programa. Recorridos global y anual candidatos. 
Corrección lote 18: A40/B41 hash b1c144e2e72313b10315ac00a4216ba9f88ac5f823ef73c1c6a7aaede3fb3838, B UID q-8bfe1884c3597ebcbe072575541e9fd1af462247f2a115320a42b579a48e9868. Frecuencia permanece 1. Fuentes técnicas no consultadas, ejemplo no ejecutado. Siguiente A26–31, A31/B32 kernel Linux Android localizado. Sin producción.

## CERT-04D — Identidad cotejada contra bank.json
Prevalece sobre estados pendientes anteriores. Primera parte ordinaria. IDs Libre-2026-2026Libre1Mod1/Mod2:primera parte:0:N. Hash y grupo idénticos en cada pareja. A provisional; B missing.

| A/B | UID A | UID B | A provisional |
|---|---|---|---|
| 32/31 | q-734601419696337c6f8b6a0943b819e3e2064bd034f5dd3d49ba46ed2772bebe | q-43194b5decb3992f5793ba3a1b4ec252d1eb3c011db6936ee035884ecb470c0b | a |
| 33/36 | q-045a6ab26173dedfabc81863846634810667aa564452a7efd1c4e0e8490f82df | q-b13f661bf228ad6032211c8d65da8e55cd41015094b107d9e10002bc7cb763c7 | d |
| 34/35 | q-f4cf3f096e4fcd09f6ac4adc14427c305dac3be45c6442886218d596efc002a0 | q-fbfd4cf8b4b5fa15102ace7b2224370beab9848782d5720de43f86a4d657ec04 | a |
| 35/34 | q-dd5725014a96693d1ff823e7415de89fcad08c9993728c806527bb5287992789 | q-a7ef0509b459a3e7b858d6c6e0a09617436849d34511306d377eac490f77e20e | c |
| 36/33 | q-8815abff8e24068050cc6967fa9608562dd6c682ac8040c0a12e2d3c62459ff7 | q-5aae72d4774da9b0a40f0dbb784a8347a6c8dca9d8a97a982f74e88b3be38e2c | c |
| 37/39 | q-0f7ca55f691f34901e08eb4488c2d28dd9388ee0ce75f2342dc2d8445a5c6a98 | q-d2f87ef1c505b24a808bf12ec9dd09333069c03afbb1a83f78ab8e40c3db5536 | b |
UID previos fuera del conjunto de este lote (revisar contexto): q-8bfe1884c3597ebcbe072575541e9fd1af462247f2a115320a42b579a48e9868
