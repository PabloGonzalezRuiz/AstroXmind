---
navigation:
  id: Fuentes.Cisco.Switching
  parent: Fuentes
  order: 44660
title: "Cisco — conmutación Ethernet"
slug: fuentes/tecnologia/cisco-switching
---

[Fuente candidata](https://www.cisco.com/c/en/us/support/switches/index.html). Síntesis parcial ampliable; localizador editorial y contraste de examen pendientes.

## Conmutación y seguridad de puertos

Switch aprende direcciones MAC de origen y reenvía según destino; destinos desconocidos se inundan dentro de VLAN. Port security limita MAC autorizadas por puerto; acciones dependen de plataforma.

<h2 id="ref-kb-network-switching-contraste">Conmutación de circuitos frente a paquetes</h2>

En conmutación de circuitos se reserva un camino o recursos dedicados durante la comunicación; en conmutación de paquetes los datos se dividen en paquetes y comparten enlaces mediante multiplexación. Un conmutador Ethernet aprende MAC y reenvía tramas: no equivale por ello a reservar un circuito extremo a extremo.

Fuentes: [Referencia 1](https://www.cisco.com/E-Learning/bulk/public/celc/SECL_10/media/glossary.pdf).

<h2 id="ref-kb-switch-port-security-contraste">Port security y aprendizaje sticky</h2>

Las MAC sticky se aprenden dinámicamente o se configuran estáticamente de forma que se incorporan a la running-config. Para persistir tras reinicio deben guardarse en startup-config. Port security limita las direcciones permitidas por interfaz, con acciones de violación según plataforma.

Fuentes: [Referencia 1](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/security/security-configuration-guide/port-security.pdf).
