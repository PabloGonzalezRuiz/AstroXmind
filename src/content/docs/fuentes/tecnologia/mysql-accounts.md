---
navigation:
  id: Fuentes.MySQL.Accounts
  parent: Fuentes
  order: 44420
title: "MySQL — cuentas"
slug: fuentes/tecnologia/mysql-accounts
---

[Fuente candidata](https://dev.mysql.com/doc/refman/8.4/en/account-management-statements.html). Síntesis parcial ampliable; localizadores editoriales y contraste de examen pendientes.

## Administración de cuentas

CREATE USER crea cuentas; ALTER USER modifica; DROP USER elimina; GRANT y REVOKE gestionan privilegios. MySQL identifica cuentas por usuario y host.

<h2 id="ref-kb-mysql-accounts-contraste">MySQL: cuentas y orígenes permitidos</h2>

En la consola de administración, `SELECT user, host FROM mysql.user;` devuelve las cuentas registradas y su componente Host. No equivale a listar conexiones activas. La consulta requiere privilegio adecuado.

Fuentes: [Referencia 1](https://dev.mysql.com/doc/refman/8.4/en/grant-tables.html).
