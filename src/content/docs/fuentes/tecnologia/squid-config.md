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

⚠ Matiz técnico: la [documentación Squid HTTP/2](https://wiki.squid-cache.org/Features/HTTP2) indica que la implementación HTTP/2 nativa está en desarrollo (versión por determinar). Un túnel CONNECT puede transportar HTTPS/HTTP/2 cifrado extremo a extremo sin que Squid interprete ni almacene esas respuestas; no equiparar tránsito con caché nativa de HTTP/2. CPS D identifica el único proxy-caché de la lista, no prueba conformidad plena de HTTP/2 en 2023 ni hoy. A [InfluxDB](doc:Fuentes.Database.Theory#ref-kb-influxdb), B [Grafana](doc:Fuentes.Checkmk#ref-kb-grafana), C [Checkmk](doc:Fuentes.Checkmk#ref-checkmk-2023-sii4) son productos reales de datos/observabilidad, no el proxy. IV.3/IV.9. [Volver a la pregunta 8](doc:TAI.Examen.Y2023.S5#ref-q-1f79967e5d043e588ae0277a4ee92e13b7208d3ce8f97f2c40e076eb0e9cd873) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
