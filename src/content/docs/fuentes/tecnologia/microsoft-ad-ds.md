---
navigation:
  id: Fuentes.Microsoft.ADDS
  parent: Fuentes
  order: 44120
title: "Microsoft — Active Directory Domain Services"
slug: fuentes/tecnologia/microsoft-ad-ds
---

[Fuente candidata](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview). Síntesis parcial ampliable; localizador editorial y contraste de examen pendientes.

## AD DS

Directorio jerárquico de objetos; dominios, árboles y bosques; controladores de dominio autentican y replican el directorio; unidades organizativas permiten delegación y aplicación de directivas.

<h2 id="ref-kb-ad-ds-examen">Contraste de estudio y exámenes</h2>

### AD DS: unidades organizativas, contraseñas y administración

- Una OU agrupa objetos del dominio y permite vincular GPO y delegar administración; una GPO no se vincula directamente a un grupo, aunque los grupos pueden filtrar su aplicación. No se requiere un nuevo bosque para aplicar estas directivas.
- **PSO (Password Settings Object):** permite configurar políticas diferenciadas de contraseña y bloqueo de cuenta para usuarios o grupos de seguridad globales del mismo dominio (fine-grained password policy). No es un GPC ni un supuesto FGSO o ALC.
- **Usuarios y grupos:** Usuarios y equipos de Active Directory (Active Directory Users and Computers, `dsa.msc`) administra cuentas y pertenencias de grupos del dominio. No confundir con `lusrmgr.msc` (cuentas locales), `netplwiz` (cuentas locales/inicio) o `certmgr.msc` (certificados).
- **Instalación del rol:** `Install-WindowsFeature -Name AD-Domain-Services -IncludeManagementTools` instala AD DS y las herramientas. La promoción de un DC es posterior; por ejemplo, `Install-ADDSForest` crea un bosque nuevo, no sustituye la instalación del rol.
- **Replicación:** `repadmin /replsummary` resume el estado de replicación de los controladores de dominio; `dcdiag /q` muestra errores de diagnósticos; `netdom query fsmo` consulta titulares de roles FSMO; `nltest /sc_verify` se refiere al canal seguro.

[Microsoft — PSO](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/adac/fine-grained-password-policies) · [dsa.msc](https://learn.microsoft.com/en-us/microsoft-365/enterprise/prepare-a-non-routable-domain-for-directory-synchronization) · [gestión de grupos](https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/rds-user-management) · [instalación del rol](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/deploy/install-a-new-windows-server-2012-active-directory-forest--level-200-) · [repadmin replsummary](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-R2-and-2012/cc835092%28v%3Dws.11%29) · [dcdiag](https://learn.microsoft.com/es-es/windows-server/administration/windows-commands/dcdiag) · [netdom query](https://learn.microsoft.com/windows-server/administration/windows-commands/netdom-query).

<h2 id="ref-gpresult-2023-siir1">Directivas resultantes</h2>

✅ 2023 supuesto II reserva 1 C. gpresult muestra RSoP de usuario y equipo; gpshow, gpprint y gplist no son comandos Windows equivalentes. [Microsoft](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/gpresult).

RSoP (Resultant Set of Policy) representa las directivas de grupo efectivamente aplicadas a un usuario/equipo. En Windows, `gpresult /r` genera resumen; `/scope user` o `computer` selecciona ámbito; `/h archivo.html` genera informe. `/s` apunta a un equipo remoto con permisos y conectividad. [Microsoft gpresult](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/gpresult) requiere una opción de salida salvo ayuda. A gpshow, B gpprint, D gplist son grafías no documentadas como este comando Windows. IV.1. [Volver a la pregunta 1](doc:TAI.Examen.Y2023.S6#ref-q-5aed889c601805c1404365cffc6f786be9825e52695872e36a2e104d75991c82) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
