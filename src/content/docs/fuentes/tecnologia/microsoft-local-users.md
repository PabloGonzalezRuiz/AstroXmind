---
navigation:
  id: Fuentes.Microsoft.LocalUsers
  parent: Fuentes
  order: 44160
title: "Microsoft — usuarios locales"
slug: fuentes/tecnologia/microsoft-local-users
---

[Fuente candidata](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.localaccounts/). Síntesis parcial ampliable; localizador editorial y contraste de examen pendientes.

## Usuarios locales

Get-LocalUser consulta cuentas locales; New-LocalUser crea; Add-LocalGroupMember añade miembros a grupos locales. No equivale a administrar cuentas de dominio.

<h2 id="ref-kb-windows-local-users-contraste">Consulta de cuenta local mediante net user</h2>

En Windows 10/11, `net user Infocentro` muestra detalles de la cuenta local indicada. `net user` sin nombre lista cuentas; `/domain` opera sobre el dominio. PowerShell también ofrece `Get-LocalUser`, pero la respuesta histórica concreta es `net user Infocentro`.

Fuentes: [Referencia 1](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/net-user).

<h2 id="ref-users-2023-sii2">Consultar usuario local</h2>

✅ 2023 supuesto II P2 A. `net user Infocentro` consulta información de la cuenta local. netuser, info user e infouser no son las formas documentadas del comando. PowerShell también ofrece Get-LocalUser. [Microsoft](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/net-user).
