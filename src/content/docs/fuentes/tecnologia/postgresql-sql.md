---
navigation:
  id: Fuentes.PostgreSQL.SQL
  parent: Fuentes
  order: 44410
title: "PostgreSQL — SQL"
slug: fuentes/tecnologia/postgresql-sql
---

[Fuente candidata](https://www.postgresql.org/docs/18/sql.html). Síntesis parcial ampliable; localizadores editoriales y contraste de examen pendientes.

## Tipos de comandos

DDL define estructuras (CREATE, ALTER, DROP); DML modifica datos (INSERT, UPDATE, DELETE); SELECT consulta; DCL gestiona permisos (GRANT, REVOKE); TCL controla transacciones. La clasificación de SELECT varía según fuente.

<span id="ref-kb-sql-acid"></span>

## Transacciones

ACID: atomicidad, consistencia, aislamiento y durabilidad. BEGIN inicia, COMMIT confirma, ROLLBACK revierte; SAVEPOINT permite reversión parcial.

## Triggers

Acciones automáticas asociadas a eventos; BEFORE, AFTER e INSTEAD OF según motor y objeto; ejecución por fila o sentencia según soporte.

<h2 id="ref-kb-sql-command-types-contraste">SQL: clasificación y sintaxis histórica</h2>

- DDL: `CREATE TABLE Usuario (idUsuario bigint PRIMARY KEY, nombre varchar(255));` y `DROP TABLE Usuario` (estructura y datos). DML: `INSERT INTO CuerpoBecado (Codigo, Denominacion) VALUES ('TAI', 'Técnico Auxiliar de Informática');`, UPDATE, DELETE (filas, deja tabla). SELECT consulta y se clasifica como DML en el examen 2024; algunas taxonomías lo llaman DQL.
- MySQL: `CREATE TABLE ProfesoresIngles (id INT NOT NULL PRIMARY KEY AUTO_INCREMENT, nombre VARCHAR(30), apellido1 VARCHAR(30), apellido2 VARCHAR(30));`. AUTO_INCREMENT es sintaxis de MySQL, no general SQL.
- DCL: GRANT concede; REVOKE revoca; DENY en Transact-SQL deniega permisos, no es DML/DDL/TCL.
- TCL: COMMIT, ROLLBACK, SAVEPOINT. Los nombres de tipos y sintaxis varían por motor.

✅ Convocatoria 2023 · teoría ordinaria · pregunta 22 (seleccionar la INCORRECTA: A). DELETE elimina filas, no objetos completos; para eliminar objetos se distinguen [DROP DATABASE](https://www.postgresql.org/docs/18/sql-dropdatabase.html), [DROP TABLE](https://www.postgresql.org/docs/18/sql-droptable.html) y [DROP INDEX](https://www.postgresql.org/docs/18/sql-dropindex.html). Las alternativas B–D describen sentencias reales correctamente: [INSERT](https://www.postgresql.org/docs/18/sql-insert.html) crea filas; [UPDATE](https://www.postgresql.org/docs/18/sql-update.html) modifica valores de filas existentes; [GRANT](https://www.postgresql.org/docs/18/sql-grant.html) concede privilegios (a roles en PostgreSQL, incluidos usuarios). [DELETE](https://www.postgresql.org/docs/18/sql-delete.html). III.3 del programa. [Volver a la pregunta 22](doc:TAI.Examen.Y2023.S1#ref-q-0b51dec44db3d4978231503f68b5f093df3349ed8b05e84257bd1cb0e26f49d9) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

Fuentes: [Referencia 1](https://www.postgresql.org/docs/18/sql.html) · [Referencia 2](https://learn.microsoft.com/en-us/sql/t-sql/statements/deny-transact-sql) · [Referencia 3](https://dev.mysql.com/doc/refman/8.4/en/create-table.html).

<h2 id="ref-kb-sql-transactions-contraste">Aislamiento y fenómenos de concurrencia</h2>

| Nivel SQL (mínimos del estándar) | Lecturas sucias | No repetibles | Fantasmas |
| --- | --- | --- | --- |
| Read uncommitted | Posibles | Posibles | Posibles |
| Read committed | No | Posibles | Posibles |
| Repeatable read | No | No | Posibles |
| Serializable | No | No | No |

En la pregunta CPS 2024, supuesto I, 14, Repeatable read es correcto según la clasificación SQL estándar. PostgreSQL ofrece una garantía más fuerte: su Repeatable Read tampoco permite lecturas fantasma, y Read Uncommitted se comporta como Read Committed. Distinguir SQL estándar de implementación.

Fuentes: [Referencia 1](https://www.postgresql.org/docs/current/transaction-iso.html).

<h2 id="ref-kb-sql-trigger-contraste">Triggers: validación, error y sintaxis</h2>

Un trigger BEFORE UPDATE valida o actúa antes de modificar; ejemplo de inicio: `CREATE TRIGGER Validar_cambio BEFORE UPDATE ON Departamento`, seguido de las cláusulas requeridas por el motor. En PostgreSQL el trigger se ejecuta en la misma transacción; si genera error, el efecto de trigger y sentencia se revierte. No enseñar la afirmación de que un error nunca cancela la operación (pregunta negativa CPS 2024).

Fuentes: [Referencia 1](https://www.postgresql.org/docs/current/trigger-definition.html) · [Referencia 2](https://www.postgresql.org/docs/current/sql-createtrigger.html).
