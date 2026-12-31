---
navigation:
  id: Fuentes.Microsoft.IISReset
  parent: Fuentes
  order: 44150
title: "Microsoft — IISReset"
slug: fuentes/tecnologia/microsoft-iisreset
---

[Fuente candidata](https://learn.microsoft.com/en-us/iis/). Síntesis parcial ampliable; localizador editorial y contraste de examen pendientes.

<span id="ref-kb-iisreset"></span>

## IISReset

Reinicia servicios IIS; /stop detiene, /start inicia, /restart reinicia. Puede interrumpir varios sitios; preferir acciones específicas cuando proceda.

<h2 id="ref-iis-2023-sii14">Reinicio IIS</h2>

✅ 2023 supuesto II P14 B. IISRESET es el nombre del comando; IIS RESET, RESET IIS y RESETIIS no son formas equivalentes. Reiniciar servicios puede interrumpir aplicaciones; no confundir con reciclar un pool.

Nombre de ejecutable `iisreset.exe`, comando `iisreset /restart` desde consola elevada según [Microsoft](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/jj635851(v=ws.11)). A y C separan o invierten el nombre, D lo invierte en una palabra. Precaución: [Microsoft](https://learn.microsoft.com/en-us/troubleshoot/developer/webapps/iis/www-administration-management/using-iisreset-restart-iis-result-error) recomienda NET STOP/START de los servicios pertinentes para evitar problemas de reinicio con IISReset; no equivale a reciclar un pool de aplicaciones y puede interrumpir servicio. IV.1/IV.3. [Volver a la pregunta 14](doc:TAI.Examen.Y2023.S5#ref-q-d7fd9398f55b7f9ac4563460230f9611c1631728cdc0d4f25e230831984b75fa) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
