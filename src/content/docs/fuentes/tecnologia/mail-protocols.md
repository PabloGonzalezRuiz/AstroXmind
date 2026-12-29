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

✅ 2023 P66 C (negativa). Outlook es un cliente de correo, no un protocolo. SMTP permite transferir mensajes; IMAP permite gestionar buzones remotos; POP3 permite recuperar mensajes. [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321) · [RFC 9051](https://www.rfc-editor.org/rfc/rfc9051) · [RFC 1939](https://www.rfc-editor.org/rfc/rfc1939).

<h2 id="ref-mail-2023-sii10">Puertos de correo TLS</h2>

✅ 2023 supuesto II P10 C. POP3 TLS implícito 995, submission SMTP TLS implícito 465, IMAP TLS implícito 993. 587 admite submission con STARTTLS; 25 se usa para transporte SMTP. Los demás tríos intercambian o alteran puertos. [RFC 8314](https://www.rfc-editor.org/rfc/rfc8314).
