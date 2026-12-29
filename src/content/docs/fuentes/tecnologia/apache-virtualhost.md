---
navigation:
  id: Fuentes.Apache.VirtualHost
  parent: Fuentes
  order: 44140
title: "Apache HTTP Server — virtual hosts"
slug: fuentes/tecnologia/apache-virtualhost
---

[Fuente candidata](https://httpd.apache.org/docs/2.4/vhosts/). Síntesis parcial ampliable; localizador editorial y contraste de examen pendientes.

<span id="ref-kb-apache-virtualhost"></span>

## Virtual hosts

VirtualHost permite servir sitios diferentes por dirección, puerto o nombre; ServerName identifica el sitio y DocumentRoot su raíz documental.

<h2 id="ref-apache-2023-sii16">Hosts virtuales Apache</h2>

✅ 2023 supuesto II P16 C. VirtualHost delimita configuración por host virtual; ServerName y ServerAlias identifican nombres. VirtualMachine, VirtualDomain y VirtualIp no son directivas equivalentes. [Apache 2.4](https://httpd.apache.org/docs/2.4/vhosts/).

En Apache HTTP Server 2.4, la sección `<VirtualHost *:80>` contiene directivas aplicables a un host virtual. Configurar ServerName para el dominio y DocumentRoot para sus documentos; ServerAlias permite nombres adicionales. A virtual machine es un concepto real de virtualización, no esta directiva; B y D son denominaciones no documentadas como alternativas a VirtualHost. Los hosts virtuales pueden distinguirse por IP o nombre y no requieren una máquina por dominio. [Apache core](https://httpd.apache.org/docs/2.4/mod/core.html#virtualhost) · [Virtual hosts](https://httpd.apache.org/docs/2.4/vhosts/). IV.3. [Volver a la pregunta 16](doc:TAI.Examen.Y2023.S5#ref-q-58f3bcc167b2df539e8fb301a6e932098dba7dd3877a2a4e5384bcf3aee82af9) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
