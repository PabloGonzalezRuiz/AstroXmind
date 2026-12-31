---
navigation:
  id: Fuentes.Checkmk
  parent: Fuentes
  order: 44220
title: "Checkmk — monitorización"
slug: fuentes/tecnologia/checkmk
---

[Fuente candidata](https://docs.checkmk.com/latest/en/). Síntesis parcial ampliable; localizadores editoriales y contraste de examen pendientes.

<span id="ref-kb-checkmk"></span>

## Monitorización

Hosts y servicios se supervisan mediante agentes, SNMP y comprobaciones activas según integración; estados y notificaciones permiten detectar incidencias.

<h2 id="ref-checkmk-2023-sii4">Monitorización de sistemas</h2>

✅ 2023 supuesto II P4 A según CPS. Check_MK (Checkmk) monitoriza infraestructura, hosts y servicios: servidor de monitorización, obtención de métricas y estados mediante agentes/comprobaciones, notificaciones. [Agente Linux](https://docs.checkmk.com/latest/en/agent_linux.html) · [instalación del servidor en RHEL](https://docs.checkmk.com/latest/en/install_packages_redhat.html) · [historial agente Linux de 2022](https://checkmk.com/werk/13689). La distinción servidor/cliente es relevante porque el supuesto plantea instalar monitorización en un servidor. La guía actual no demuestra soporte actual de RHEL 7.4, versión histórica del caso.

- B: Reddis, probable alteración de [Redis](doc:Fuentes.Database.Theory#ref-kb-redis), almacén de datos, no plataforma de monitorización.
- C: [Jenkins](doc:Fuentes.Desarrollo.Herramientas#ref-jenkins-2023-si20), CI/CD.
- D: [Nagstamon](doc:Fuentes.Checkmk#ref-kb-nagstamon) **sí es software de monitorización de estados y avisos y funciona en Linux**, orientado al escritorio como cliente de servidores de monitorización existentes. No es el servidor de comprobaciones que corresponde al caso. Conservar respuesta CPS A; no enseñar que Nagstamon carece de relación con monitorización ni atribuir al tribunal una justificación no documentada.

IV.1/IV.2. [Volver a la pregunta 4](doc:TAI.Examen.Y2023.S5#ref-q-3157e080bb305ac14bf305ca2ad311762eb159ac407463c8e6e7cb9bed33f986) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

⚠ 2023 supuesto II P8 C. Checkmk monitoriza hosts y servicios; no realiza la función de proxy-caché HTTP solicitada. [Volver a la pregunta 8](doc:TAI.Examen.Y2023.S5#ref-q-1f79967e5d043e588ae0277a4ee92e13b7208d3ce8f97f2c40e076eb0e9cd873) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-kb-nagstamon">Nagstamon · cliente de monitorización de estados</h2>

⚠ 2023 supuesto II P4 D · distractor real, formulación amplia. Monitor de escritorio que conecta con servidores de monitorización (p. ej. Nagios, Icinga, Checkmk, Zabbix), resume estados de hosts/servicios y muestra avisos. Funciona en entornos de escritorio Linux, además de otros sistemas. No constituye por sí mismo el servidor que ejecuta comprobaciones de infraestructura. [Descripción oficial](https://nagstamon.de/). [Volver a la pregunta 4](doc:TAI.Examen.Y2023.S5#ref-q-3157e080bb305ac14bf305ca2ad311762eb159ac407463c8e6e7cb9bed33f986) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-grafana">Grafana · visualización y observabilidad</h2>

⚠ 2023 supuesto II P8 B. Consulta y visualiza métricas, logs y trazas de fuentes diversas y permite alertas y dashboards. [Grafana OSS](https://grafana.com/docs/grafana/latest/introduction/). No es el proxy-caché solicitado. [Volver a la pregunta 8](doc:TAI.Examen.Y2023.S5#ref-q-1f79967e5d043e588ae0277a4ee92e13b7208d3ce8f97f2c40e076eb0e9cd873) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
