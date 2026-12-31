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

✅ 2023 supuesto II P2 A. En Windows PowerShell, `net user Infocentro` ejecuta la utilidad de consola Windows y consulta la cuenta local denominada Infocentro. Sin nombre lista cuentas; `/domain` dirige la operación al dominio principal. No confundir la consulta con operaciones de creación/modificación. [Microsoft net user](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/net-user) · [contraste de cuenta local](doc:Fuentes.Microsoft.LocalUsers#ref-kb-windows-local-users-contraste).

Alternativa PowerShell nativa, fuera de opciones: `Get-LocalUser -Name "Infocentro"`, si está disponible el módulo LocalAccounts; [Microsoft](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.localaccounts/get-localuser) advierte que no está disponible en PowerShell de 32 bits sobre sistema de 64 bits. B `netuser`, C `info user` y D `infouser` son formas no documentadas para esa consulta. IV.1. [Volver a la pregunta 2](doc:TAI.Examen.Y2023.S5#ref-q-24d345078908476c5aa9fa8e44ee9f46ff283bcdaac91a4f68612a12abf6a50c) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
