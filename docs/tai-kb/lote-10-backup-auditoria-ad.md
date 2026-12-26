# Lote 10 — Copias y administración
Convocatoria 2025, ordinario 23-05-2026, turno libre, supuesto II, no reserva. Borrador.

## kb-backup-321
Tres copias totales (original y dos copias), dos tipos de soporte, una copia fuera de sede. Cifrado y nube no son requisitos intrínsecos de 3-2-1. Una instantánea dependiente del almacenamiento original no sustituye una copia independiente. Verificar restauraciones, RPO (pérdida temporal tolerable), RTO (tiempo de recuperación). Variante 3-2-1-1-0 añade copia offline/aislada/inmutable y cero errores verificados. Fuente de consulta https://www.veeam.com/blog/321-backup-rule.html

## kb-linux-tar
tar -czf config_backup.tar.gz /srv/app/config/ crea archivo comprimido gzip: c crear, z gzip, f archivo siguiente. tar -tzf lista, tar -xzf extrae. GNU tar suele retirar barra inicial de rutas absolutas; alternativa tar -czf config_backup.tar.gz -C /srv/app config. gzip solo comprime flujo/archivo, no agrupa directorios como tar. Verificar contenido y restaurar en destino controlado. Relación contextual kb-backup-321, sin sumar frecuencia directa. Fuente https://www.gnu.org/software/tar/manual/

## kb-linux-audit
Subsistema Audit del kernel genera eventos según reglas; auditd los recoge y registra normalmente en /var/log/audit/audit.log. auditctl administra reglas activas, /etc/audit/rules.d/ permite reglas persistentes con augenrules según configuración; ausearch consulta y aureport resume. journalctl consulta journal, top muestra procesos. Ejemplo de regla de laboratorio: auditctl -w /srv/app/config -p wa -k config_changes (escrituras y cambios de atributos; sintaxis watch histórica). No equivale a monitorización de todos los accesos sin reglas adecuadas. Relación contextual kb-systemd-services. Fuente https://man7.org/linux/man-pages/man8/auditd.8.html

## kb-mail-ports
IMAP TCP 143 (puede negociar STARTTLS), IMAPS TCP 993 (TLS implícito), POP3 TCP 110, POP3S TCP 995. SMTP TCP 25 transferencia entre servidores, submission TCP 587, submissions TCP 465 TLS implícito. Puerto registrado no garantiza cifrado efectivo ni disponibilidad. Relación contextual kb-linux-tcp-diagnostics y kb-firewalld-zones. Fuente https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml y https://www.rfc-editor.org/rfc/rfc8314

## kb-ad-ds
Active Directory Domain Services gestiona identidades y objetos de dominio. Active Directory Users and Computers (ADUC, dsa.msc) permite gestionar usuarios, grupos y OU; agregar usuario a grupo mediante propiedades Member Of o Members del grupo, con permisos adecuados. Grupos globales admiten cuentas y grupos globales del mismo dominio; distinguir ámbito global, local de dominio y universal. lusrmgr.msc gestiona cuentas locales en equipos miembros, no objetos del dominio en DC. netplwiz gestiona cuentas locales/interfaz de inicio; certmgr.msc certificados. Preparado para ampliar instalación del rol en lote 11 sin duplicar nodo. Fuente https://learn.microsoft.com/windows-server/identity/ad-ds/manage/understand-security-groups

## METADATA-01
| Unidad | A | B | UID A | Provisional A |
|---|---|---|---|---|
| kb-backup-321 | Libre-2026-2026Libre1Mod1:supuesto ii:0:14 | Libre-2026-2026Libre1Mod2:supuesto ii:0:14 | q-2212660bd1a00dbd1d3035c002d5206735fcdca3ed4ee86a1edbf817c3625dbb | c |
| kb-linux-tar | Libre-2026-2026Libre1Mod1:supuesto ii:0:15 | Libre-2026-2026Libre1Mod2:supuesto ii:0:15 | q-93070085cdc64e3f39a7240335c753f4df13cffcfcc1039bed6bb45869aa7939 | b |
| kb-linux-audit | Libre-2026-2026Libre1Mod1:supuesto ii:0:16 | Libre-2026-2026Libre1Mod2:supuesto ii:0:17 | q-0f63b166025d34fe056ab494a37b1968ed07bde96e2a42283547863aa528304f | d |
| kb-mail-ports | Libre-2026-2026Libre1Mod1:supuesto ii:0:17 | Libre-2026-2026Libre1Mod2:supuesto ii:0:16 | q-97a2057f5080d1c6da423ae55b22a21e62ca2ac6585998d43a4e7d9a08509cf6 | d |
| kb-ad-ds | Libre-2026-2026Libre1Mod1:supuesto ii:0:18 | Libre-2026-2026Libre1Mod2:supuesto ii:0:20 | q-0781e037a588c156a21b37a71360d474f585bd1f570b03e06eeb98eec78fa1a2 | a |
Cada unidad origen directo, frecuencia ordinaria 1, reserva 0, dos ocurrencias, un año, cero certificadas. Cinco equivalencias cotejadas por enunciado y alternativas del banco; B sin plantilla. UID B20 q-1dc56244f9215c65883cc99f7ae36081cbe18c6953f73d4489b625259b60f69a; demás UID B pendientes. Grupo provisional pareja IDs; código editorial pendiente. Asociaciones candidatas IV.1/IV.3/IV.7/IV.8. Fuentes técnicas no abiertas; comandos no ejecutados; definitivas no cotejadas. Recorridos global y anual candidatos. Siguiente lote II A19/B19 instalación AD DS, A20/B18 Copy-Item (cotejar A20), y reservas II 1–5, frecuencia separada; reutilizar firewalld y AD.

Actualización LOTE-11: kb-ad-ds ampliado con instalación y replicación en [lote 11](lote-11-cierre-practicos.md). Frecuencia ordinaria acumulada 2, reserva 1; seis ocurrencias candidatas. Prevalece sobre recuento inicial.

LOTE-14: kb-backup-321 incorpora snapshot vs backup A63/B64 candidato, frecuencia ordinaria 2; kb-ad-ds incorpora PSO A66/B69 candidato, frecuencia ordinaria 3 y reserva 1. Detalles y UID en [lote 14](lote-14-virtualizacion.md).

## CERT-04B — Identidad verificada contra bank.json
Prevalece sobre pendientes anteriores. Parejas A/B del supuesto II ordinario.

| A/B | UID A | UID B | A provisional |
|---|---|---|---|
| 14/14 | q-2212660bd1a00dbd1d3035c002d5206735fcdca3ed4ee86a1edbf817c3625dbb | q-cb9c28671857c500006b53a59db9cb2804db73df97f70fba10b82de0685e8033 | c |
| 15/15 | q-93070085cdc64e3f39a7240335c753f4df13cffcfcc1039bed6bb45869aa7939 | q-ed7a7a128c7e69d12def073fac9b506dfd64e07c32016e5f6de45d9fa78fed56 | b |
| 16/17 | q-0f63b166025d34fe056ab494a37b1968ed07bde96e2a42283547863aa528304f | q-6d2bdefad78f6d062dd5e4c71452b62ec63c3e95cfc4b635648f5983f6097d43 | d |
| 17/16 | q-97a2057f5080d1c6da423ae55b22a21e62ca2ac6585998d43a4e7d9a08509cf6 | q-70adafaf4c91e1c81ecdd78dd83aaf73c3577b1d0ecc4d597d732a4b55e9b8e2 | d |
| 18/20 | q-0781e037a588c156a21b37a71360d474f585bd1f570b03e06eeb98eec78fa1a2 | q-1dc56244f9215c65883cc99f7ae36081cbe18c6953f73d4489b625259b60f69a | a |
Todas las parejas de esta tabla tienen duplicate_group idéntico.
