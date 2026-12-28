---
navigation:
  id: Fuentes.Firewalld.Zones
  parent: Fuentes
  order: 42010
title: "firewalld — zonas"
slug: fuentes/tecnologia/firewalld-zones
---

[Fuente original](https://firewalld.org/documentation/man-pages/firewalld.zones). Síntesis parcial ampliable. Contraste de examen y versión pendiente.

## Description

Las zonas agrupan conexiones según confianza. drop descarta sin respuesta; block rechaza; public admite servicios seleccionados; external habilita masquerading; trusted admite conexiones. La zona dmz permite servicios públicos con acceso limitado a la red interna. No equivale por sí sola a una arquitectura DMZ.

<h2 id="ref-kb-firewalld-zones-contraste">Firewalld: consulta y reglas persistentes</h2>

- `firewall-cmd --zone=public --list-services`: lista servicios permitidos en la zona public en ejecución.
- `firewall-cmd --permanent --zone=public --add-rich-rule='rule family="ipv4" source address="172.19.50.0/27" port protocol="tcp" port="3306" accept'`: ejemplo del supuesto CPS de 2026 para configurar de forma persistente el acceso TCP 3306 desde la subred indicada, sin activar aún la regla de ejecución. La política efectiva depende del resto de reglas.
- `--permanent` cambia configuración persistente; una recarga posterior aplica los cambios. No confundir `--list-services` con `--list-ports`.

Fuentes: [Referencia 1](https://firewalld.org/documentation/man-pages/firewall-cmd.html) · [Referencia 2](https://firewalld.org/documentation/man-pages/firewalld.richlanguage.html).
