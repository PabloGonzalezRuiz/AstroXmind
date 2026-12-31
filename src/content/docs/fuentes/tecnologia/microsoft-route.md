---
navigation:
  id: Fuentes.Microsoft.Route
  parent: Fuentes
  order: 41030
title: "Microsoft Learn — route"
slug: fuentes/tecnologia/microsoft-route
---

Fuente oficial: [original](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/route_ws2008). Síntesis didáctica parcial; contraste de examen pendiente.

<span id="ref-kb-windows-route"></span>

## Syntax

### Parameters

`route print` muestra rutas; `route add` añade, `route change` modifica y `route delete` elimina. `/p` con add conserva la ruta tras reiniciar TCP/IP. La métrica menor prevalece entre rutas con igual coincidencia de destino. `if` identifica la interfaz.

## Examples

`route add 0.0.0.0 mask 0.0.0.0 192.0.2.1` configura una ruta por defecto (ejemplo editorial).

<h2 id="ref-route-2023-sii20">Tabla de rutas Windows</h2>

✅ 2023 supuesto II P20 C. route print muestra la tabla de rutas Windows. ip route ls es una forma Linux de listar rutas; route show e ip route print no son los comandos Windows documentados. [Microsoft](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/route_ws2008).

[Microsoft](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/route_ws2008) muestra literalmente `route print` para listar tabla de rutas. Incluye destinos/prefijos, siguiente salto, interfaz y métrica; no modifica rutas. B `ip route ls` es un comando real de Linux (alias list/show, no comando nativo Windows); véase [iproute2](doc:Fuentes.Iproute2.IpRoute#ref-kb-linux-routing). A mezcla sintaxis; D mezcla ip route de Linux con print de Windows. [ip route(8)](https://man7.org/linux/man-pages/man8/ip-route.8.html). IV.1/IV.9. [Volver a la pregunta 20](doc:TAI.Examen.Y2023.S5#ref-q-06cd0ae75da21e2c959511bb4c8468dc54f32fa94f2551ce3afd2b06954e943e) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
