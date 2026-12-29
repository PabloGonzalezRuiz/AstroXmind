---
navigation:
  id: TAI.Examen.Y2023.S6
  parent: TAI.Examen.Y2023
  order: 50
title: "2023 · Reservas del supuesto II"
slug: tai/convocatorias/2023/supuesto-ii-reservas
---

[Examen](doc:TAI.Examen.Y2023) · [Convocatoria](doc:TAI.Convocatoria.Y2023) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

CPS: copia definitiva conservada en espejo (antiguo enlace INAP inaccesible). [Plantilla definitiva](https://temariotai.com/examenes/2022_RESPUESTAS.pdf).

**Estado de revisión:** destino candidato ≠ conocimiento certificado. La ausencia de enlace no prueba ausencia de contenido. Las anuladas se conservan como historia, sin respuesta correcta oficial.

## Contexto original del supuesto

**Modelo Único.** Texto extraído del banco; comprobar figuras o código con el PDF original.

<p>La Subdirección General de Informática del Organismo en el que recientemente Vd. ha tomado posesión y a través de su departamento<br />
de Sistemas, Comunicaciones y Seguridad, ha decidido acometer un cambio de diseño en la infraestructura de la red informática del<br />
departamento y Vd. debe colaborar en su implantación.<br />
Se parte de la situación inicial donde hay una única red con el siguiente direccionamiento IP 10.20.30.0/24 donde residen:<br />
•<br />
Los equipos informáticos de los usuarios<br />
•<br />
Las aplicaciones informáticas<br />
•<br />
Las Bases de Datos Oracle y MySql<br />
•<br />
La conexión a Internet del departamento<br />
Todo reside en la misma red según el modelo que llamaremos Modelo A:<br />
Después de varios estudios se concluye que se debe realizar una segmentación de la red actual en cuatro subredes:<br />
●<br />
Primera Subred para los PCs de usuario<br />
●<br />
Segunda Subred para las Bases de Datos<br />
●<br />
Tercera Subred para las Aplicaciones<br />
●<br />
Cuarta Subred para utilizarla como DMZ<br />
Se instalará una pareja de Firewalls o Cortafuegos formando un clúster donde se implementarán las reglas necesarias para las<br />
conectividades y encaminamientos entre Subredes.<br />
El modelo al que llamaremos Modelo B pasa a ser el siguiente:<br />
Nota aclaratoria: los PCs de Usuario tienen sistema operativo Windows 10 y tanto los servidores para Aplicaciones, Base de Datos y<br />
DMZ tienen sistema operativo Linux RedHat RHEL7.4</p>

## Índice de preguntas

- [Único 1](doc:TAI.Examen.Y2023.S6#ref-q-5aed889c601805c1404365cffc6f786be9825e52695872e36a2e104d75991c82)
- [Único 2](doc:TAI.Examen.Y2023.S6#ref-q-1b6cfd893a1de69b9bc2c9cd397ec51b428c1583136682a75016420979cb811f)
- [Único 3](doc:TAI.Examen.Y2023.S6#ref-q-a3b6bdb964fe95e7d21c19dd4ae3b0bcc01c1c0b76249d1a663ff8f886210c02)
- [Único 4](doc:TAI.Examen.Y2023.S6#ref-q-1ea412c9f719d32c09ee8d542100d6b3a28fe0f233299205d237fd2ab76cc01a)
- [Único 5](doc:TAI.Examen.Y2023.S6#ref-q-78bc067fb0d73cac8ad4b9440885b7795539d9ade067de188b5afda54537d722)

## Lote 1 · grupos 1–5

<h3 id="ref-q-5aed889c601805c1404365cffc6f786be9825e52695872e36a2e104d75991c82">Modelo Único · Pregunta 1 · Definitiva CPS: C</h3>

<p>¿Qué comando muestra información del conjunto resultante de directivas (RSoP) para un usuario y equipo de destino en<br />
los equipos Windows 10 de la Subred de PCs de Usuario del Modelo B?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2023/2023Libre1.pdf</code>, página 14. UID: <code>q-5aed889c601805c1404365cffc6f786be9825e52695872e36a2e104d75991c82</code>. ID original: <code>Libre-2023-2023Libre1:supuesto ii:1:1</code>.

<p><strong>A) Distractor.</strong> gpshow</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.Microsoft.ADDS#ref-gpresult-2023-siir1). gpshow no es el comando documentado.

<p><strong>B) Distractor.</strong> gpprint</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.Microsoft.ADDS#ref-gpresult-2023-siir1). gpprint no es el comando documentado.

<p><strong>C) ✅ Respuesta oficial.</strong> gpresult</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.Microsoft.ADDS#ref-gpresult-2023-siir1). gpresult muestra conjunto resultante de directivas; /r, /v, /z, /x o /h según necesidad.

<p><strong>D) Distractor.</strong> gplist</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.Microsoft.ADDS#ref-gpresult-2023-siir1). gplist no es el comando documentado.

[Volver al examen](doc:TAI.Examen.Y2023) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-1b6cfd893a1de69b9bc2c9cd397ec51b428c1583136682a75016420979cb811f">Modelo Único · Pregunta 2 · Definitiva CPS: B</h3>

<p>Una vez implementado el acceso telemático a la oficina o "teletrabajo" mediante VPN, en relación con esta tecnología,<br />
indique en qué RFC está definido el protocolo PPTP:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2023/2023Libre1.pdf</code>, página 14. UID: <code>q-1b6cfd893a1de69b9bc2c9cd397ec51b428c1583136682a75016420979cb811f</code>. ID original: <code>Libre-2023-2023Libre1:supuesto ii:1:2</code>.

<p><strong>A) Distractor.</strong> RFC 2661</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.RFC4301#ref-pptp-2023-siir2). RFC 2661 define L2TP, no PPTP.

<p><strong>B) ✅ Respuesta oficial.</strong> RFC 2637</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.RFC4301#ref-pptp-2023-siir2). RFC 2637 define PPTP, tecnología histórica.

<p><strong>C) Distractor.</strong> RFC 1661</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.RFC4301#ref-pptp-2023-siir2). RFC 1661 define PPP, no PPTP.

<p><strong>D) Distractor.</strong> RFC 2472</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.RFC4301#ref-pptp-2023-siir2). RFC 2472 define IPv6 sobre PPP, obsoleta por RFC 5072.

[Volver al examen](doc:TAI.Examen.Y2023) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-a3b6bdb964fe95e7d21c19dd4ae3b0bcc01c1c0b76249d1a663ff8f886210c02">Modelo Único · Pregunta 3 · Definitiva CPS: D</h3>

<p>Los dispositivos de interconexión de redes de nuestro sistema, son compatibles con POE++. Señale la afirmación correcta<br />
con respecto a este término:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2023/2023Libre1.pdf</code>, página 14. UID: <code>q-a3b6bdb964fe95e7d21c19dd4ae3b0bcc01c1c0b76249d1a663ff8f886210c02</code>. ID original: <code>Libre-2023-2023Libre1:supuesto ii:1:3</code>.

<p><strong>A) Distractor.</strong> Las siglas corresponden a Power-of-Ethernet.</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.IEEE8023#ref-poe-2023-siir3). Expansión alterada: Power over Ethernet.

<p><strong>B) Distractor.</strong> Como estándar, recibe la denominación IEEE 802.3at.</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.IEEE8023#ref-poe-2023-siir3). 802.3at es PoE+ tipo 2; 802.3bt corresponde a tipos 3/4.

<p><strong>C) Distractor.</strong> La alimentación real recibida es de 25,50 Watts.</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.IEEE8023#ref-poe-2023-siir3). 25,5 W es máximo PD tipo 2; no potencia fija de todo PoE++.

<p><strong>D) ✅ Respuesta oficial.</strong> Se subdivide en dos tipos: Tipo 3 y Tipo 4.</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.IEEE8023#ref-poe-2023-siir3). 802.3bt introduce tipos 3 y 4 (máx. PSE 60/90 W; PD 51/71,3 W).

[Volver al examen](doc:TAI.Examen.Y2023) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-1ea412c9f719d32c09ee8d542100d6b3a28fe0f233299205d237fd2ab76cc01a">Modelo Único · Pregunta 4 · Definitiva CPS: A</h3>

<p>Si fuese el motor de Base de Datos ORACLE, indique cuál de los siguientes comandos utilizaria para crear una copia de<br />
seguridad de la base de datos origen:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2023/2023Libre1.pdf</code>, página 14. UID: <code>q-1ea412c9f719d32c09ee8d542100d6b3a28fe0f233299205d237fd2ab76cc01a</code>. ID original: <code>Libre-2023-2023Libre1:supuesto ii:1:4</code>.

<p><strong>A) ✅ Respuesta oficial.</strong> RMAN</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.Oracle.JDBC#ref-rman-2023-siir4). RMAN Recovery Manager, comando BACKUP DATABASE en su consola.

<p><strong>B) Distractor.</strong> DUMPALL</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.Oracle.JDBC#ref-rman-2023-siir4). DUMPALL no es comando Oracle; pg_dumpall es herramienta PostgreSQL de copia lógica de clúster.

<p><strong>C) Distractor.</strong> ORACLE_BCK</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.Oracle.JDBC#ref-rman-2023-siir4). ORACLE_BCK no es utilidad acreditada del producto para la tarea, no crear concepto.

<p><strong>D) Distractor.</strong> COPYDB</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.Oracle.JDBC#ref-rman-2023-siir4). COPYDB tiene homónimo documentado MongoDB retirado en 4.2; no utilidad Oracle RMAN.

[Volver al examen](doc:TAI.Examen.Y2023) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-78bc067fb0d73cac8ad4b9440885b7795539d9ade067de188b5afda54537d722">Modelo Único · Pregunta 5 · Definitiva CPS: B</h3>

<p>Se ha decidido que la última IP válida de host para la Subred de Aplicaciones del Modelo B sea considerada como Puerta<br />
de Enlace o Default Gateway. Según este criterio, señale la opción correcta teniendo en cuenta que esta subred tiene el<br />
direccionamiento</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2023/2023Libre1.pdf</code>, página 14. UID: <code>q-78bc067fb0d73cac8ad4b9440885b7795539d9ade067de188b5afda54537d722</code>. ID original: <code>Libre-2023-2023Libre1:supuesto ii:1:5</code>.

<p><strong>A) Distractor.</strong> 10.20.30.191</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.RFC1812#ref-gateway-2023-siir5). .191 broadcast de Apps.

<p><strong>B) ✅ Respuesta oficial.</strong> 10.20.30.190</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.RFC1812#ref-gateway-2023-siir5). .190 último host de Apps /26; gateway según criterio.

<p><strong>C) Distractor.</strong> 10.20.30.193</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.RFC1812#ref-gateway-2023-siir5). .193 primer host de DMZ, no Apps.

<p><strong>D) Distractor.</strong> 10.20.30.192</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.RFC1812#ref-gateway-2023-siir5). .192 red de DMZ, no host.

[Volver al examen](doc:TAI.Examen.Y2023) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


