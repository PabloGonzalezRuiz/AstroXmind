---
navigation:
  id: TAI.Examen.Y2024.S5
  parent: TAI.Examen.Y2024
  order: 40
title: "2024 · Supuesto II"
slug: tai/convocatorias/2024/supuesto-ii
---

[Examen](doc:TAI.Examen.Y2024) · [Convocatoria](doc:TAI.Convocatoria.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

CPS: plantillas definitivas A y B del archivo original local, verificadas en la auditoría previa; SHA-256 en el manifiesto de auditoría.

**Estado de revisión:** destino candidato ≠ conocimiento certificado. La ausencia de enlace no prueba ausencia de contenido. Las anuladas se conservan como historia, sin respuesta correcta oficial.

## Contexto original del supuesto

**Modelo A.** Texto extraído del banco; comprobar figuras o código con el PDF original.

<p>El Ministerio de Educación, Formación Profesional y Deportes tiene una red asignada en el Plan de Direccionamiento de la AGE<br />
10.9.0.0/16 y ha creado un organismo para la enseñanza online de formadores, OEOF (en adelante nos referiremos en este supuesto<br />
sólo como “organismo”), al que le ha correspondido la última de las subredes de las 16 en las que se ha dividido la red ministerial.<br />
El sistema de enseñanza online de formadores se fundamenta en un servidor de formación accesible también desde Internet en la URL<br />
https://www.profesores.es. Los servidores de este sistema (web, http, DNS, DHCP, LDAP), se van a instalar con sistema operativo Linux<br />
Ubuntu. El portal web está montado usando Apache Tomcat.<br />
El certificado del portal (SSL) estará asociado al dominio profesores.es. Para poder gestionar el correo de los profesores, se ha instalado<br />
un servidor de correo con tecnología Postfix.<br />
Los DNS se han instalado usando el software BIND así como la asignación dinámica de direcciones IP mediante DHCP.<br />
Hay un servidor llamado BIBLIOTECA que contiene un compendio de documentos e información de utilidad para los profesores. El<br />
acceso está permitido por RDP. En los elementos de configuración está permitido el acceso remoto para todos los usuarios que en el<br />
Directorio Activo estén en el Grupo de Profesores. El resto no podrán conectarse. No hay elementos de red que impidan la conexión<br />
libre por el puerto RDP 389 a dicho servidor, desde su misma VLAN.<br />
La base de datos de la biblioteca es MySQL.<br />
Además, sobre servidores Ubuntu, se han instalado herramientas de detección de vulnerabilidades (Tenable Nessus y Nmap) y de<br />
monitorización de sistemas y de aplicaciones web (Nagios).<br />
Los usuarios de la red (profesores) usan escritorios virtuales.<br />
Los switches para configurar las VLANs son CISCO (usan sistema operativo Cisco IOS).<br />
El CPD principal del organismo tiene un respaldo en un CPD secundario, pero no está configurado como activo-activo y los cambios de<br />
los servicios tienen que pasarse manualmente. Tiene redundancia de componentes y de suministro eléctrico y de red. El CPD es TIER<br />
III.<br />
Salvo que se indique lo contrario en el enunciado, se supone que usted posee permisos de administrador.</p>

**Modelo B.** Texto extraído del banco; comprobar figuras o código con el PDF original.

<p>El Ministerio de Educación, Formación Profesional y Deportes tiene una red asignada en el Plan de Direccionamiento de la AGE<br />
10.9.0.0/16 y ha creado un organismo para la enseñanza online de formadores, OEOF (en adelante nos referiremos en este supuesto<br />
sólo como “organismo”), al que le ha correspondido la última de las subredes de las 16 en las que se ha dividido la red ministerial.<br />
El sistema de enseñanza online de formadores se fundamenta en un servidor de formación accesible también desde Internet en la URL<br />
https://www.profesores.es. Los servidores de este sistema (web, http, DNS, DHCP, LDAP), se van a instalar con sistema operativo Linux<br />
Ubuntu. El portal web está montado usando Apache Tomcat.<br />
El certificado del portal (SSL) estará asociado al dominio profesores.es. Para poder gestionar el correo de los profesores, se ha instalado<br />
un servidor de correo con tecnología Postfix.<br />
Los DNS se han instalado usando el software BIND así como la asignación dinámica de direcciones IP mediante DHCP.<br />
Hay un servidor llamado BIBLIOTECA que contiene un compendio de documentos e información de utilidad para los profesores. El<br />
acceso está permitido por RDP. En los elementos de configuración está permitido el acceso remoto para todos los usuarios que en el<br />
Directorio Activo estén en el Grupo de Profesores. El resto no podrán conectarse. No hay elementos de red que impidan la conexión<br />
libre por el puerto RDP 389 a dicho servidor, desde su misma VLAN.<br />
La base de datos de la biblioteca es MySQL.<br />
Además, sobre servidores Ubuntu, se han instalado herramientas de detección de vulnerabilidades (Tenable Nessus y Nmap) y de<br />
monitorización de sistemas y de aplicaciones web (Nagios).<br />
Los usuarios de la red (profesores) usan escritorios virtuales.<br />
Los switches para configurar las VLANs son CISCO (usan sistema operativo Cisco IOS).<br />
El CPD principal del organismo tiene un respaldo en un CPD secundario, pero no está configurado como activo-activo y los cambios de<br />
los servicios tienen que pasarse manualmente. Tiene redundancia de componentes y de suministro eléctrico y de red. El CPD es TIER<br />
III.<br />
Salvo que se indique lo contrario en el enunciado, se supone que usted posee permisos de administrador.</p>

## Índice de preguntas

- [A 1](doc:TAI.Examen.Y2024.S5#ref-q-4d8d357a44760c0ccfcd1308cb8a8fbe3763b6ddc36f7417b4343227e10558e5) · [B 20](doc:TAI.Examen.Y2024.S5#ref-q-76830cb85a6c74f24573ffd68255cb2008a07f0a558babe229a1c3553711bb6c)
- [A 2](doc:TAI.Examen.Y2024.S5#ref-q-294b1be7ac7ea9665b8529d3f277bc70e46bbcfb622bfdf946545505d035a95c) · [B 19](doc:TAI.Examen.Y2024.S5#ref-q-c52126e78e1413070f96fe62c13a2a4c98f37451d6758b61048e1d282ca7b6dd)
- [A 3](doc:TAI.Examen.Y2024.S5#ref-q-3c2cc9dbd181914eb05f2eac5cb40cbeb1d4efef2b8d4990c329e10bf8c2d7ca) · [B 18](doc:TAI.Examen.Y2024.S5#ref-q-cc83ebea0f95b9ae177b72361d7eb8df3a4f784028a59f16198345e748fabf7e)
- [A 4](doc:TAI.Examen.Y2024.S5#ref-q-24243ad6c345f38c4453e43d65ab813fa9ff2da613b7a4e6a72d950d6b63e8fb) · [B 17](doc:TAI.Examen.Y2024.S5#ref-q-43790621b3acb65553291158dc4928568a86b8fb0f25139ee6721293dedf8f6b)
- [A 5](doc:TAI.Examen.Y2024.S5#ref-q-ba58a1decffc9a42228d5aabe6aa30798a4ee3092e38c277c6172b6d8a6b9f31) · [B 16](doc:TAI.Examen.Y2024.S5#ref-q-3eefa83ede6a2102b0e901cb676ceb5874afe121e5228d71cb0712261bcf0fb9)
- [A 6](doc:TAI.Examen.Y2024.S5#ref-q-a1287538b6a57f3ba6b5cac80dbbcbe4cfe1eda75ba321aab9088986ed6382b9) · [B 15](doc:TAI.Examen.Y2024.S5#ref-q-63d5442c85dbb6b329f3ac9368f1d211b59b48e47db77038eefa150c8de7318b)
- [A 7](doc:TAI.Examen.Y2024.S5#ref-q-d289c43487ad139c78d6a1ee1c7b3cc56690bc0ab98d92919332d78369300773) · [B 14](doc:TAI.Examen.Y2024.S5#ref-q-86d3676ecc1c93eb85a9050b7153953a4309670be6de2623da74c42b8d7e7c49)
- [A 8](doc:TAI.Examen.Y2024.S5#ref-q-d0e9beb477ffe51f60b1a8c4cff970f25f33128577952ae5111fe827894fa5cd) · [B 13](doc:TAI.Examen.Y2024.S5#ref-q-2692d1a097bb8bffe388b2561b3c2bccff1474d2003fce8cc70fe021cb67568f)
- [A 9](doc:TAI.Examen.Y2024.S5#ref-q-4a95cb80b082e39464a551575cad8a5ce4c105c689052bbfda0d8ccd4b3638c9) · [B 12](doc:TAI.Examen.Y2024.S5#ref-q-31d0777f9a1b0762a20aa0c381656df96c74ad86cf420ef7f803e34e6346a226)
- [A 10](doc:TAI.Examen.Y2024.S5#ref-q-c39cdb3ddda6b269d3cc31d740ebc63561c2a1552dc8a104cf5b8e0c6c95860b) · [B 11](doc:TAI.Examen.Y2024.S5#ref-q-5eeba2f49a0af06f802492315680ac2591cb5e55de763d3401ab25ef1c72fb3a)
- [A 11](doc:TAI.Examen.Y2024.S5#ref-q-acb4d7ddb960850189d2d4890f4869cf524e195c9b032a69b883c0f66a28db55) · [B 10](doc:TAI.Examen.Y2024.S5#ref-q-f4f707f3b660ca8675c82a6863b5d7ea1a63a9a537bf42acc7a41c4a1510642a)
- [A 12](doc:TAI.Examen.Y2024.S5#ref-q-51b1e795880acbeea458e160b17378d458d583ab8c29c5cdccf2a565f01965f2) · [B 9](doc:TAI.Examen.Y2024.S5#ref-q-2a5573065f8205b28ba07a99fe160ea673b6e96e388d1348e8848efd2cf7dc44)
- [A 13](doc:TAI.Examen.Y2024.S5#ref-q-d98de3d89052f784858749b740179bdef664c2e89386a9be9f5a7fdd3c72001d) · [B 8](doc:TAI.Examen.Y2024.S5#ref-q-f0f0f8dd251130cd03e6f82a02bec293d31994f8dfe87421352f97e376a4ee63)
- [A 14](doc:TAI.Examen.Y2024.S5#ref-q-7a341e5d14e4850a76595ade0198b4efeb0414dcee67f338a5dc46857a9f8a8c) · [B 7](doc:TAI.Examen.Y2024.S5#ref-q-da35697c67a009e234f35815d4dd4545fdaa8e4ec38b6a76121cad6ae24264d8)
- [A 15](doc:TAI.Examen.Y2024.S5#ref-q-2edd0d29e34543cf19fcc67ee235905e2f6e67c0184ae1bfd3560be5b1168d91) · [B 6](doc:TAI.Examen.Y2024.S5#ref-q-cfd8cb8b1657cda84b30d207c8e2383777054320691216de37ac1525e32d07c3)
- [A 16](doc:TAI.Examen.Y2024.S5#ref-q-11ad526e4135c47e1655c52c4099ffe7a57543806c6d8246644d370c18f9559b) · [B 5](doc:TAI.Examen.Y2024.S5#ref-q-3dd302d1fa9365f923eee6f2acd35b612a5169bec1da7d121a2ec0a4fe02ccf4)
- [A 17](doc:TAI.Examen.Y2024.S5#ref-q-659e6a75925c9212c2897557c960ec68cb39e9c7ca6b53b94187ecf3143a4191) · [B 4](doc:TAI.Examen.Y2024.S5#ref-q-b09061266ee66c2b1f83138c6eac6226226a24dcce14393772d1343e62c285fe)
- [A 18](doc:TAI.Examen.Y2024.S5#ref-q-e46222e12f8cb049f137b91d41790b0fc904bc857dba750f7888c7a4e5ff6cbb) · [B 3](doc:TAI.Examen.Y2024.S5#ref-q-3b909d9ab0b6404e17ea6e761279aeb3b4205fc83c3875d408dcd6efe9d8184c)
- [A 19](doc:TAI.Examen.Y2024.S5#ref-q-75fc9865f185f4a643a40cdfe3867c42077be4ccb8348a3c818ac9787721ddda) · [B 2](doc:TAI.Examen.Y2024.S5#ref-q-ee96a807d32c900c7ea0c43faaffb7eb90ec808c02aa79e3a4ed05ba68a4a91c)
- [A 20](doc:TAI.Examen.Y2024.S5#ref-q-3021c7704f29beb69638d09276f8d89064f8bdf03b3ace4a836d244ee05a7a2d) · [B 1](doc:TAI.Examen.Y2024.S5#ref-q-175b0ec1bd9ffe132374c119f8070266bd2909597dff12eb63403dc009d68489)

## Lote 1 · grupos 1–5

<h3 id="ref-q-4d8d357a44760c0ccfcd1308cb8a8fbe3763b6ddc36f7417b4343227e10558e5">Modelo A · Pregunta 1 · Definitiva CPS: A</h3>

<p>¿Cuántas direcciones hay disponibles para hosts en la subred del organismo?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 11. UID: <code>q-4d8d357a44760c0ccfcd1308cb8a8fbe3763b6ddc36f7417b4343227e10558e5</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:0:1</code>.

<p><strong>A) ✅ Respuesta oficial.</strong> 4094</p>

⚠ Destino candidato · contraste pendiente: [IPv4: capacidad de subred y hosts útiles](doc:Fuentes.RFC1812#ref-kb-ipv4-capacidad).

<p><strong>B) Distractor.</strong> 65534</p>

⚠ Destino candidato · contraste pendiente: [IPv4: capacidad de subred y hosts útiles](doc:Fuentes.RFC1812#ref-kb-ipv4-capacidad).

<p><strong>C) Distractor.</strong> 4096</p>

⚠ Destino candidato · contraste pendiente: [IPv4: capacidad de subred y hosts útiles](doc:Fuentes.RFC1812#ref-kb-ipv4-capacidad).

<p><strong>D) Distractor.</strong> 65536</p>

⚠ Destino candidato · contraste pendiente: [IPv4: capacidad de subred y hosts útiles](doc:Fuentes.RFC1812#ref-kb-ipv4-capacidad).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-76830cb85a6c74f24573ffd68255cb2008a07f0a558babe229a1c3553711bb6c">Modelo B · Pregunta 20 · Definitiva CPS: A</h3>

<p>¿Cuántas direcciones hay disponibles para hosts en la subred del organismo?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 13. UID: <code>q-76830cb85a6c74f24573ffd68255cb2008a07f0a558babe229a1c3553711bb6c</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:0:20</code>.

<p><strong>A) ✅ Respuesta oficial.</strong> 4094</p>

⚠ Destino candidato · contraste pendiente: [IPv4: capacidad de subred y hosts útiles](doc:Fuentes.RFC1812#ref-kb-ipv4-capacidad).

<p><strong>B) Distractor.</strong> 65534</p>

⚠ Destino candidato · contraste pendiente: [IPv4: capacidad de subred y hosts útiles](doc:Fuentes.RFC1812#ref-kb-ipv4-capacidad).

<p><strong>C) Distractor.</strong> 4096</p>

⚠ Destino candidato · contraste pendiente: [IPv4: capacidad de subred y hosts útiles](doc:Fuentes.RFC1812#ref-kb-ipv4-capacidad).

<p><strong>D) Distractor.</strong> 65536</p>

⚠ Destino candidato · contraste pendiente: [IPv4: capacidad de subred y hosts útiles](doc:Fuentes.RFC1812#ref-kb-ipv4-capacidad).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-294b1be7ac7ea9665b8529d3f277bc70e46bbcfb622bfdf946545505d035a95c">Modelo A · Pregunta 2 · Definitiva CPS: B</h3>

<p>Al arrancar el servidor donde se aloja la web de profesores, aparecen errores en la partición sda8. ¿Qué comando hay<br />
que usar para reparar de forma automática los errores en el sistema de ficheros correspondiente, que no ha podido<br />
montarse?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 11. UID: <code>q-294b1be7ac7ea9665b8529d3f277bc70e46bbcfb622bfdf946545505d035a95c</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:0:2</code>.

<p><strong>A) Distractor.</strong> mount –T /dev/sda8</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-01a6655bff375815)

<p><strong>B) ✅ Respuesta oficial.</strong> fsck -y /dev/sda8</p>

⚠ Destino candidato · contraste pendiente: [Linux: fsck](doc:Fuentes.Linux.Manuals#ref-kb-linux-fsck-contraste).

<p><strong>C) Distractor.</strong> fsck -m /dev/sda8</p>

⚠ Destino candidato · contraste pendiente: [Linux: fsck](doc:Fuentes.Linux.Manuals#ref-kb-linux-fsck-contraste).

<p><strong>D) Distractor.</strong> checkdisk /dev/sda8</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.Anexo#ref-nota-c0337b9d432e85b0)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-c52126e78e1413070f96fe62c13a2a4c98f37451d6758b61048e1d282ca7b6dd">Modelo B · Pregunta 19 · Definitiva CPS: B</h3>

<p>Al arrancar el servidor donde se aloja la web de profesores, aparecen errores en la partición sda8. ¿Qué comando hay<br />
que usar para reparar de forma automática los errores en el sistema de ficheros correspondiente, que no ha podido<br />
montarse?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 13. UID: <code>q-c52126e78e1413070f96fe62c13a2a4c98f37451d6758b61048e1d282ca7b6dd</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:0:19</code>.

<p><strong>A) Distractor.</strong> mount –T /dev/sda8</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-01a6655bff375815)

<p><strong>B) ✅ Respuesta oficial.</strong> fsck -y /dev/sda8</p>

⚠ Destino candidato · contraste pendiente: [Linux: fsck](doc:Fuentes.Linux.Manuals#ref-kb-linux-fsck-contraste).

<p><strong>C) Distractor.</strong> fsck -m /dev/sda8</p>

⚠ Destino candidato · contraste pendiente: [Linux: fsck](doc:Fuentes.Linux.Manuals#ref-kb-linux-fsck-contraste).

<p><strong>D) Distractor.</strong> checkdisk /dev/sda8</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.Anexo#ref-nota-c0337b9d432e85b0)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-3c2cc9dbd181914eb05f2eac5cb40cbeb1d4efef2b8d4990c329e10bf8c2d7ca">Modelo A · Pregunta 3 · Definitiva CPS: D</h3>

<p>Analizando la seguridad del sistema, surge la duda de si abrir o no el puerto 80 en un servidor web expuesto mediante<br />
HTTPS. El Centro Criptológico Nacional recomienda:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 11. UID: <code>q-3c2cc9dbd181914eb05f2eac5cb40cbeb1d4efef2b8d4990c329e10bf8c2d7ca</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:0:3</code>.

<p><strong>A) Distractor.</strong> Exhibir una web estática en el puerto 80 indicando que esa no es la web actual.</p>

⚠ Destino candidato · contraste pendiente: [HTTP a HTTPS: redirección](doc:Fuentes.RFC9110#ref-kb-https-redirect-contraste).

<p><strong>B) Distractor.</strong> Cambiar el puerto HTTPS al 8892.</p>

⚠ Destino candidato · contraste pendiente: [HTTP a HTTPS: redirección](doc:Fuentes.RFC9110#ref-kb-https-redirect-contraste).

<p><strong>C) Distractor.</strong> Utilizar un analizador de peticiones en las cabeceras HTTP en el puerto 80.</p>

⚠ Destino candidato · contraste pendiente: [HTTP a HTTPS: redirección](doc:Fuentes.RFC9110#ref-kb-https-redirect-contraste).

<p><strong>D) ✅ Respuesta oficial.</strong> Disponer del puerto TCP/80, configurando el servidor web para que lleve a cabo una redirección automática de HTTP a<br />
HTTPS.</p>

⚠ Destino candidato · contraste pendiente: [HTTP a HTTPS: redirección](doc:Fuentes.RFC9110#ref-kb-https-redirect-contraste).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-cc83ebea0f95b9ae177b72361d7eb8df3a4f784028a59f16198345e748fabf7e">Modelo B · Pregunta 18 · Definitiva CPS: D</h3>

<p>Analizando la seguridad del sistema, surge la duda de si abrir o no el puerto 80 en un servidor web expuesto mediante<br />
HTTPS. El Centro Criptológico Nacional recomienda:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 13. UID: <code>q-cc83ebea0f95b9ae177b72361d7eb8df3a4f784028a59f16198345e748fabf7e</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:0:18</code>.

<p><strong>A) Distractor.</strong> Exhibir una web estática en el puerto 80 indicando que esa no es la web actual.</p>

⚠ Destino candidato · contraste pendiente: [HTTP a HTTPS: redirección](doc:Fuentes.RFC9110#ref-kb-https-redirect-contraste).

<p><strong>B) Distractor.</strong> Cambiar el puerto HTTPS al 8892.</p>

⚠ Destino candidato · contraste pendiente: [HTTP a HTTPS: redirección](doc:Fuentes.RFC9110#ref-kb-https-redirect-contraste).

<p><strong>C) Distractor.</strong> Utilizar un analizador de peticiones en las cabeceras HTTP en el puerto 80.</p>

⚠ Destino candidato · contraste pendiente: [HTTP a HTTPS: redirección](doc:Fuentes.RFC9110#ref-kb-https-redirect-contraste).

<p><strong>D) ✅ Respuesta oficial.</strong> Disponer del puerto TCP/80, configurando el servidor web para que lleve a cabo una redirección automática de HTTP a<br />
HTTPS.</p>

⚠ Destino candidato · contraste pendiente: [HTTP a HTTPS: redirección](doc:Fuentes.RFC9110#ref-kb-https-redirect-contraste).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-24243ad6c345f38c4453e43d65ab813fa9ff2da613b7a4e6a72d950d6b63e8fb">Modelo A · Pregunta 4 · Definitiva CPS: A</h3>

<p>El CPD donde está alojado el sistema tiene una puerta cuyo control de acceso es con tarjeta inteligente y PIN, que sólo<br />
conocen los operadores. Hace dos días, se supo que alguien no autorizado había entrado esperando agazapado a que<br />
alguien autorizado entrase, pasando detrás de él sin que éste advirtiera que tenía a un intruso detrás. Este incidente de<br />
ingeniería social en seguridad física se conoce con el nombre de:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 11. UID: <code>q-24243ad6c345f38c4453e43d65ab813fa9ff2da613b7a4e6a72d950d6b63e8fb</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:0:4</code>.

<p><strong>A) ✅ Respuesta oficial.</strong> Tailgating o piggybacking.</p>

⚠ Destino candidato · contraste pendiente: [Ingeniería social](doc:Fuentes.NIST.CSRC.Glossary#ref-kb-social-engineering-contraste).

<p><strong>B) Distractor.</strong> Quid pro quo.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-1cff0f4c78703051)

<p><strong>C) Distractor.</strong> Pretexto.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-649b5aaaa237e185)

<p><strong>D) Distractor.</strong> Disrupción.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.Anexo#ref-nota-1798c08ecfafe6c5)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-43790621b3acb65553291158dc4928568a86b8fb0f25139ee6721293dedf8f6b">Modelo B · Pregunta 17 · Definitiva CPS: A</h3>

<p>El CPD donde está alojado el sistema tiene una puerta cuyo control de acceso es con tarjeta inteligente y PIN, que sólo<br />
conocen los operadores. Hace dos días, se supo que alguien no autorizado había entrado esperando agazapado a que<br />
alguien autorizado entrase, pasando detrás de él sin que éste advirtiera que tenía a un intruso detrás. Este incidente de<br />
ingeniería social en seguridad física se conoce con el nombre de:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 13. UID: <code>q-43790621b3acb65553291158dc4928568a86b8fb0f25139ee6721293dedf8f6b</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:0:17</code>.

<p><strong>A) ✅ Respuesta oficial.</strong> Tailgating o piggybacking.</p>

⚠ Destino candidato · contraste pendiente: [Ingeniería social](doc:Fuentes.NIST.CSRC.Glossary#ref-kb-social-engineering-contraste).

<p><strong>B) Distractor.</strong> Quid pro quo.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-1cff0f4c78703051)

<p><strong>C) Distractor.</strong> Pretexto.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-649b5aaaa237e185)

<p><strong>D) Distractor.</strong> Disrupción.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.Anexo#ref-nota-1798c08ecfafe6c5)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-ba58a1decffc9a42228d5aabe6aa30798a4ee3092e38c277c6172b6d8a6b9f31">Modelo A · Pregunta 5 · Definitiva CPS: B</h3>

<p>El organismo tiene, para controlar la seguridad física del CPD, un circuito cerrado de televisión con cámaras que usa una<br />
red coaxial y se necesita interconectar esta red a la red local Ethernet para poder monitorizarlas. ¿Con qué dispositivo de<br />
red puede hacerlo?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 11. UID: <code>q-ba58a1decffc9a42228d5aabe6aa30798a4ee3092e38c277c6172b6d8a6b9f31</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:0:5</code>.

<p><strong>A) Distractor.</strong> Un cortafuegos (firewall).</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-d9b913ee3dfeeccd)

<p><strong>B) ✅ Respuesta oficial.</strong> Una pasarela (gateway).</p>

⚠ Destino candidato · contraste pendiente: [Puerta de enlace y selección de rutas](doc:Fuentes.RFC1122#ref-kb-network-gateway-contraste).

<p><strong>C) Distractor.</strong> Un conmutador (switch).</p>

⚠ Destino candidato · contraste pendiente: [Conmutación de circuitos y paquetes](doc:Fuentes.Cisco.Switching#ref-kb-network-switching-contraste).

<p><strong>D) Distractor.</strong> Un repetidor (repeater).</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-d1aa22621004506d)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-3eefa83ede6a2102b0e901cb676ceb5874afe121e5228d71cb0712261bcf0fb9">Modelo B · Pregunta 16 · Definitiva CPS: B</h3>

<p>El organismo tiene, para controlar la seguridad física del CPD, un circuito cerrado de televisión con cámaras que usa una<br />
red coaxial y se necesita interconectar esta red a la red local Ethernet para poder monitorizarlas. ¿Con qué dispositivo de<br />
red puede hacerlo?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 13. UID: <code>q-3eefa83ede6a2102b0e901cb676ceb5874afe121e5228d71cb0712261bcf0fb9</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:0:16</code>.

<p><strong>A) Distractor.</strong> Un cortafuegos (firewall).</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-d9b913ee3dfeeccd)

<p><strong>B) ✅ Respuesta oficial.</strong> Una pasarela (gateway).</p>

⚠ Destino candidato · contraste pendiente: [Puerta de enlace y selección de rutas](doc:Fuentes.RFC1122#ref-kb-network-gateway-contraste).

<p><strong>C) Distractor.</strong> Un conmutador (switch).</p>

⚠ Destino candidato · contraste pendiente: [Conmutación de circuitos y paquetes](doc:Fuentes.Cisco.Switching#ref-kb-network-switching-contraste).

<p><strong>D) Distractor.</strong> Un repetidor (repeater).</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-d1aa22621004506d)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

## Lote 2 · grupos 6–10

<h3 id="ref-q-a1287538b6a57f3ba6b5cac80dbbcbe4cfe1eda75ba321aab9088986ed6382b9">Modelo A · Pregunta 6 · Definitiva CPS: D</h3>

<p>En el sistema se utilizan los protocolos DNS y FTP seguro. De acuerdo con el modelo TCP/IP, estos protocolos se<br />
diferencian en que:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 11. UID: <code>q-a1287538b6a57f3ba6b5cac80dbbcbe4cfe1eda75ba321aab9088986ed6382b9</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:0:6</code>.

<p><strong>A) Distractor.</strong> DNS es un protocolo de usuario y FTP es un protocolo de soporte.</p>

⚠ Destino candidato · contraste pendiente: [Modelo TCP/IP](doc:Fuentes.RFC1122#ref-kb-tcpip-layers-contraste).

<p><strong>B) Distractor.</strong> DNS es siempre un protocolo orientado a la conexión mientras que FTP no.</p>

⚠ Destino candidato · contraste pendiente: [Modelo TCP/IP](doc:Fuentes.RFC1122#ref-kb-tcpip-layers-contraste).

<p><strong>C) Distractor.</strong> No existe diferencia entre ambos protocolos, ambos son protocolos de soporte.</p>

⚠ Destino candidato · contraste pendiente: [Modelo TCP/IP](doc:Fuentes.RFC1122#ref-kb-tcpip-layers-contraste).

<p><strong>D) ✅ Respuesta oficial.</strong> FTP es un protocolo de usuario y DNS es un protocolo de soporte.</p>

⚠ Destino candidato · contraste pendiente: [Modelo TCP/IP](doc:Fuentes.RFC1122#ref-kb-tcpip-layers-contraste).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-63d5442c85dbb6b329f3ac9368f1d211b59b48e47db77038eefa150c8de7318b">Modelo B · Pregunta 15 · Definitiva CPS: D</h3>

<p>En el sistema se utilizan los protocolos DNS y FTP seguro. De acuerdo con el modelo TCP/IP, estos protocolos se<br />
diferencian en que:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 12. UID: <code>q-63d5442c85dbb6b329f3ac9368f1d211b59b48e47db77038eefa150c8de7318b</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:0:15</code>.

<p><strong>A) Distractor.</strong> DNS es un protocolo de usuario y FTP es un protocolo de soporte.</p>

⚠ Destino candidato · contraste pendiente: [Modelo TCP/IP](doc:Fuentes.RFC1122#ref-kb-tcpip-layers-contraste).

<p><strong>B) Distractor.</strong> DNS es siempre un protocolo orientado a la conexión mientras que FTP no.</p>

⚠ Destino candidato · contraste pendiente: [Modelo TCP/IP](doc:Fuentes.RFC1122#ref-kb-tcpip-layers-contraste).

<p><strong>C) Distractor.</strong> No existe diferencia entre ambos protocolos, ambos son protocolos de soporte.</p>

⚠ Destino candidato · contraste pendiente: [Modelo TCP/IP](doc:Fuentes.RFC1122#ref-kb-tcpip-layers-contraste).

<p><strong>D) ✅ Respuesta oficial.</strong> FTP es un protocolo de usuario y DNS es un protocolo de soporte.</p>

⚠ Destino candidato · contraste pendiente: [Modelo TCP/IP](doc:Fuentes.RFC1122#ref-kb-tcpip-layers-contraste).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-d289c43487ad139c78d6a1ee1c7b3cc56690bc0ab98d92919332d78369300773">Modelo A · Pregunta 7 · Definitiva CPS: A</h3>

<p>En un switch Cisco que hay en la organización, se ejecuta el comando “switchport access vlan 1”. Esto permitirá:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 12. UID: <code>q-d289c43487ad139c78d6a1ee1c7b3cc56690bc0ab98d92919332d78369300773</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:0:7</code>.

<p><strong>A) ✅ Respuesta oficial.</strong> Asignar un puerto a la VLAN 1.</p>

⚠ Destino candidato · contraste pendiente: [VLAN IEEE 802.1Q](doc:Fuentes.IEEE8021Q#ref-kb-vlan-8021q-examen).

<p><strong>B) Distractor.</strong> Asignar el puerto 1 del switch a la VLAN donde estamos situados en la consola del switch.</p>

⚠ Destino candidato · contraste pendiente: [VLAN IEEE 802.1Q](doc:Fuentes.IEEE8021Q#ref-kb-vlan-8021q-examen).

<p><strong>C) Distractor.</strong> Visualizar todos los hosts asignados a la VLAN 1.</p>

⚠ Destino candidato · contraste pendiente: [VLAN IEEE 802.1Q](doc:Fuentes.IEEE8021Q#ref-kb-vlan-8021q-examen).

<p><strong>D) Distractor.</strong> Asignar todos los hosts conectados a cualquier puerto del switch a la VLAN 1.</p>

⚠ Destino candidato · contraste pendiente: [VLAN IEEE 802.1Q](doc:Fuentes.IEEE8021Q#ref-kb-vlan-8021q-examen).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-86d3676ecc1c93eb85a9050b7153953a4309670be6de2623da74c42b8d7e7c49">Modelo B · Pregunta 14 · Definitiva CPS: A</h3>

<p>En un switch Cisco que hay en la organización, se ejecuta el comando “switchport access vlan 1”. Esto permitirá:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 12. UID: <code>q-86d3676ecc1c93eb85a9050b7153953a4309670be6de2623da74c42b8d7e7c49</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:0:14</code>.

<p><strong>A) ✅ Respuesta oficial.</strong> Asignar un puerto a la VLAN 1.</p>

⚠ Destino candidato · contraste pendiente: [VLAN IEEE 802.1Q](doc:Fuentes.IEEE8021Q#ref-kb-vlan-8021q-examen).

<p><strong>B) Distractor.</strong> Asignar el puerto 1 del switch a la VLAN donde estamos situados en la consola del switch.</p>

⚠ Destino candidato · contraste pendiente: [VLAN IEEE 802.1Q](doc:Fuentes.IEEE8021Q#ref-kb-vlan-8021q-examen).

<p><strong>C) Distractor.</strong> Visualizar todos los hosts asignados a la VLAN 1.</p>

⚠ Destino candidato · contraste pendiente: [VLAN IEEE 802.1Q](doc:Fuentes.IEEE8021Q#ref-kb-vlan-8021q-examen).

<p><strong>D) Distractor.</strong> Asignar todos los hosts conectados a cualquier puerto del switch a la VLAN 1.</p>

⚠ Destino candidato · contraste pendiente: [VLAN IEEE 802.1Q](doc:Fuentes.IEEE8021Q#ref-kb-vlan-8021q-examen).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-d0e9beb477ffe51f60b1a8c4cff970f25f33128577952ae5111fe827894fa5cd">Modelo A · Pregunta 8 · Definitiva CPS: A</h3>

<p>La base de datos se ha corrompido y además, los usuarios no pueden acceder a la información. Se tiene toda la<br />
información de cómo se produjo el incidente y cuál es la persona que lo ha causado y por qué, pero, este incidente, ¿a<br />
qué dimensión o dimensiones de la seguridad afecta?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 12. UID: <code>q-d0e9beb477ffe51f60b1a8c4cff970f25f33128577952ae5111fe827894fa5cd</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:0:8</code>.

<p><strong>A) ✅ Respuesta oficial.</strong> A la disponibilidad porque no está accesible la base de datos y la integridad porque el fichero de la base de datos está<br />
corrupto.</p>

⚠ Destino candidato · contraste pendiente: [ENS: dimensiones de seguridad](doc:Fuentes.BOE.RD311de2022#ref-kb-security-dimensions).

<p><strong>B) Distractor.</strong> A la confidencialidad porque los datos, una vez dañados, pueden ser accesibles por cualquiera.</p>

⚠ Destino candidato · contraste pendiente: [ENS: dimensiones de seguridad](doc:Fuentes.BOE.RD311de2022#ref-kb-security-dimensions).

<p><strong>C) Distractor.</strong> Sólo a la disponibilidad porque la base de datos está temporalmente fuera de servicio hasta que se repare si es posible el<br />
fichero donde se aloja.</p>

⚠ Destino candidato · contraste pendiente: [ENS: dimensiones de seguridad](doc:Fuentes.BOE.RD311de2022#ref-kb-security-dimensions).

<p><strong>D) Distractor.</strong> A la trazabilidad, porque no podremos averiguar lo que ha pasado por mucho que nos esforcemos, la seguridad es así.</p>

⚠ Destino candidato · contraste pendiente: [ENS: dimensiones de seguridad](doc:Fuentes.BOE.RD311de2022#ref-kb-security-dimensions).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-2692d1a097bb8bffe388b2561b3c2bccff1474d2003fce8cc70fe021cb67568f">Modelo B · Pregunta 13 · Definitiva CPS: A</h3>

<p>La base de datos se ha corrompido y además, los usuarios no pueden acceder a la información. Se tiene toda la<br />
información de cómo se produjo el incidente y cuál es la persona que lo ha causado y por qué, pero, este incidente, ¿a<br />
qué dimensión o dimensiones de la seguridad afecta?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 12. UID: <code>q-2692d1a097bb8bffe388b2561b3c2bccff1474d2003fce8cc70fe021cb67568f</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:0:13</code>.

<p><strong>A) ✅ Respuesta oficial.</strong> A la disponibilidad porque no está accesible la base de datos y la integridad porque el fichero de la base de datos está<br />
corrupto.</p>

⚠ Destino candidato · contraste pendiente: [ENS: dimensiones de seguridad](doc:Fuentes.BOE.RD311de2022#ref-kb-security-dimensions).

<p><strong>B) Distractor.</strong> A la confidencialidad porque los datos, una vez dañados, pueden ser accesibles por cualquiera.</p>

⚠ Destino candidato · contraste pendiente: [ENS: dimensiones de seguridad](doc:Fuentes.BOE.RD311de2022#ref-kb-security-dimensions).

<p><strong>C) Distractor.</strong> Sólo a la disponibilidad porque la base de datos está temporalmente fuera de servicio hasta que se repare si es posible el<br />
fichero donde se aloja.</p>

⚠ Destino candidato · contraste pendiente: [ENS: dimensiones de seguridad](doc:Fuentes.BOE.RD311de2022#ref-kb-security-dimensions).

<p><strong>D) Distractor.</strong> A la trazabilidad, porque no podremos averiguar lo que ha pasado por mucho que nos esforcemos, la seguridad es así.</p>

⚠ Destino candidato · contraste pendiente: [ENS: dimensiones de seguridad](doc:Fuentes.BOE.RD311de2022#ref-kb-security-dimensions).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-4a95cb80b082e39464a551575cad8a5ce4c105c689052bbfda0d8ccd4b3638c9">Modelo A · Pregunta 9 · Definitiva CPS: B</h3>

<p>La red de área local está implementada con Gigabit Ethernet y, al conectar un nuevo dispositivo a la red, en su tarjeta,<br />
parpadea una luz de color naranja. ¿A qué puede deberse?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 12. UID: <code>q-4a95cb80b082e39464a551575cad8a5ce4c105c689052bbfda0d8ccd4b3638c9</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:0:9</code>.

<p><strong>A) Distractor.</strong> A que está mal configurada la VLAN donde está ubicado el dispositivo.</p>

⚠ Destino candidato · contraste pendiente: [Ethernet: velocidades y señalización del enlace](doc:Fuentes.IEEE8023#ref-kb-ethernet-link-speed-contraste).

<p><strong>B) ✅ Respuesta oficial.</strong> A que la tarjeta de red del dispositivo transmite a menor velocidad de la que permite la red.</p>

⚠ Destino candidato · contraste pendiente: [Ethernet: velocidades y señalización del enlace](doc:Fuentes.IEEE8023#ref-kb-ethernet-link-speed-contraste).

<p><strong>C) Distractor.</strong> A que la tarjeta de red está estropeada y no hay conexión entre el dispositivo y la red.</p>

⚠ Destino candidato · contraste pendiente: [Ethernet: velocidades y señalización del enlace](doc:Fuentes.IEEE8023#ref-kb-ethernet-link-speed-contraste).

<p><strong>D) Distractor.</strong> A que el cable del dispositivo es coaxial y no Ethernet.</p>

⚠ Destino candidato · contraste pendiente: [Ethernet: velocidades y señalización del enlace](doc:Fuentes.IEEE8023#ref-kb-ethernet-link-speed-contraste).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-31d0777f9a1b0762a20aa0c381656df96c74ad86cf420ef7f803e34e6346a226">Modelo B · Pregunta 12 · Definitiva CPS: B</h3>

<p>La red de área local está implementada con Gigabit Ethernet y, al conectar un nuevo dispositivo a la red, en su tarjeta,<br />
parpadea una luz de color naranja. ¿A qué puede deberse?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 12. UID: <code>q-31d0777f9a1b0762a20aa0c381656df96c74ad86cf420ef7f803e34e6346a226</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:0:12</code>.

<p><strong>A) Distractor.</strong> A que está mal configurada la VLAN donde está ubicado el dispositivo.</p>

⚠ Destino candidato · contraste pendiente: [Ethernet: velocidades y señalización del enlace](doc:Fuentes.IEEE8023#ref-kb-ethernet-link-speed-contraste).

<p><strong>B) ✅ Respuesta oficial.</strong> A que la tarjeta de red del dispositivo transmite a menor velocidad de la que permite la red.</p>

⚠ Destino candidato · contraste pendiente: [Ethernet: velocidades y señalización del enlace](doc:Fuentes.IEEE8023#ref-kb-ethernet-link-speed-contraste).

<p><strong>C) Distractor.</strong> A que la tarjeta de red está estropeada y no hay conexión entre el dispositivo y la red.</p>

⚠ Destino candidato · contraste pendiente: [Ethernet: velocidades y señalización del enlace](doc:Fuentes.IEEE8023#ref-kb-ethernet-link-speed-contraste).

<p><strong>D) Distractor.</strong> A que el cable del dispositivo es coaxial y no Ethernet.</p>

⚠ Destino candidato · contraste pendiente: [Ethernet: velocidades y señalización del enlace](doc:Fuentes.IEEE8023#ref-kb-ethernet-link-speed-contraste).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-c39cdb3ddda6b269d3cc31d740ebc63561c2a1552dc8a104cf5b8e0c6c95860b">Modelo A · Pregunta 10 · Definitiva CPS: B</h3>

<p>Nos anuncian que hay una vulnerabilidad que afecta a una determinada versión del kernel de Linux Ubuntu. ¿Con qué<br />
comando podemos saber qué versión del kernel tiene nuestro sistema operativo Ubuntu?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 12. UID: <code>q-c39cdb3ddda6b269d3cc31d740ebc63561c2a1552dc8a104cf5b8e0c6c95860b</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:0:10</code>.

<p><strong>A) Distractor.</strong> sudo dpkg -i linux*.deb</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-6a47afc1643893b6)

<p><strong>B) ✅ Respuesta oficial.</strong> uname -r</p>

⚠ Destino candidato · contraste pendiente: [Linux: uname](doc:Fuentes.Linux.Manuals#ref-kb-linux-uname).

<p><strong>C) Distractor.</strong> uname -o</p>

⚠ Destino candidato · contraste pendiente: [Linux: uname](doc:Fuentes.Linux.Manuals#ref-kb-linux-uname).

<p><strong>D) Distractor.</strong> kexec -l</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-eaf9fee6c28f009e)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-5eeba2f49a0af06f802492315680ac2591cb5e55de763d3401ab25ef1c72fb3a">Modelo B · Pregunta 11 · Definitiva CPS: B</h3>

<p>Nos anuncian que hay una vulnerabilidad que afecta a una determinada versión del kernel de Linux Ubuntu. ¿Con qué<br />
comando podemos saber qué versión del kernel tiene nuestro sistema operativo Ubuntu?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 12. UID: <code>q-5eeba2f49a0af06f802492315680ac2591cb5e55de763d3401ab25ef1c72fb3a</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:0:11</code>.

<p><strong>A) Distractor.</strong> sudo dpkg -i linux*.deb</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-6a47afc1643893b6)

<p><strong>B) ✅ Respuesta oficial.</strong> uname -r</p>

⚠ Destino candidato · contraste pendiente: [Linux: uname](doc:Fuentes.Linux.Manuals#ref-kb-linux-uname).

<p><strong>C) Distractor.</strong> uname -o</p>

⚠ Destino candidato · contraste pendiente: [Linux: uname](doc:Fuentes.Linux.Manuals#ref-kb-linux-uname).

<p><strong>D) Distractor.</strong> kexec -l</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-eaf9fee6c28f009e)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

## Lote 3 · grupos 11–15

<h3 id="ref-q-acb4d7ddb960850189d2d4890f4869cf524e195c9b032a69b883c0f66a28db55">Modelo A · Pregunta 11 · Definitiva CPS: B</h3>

<p>Para descargar algunos ficheros del servidor BIBLIOTECA, los administradores están sopesando entre el uso de SFTP y<br />
FTPS. Indique, de las siguientes afirmaciones, la INCORRECTA:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 12. UID: <code>q-acb4d7ddb960850189d2d4890f4869cf524e195c9b032a69b883c0f66a28db55</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:0:11</code>.

<p><strong>A) Distractor.</strong> SFTP usa típicamente el puerto 22 de SSH mientras que FTPS usa el puerto en el que tengamos definido el protocolo<br />
SSL/TLS.</p>

⚠ Destino candidato · contraste pendiente: [SFTP, FTPS y FTP](doc:Fuentes.RFC4217#ref-kb-sftp-ftps-examen).

<p><strong>B) ✅ Respuesta oficial.</strong> SFTP usa autenticación con certificado (clave pública) mientras que FTPS usa autenticación con usuario y contraseña.</p>

⚠ Destino candidato · contraste pendiente: [SFTP, FTPS y FTP](doc:Fuentes.RFC4217#ref-kb-sftp-ftps-examen).

<p><strong>C) Distractor.</strong> FTPS usa dos puertos, uno para los comandos y otro para descargarse los datos mientras que SFTP usa el mismo puerto<br />
para ambas tareas.</p>

⚠ Destino candidato · contraste pendiente: [SFTP, FTPS y FTP](doc:Fuentes.RFC4217#ref-kb-sftp-ftps-examen).

<p><strong>D) Distractor.</strong> FTPS no contiene comandos estandarizados para manipular directorios o listar atributos, mientras que SFTP sí.</p>

⚠ Destino candidato · contraste pendiente: [SFTP, FTPS y FTP](doc:Fuentes.RFC4217#ref-kb-sftp-ftps-examen).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-f4f707f3b660ca8675c82a6863b5d7ea1a63a9a537bf42acc7a41c4a1510642a">Modelo B · Pregunta 10 · Definitiva CPS: B</h3>

<p>Para descargar algunos ficheros del servidor BIBLIOTECA, los administradores están sopesando entre el uso de SFTP y<br />
FTPS. Indique, de las siguientes afirmaciones, la INCORRECTA:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 12. UID: <code>q-f4f707f3b660ca8675c82a6863b5d7ea1a63a9a537bf42acc7a41c4a1510642a</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:0:10</code>.

<p><strong>A) Distractor.</strong> SFTP usa típicamente el puerto 22 de SSH mientras que FTPS usa el puerto en el que tengamos definido el protocolo<br />
SSL/TLS.</p>

⚠ Destino candidato · contraste pendiente: [SFTP, FTPS y FTP](doc:Fuentes.RFC4217#ref-kb-sftp-ftps-examen).

<p><strong>B) ✅ Respuesta oficial.</strong> SFTP usa autenticación con certificado (clave pública) mientras que FTPS usa autenticación con usuario y contraseña.</p>

⚠ Destino candidato · contraste pendiente: [SFTP, FTPS y FTP](doc:Fuentes.RFC4217#ref-kb-sftp-ftps-examen).

<p><strong>C) Distractor.</strong> FTPS usa dos puertos, uno para los comandos y otro para descargarse los datos mientras que SFTP usa el mismo puerto<br />
para ambas tareas.</p>

⚠ Destino candidato · contraste pendiente: [SFTP, FTPS y FTP](doc:Fuentes.RFC4217#ref-kb-sftp-ftps-examen).

<p><strong>D) Distractor.</strong> FTPS no contiene comandos estandarizados para manipular directorios o listar atributos, mientras que SFTP sí.</p>

⚠ Destino candidato · contraste pendiente: [SFTP, FTPS y FTP](doc:Fuentes.RFC4217#ref-kb-sftp-ftps-examen).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-51b1e795880acbeea458e160b17378d458d583ab8c29c5cdccf2a565f01965f2">Modelo A · Pregunta 12 · Definitiva CPS: C</h3>

<p>Para la detección de malware complejo y movimiento lateral relacionado con APTs (Advanced Persistent Threats), se ha<br />
instalado en los PC de los profesores, la solución del CCN, CLAUDIA. ¿Cómo define el Centro Criptológico Nacional una<br />
APT?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 12. UID: <code>q-51b1e795880acbeea458e160b17378d458d583ab8c29c5cdccf2a565f01965f2</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:0:12</code>.

<p><strong>A) Distractor.</strong> Es un tipo de ransomware como, por ejemplo, WannaCry, que te cifra los archivos del PC y se requiere la clave de descifrado<br />
a cambio del pago de un rescate.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-3e231c7aefe67cab)

<p><strong>B) Distractor.</strong> Es un ataque de suplantación de identidad de un usuario corriente en un organismo para después mediante escalada de<br />
privilegios obtener las credenciales de un alto cargo de la empresa u organización.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-0de77f604494fafd)

<p><strong>C) ✅ Respuesta oficial.</strong> Es un ataque selectivo de ciberespionaje o cibersabotaje llevado a cabo bajo el auspicio o la dirección de un país u<br />
organización adversaria, por razones que van más allá de las meramente financieras/delictivas o de protesta política.</p>

⚠ Destino candidato · contraste pendiente: [APT: amenaza avanzada persistente](doc:Fuentes.CCN.Soluciones#ref-kb-apt-contraste).

<p><strong>D) Distractor.</strong> Es un ataque masivo a una organización ocurrido por un fallo que no se había advertido hasta ese momento y, por tanto, no<br />
se cuenta con la salvaguarda o parche para prevenirlo.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-ccd489e3055d8be5)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-2a5573065f8205b28ba07a99fe160ea673b6e96e388d1348e8848efd2cf7dc44">Modelo B · Pregunta 9 · Definitiva CPS: C</h3>

<p>Para la detección de malware complejo y movimiento lateral relacionado con APTs (Advanced Persistent Threats), se ha<br />
instalado en los PC de los profesores, la solución del CCN, CLAUDIA. ¿Cómo define el Centro Criptológico Nacional una<br />
APT?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 12. UID: <code>q-2a5573065f8205b28ba07a99fe160ea673b6e96e388d1348e8848efd2cf7dc44</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:0:9</code>.

<p><strong>A) Distractor.</strong> Es un tipo de ransomware como, por ejemplo, WannaCry, que te cifra los archivos del PC y se requiere la clave de descifrado<br />
a cambio del pago de un rescate.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-3e231c7aefe67cab)

<p><strong>B) Distractor.</strong> Es un ataque de suplantación de identidad de un usuario corriente en un organismo para después mediante escalada de<br />
privilegios obtener las credenciales de un alto cargo de la empresa u organización.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-0de77f604494fafd)

<p><strong>C) ✅ Respuesta oficial.</strong> Es un ataque selectivo de ciberespionaje o cibersabotaje llevado a cabo bajo el auspicio o la dirección de un país u<br />
organización adversaria, por razones que van más allá de las meramente financieras/delictivas o de protesta política.</p>

⚠ Destino candidato · contraste pendiente: [APT: amenaza avanzada persistente](doc:Fuentes.CCN.Soluciones#ref-kb-apt-contraste).

<p><strong>D) Distractor.</strong> Es un ataque masivo a una organización ocurrido por un fallo que no se había advertido hasta ese momento y, por tanto, no<br />
se cuenta con la salvaguarda o parche para prevenirlo.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-ccd489e3055d8be5)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-d98de3d89052f784858749b740179bdef664c2e89386a9be9f5a7fdd3c72001d">Modelo A · Pregunta 13 · Definitiva CPS: A</h3>

<p>Para mejorar la escalabilidad del sistema, está estudiando implantar una arquitectura de microservicios con Kubernetes.<br />
¿Qué protocolos para servicios pueden utilizarse con Kubernetes?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 12. UID: <code>q-d98de3d89052f784858749b740179bdef664c2e89386a9be9f5a7fdd3c72001d</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:0:13</code>.

<p><strong>A) ✅ Respuesta oficial.</strong> SCTP, TCP (por defecto) y UDP.</p>

⚠ Destino candidato · contraste pendiente: [Kubernetes: plano de control](doc:Fuentes.Kubernetes.Architecture#ref-kb-kubernetes-service-protocols).

<p><strong>B) Distractor.</strong> HTTP (por defecto), HTTPS y FTP.</p>

⚠ Destino candidato · contraste pendiente: [Kubernetes: plano de control](doc:Fuentes.Kubernetes.Architecture#ref-kb-kubernetes-service-protocols).

<p><strong>C) Distractor.</strong> SSH, SFTP (por defecto) y UDP.</p>

⚠ Destino candidato · contraste pendiente: [Kubernetes: plano de control](doc:Fuentes.Kubernetes.Architecture#ref-kb-kubernetes-service-protocols).

<p><strong>D) Distractor.</strong> UDP (por defecto) y TCP.</p>

⚠ Destino candidato · contraste pendiente: [Kubernetes: plano de control](doc:Fuentes.Kubernetes.Architecture#ref-kb-kubernetes-service-protocols).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-f0f0f8dd251130cd03e6f82a02bec293d31994f8dfe87421352f97e376a4ee63">Modelo B · Pregunta 8 · Definitiva CPS: A</h3>

<p>Para mejorar la escalabilidad del sistema, está estudiando implantar una arquitectura de microservicios con Kubernetes.<br />
¿Qué protocolos para servicios pueden utilizarse con Kubernetes?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 12. UID: <code>q-f0f0f8dd251130cd03e6f82a02bec293d31994f8dfe87421352f97e376a4ee63</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:0:8</code>.

<p><strong>A) ✅ Respuesta oficial.</strong> SCTP, TCP (por defecto) y UDP.</p>

⚠ Destino candidato · contraste pendiente: [Kubernetes: plano de control](doc:Fuentes.Kubernetes.Architecture#ref-kb-kubernetes-service-protocols).

<p><strong>B) Distractor.</strong> HTTP (por defecto), HTTPS y FTP.</p>

⚠ Destino candidato · contraste pendiente: [Kubernetes: plano de control](doc:Fuentes.Kubernetes.Architecture#ref-kb-kubernetes-service-protocols).

<p><strong>C) Distractor.</strong> SSH, SFTP (por defecto) y UDP.</p>

⚠ Destino candidato · contraste pendiente: [Kubernetes: plano de control](doc:Fuentes.Kubernetes.Architecture#ref-kb-kubernetes-service-protocols).

<p><strong>D) Distractor.</strong> UDP (por defecto) y TCP.</p>

⚠ Destino candidato · contraste pendiente: [Kubernetes: plano de control](doc:Fuentes.Kubernetes.Architecture#ref-kb-kubernetes-service-protocols).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-7a341e5d14e4850a76595ade0198b4efeb0414dcee67f338a5dc46857a9f8a8c">Modelo A · Pregunta 14 · Definitiva CPS: A</h3>

<p>Para poder atender las llamadas de las guardias de sistemas, se han comprado veinte móviles. Su responsable le pide<br />
realizar el enrolamiento de estos móviles, pero, ¿en qué consiste esta tarea?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 12. UID: <code>q-7a341e5d14e4850a76595ade0198b4efeb0414dcee67f338a5dc46857a9f8a8c</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:0:14</code>.

<p><strong>A) ✅ Respuesta oficial.</strong> Emparejar, en el sistema MDM (Mobile Device Management) de la organización, a cada usuario con su móvil.</p>

⚠ Destino candidato · contraste pendiente: [Inscripción MDM](doc:Fuentes.Microsoft.MDM#ref-kb-mdm-enrollment).

<p><strong>B) Distractor.</strong> Dar de alta en una base de datos de administración todos los dispositivos móviles.</p>

⚠ Destino candidato · contraste pendiente: [Inscripción MDM](doc:Fuentes.Microsoft.MDM#ref-kb-mdm-enrollment).

<p><strong>C) Distractor.</strong> Insertar la tarjeta SIM correspondiente a cada móvil.</p>

⚠ Destino candidato · contraste pendiente: [Inscripción MDM](doc:Fuentes.Microsoft.MDM#ref-kb-mdm-enrollment).

<p><strong>D) Distractor.</strong> Formatear a fábrica todos los dispositivos móviles.</p>

⚠ Destino candidato · contraste pendiente: [Inscripción MDM](doc:Fuentes.Microsoft.MDM#ref-kb-mdm-enrollment).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-da35697c67a009e234f35815d4dd4545fdaa8e4ec38b6a76121cad6ae24264d8">Modelo B · Pregunta 7 · Definitiva CPS: A</h3>

<p>Para poder atender las llamadas de las guardias de sistemas, se han comprado veinte móviles. Su responsable le pide<br />
realizar el enrolamiento de estos móviles, pero, ¿en qué consiste esta tarea?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 12. UID: <code>q-da35697c67a009e234f35815d4dd4545fdaa8e4ec38b6a76121cad6ae24264d8</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:0:7</code>.

<p><strong>A) ✅ Respuesta oficial.</strong> Emparejar, en el sistema MDM (Mobile Device Management) de la organización, a cada usuario con su móvil.</p>

⚠ Destino candidato · contraste pendiente: [Inscripción MDM](doc:Fuentes.Microsoft.MDM#ref-kb-mdm-enrollment).

<p><strong>B) Distractor.</strong> Dar de alta en una base de datos de administración todos los dispositivos móviles.</p>

⚠ Destino candidato · contraste pendiente: [Inscripción MDM](doc:Fuentes.Microsoft.MDM#ref-kb-mdm-enrollment).

<p><strong>C) Distractor.</strong> Insertar la tarjeta SIM correspondiente a cada móvil.</p>

⚠ Destino candidato · contraste pendiente: [Inscripción MDM](doc:Fuentes.Microsoft.MDM#ref-kb-mdm-enrollment).

<p><strong>D) Distractor.</strong> Formatear a fábrica todos los dispositivos móviles.</p>

⚠ Destino candidato · contraste pendiente: [Inscripción MDM](doc:Fuentes.Microsoft.MDM#ref-kb-mdm-enrollment).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-2edd0d29e34543cf19fcc67ee235905e2f6e67c0184ae1bfd3560be5b1168d91">Modelo A · Pregunta 15 · Anulada por CPS</h3>

<p>Se está instalando la nueva climatización del CPD y se plantea utilizar una toma derivada de la climatización del resto del<br />
edificio. ¿Cuál es la razón principal por la que NO se aconseja hacer eso?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 12. UID: <code>q-2edd0d29e34543cf19fcc67ee235905e2f6e67c0184ae1bfd3560be5b1168d91</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:0:15</code>.

**Histórica · anulada.** No se atribuye acierto oficial.

<p><strong>A) Alternativa histórica.</strong> Porque la humedad recomendada para un CPD es mucho menor que la recomendada para las personas.</p>

Sin relación activa de acierto para pregunta anulada. [Nota de examen](doc:Fuentes.ContrastesTAI.Anexo#ref-nota-6f8802069429ea80)

<p><strong>B) Alternativa histórica.</strong> Porque la temperatura recomendada para un CPD es mucho mayor que la recomendada para las personas.</p>

Sin relación activa de acierto para pregunta anulada. [Nota de examen](doc:Fuentes.ContrastesTAI.Anexo#ref-nota-2170bfff670be911)

<p><strong>C) Alternativa histórica.</strong> Porque el filtro de impurezas y polvo para las personas es mucho más sensible que lo que se recomienda para un CPD.</p>

Sin relación activa de acierto para pregunta anulada. [Nota de examen](doc:Fuentes.ContrastesTAI.Anexo#ref-nota-b56d636bfba4787f)

<p><strong>D) Alternativa histórica.</strong> Porque el aire acondicionado para un CPD siempre debe provenir del techo y para las personas puede provenir lateralmente.</p>

Sin relación activa de acierto para pregunta anulada. [Nota de examen](doc:Fuentes.ContrastesTAI.Anexo#ref-nota-9f3518e36a6d965b)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-cfd8cb8b1657cda84b30d207c8e2383777054320691216de37ac1525e32d07c3">Modelo B · Pregunta 6 · Anulada por CPS</h3>

<p>Se está instalando la nueva climatización del CPD y se plantea utilizar una toma derivada de la climatización del resto del<br />
edificio. ¿Cuál es la razón principal por la que NO se aconseja hacer eso?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 12. UID: <code>q-cfd8cb8b1657cda84b30d207c8e2383777054320691216de37ac1525e32d07c3</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:0:6</code>.

**Histórica · anulada.** No se atribuye acierto oficial.

<p><strong>A) Alternativa histórica.</strong> Porque la humedad recomendada para un CPD es mucho menor que la recomendada para las personas.</p>

Sin relación activa de acierto para pregunta anulada. [Nota de examen](doc:Fuentes.ContrastesTAI.Anexo#ref-nota-6f8802069429ea80)

<p><strong>B) Alternativa histórica.</strong> Porque la temperatura recomendada para un CPD es mucho mayor que la recomendada para las personas.</p>

Sin relación activa de acierto para pregunta anulada. [Nota de examen](doc:Fuentes.ContrastesTAI.Anexo#ref-nota-2170bfff670be911)

<p><strong>C) Alternativa histórica.</strong> Porque el filtro de impurezas y polvo para las personas es mucho más sensible que lo que se recomienda para un CPD.</p>

Sin relación activa de acierto para pregunta anulada. [Nota de examen](doc:Fuentes.ContrastesTAI.Anexo#ref-nota-b56d636bfba4787f)

<p><strong>D) Alternativa histórica.</strong> Porque el aire acondicionado para un CPD siempre debe provenir del techo y para las personas puede provenir lateralmente.</p>

Sin relación activa de acierto para pregunta anulada. [Nota de examen](doc:Fuentes.ContrastesTAI.Anexo#ref-nota-9f3518e36a6d965b)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

## Lote 4 · grupos 16–20

<h3 id="ref-q-11ad526e4135c47e1655c52c4099ffe7a57543806c6d8246644d370c18f9559b">Modelo A · Pregunta 16 · Definitiva CPS: B</h3>

<p>Se ha descargado del sitio web del CCN-CERT una herramienta de antimalware y justo debajo aparece un hash de<br />
comprobación. ¿Qué tipo de medida de seguridad es este hash en este contexto?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 13. UID: <code>q-11ad526e4135c47e1655c52c4099ffe7a57543806c6d8246644d370c18f9559b</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:0:16</code>.

<p><strong>A) Distractor.</strong> Una medida antimalware, pues el hash aplicado al fichero descargado nos sanitiza el fichero y ya se puede usar sin<br />
problemas, pues está limpio de malware, lo cual en una herramienta antimalware es altamente necesario.</p>

⚠ Destino candidato · contraste pendiente: [Integridad mediante hash](doc:Fuentes.NIST.FIPS180#ref-kb-hash-integrity).

<p><strong>B) ✅ Respuesta oficial.</strong> Una medida para asegurar la integridad del fichero de descarga, pues si al calcular nosotros el hash del fichero descargado<br />
no coincide con el que nos aparece en la página del CCN, el fichero descargado no sería válido para su uso.</p>

⚠ Destino candidato · contraste pendiente: [Integridad mediante hash](doc:Fuentes.NIST.FIPS180#ref-kb-hash-integrity).

<p><strong>C) Distractor.</strong> El hash es la firma del CCN como autoridad de certificación de productos que garantiza que el software descargado es apto<br />
para ser usado en sistemas categorizados como de nivel ALTO o incluso en sistemas clasificados como reservado nacional.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-c8ffb4b12a926d2b)

<p><strong>D) Distractor.</strong> El hash es la firma del CCN de la página web donde se presenta la herramienta que estamos intentando descargar y es una<br />
medida para evitar que los hackers puedan manipular la página y subir otro fichero en vez del que se pretende descargar.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-89de37633e9e5c95)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-3dd302d1fa9365f923eee6f2acd35b612a5169bec1da7d121a2ec0a4fe02ccf4">Modelo B · Pregunta 5 · Definitiva CPS: B</h3>

<p>Se ha descargado del sitio web del CCN-CERT una herramienta de antimalware y justo debajo aparece un hash de<br />
comprobación. ¿Qué tipo de medida de seguridad es este hash en este contexto?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 11. UID: <code>q-3dd302d1fa9365f923eee6f2acd35b612a5169bec1da7d121a2ec0a4fe02ccf4</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:0:5</code>.

<p><strong>A) Distractor.</strong> Una medida antimalware, pues el hash aplicado al fichero descargado nos sanitiza el fichero y ya se puede usar sin<br />
problemas, pues está limpio de malware, lo cual en una herramienta antimalware es altamente necesario.</p>

⚠ Destino candidato · contraste pendiente: [Integridad mediante hash](doc:Fuentes.NIST.FIPS180#ref-kb-hash-integrity).

<p><strong>B) ✅ Respuesta oficial.</strong> Una medida para asegurar la integridad del fichero de descarga, pues si al calcular nosotros el hash del fichero descargado<br />
no coincide con el que nos aparece en la página del CCN, el fichero descargado no sería válido para su uso.</p>

⚠ Destino candidato · contraste pendiente: [Integridad mediante hash](doc:Fuentes.NIST.FIPS180#ref-kb-hash-integrity).

<p><strong>C) Distractor.</strong> El hash es la firma del CCN como autoridad de certificación de productos que garantiza que el software descargado es apto<br />
para ser usado en sistemas categorizados como de nivel ALTO o incluso en sistemas clasificados como reservado nacional.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-c8ffb4b12a926d2b)

<p><strong>D) Distractor.</strong> El hash es la firma del CCN de la página web donde se presenta la herramienta que estamos intentando descargar y es una<br />
medida para evitar que los hackers puedan manipular la página y subir otro fichero en vez del que se pretende descargar.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-89de37633e9e5c95)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-659e6a75925c9212c2897557c960ec68cb39e9c7ca6b53b94187ecf3143a4191">Modelo A · Pregunta 17 · Definitiva CPS: B</h3>

<p>Se ha implantado una solución VoIP que usa el protocolo SIP pero, al establecer sesiones con usuarios de fuera del<br />
organismo, la llamada se corta o congela y después, se restablece. Este problema no sucede en sesiones entre usuarios<br />
internos del organismo, ¿por qué puede ser?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 13. UID: <code>q-659e6a75925c9212c2897557c960ec68cb39e9c7ca6b53b94187ecf3143a4191</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:0:17</code>.

<p><strong>A) Distractor.</strong> Se están usando incorrectamente los códecs.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-a46d082ac190f474)

<p><strong>B) ✅ Respuesta oficial.</strong> La salida a Internet está empleando NAT.</p>

⚠ Destino candidato · contraste pendiente: [SIP: NAT y rport](doc:Fuentes.RFC3581#ref-kb-sip-nat).

<p><strong>C) Distractor.</strong> El tráfico entre origen y destino está interceptado en el cortafuegos de Internet.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-8e2814f364feead3)

<p><strong>D) Distractor.</strong> La CPU del ordenador es insuficiente y provoca estos problemas.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.II#ref-nota-b7bc81acc06e4eda)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-b09061266ee66c2b1f83138c6eac6226226a24dcce14393772d1343e62c285fe">Modelo B · Pregunta 4 · Definitiva CPS: B</h3>

<p>Se ha implantado una solución VoIP que usa el protocolo SIP pero, al establecer sesiones con usuarios de fuera del<br />
organismo, la llamada se corta o congela y después, se restablece. Este problema no sucede en sesiones entre usuarios<br />
internos del organismo, ¿por qué puede ser?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 11. UID: <code>q-b09061266ee66c2b1f83138c6eac6226226a24dcce14393772d1343e62c285fe</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:0:4</code>.

<p><strong>A) Distractor.</strong> Se están usando incorrectamente los códecs.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-a46d082ac190f474)

<p><strong>B) ✅ Respuesta oficial.</strong> La salida a Internet está empleando NAT.</p>

⚠ Destino candidato · contraste pendiente: [SIP: NAT y rport](doc:Fuentes.RFC3581#ref-kb-sip-nat).

<p><strong>C) Distractor.</strong> El tráfico entre origen y destino está interceptado en el cortafuegos de Internet.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-8e2814f364feead3)

<p><strong>D) Distractor.</strong> La CPU del ordenador es insuficiente y provoca estos problemas.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.II#ref-nota-b7bc81acc06e4eda)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-e46222e12f8cb049f137b91d41790b0fc904bc857dba750f7888c7a4e5ff6cbb">Modelo A · Pregunta 18 · Definitiva CPS: D</h3>

<p>Se ha instalado un servidor de correo con Postfix y se está decidiendo si utilizar POP3 o IMAP en los clientes de correo.<br />
¿Cuál de las siguientes opciones es INCORRECTA?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 13. UID: <code>q-e46222e12f8cb049f137b91d41790b0fc904bc857dba750f7888c7a4e5ff6cbb</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:0:18</code>.

<p><strong>A) Distractor.</strong> Con IMAP, los mensajes se almacenan en un servidor remoto y los usuarios pueden iniciar sesión en varios clientes de correo<br />
electrónico y leer los mismos mensajes.</p>

⚠ Destino candidato · contraste pendiente: [Correo: IMAP frente a POP3](doc:Fuentes.Mail.Protocols#ref-kb-mail-imap-pop).

<p><strong>B) Distractor.</strong> POP3 solo admite la sincronización de correo unidireccional, lo que solo permite a los usuarios descargar correos electrónicos<br />
desde un servidor a un cliente.</p>

⚠ Destino candidato · contraste pendiente: [Correo: IMAP frente a POP3](doc:Fuentes.Mail.Protocols#ref-kb-mail-imap-pop).

<p><strong>C) Distractor.</strong> Con IMAP, el correo enviado y recibido se almacena en el servidor hasta que el usuario lo elimina permanentemente.</p>

⚠ Destino candidato · contraste pendiente: [Correo: IMAP frente a POP3](doc:Fuentes.Mail.Protocols#ref-kb-mail-imap-pop).

<p><strong>D) ✅ Respuesta oficial.</strong> Con POP3, si los usuarios organizan sus correos electrónicos en un dispositivo mediante carpetas, ya no tendrán que hacerlo<br />
en el resto de dispositivos porque se replica la organización en carpetas.</p>

⚠ Destino candidato · contraste pendiente: [Correo: IMAP frente a POP3](doc:Fuentes.Mail.Protocols#ref-kb-mail-imap-pop).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-3b909d9ab0b6404e17ea6e761279aeb3b4205fc83c3875d408dcd6efe9d8184c">Modelo B · Pregunta 3 · Definitiva CPS: D</h3>

<p>Se ha instalado un servidor de correo con Postfix y se está decidiendo si utilizar POP3 o IMAP en los clientes de correo.<br />
¿Cuál de las siguientes opciones es INCORRECTA?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 11. UID: <code>q-3b909d9ab0b6404e17ea6e761279aeb3b4205fc83c3875d408dcd6efe9d8184c</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:0:3</code>.

<p><strong>A) Distractor.</strong> Con IMAP, los mensajes se almacenan en un servidor remoto y los usuarios pueden iniciar sesión en varios clientes de correo<br />
electrónico y leer los mismos mensajes.</p>

⚠ Destino candidato · contraste pendiente: [Correo: IMAP frente a POP3](doc:Fuentes.Mail.Protocols#ref-kb-mail-imap-pop).

<p><strong>B) Distractor.</strong> POP3 solo admite la sincronización de correo unidireccional, lo que solo permite a los usuarios descargar correos electrónicos<br />
desde un servidor a un cliente.</p>

⚠ Destino candidato · contraste pendiente: [Correo: IMAP frente a POP3](doc:Fuentes.Mail.Protocols#ref-kb-mail-imap-pop).

<p><strong>C) Distractor.</strong> Con IMAP, el correo enviado y recibido se almacena en el servidor hasta que el usuario lo elimina permanentemente.</p>

⚠ Destino candidato · contraste pendiente: [Correo: IMAP frente a POP3](doc:Fuentes.Mail.Protocols#ref-kb-mail-imap-pop).

<p><strong>D) ✅ Respuesta oficial.</strong> Con POP3, si los usuarios organizan sus correos electrónicos en un dispositivo mediante carpetas, ya no tendrán que hacerlo<br />
en el resto de dispositivos porque se replica la organización en carpetas.</p>

⚠ Destino candidato · contraste pendiente: [Correo: IMAP frente a POP3](doc:Fuentes.Mail.Protocols#ref-kb-mail-imap-pop).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-75fc9865f185f4a643a40cdfe3867c42077be4ccb8348a3c818ac9787721ddda">Modelo A · Pregunta 19 · Definitiva CPS: C</h3>

<p>Se necesita saber los usuarios que acceden a la base de datos de la biblioteca y desde qué host o IP. Para averiguarlo, en<br />
la consola de administración de la base de datos, ejecutará el comando:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 13. UID: <code>q-75fc9865f185f4a643a40cdfe3867c42077be4ccb8348a3c818ac9787721ddda</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:0:19</code>.

<p><strong>A) Distractor.</strong> SELECT * FROM all_users</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.III#ref-nota-202cf05f7e111ba3)

<p><strong>B) Distractor.</strong> mysql&gt; SELECT user FROM mysql.user</p>

⚠ Destino candidato · contraste pendiente: [MySQL: administración de cuentas](doc:Fuentes.MySQL.Accounts#ref-kb-mysql-accounts-contraste).

<p><strong>C) ✅ Respuesta oficial.</strong> mysql&gt; SELECT user,host FROM mysql.user</p>

⚠ Destino candidato · contraste pendiente: [MySQL: administración de cuentas](doc:Fuentes.MySQL.Accounts#ref-kb-mysql-accounts-contraste).

<p><strong>D) Distractor.</strong> sudo mysql -u root -p</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.III#ref-nota-b7de40a6a3f983b6)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-ee96a807d32c900c7ea0c43faaffb7eb90ec808c02aa79e3a4ed05ba68a4a91c">Modelo B · Pregunta 2 · Definitiva CPS: C</h3>

<p>Se necesita saber los usuarios que acceden a la base de datos de la biblioteca y desde qué host o IP. Para averiguarlo, en<br />
la consola de administración de la base de datos, ejecutará el comando:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 11. UID: <code>q-ee96a807d32c900c7ea0c43faaffb7eb90ec808c02aa79e3a4ed05ba68a4a91c</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:0:2</code>.

<p><strong>A) Distractor.</strong> SELECT * FROM all_users</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.III#ref-nota-202cf05f7e111ba3)

<p><strong>B) Distractor.</strong> mysql&gt; SELECT user FROM mysql.user</p>

⚠ Destino candidato · contraste pendiente: [MySQL: administración de cuentas](doc:Fuentes.MySQL.Accounts#ref-kb-mysql-accounts-contraste).

<p><strong>C) ✅ Respuesta oficial.</strong> mysql&gt; SELECT user,host FROM mysql.user</p>

⚠ Destino candidato · contraste pendiente: [MySQL: administración de cuentas](doc:Fuentes.MySQL.Accounts#ref-kb-mysql-accounts-contraste).

<p><strong>D) Distractor.</strong> sudo mysql -u root -p</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.III#ref-nota-b7de40a6a3f983b6)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-3021c7704f29beb69638d09276f8d89064f8bdf03b3ace4a836d244ee05a7a2d">Modelo A · Pregunta 20 · Definitiva CPS: A</h3>

<p>Se quiere aplicar políticas de seguridad al grupo de usuarios Profesores utilizando Directorio Activo y GPOs. Una buena<br />
práctica es definir primero:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 13. UID: <code>q-3021c7704f29beb69638d09276f8d89064f8bdf03b3ace4a836d244ee05a7a2d</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:0:20</code>.

<p><strong>A) ✅ Respuesta oficial.</strong> Una Unidad Organizativa (OU) para el grupo de usuarios Profesores.</p>

⚠ Destino candidato · contraste pendiente: [Active Directory Domain Services](doc:Fuentes.Microsoft.ADDS#ref-kb-ad-ds-examen).

<p><strong>B) Distractor.</strong> Las ACLs (Access Control Lists) que tendrán las GPO del grupo de usuarios Profesores.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-466950d2f404d11f)

<p><strong>C) Distractor.</strong> Un nuevo bosque de Directorio Activo.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-87ecbedb4fb5f7b6)

<p><strong>D) Distractor.</strong> Relaciones de confianza entre el Directorio Activo actual y el dominio de seguridad del grupo de usuarios Profesores.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-95a9f3eaaf90ae64)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-175b0ec1bd9ffe132374c119f8070266bd2909597dff12eb63403dc009d68489">Modelo B · Pregunta 1 · Definitiva CPS: A</h3>

<p>Se quiere aplicar políticas de seguridad al grupo de usuarios Profesores utilizando Directorio Activo y GPOs. Una buena<br />
práctica es definir primero:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 11. UID: <code>q-175b0ec1bd9ffe132374c119f8070266bd2909597dff12eb63403dc009d68489</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:0:1</code>.

<p><strong>A) ✅ Respuesta oficial.</strong> Una Unidad Organizativa (OU) para el grupo de usuarios Profesores.</p>

⚠ Destino candidato · contraste pendiente: [Active Directory Domain Services](doc:Fuentes.Microsoft.ADDS#ref-kb-ad-ds-examen).

<p><strong>B) Distractor.</strong> Las ACLs (Access Control Lists) que tendrán las GPO del grupo de usuarios Profesores.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-466950d2f404d11f)

<p><strong>C) Distractor.</strong> Un nuevo bosque de Directorio Activo.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-87ecbedb4fb5f7b6)

<p><strong>D) Distractor.</strong> Relaciones de confianza entre el Directorio Activo actual y el dominio de seguridad del grupo de usuarios Profesores.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-95a9f3eaaf90ae64)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


