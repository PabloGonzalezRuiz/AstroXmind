---
navigation:
  id: Fuentes.Microsoft.Ipconfig
  parent: Fuentes
  order: 41020
title: "Microsoft Learn — ipconfig"
slug: fuentes/tecnologia/microsoft-ipconfig
---

Fuente: [documentación oficial](https://learn.microsoft.com/es-es/windows-server/administration/windows-commands/ipconfig). Esqueleto parcial ampliable; síntesis didáctica, no transcripción. Contraste con preguntas originales pendiente.

<span id="ref-kb-windows-dns-flush"></span>

## Parameters

`ipconfig /flushdns` vacía la caché del cliente DNS, incluidas entradas negativas dinámicas. `ipconfig /displaydns` muestra la caché; `/renew` renueva configuración DHCP y no equivale a vaciar DNS.

<h2 id="ref-dns-2023-sii1">Vaciar caché DNS</h2>

✅ 2023 supuesto II P1 B. `ipconfig /flushdns` vacía la caché del cliente DNS Windows; `/dnsflush` no es el parámetro documentado. Las alternativas con `ifconifg` están mal escritas y no son comandos Windows válidos. [Microsoft](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig).
