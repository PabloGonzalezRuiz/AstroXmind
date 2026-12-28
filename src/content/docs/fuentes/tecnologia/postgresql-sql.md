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

## Transacciones

ACID: atomicidad, consistencia, aislamiento y durabilidad. BEGIN inicia, COMMIT confirma, ROLLBACK revierte; SAVEPOINT permite reversión parcial.

## Triggers

Acciones automáticas asociadas a eventos; BEFORE, AFTER e INSTEAD OF según motor y objeto; ejecución por fila o sentencia según soporte.
