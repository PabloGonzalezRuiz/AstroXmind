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

✅ 2023 supuesto II P1 B. En Windows, desde PowerShell se puede ejecutar el programa de consola `ipconfig /flushdns`: reinicia caché DNS del cliente, incluidas entradas negativas y añadidas dinámicamente. No vacía automáticamente cachés del servidor DNS, navegador ni ARP. Reutiliza [parámetros ipconfig](doc:Fuentes.Microsoft.Ipconfig#ref-kb-windows-dns-flush); `/displaydns` muestra el contenido de la caché y `/renew` renueva DHCP. [Microsoft: ipconfig](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig).

- PowerShell nativo: `Clear-DnsClientCache` equivale a `ipconfig /flushdns` según [Microsoft](https://learn.microsoft.com/en-us/powershell/module/dnsclient/clear-dnsclientcache).
- A: `/dnsflush` no es el parámetro.
- C y D: conservan la grafía oficial del enunciado `ifconifg`; es una alteración de [ifconfig](https://man7.org/linux/man-pages/man8/ifconfig.8.html), comando Unix/Linux de interfaces de red, no de vaciado DNS. Ni `--erase dnscache` ni `--clean dnscache` corresponden a su sintaxis documentada.

IV.1/IV.9. [Volver a la pregunta 1](doc:TAI.Examen.Y2023.S5#ref-q-3b20a1ce61927d5c2452a49a4ae31155a0c3ca8d2b8058ba98c5400caabfcdbc) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
