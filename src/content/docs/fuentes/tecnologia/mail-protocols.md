---
navigation:
  id: Fuentes.Mail.Protocols
  parent: Fuentes
  order: 44210
title: "Correo electrónico — referencias RFC"
slug: fuentes/tecnologia/mail-protocols
---

[Fuente candidata](https://www.rfc-editor.org/). Síntesis parcial ampliable; localizadores editoriales y contraste de examen pendientes.

<span id="ref-kb-mail-ports"></span>

## Puertos

SMTP 25 (transferencia), submission 587, submissions TLS implícito 465; IMAP 143/993; POP3 110/995. Referencias candidatas RFC 5321, 6409, 8314, 9051 y 1939.

<span id="ref-kb-mail-imap-pop"></span>

## IMAP y POP3

IMAP gestiona mensajes y carpetas en servidor y sincroniza clientes; POP3 recupera mensajes y puede conservar copias en servidor según configuración.

<span id="ref-kb-mail-protocols"></span>

## Protocolos de correo

SMTP transporta y envía mensajes; IMAP y POP3 permiten acceso al buzón. TLS protege el transporte cuando se negocia o exige.

<h2 id="ref-mail-2023-p66">Protocolos frente a clientes de correo</h2>

✅ 2023 P66 C (negativa). Outlook es una aplicación de correo, calendario y contactos, disponible en escritorio, web y móvil; también se usa la marca para servicios de correo. No es un protocolo. Un cliente puede acceder a buzones y enviar mensajes utilizando protocolos. [Microsoft Outlook](https://www.microsoft.com/en-us/microsoft-365/outlook/email-and-calendar-software-microsoft-outlook). IV.3. [Volver a la pregunta 66](doc:TAI.Examen.Y2023.S1#ref-q-77eb49942e9b31f0ef3360194067877220053e206bcb4e1ec7eded39bed91340) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-mail-imap">IMAP — acceso y gestión remotos</h3>

⚠ P66 A. Internet Message Access Protocol permite gestionar buzones y mensajes en el servidor, incluso carpetas; el cliente puede resincronizarse tras trabajar fuera de línea. [RFC 9051, resumen](https://www.rfc-editor.org/rfc/rfc9051.html). [Volver a la pregunta 66](doc:TAI.Examen.Y2023.S1#ref-q-77eb49942e9b31f0ef3360194067877220053e206bcb4e1ec7eded39bed91340) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-mail-smtp">SMTP — transferencia de correo</h3>

⚠ P66 B y P67 A. Simple Mail Transfer Protocol se utiliza para transferir correo entre sistemas, incluyendo relays, y para el envío hacia servidores. No gestiona dispositivos de red ni sirve para sincronizar carpetas de buzones. [RFC 5321 §1.1](https://www.rfc-editor.org/rfc/rfc5321.html). [Volver a la pregunta 66](doc:TAI.Examen.Y2023.S1#ref-q-77eb49942e9b31f0ef3360194067877220053e206bcb4e1ec7eded39bed91340) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico) · [Volver a la pregunta 67](doc:TAI.Examen.Y2023.S1#ref-q-2422f41fcd0aa8d53f400c8bb1a7a6eba175b5afaad4cdbce8f83164e578be6e) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-mail-pop3">POP3 — recuperación de correo</h3>

⚠ P66 D. Post Office Protocol v3 recupera mensajes que guarda el servidor. La descarga seguida del borrado es habitual, pero conservar mensajes es posible; no ofrece las operaciones extensas de gestión remota de IMAP. [RFC 1939 §1](https://www.rfc-editor.org/rfc/rfc1939.html). [Volver a la pregunta 66](doc:TAI.Examen.Y2023.S1#ref-q-77eb49942e9b31f0ef3360194067877220053e206bcb4e1ec7eded39bed91340) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-mail-2023-sii10">Puertos de correo TLS</h2>

✅ 2023 supuesto II P10 C. POP3 TLS implícito 995, submission SMTP TLS implícito 465, IMAP TLS implícito 993. 587 admite submission con STARTTLS; 25 se usa para transporte SMTP. Los demás tríos intercambian o alteran puertos. [RFC 8314](https://www.rfc-editor.org/rfc/rfc8314).

Contraste por servicio: [RFC 8314 §3.1–3.3](https://www.rfc-editor.org/rfc/rfc8314.html#section-3) asigna POP3S = TCP 995, IMAPS = TCP 993 y submissions = TCP 465, con TLS desde el inicio. A intercambia POP e IMAP; B altera 465 y 993; D altera 995 y 465. 495, 963 y 965 no son los puertos asignados a estos servicios de correo TLS (no se afirma que no existan otros servicios). Puerto por sí solo no garantiza cifrado ni validez del certificado. IV.3/IV.6. [Volver a la pregunta 10](doc:TAI.Examen.Y2023.S5#ref-q-4c8a91ab3977188b4f4fe87e993ec055502858be08e380618110de8b580ce114) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-kb-starttls">STARTTLS</h2>

2023 supuesto I P15 C · alternativa histórica sin acierto oficial. STARTTLS es una extensión/comando de protocolos como SMTP que permite negociar TLS durante una conexión ya establecida; no es un algoritmo de cifrado independiente ni el mecanismo habitual de HTTPS. [RFC 3207](https://www.rfc-editor.org/rfc/rfc3207.html). Distinguir de [puertos de correo TLS](doc:Fuentes.Mail.Protocols#ref-mail-2023-sii10), especialmente TLS implícito. Se conserva aquí como contexto de pregunta anulada, sin prioridad derivada de ella. [Volver a la pregunta 15](doc:TAI.Examen.Y2023.S3#ref-q-315fe3a169eaa528b708ee3345cf6a90d41acd31f01ffafdb6e1a33862d3eaf3) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
