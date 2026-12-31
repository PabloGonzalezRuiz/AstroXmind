---
navigation:
  id: Fuentes.NIST.CSRC.Glossary
  parent: Fuentes
  order: 43010
title: "NIST CSRC — Glosario"
slug: fuentes/tecnologia/nist-csrc-glossary
---

[Fuente original](https://csrc.nist.gov/glossary). Esqueleto parcial ampliable; síntesis didáctica. Contraste de examen pendiente.

<span id="ref-kb-dmz"></span>

## DMZ

Red perimetral que separa redes con distinto nivel de confianza; permite exponer servicios bajo políticas de filtrado sin acceso directo general a la red interna. [Entrada oficial](https://csrc.nist.gov/glossary/term/dmz).

<span id="ref-kb-waf"></span>

## WAF

Web Application Firewall. Control especializado en tráfico de aplicaciones web, distinto del filtrado general de red. [Entrada oficial](https://csrc.nist.gov/glossary/term/WAF) confirma la sigla; alcance técnico detallado pendiente de contrastar con las publicaciones NIST citadas allí.

## Ingeniería social

Manipulación de personas para obtener información o inducir acciones; phishing, vishing y smishing emplean canales distintos. Verificar solicitudes por un canal independiente.

<span id="ref-kb-honeypot"></span>

## Honeypot

Recurso señuelo monitorizado para detectar y estudiar actividad hostil; debe aislarse y no sustituye controles preventivos.

## Tipos de ataques de red

DoS afecta disponibilidad; interceptación afecta confidencialidad; suplantación afecta autenticidad; modificación afecta integridad. Las categorías pueden solaparse.

<span id="ref-kb-pharming"></span>

## Pharming

Redirección fraudulenta hacia un sitio falso, por ejemplo mediante manipulación de resolución DNS. A diferencia del phishing, no exige necesariamente que la víctima pulse un enlace engañoso.

<h2 id="ref-kb-network-attack-types-examen">Contraste de estudio y exámenes</h2>

### Reconocimiento y distinción entre técnicas

- **Escaneo de puertos:** comprobar qué puertos/servicios están accesibles para identificar la superficie de exposición. Es una técnica de reconocimiento que también puede utilizarse de forma autorizada en auditorías.
- **Sniffing:** observación o captura del tráfico que circula por una red.
- **Spoofing:** suplantación o falsificación de una identidad o dirección de origen; no es la captura de tráfico.
- **DDoS:** denegación de servicio distribuida, con múltiples orígenes para afectar la disponibilidad del objetivo; no se define como un único origen contra múltiples objetivos.

[NIST CSRC: port scan](https://csrc.nist.gov/glossary/term/port_scan) · [NIST CSRC: distributed denial of service](https://csrc.nist.gov/glossary/term/distributed_denial_of_service) · [RFC 4949, glosario de seguridad](https://www.rfc-editor.org/rfc/rfc4949.html).

<h2 id="ref-kb-social-engineering-contraste">Vishing y acceso físico indebido</h2>

Vishing: suplantación e ingeniería social mediante llamada de voz; smishing usa mensajes de texto y phishing otros canales electrónicos. Tailgating/piggybacking: acceso físico no autorizado siguiendo a un individuo habilitado al cruzar el control de acceso; los términos se utilizan a menudo como sinónimos, aunque algunas taxonomías diferencian entre consentimiento y ausencia de consentimiento. En el supuesto II de 2024 la CPS acepta ambos.

Fuentes: [Referencia 1](https://www.cisa.gov/sites/default/files/2024-08/ISC-Managing-Risk-of-Adverse-Involuntary-Employee-Separations_508__2024-05-30.pdf).

<h2 id="ref-waf-2023-sii19">Cortafuegos de aplicaciones web</h2>

✅ 2023 supuesto II P19 B. WAF filtra y monitoriza tráfico HTTP de aplicaciones web. WAT, VFN y WFL7 no son denominaciones equivalentes normalizadas; un WAF opera en capa de aplicación.

[OWASP](https://community.owasp.org/Web_Application_Firewall) define Web Application Firewall para aplicaciones HTTP: inspección y reglas sobre peticiones/respuestas (p. ej. patrones de inyección SQL/XSS). Complementa cortafuegos de red/servidor, no sustituye código seguro. Con HTTPS necesita acceso autorizado al tráfico descifrado para inspección de aplicación. A es un rótulo genérico de administración web (existen herramientas, véase [Microsoft](https://learn.microsoft.com/en-us/iis/web-hosting/frequently-asked-questions-faq/tools-and-utilities-questions)), no denominación WAF; C no es denominación acreditada para esa función; D describe capa 7, que sí es propia de WAF, pero el acrónimo no es el término usual. [NIST aplicación](https://csrc.nist.gov/glossary/term/application_firewall). IV.12. [Volver a la pregunta 19](doc:TAI.Examen.Y2023.S5#ref-q-779a95479384afbd1cc1229a3ec9ca268290a4aa6da246a1eccd50cdc44a3a10) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
