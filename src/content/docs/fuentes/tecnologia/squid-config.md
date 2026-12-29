---
navigation:
  id: Fuentes.Squid.Config
  parent: Fuentes
  order: 42040
title: "Squid — configuración"
slug: fuentes/tecnologia/squid-config
---

[Fuente original](https://www.squid-cache.org/Doc/config/). Síntesis parcial ampliable. Contraste de examen y versión pendiente.

<span id="ref-kb-squid"></span>

## http_access — localizador editorial

Squid actúa como proxy HTTP y puede almacenar respuestas en caché conforme a sus reglas. acl define criterios y http_access controla acceso. El proxy inverso y el filtrado de acceso no equivalen necesariamente a un WAF.

<h2 id="ref-squid-2023-sii8">Proxy caché</h2>

✅ 2023 supuesto II P8 D. Squid es un proxy caché HTTP; HTTPS puede atravesar túneles CONNECT, y soporte HTTP/2 depende de versión y configuración, no debe suponerse universal. InfluxDB almacena series temporales; Grafana visualiza métricas; Checkmk monitoriza. [Squid](https://www.squid-cache.org/).
