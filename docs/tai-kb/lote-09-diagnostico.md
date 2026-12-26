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

## CERT-04B — Identidad verificada contra bank.json
Prevalece sobre pendientes anteriores. Parejas A/B del supuesto II ordinario.

| A/B | UID A | UID B | A provisional |
|---|---|---|---|
| 9/6 | q-0bb7567bd4297cb80a5740831528de05dc8ab14da32fde1efafcec0949287841 | q-68196f7538899e3ff6884005dc10d0bccdaca139bfd1392ee134d21619708eff | d |
| 10/11 | q-f91587f0303a1dddd81806d0365d83d246ff5cd14e67fdeb5da99ffd221ca500 | q-2d1745109e784c230ddfbb09bd8b1463ed5f90c43fab559f24cd2b5fb78fe472 | a |
| 11/10 | q-68c0aede4ee86fff4e62b9c87c6195b0691e73fd52e7c59178adc66b6da542aa | q-afdf4df08e6d85dc4b9867a8f5d7bde4f7e4cd8df401220e8970b5cf8f63d8f5 | b |
| 12/13 | q-9f8431b3a6991a4701d4bb54e40303a9595b5e6954484ccc28a37399bf360074 | q-bd8088bec4d3d687bbb2a71d148069b597c94cb358085a30c1050658a89788d3 | b |
| 13/12 | q-f130828426b3c120a06e9d5546870f0e671b7004972868882f20da8fc4987401 | q-d0ca419d63ae21604427667677877f213c1647837565611014da6ff15593d0a8 | d |
A9 y A11 también referenciados en lote 08; no duplicar frecuencia. A12/B13 y A13/B12 tienen duplicate_group distinto; equivalencia contextual previamente revisada.
