# Lote 18
Convocatoria 2025, examen 23-05-2026, libre ordinario, primera parte, reserva=false.

## kb-relational-degree
Grado = número de atributos (columnas); cardinalidad = número de tuplas (filas). Dominio = conjunto de valores admisibles de un atributo. Ejemplo 4 columnas y 7 filas: grado 4, cardinalidad 7. No confundir cardinalidad de relación con multiplicidad E/R. Relacionar kb-sql-unique y kb-sql-group.

## kb-er-attributes
Notación Chen: elipse discontinua atributo derivado (edad calculada desde fecha nacimiento); doble elipse multivaluado; subrayado clave; compuesto conectado a sus componentes. Otras notaciones difieren.

## kb-js-conditional
condición ? expresiónVerdadera : expresiónFalsa. Con a=10,b=4,c=4, (a+b)%2==0 es true (14%2=0), resultado c+4=8. Solo se evalúa rama elegida. === evita coerción; % es resto, no módulo matemático general. Relacionar kb-js-dom.

## kb-red-black-tree
Árbol binario de búsqueda equilibrado: nodos rojos o negros, raíz negra en definición convencional, hojas NIL negras, hijos de rojo negros, igual número de nodos negros en caminos desde un nodo a hojas NIL. Altura O(log n), búsqueda/inserción/borrado O(log n); rotaciones y recoloración mantienen invariantes.

## kb-sql-command-types
DDL CREATE ALTER DROP; DML INSERT UPDATE DELETE; DQL SELECT (a veces clasificado DML); DCL GRANT REVOKE y DENY en T-SQL; TCL COMMIT ROLLBACK SAVEPOINT. DENY deniega permisos explícitamente, REVOKE elimina concesión o denegación según contexto; precedencia tiene excepciones. Relacionar kb-oracle-create-user y kb-sql-trigger.

## kb-sql-transactions
ROLLBACK deshace cambios no confirmados; COMMIT confirma; SAVEPOINT establece punto de retorno; ROLLBACK TO SAVEPOINT deshace hasta punto según dialecto (T-SQL SAVE TRANSACTION y ROLLBACK TRANSACTION nombre). DELETE elimina filas, no revierte transacción. DDL y autocommit dependen del motor.

## METADATA-01
| Unidad | A | B | Provisional A | Evidencia |
|---|---|---|---|---|
| kb-relational-degree | 38 | 38 | a | hash coincide |
| kb-er-attributes | 39 | 37 | d | hash coincide |
| kb-js-conditional | 40 | pendiente | a | A completo |
| kb-red-black-tree | 41 | 40 | d | hash coincide |
| kb-sql-command-types | 42 | 44 | a | hash coincide |
| kb-sql-transactions | 43 | 43 | c | texto y opciones coinciden |
IDs Libre-2026-2026Libre1Mod1:primera parte:0:N y Libre-2026-2026Libre1Mod2:primera parte:0:N. UID A/B:
38 q-dcd284625a1766e329015cdf8483c8b209f8c117951a04ae12b8330a5f5b3fbd / q-8933ed40af498d5c324d6668aa8014b69673ef33f95d8b327d4442179854d764
39 q-db83d9894c48462add4a98120fe65f48d8f96f810cc28498be89ebd488f0e3e9 / q-020751efafba8997b54ebb01388f9f0305cc64fdec34548a3f9886ae53ed89b9
40 q-c02ff6a092625464606163f5bfd03916d82ac613d763d6ed8b6be6c36433cd5f / pendiente
41 q-523e8534f7cbd0027e4915a83e8090ab5a6dfc9903da0fc9aeec6fef38439c24 / q-d73bc1527bf940d924894ed063f61bf2bad353e43f0d378dad1c1a8ef2e9b5ab
42 q-7bbb85ef1949bde15642ee12d958d5f21a11648ce4a951f863eb4be6bc334f3b / q-e3b5276e7992ba85fdf18c09a8bd1f7b783364886d62eb5d53cba78a99890b85
43 q-dac4276ff9d50cadd9f58dff5d3ab947556e7c732097ae72b8b97da220326fb2 / q-4bcb3b401e93070345269cb68cd45aa1a109c795e1e1d10e265f3af44e4bd499

Corrección lote 17: A44/B42, texto y opciones coinciden, B UID q-cd55406017b247f81c230f44b795ff51c1926bd5a09bb5df418a57d0d803ecc8. A UID pendiente. No aumenta frecuencia de trigger.
Origen directo, frecuencia ordinaria 1 por unidad, reserva 0, un año, cero certificadas. Códigos editoriales pendientes. Asociaciones candidatas III.1/III.2/III.3/III.7. Referencias contextuales no suman frecuencia. Fuentes técnicas no consultadas. Siguiente A32–37, A37/B39 outrigger Kimball ya localizado. Sin producción.

LOTE-19: A40/B41 resuelta por hash coincidente b1c144e2e72313b10315ac00a4216ba9f88ac5f823ef73c1c6a7aaede3fb3838. B UID q-8bfe1884c3597ebcbe072575541e9fd1af462247f2a115320a42b579a48e9868. Frecuencia permanece 1.

## CERT-04D — Identidad cotejada contra bank.json
Prevalece sobre estados pendientes anteriores. Primera parte ordinaria. IDs Libre-2026-2026Libre1Mod1/Mod2:primera parte:0:N. Hash y grupo idénticos en cada pareja. A provisional; B missing.

| A/B | UID A | UID B | A provisional |
|---|---|---|---|
| 38/38 | q-dcd284625a1766e329015cdf8483c8b209f8c117951a04ae12b8330a5f5b3fbd | q-8933ed40af498d5c324d6668aa8014b69673ef33f95d8b327d4442179854d764 | a |
| 39/37 | q-db83d9894c48462add4a98120fe65f48d8f96f810cc28498be89ebd488f0e3e9 | q-020751efafba8997b54ebb01388f9f0305cc64fdec34548a3f9886ae53ed89b9 | d |
| 40/41 | q-c02ff6a092625464606163f5bfd03916d82ac613d763d6ed8b6be6c36433cd5f | q-8bfe1884c3597ebcbe072575541e9fd1af462247f2a115320a42b579a48e9868 | a |
| 41/40 | q-523e8534f7cbd0027e4915a83e8090ab5a6dfc9903da0fc9aeec6fef38439c24 | q-d73bc1527bf940d924894ed063f61bf2bad353e43f0d378dad1c1a8ef2e9b5ab | d |
| 42/44 | q-7bbb85ef1949bde15642ee12d958d5f21a11648ce4a951f863eb4be6bc334f3b | q-e3b5276e7992ba85fdf18c09a8bd1f7b783364886d62eb5d53cba78a99890b85 | a |
| 43/43 | q-dac4276ff9d50cadd9f58dff5d3ab947556e7c732097ae72b8b97da220326fb2 | q-4bcb3b401e93070345269cb68cd45aa1a109c795e1e1d10e265f3af44e4bd499 | c |
UID previos fuera del conjunto de este lote (revisar contexto): q-cd55406017b247f81c230f44b795ff51c1926bd5a09bb5df418a57d0d803ecc8
