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

✅ Convocatoria 2023 · teoría ordinaria · pregunta 33 A. Se conserva la definición y el ancla ya corregidos en W14. [MySQL InnoDB y ACID](https://dev.mysql.com/doc/refman/8.4/en/mysql-acid.html) · [Microsoft, propiedades ACID](https://learn.microsoft.com/en-us/sql/database-engine/sql-database-engine?view=sql-server-ver17) · [PostgreSQL: transacciones](https://www.postgresql.org/docs/18/tutorial-transactions.html).

| Propiedad | Significado |
| --- | --- |
| A · Atomicidad | Todas las operaciones de la transacción se realizan como unidad o se revierten. |
| C · Consistencia | La transacción preserva las reglas e invariantes aplicables a los datos. |
| I · Aislamiento | Controla la interferencia y visibilidad entre transacciones concurrentes, según nivel de aislamiento. |
| D · Durabilidad | Los efectos confirmados se conservan frente a fallos, conforme a las garantías del sistema. |

Disponibilidad, intensidad, distribución e integridad no son sustitutos de las letras ACID; coherencia puede ser traducción contextual de *consistency*, pero las expansiones B/C completas son incorrectas. III.3. [Volver a la pregunta 33](doc:TAI.Examen.Y2023.S1#ref-q-3c5ca9635f8cc26d12afa22674bc235a44abe10801adb334dc718f61bc127f9a) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

## Triggers

Acciones automáticas asociadas a eventos; BEFORE, AFTER e INSTEAD OF según motor y objeto; ejecución por fila o sentencia según soporte.

<h2 id="ref-kb-sql-command-types-contraste">SQL: clasificación y sintaxis histórica</h2>

- DDL: `CREATE TABLE Usuario (idUsuario bigint PRIMARY KEY, nombre varchar(255));` y `DROP TABLE Usuario` (estructura y datos). DML: `INSERT INTO CuerpoBecado (Codigo, Denominacion) VALUES ('TAI', 'Técnico Auxiliar de Informática');`, UPDATE, DELETE (filas, deja tabla). SELECT consulta y se clasifica como DML en el examen 2024; algunas taxonomías lo llaman DQL.
- MySQL: `CREATE TABLE ProfesoresIngles (id INT NOT NULL PRIMARY KEY AUTO_INCREMENT, nombre VARCHAR(30), apellido1 VARCHAR(30), apellido2 VARCHAR(30));`. AUTO_INCREMENT es sintaxis de MySQL, no general SQL.
- DCL: GRANT concede; REVOKE revoca; DENY en Transact-SQL deniega permisos, no es DML/DDL/TCL.
- TCL: COMMIT, ROLLBACK, SAVEPOINT. Los nombres de tipos y sintaxis varían por motor.

✅ Convocatoria 2023 · teoría ordinaria · pregunta 22 (seleccionar la INCORRECTA: A). DELETE elimina filas, no objetos completos; para eliminar objetos se distinguen [DROP DATABASE](https://www.postgresql.org/docs/18/sql-dropdatabase.html), [DROP TABLE](https://www.postgresql.org/docs/18/sql-droptable.html) y [DROP INDEX](https://www.postgresql.org/docs/18/sql-dropindex.html). Las alternativas B–D describen sentencias reales correctamente: [INSERT](https://www.postgresql.org/docs/18/sql-insert.html) crea filas; [UPDATE](https://www.postgresql.org/docs/18/sql-update.html) modifica valores de filas existentes; [GRANT](https://www.postgresql.org/docs/18/sql-grant.html) concede privilegios (a roles en PostgreSQL, incluidos usuarios). [DELETE](https://www.postgresql.org/docs/18/sql-delete.html). III.3 del programa. [Volver a la pregunta 22](doc:TAI.Examen.Y2023.S1#ref-q-0b51dec44db3d4978231503f68b5f093df3349ed8b05e84257bd1cb0e26f49d9) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


✅ 2023 P43 B. Se reutiliza lo certificado para P22: `DELETE FROM tabla WHERE condición;` elimina las filas que cumplen la condición y conserva la definición; sin WHERE elimina todas las filas. `DROP TABLE` destruye la tabla. `TRUNCATE TABLE` también vacía filas conservando la tabla (no se ofrecía en el examen). **REMOVE** y **ERASE** no son las sentencias SQL de borrado de filas: son distractores léxicos; pueden existir nombres parecidos en otros lenguajes o contextos, no implica sintaxis SQL válida para esta operación. [Índice de sentencias PostgreSQL 18](https://www.postgresql.org/docs/18/sql-commands.html). [Volver a la pregunta 43](doc:TAI.Examen.Y2023.S1#ref-q-2634022223d37764bf37c7ab179326970f0767e80a5816432ccd69a7099c412f) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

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

<h2 id="ref-sql-2023-si4">Supuesto I 2023: contraste</h2>

✅ 2023 supuesto I P4 C. Se reutiliza [clasificación de sentencias y sintaxis](doc:Fuentes.PostgreSQL.SQL#ref-kb-sql-command-types-contraste), ya contrastada en P22 y P43; la operación pedida es definir una tabla nueva.

```sql
CREATE TABLE Usuario (idUsuario bigint PRIMARY KEY, nombre varchar(255));
```

| Alternativa | Sentencia o contraste |
| --- | --- |
| A | ALTER TABLE modifica una tabla existente, p. ej. ALTER TABLE Usuario ADD COLUMN email varchar(255); no acepta la lista propuesta sin una acción. |
| B | INSERT INTO inserta filas; INSERT TABLE no es la sintaxis válida en este contexto. |
| C | CREATE TABLE crea tabla y define columnas y restricciones; PRIMARY KEY identifica de forma única y no nula las filas. |
| D | DROP TABLE Usuario elimina la tabla; no se añade una lista de definiciones de columnas. |

[CREATE TABLE](https://www.postgresql.org/docs/18/sql-createtable.html) · [ALTER TABLE](https://www.postgresql.org/docs/18/sql-altertable.html) · [INSERT](https://www.postgresql.org/docs/18/sql-insert.html) · [DROP TABLE](https://www.postgresql.org/docs/18/sql-droptable.html). Programa III.3. La sintaxis de tipos puede variar por SGBD. [Volver a la pregunta 4](doc:TAI.Examen.Y2023.S3#ref-q-05c20b1d8d2d6a72d2da358d850a57035592f2e80a7cc1dedb385c148ae41e66) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-tsql">Transact-SQL (T-SQL)</h2>

⚠ 2023 supuesto I P5 A. Dialecto/extensión SQL de Microsoft SQL Server y otros productos Microsoft, con variables, control de flujo y procedimientos almacenados. No corresponde a la extensión PL/SQL de Oracle. [Microsoft Learn](https://learn.microsoft.com/en-us/sql/t-sql/language-reference). [Volver a la pregunta 5](doc:TAI.Examen.Y2023.S3#ref-q-d8b9592e66bf0ba72635a1330d86c0def5e436c89340a1aa69e8f297bbff8630) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
