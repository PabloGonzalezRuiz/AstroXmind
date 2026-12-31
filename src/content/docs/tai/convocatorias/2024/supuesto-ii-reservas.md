---
navigation:
  id: TAI.Examen.Y2024.S6
  parent: TAI.Examen.Y2024
  order: 50
title: "2024 · Reservas del supuesto II"
slug: tai/convocatorias/2024/supuesto-ii-reservas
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

- [A 1](doc:TAI.Examen.Y2024.S6#ref-q-e29e86b7622c0e67ece6333394ea76b16cdab4f273a44468e9e39277faf405d9) · [B 1](doc:TAI.Examen.Y2024.S6#ref-q-11421f2b42ed64b8e560ff6a8b4a635baeb169735df70b01a79f3d7b09971563)
- [A 2](doc:TAI.Examen.Y2024.S6#ref-q-25f7b93fff0f8757afb9ad2b49033bc98979c630cf0718d04a6310dfd716d277) · [B 2](doc:TAI.Examen.Y2024.S6#ref-q-77b4f78274e9819a39f8dfb2988e150abe9b1de805fa177b52341c61b2982b13)
- [A 3](doc:TAI.Examen.Y2024.S6#ref-q-f3ce868a2b0ac0839a53ca5723ff27d89df75ab258185eaec42b8a6002a2c1fe) · [B 3](doc:TAI.Examen.Y2024.S6#ref-q-0dce905760ad238234ead751ddd215c4a76b10931d064f4d44224d4bc36677fc)
- [A 4](doc:TAI.Examen.Y2024.S6#ref-q-bf7bd921332eb5213c8d4d65a4bdedab9effc7da935c9099287bde7298124845) · [B 4](doc:TAI.Examen.Y2024.S6#ref-q-257db98dbbb69213c8302464cdf4deb5d940e16a7cfe26b6be4eb3f2b215eeb4)
- [A 5](doc:TAI.Examen.Y2024.S6#ref-q-b45bbcacb8c1a5d5046c87247155a4d66b7ca02d3bb8fb9cd0d947f84d565813) · [B 5](doc:TAI.Examen.Y2024.S6#ref-q-6cbf45b7e355558eb852a988be44043529baf9658e7211be9aeb585716e161f1)

## Lote 1 · grupos 1–5

<h3 id="ref-q-e29e86b7622c0e67ece6333394ea76b16cdab4f273a44468e9e39277faf405d9">Modelo A · Pregunta 1 · Definitiva CPS: D</h3>

<p>Como administrador de correo, quiere cambiar el mensaje HELO que aparece cuando se establecen conexiones al<br />
servidor SMTP. Actualmente aparece el nombre del servidor, pero quiere que muestre "CORREOBIBLIOTECA" y además,<br />
que el cambio se aplique en todos los servidores SMTP que existan, no solo en aquel en el que está trabajando. ¿Cómo<br />
lo haría?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 13. UID: <code>q-e29e86b7622c0e67ece6333394ea76b16cdab4f273a44468e9e39277faf405d9</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:1:1</code>.

<p><strong>A) Distractor.</strong> Editando el parámetro $client en el fichero /etc/postfix/main.cf y reiniciando posteriormente el servidor Postfix.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-c3c0026be863042f)

<p><strong>B) Distractor.</strong> Accediendo al servidor SMTP y ejecutando EHLO -name CORREOBIBLIOTECA en la consola.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-68b71e5d282c2bdb)

<p><strong>C) Distractor.</strong> Editando el parámetro smtp_helo en el fichero /etc/postfix/master.cf y reiniciando posteriormente el servidor Postfix.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-5539edca77ebd605)

<p><strong>D) ✅ Respuesta oficial.</strong> Editando el parámetro $helo_name en /etc/postfix/main.cf y reiniciando posteriormente el servidor Postfix.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-183adf1c2d5f3993)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-11421f2b42ed64b8e560ff6a8b4a635baeb169735df70b01a79f3d7b09971563">Modelo B · Pregunta 1 · Definitiva CPS: D</h3>

<p>Como administrador de correo, quiere cambiar el mensaje HELO que aparece cuando se establecen conexiones al<br />
servidor SMTP. Actualmente aparece el nombre del servidor, pero quiere que muestre "CORREOBIBLIOTECA" y además,<br />
que el cambio se aplique en todos los servidores SMTP que existan, no solo en aquel en el que está trabajando. ¿Cómo<br />
lo haría?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 13. UID: <code>q-11421f2b42ed64b8e560ff6a8b4a635baeb169735df70b01a79f3d7b09971563</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:1:1</code>.

<p><strong>A) Distractor.</strong> Editando el parámetro $client en el fichero /etc/postfix/main.cf y reiniciando posteriormente el servidor Postfix.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-c3c0026be863042f)

<p><strong>B) Distractor.</strong> Accediendo al servidor SMTP y ejecutando EHLO -name CORREOBIBLIOTECA en la consola.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-68b71e5d282c2bdb)

<p><strong>C) Distractor.</strong> Editando el parámetro smtp_helo en el fichero /etc/postfix/master.cf y reiniciando posteriormente el servidor Postfix.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-5539edca77ebd605)

<p><strong>D) ✅ Respuesta oficial.</strong> Editando el parámetro $helo_name en /etc/postfix/main.cf y reiniciando posteriormente el servidor Postfix.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-183adf1c2d5f3993)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-25f7b93fff0f8757afb9ad2b49033bc98979c630cf0718d04a6310dfd716d277">Modelo A · Pregunta 2 · Definitiva CPS: C</h3>

<p>Como no hay suficientes tomas Ethernet en la zona física donde están los profesores, se va a instalar una red WiFi con<br />
protocolo WPA3-Enterprise. En este caso, para acceder a la red WiFi habrá que utilizar:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 13. UID: <code>q-25f7b93fff0f8757afb9ad2b49033bc98979c630cf0718d04a6310dfd716d277</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:1:2</code>.

<p><strong>A) Distractor.</strong> Una contraseña de 64 bits.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-1bd262151980fb3f)

<p><strong>B) Distractor.</strong> Una contraseña de 128 bits.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-1bd262151980fb3f)

<p><strong>C) ✅ Respuesta oficial.</strong> Un servidor RADIUS o cualquier solución que permita EAP-TLS.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-cf18137fcb652d9c)

<p><strong>D) Distractor.</strong> Una contraseña de 192 bits usando el algoritmo GMCP-256.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-ad5bc2227c8109c4)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-77b4f78274e9819a39f8dfb2988e150abe9b1de805fa177b52341c61b2982b13">Modelo B · Pregunta 2 · Definitiva CPS: C</h3>

<p>Como no hay suficientes tomas Ethernet en la zona física donde están los profesores, se va a instalar una red WiFi con<br />
protocolo WPA3-Enterprise. En este caso, para acceder a la red WiFi habrá que utilizar:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 13. UID: <code>q-77b4f78274e9819a39f8dfb2988e150abe9b1de805fa177b52341c61b2982b13</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:1:2</code>.

<p><strong>A) Distractor.</strong> Una contraseña de 64 bits.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-1bd262151980fb3f)

<p><strong>B) Distractor.</strong> Una contraseña de 128 bits.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-1bd262151980fb3f)

<p><strong>C) ✅ Respuesta oficial.</strong> Un servidor RADIUS o cualquier solución que permita EAP-TLS.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-cf18137fcb652d9c)

<p><strong>D) Distractor.</strong> Una contraseña de 192 bits usando el algoritmo GMCP-256.</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-ad5bc2227c8109c4)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-f3ce868a2b0ac0839a53ca5723ff27d89df75ab258185eaec42b8a6002a2c1fe">Modelo A · Pregunta 3 · Definitiva CPS: A</h3>

<p>En la base de datos MySQL de Profesores, nos piden que añadamos una tabla de los profesores para el curso de INGLES<br />
BASICO, que se llamará "ProfesoresIngles" con sus nombres y apellidos. Para ello, y tras acceder como root a MYSQL,<br />
ingresaremos el comando:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 13. UID: <code>q-f3ce868a2b0ac0839a53ca5723ff27d89df75ab258185eaec42b8a6002a2c1fe</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:1:3</code>.

<p><strong>A) ✅ Respuesta oficial.</strong> CREATE TABLE ProfesoresIngles (id INT NOT NULL PRIMARY KEY AUTO_INCREMENT, nombre VARCHAR(30), apellido1<br />
VARCHAR(30), apellido2 VARCHAR(30));</p>

⚠ Destino candidato · contraste pendiente: [SQL: grupos de sentencias](doc:Fuentes.PostgreSQL.SQL#ref-kb-sql-command-types-contraste).

<p><strong>B) Distractor.</strong> CREATE TABLE ProfesoresIngles KEY id, nombre, apellidos;</p>

⚠ Destino candidato · contraste pendiente: [SQL: grupos de sentencias](doc:Fuentes.PostgreSQL.SQL#ref-kb-sql-command-types-contraste).

<p><strong>C) Distractor.</strong> CREAR TABLA ProfesoresIngles KEY apellidos, nombre;</p>

⚠ Destino candidato · contraste pendiente: [SQL: grupos de sentencias](doc:Fuentes.PostgreSQL.SQL#ref-kb-sql-command-types-contraste).

<p><strong>D) Distractor.</strong> CREATE TABLE ProfesoresIngles (nombre, apellido);</p>

⚠ Destino candidato · contraste pendiente: [SQL: grupos de sentencias](doc:Fuentes.PostgreSQL.SQL#ref-kb-sql-command-types-contraste).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-0dce905760ad238234ead751ddd215c4a76b10931d064f4d44224d4bc36677fc">Modelo B · Pregunta 3 · Definitiva CPS: A</h3>

<p>En la base de datos MySQL de Profesores, nos piden que añadamos una tabla de los profesores para el curso de INGLES<br />
BASICO, que se llamará "ProfesoresIngles" con sus nombres y apellidos. Para ello, y tras acceder como root a MYSQL,<br />
ingresaremos el comando:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 13. UID: <code>q-0dce905760ad238234ead751ddd215c4a76b10931d064f4d44224d4bc36677fc</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:1:3</code>.

<p><strong>A) ✅ Respuesta oficial.</strong> CREATE TABLE ProfesoresIngles (id INT NOT NULL PRIMARY KEY AUTO_INCREMENT, nombre VARCHAR(30), apellido1<br />
VARCHAR(30), apellido2 VARCHAR(30));</p>

⚠ Destino candidato · contraste pendiente: [SQL: grupos de sentencias](doc:Fuentes.PostgreSQL.SQL#ref-kb-sql-command-types-contraste).

<p><strong>B) Distractor.</strong> CREATE TABLE ProfesoresIngles KEY id, nombre, apellidos;</p>

⚠ Destino candidato · contraste pendiente: [SQL: grupos de sentencias](doc:Fuentes.PostgreSQL.SQL#ref-kb-sql-command-types-contraste).

<p><strong>C) Distractor.</strong> CREAR TABLA ProfesoresIngles KEY apellidos, nombre;</p>

⚠ Destino candidato · contraste pendiente: [SQL: grupos de sentencias](doc:Fuentes.PostgreSQL.SQL#ref-kb-sql-command-types-contraste).

<p><strong>D) Distractor.</strong> CREATE TABLE ProfesoresIngles (nombre, apellido);</p>

⚠ Destino candidato · contraste pendiente: [SQL: grupos de sentencias](doc:Fuentes.PostgreSQL.SQL#ref-kb-sql-command-types-contraste).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-bf7bd921332eb5213c8d4d65a4bdedab9effc7da935c9099287bde7298124845">Modelo A · Pregunta 4 · Definitiva CPS: A</h3>

<p>Ha instalado el servicio Nagios para monitorizar los servidores y servicios en su sistema y quiere monitorizar, además, la<br />
URL de profesores (https://profesores.es), pero antes quiere comprobar que este servicio está configurado correctamente.<br />
Para ello, utilizará el comando:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 14. UID: <code>q-bf7bd921332eb5213c8d4d65a4bdedab9effc7da935c9099287bde7298124845</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:1:4</code>.

<p><strong>A) ✅ Respuesta oficial.</strong> nagios –v /usr/local/nagios/etc/nagios.cfg</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-a464332dcd98703a)

<p><strong>B) Distractor.</strong> /mnt/nagios –check</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-513544207fd9b320)

<p><strong>C) Distractor.</strong> systemctl status nagios</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-4d12c663b22e19ba)

<p><strong>D) Distractor.</strong> https://profesores.es nagios</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-1e3b73a171d17fae)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-257db98dbbb69213c8302464cdf4deb5d940e16a7cfe26b6be4eb3f2b215eeb4">Modelo B · Pregunta 4 · Definitiva CPS: A</h3>

<p>Ha instalado el servicio Nagios para monitorizar los servidores y servicios en su sistema y quiere monitorizar, además, la<br />
URL de profesores (https://profesores.es), pero antes quiere comprobar que este servicio está configurado correctamente.<br />
Para ello, utilizará el comando:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 13. UID: <code>q-257db98dbbb69213c8302464cdf4deb5d940e16a7cfe26b6be4eb3f2b215eeb4</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:1:4</code>.

<p><strong>A) ✅ Respuesta oficial.</strong> nagios –v /usr/local/nagios/etc/nagios.cfg</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-a464332dcd98703a)

<p><strong>B) Distractor.</strong> /mnt/nagios –check</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-513544207fd9b320)

<p><strong>C) Distractor.</strong> systemctl status nagios</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-4d12c663b22e19ba)

<p><strong>D) Distractor.</strong> https://profesores.es nagios</p>

[Nota de examen](doc:Fuentes.ContrastesTAI.IV#ref-nota-1e3b73a171d17fae)

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-b45bbcacb8c1a5d5046c87247155a4d66b7ca02d3bb8fb9cd0d947f84d565813">Modelo A · Pregunta 5 · Definitiva CPS: C</h3>

<p>Se ha instalado un servidor web con HTTPS y certificado SSL de servidor para proteger la conexión entre los clientes y el<br />
servidor, para lo cual la conexión usará TLS. Según las recomendaciones del Centro Criptológico Nacional, ¿cuál es la<br />
versión mínima y la recomendada a usar en TLS?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod1.pdf</code>, página 14. UID: <code>q-b45bbcacb8c1a5d5046c87247155a4d66b7ca02d3bb8fb9cd0d947f84d565813</code>. ID original: <code>Libre-2024-2024Libre1Mod1:supuesto ii:1:5</code>.

<p><strong>A) Distractor.</strong> La versión mínima aceptable es la 1.1 y se recomienda usar esa misma versión 1.1</p>

⚠ Destino candidato · contraste pendiente: [TLS 1.3](doc:Fuentes.RFC8446#ref-kb-tls13-examen).

<p><strong>B) Distractor.</strong> La versión mínima aceptable es la 1.0 y se recomienda usar 1.1</p>

⚠ Destino candidato · contraste pendiente: [TLS 1.3](doc:Fuentes.RFC8446#ref-kb-tls13-examen).

<p><strong>C) ✅ Respuesta oficial.</strong> La versión mínima aceptable es la 1.2 y se recomienda usar la 1.3</p>

⚠ Destino candidato · contraste pendiente: [TLS 1.3](doc:Fuentes.RFC8446#ref-kb-tls13-examen).

<p><strong>D) Distractor.</strong> La versión mínima aceptable es la 1.1 y se recomienda usar la 1.3</p>

⚠ Destino candidato · contraste pendiente: [TLS 1.3](doc:Fuentes.RFC8446#ref-kb-tls13-examen).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-6cbf45b7e355558eb852a988be44043529baf9658e7211be9aeb585716e161f1">Modelo B · Pregunta 5 · Definitiva CPS: C</h3>

<p>Se ha instalado un servidor web con HTTPS y certificado SSL de servidor para proteger la conexión entre los clientes y el<br />
servidor, para lo cual la conexión usará TLS. Según las recomendaciones del Centro Criptológico Nacional, ¿cuál es la<br />
versión mínima y la recomendada a usar en TLS?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2024/2024Libre1Mod2.pdf</code>, página 13. UID: <code>q-6cbf45b7e355558eb852a988be44043529baf9658e7211be9aeb585716e161f1</code>. ID original: <code>Libre-2024-2024Libre1Mod2:supuesto ii:1:5</code>.

<p><strong>A) Distractor.</strong> La versión mínima aceptable es la 1.1 y se recomienda usar esa misma versión 1.1</p>

⚠ Destino candidato · contraste pendiente: [TLS 1.3](doc:Fuentes.RFC8446#ref-kb-tls13-examen).

<p><strong>B) Distractor.</strong> La versión mínima aceptable es la 1.0 y se recomienda usar 1.1</p>

⚠ Destino candidato · contraste pendiente: [TLS 1.3](doc:Fuentes.RFC8446#ref-kb-tls13-examen).

<p><strong>C) ✅ Respuesta oficial.</strong> La versión mínima aceptable es la 1.2 y se recomienda usar la 1.3</p>

⚠ Destino candidato · contraste pendiente: [TLS 1.3](doc:Fuentes.RFC8446#ref-kb-tls13-examen).

<p><strong>D) Distractor.</strong> La versión mínima aceptable es la 1.1 y se recomienda usar la 1.3</p>

⚠ Destino candidato · contraste pendiente: [TLS 1.3](doc:Fuentes.RFC8446#ref-kb-tls13-examen).

[Volver al examen](doc:TAI.Examen.Y2024) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


