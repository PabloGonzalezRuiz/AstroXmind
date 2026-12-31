---
navigation:
  id: Fuentes.Iproute2.IpRoute
  parent: Fuentes
  order: 40010
title: "iproute2 — Manual ip-route(8)"
slug: fuentes/tecnologia/iproute2-ip-route
---

Fuente original: [manual ip-route(8) de iproute2](https://github.com/iproute2/iproute2/blob/main/man/man8/ip-route.8.in). Esqueleto parcial ampliable; síntesis didáctica, no transcripción literal. Versión exacta del manual pendiente de fijar.

## NAME

ip-route — gestión de las tablas de encaminamiento IP en Linux.

## SYNOPSIS

`ip route` seguido de una operación y sus argumentos.

<span id="ref-kb-linux-routing"></span>

## DESCRIPTION

### ip route add — add new route

Añade una ruta. Ejemplo: `ip route add 192.0.2.0/24 via 198.51.100.1`.

La ruta por defecto puede añadirse con `ip route add default via 198.51.100.1`.

### ip route change — change route

Modifica una ruta existente.

### ip route replace — change or add new one

Sustituye una ruta existente o la añade si no existe.

### ip route delete — delete route

Elimina una ruta. Ejemplo: `ip route del 192.0.2.0/24`.

### ip route show — list routes

Muestra las rutas. Ejemplo: `ip route show`.

### ip route get — get a single route

Consulta la resolución de una ruta hacia un destino concreto. Ejemplo: `ip route get 192.0.2.10`. No equivale a listar todas las rutas.

Los ejemplos son editoriales y presuponen una configuración de red compatible; no son instrucciones para modificar la red del usuario.

## Referencias editoriales

Clave candidata: kb-linux-routing. Para los fundamentos del encaminamiento y la coincidencia de prefijo más largo, véase [RFC 1812](doc:Fuentes.RFC1812), apartado 2.2.5.2.

Los comandos proceden del piloto recuperado; change se añade como contexto del manual, sin atribuirlo a una pregunta. Correspondencia exacta con preguntas y alternativas, versión de fuente y anclas pendientes de validación conjunta.
