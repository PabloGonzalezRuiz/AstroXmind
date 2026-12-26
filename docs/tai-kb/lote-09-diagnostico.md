# Lote 09 — Diagnóstico de redes
Convocatoria 2025, ordinario 23-05-2026, turno libre, supuesto II, no reserva. Borrador.
Docker y enrutamiento ampliados directamente en lote-08-sistemas-redes.md; no crear duplicados.

## kb-firewalld-zones
firewalld organiza reglas en zonas asociadas a interfaces/orígenes. firewall-cmd --zone=public --list-services muestra servicios permitidos en configuración runtime de public; --query-service=https comprueba servicio concreto; --list-ports muestra puertos explícitos, no necesariamente los incluidos en servicios. --get-active-zones lista zonas activas. --permanent consulta/modifica configuración persistente según operación; runtime y permanente pueden diferir. HTTPS normalmente TCP 443; permitir servicio no garantiza que aplicación escuche ni que toda ruta sea accesible. Fuente https://firewalld.org/documentation/man-pages/firewall-cmd.html

## kb-linux-tcp-diagnostics
nc -vz 10.30.20.30 3306 prueba conexión TCP sin protocolo MySQL (v verbose, z modo sin intercambio de datos de aplicación en implementaciones habituales). Éxito TCP no prueba autenticación ni salud de aplicación. ping usa ICMP, no prueba puerto TCP; curl HTTPS intenta protocolo de aplicación distinto. ss -ltn lista sockets TCP en escucha con direcciones/puertos numéricos; -u UDP, -p procesos (puede requerir privilegios), -a todos. Distinguir escucha local de conectividad remota. Relación contextual kb-linux-routing y kb-firewalld-zones. Fuente https://man7.org/linux/man-pages/man8/ss.8.html y https://man.openbsd.org/nc

## METADATA-01
| Unidad | A | B | Provisional A | Origen |
|---|---|---|---|---|
| kb-firewalld-zones | Libre-2026-2026Libre1Mod1:supuesto ii:0:10 | Libre-2026-2026Libre1Mod2:supuesto ii:0:11 | a | directo |
| kb-linux-tcp-diagnostics | Libre-2026-2026Libre1Mod1:supuesto ii:0:12 | Libre-2026-2026Libre1Mod2:supuesto ii:0:13 | b | directo |
| kb-linux-tcp-diagnostics | Libre-2026-2026Libre1Mod1:supuesto ii:0:13 | Libre-2026-2026Libre1Mod2:supuesto ii:0:12 | d | directo |
Frecuencia ordinaria 1 y 2 respectivamente; reserva 0; un año; cero certificadas. UID A10 q-f91587f0303a1dddd81806d0365d83d246ff5cd14e67fdeb5da99ffd221ca500; A12 q-9f8431b3a6991a4701d4bb54e40303a9595b5e6954484ccc28a37399bf360074; restantes pendientes. A13 texto completo pendiente, B12 texto y opciones recuperados, A13 provisional d recuperada. A12/B13 equivalencia semántica candidata: contexto de bloque siguiente incrustado en opción d de B13; no modificar original, separar en copia normalizada tras cotejo PDF. Códigos editoriales pendientes. Asociaciones candidatas IV.1/IV.7/IV.8. Fuentes técnicas no abiertas; comandos no ejecutados; definitivas no cotejadas. Recorridos global y anual candidatos. Siguiente lote II A14–18: estrategia 3-2-1, tar.gz y restantes según banco; recuperar equivalencias antes de redactar.

Actualización LOTE-11: kb-firewalld-zones ampliado con regla persistente en [lote 11](lote-11-cierre-practicos.md). Frecuencia ordinaria 1, reserva 1; cuatro ocurrencias candidatas.
