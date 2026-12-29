---
navigation:
  id: TAI.Examen.Y2023.S4
  parent: TAI.Examen.Y2023
  order: 30
title: "2023 · Reservas del supuesto I"
slug: tai/convocatorias/2023/supuesto-i-reservas
---

[Examen](doc:TAI.Examen.Y2023) · [Convocatoria](doc:TAI.Convocatoria.Y2023) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

CPS: copia definitiva conservada en espejo (antiguo enlace INAP inaccesible). [Plantilla definitiva](https://temariotai.com/examenes/2022_RESPUESTAS.pdf).

**Estado de revisión:** destino candidato ≠ conocimiento certificado. La ausencia de enlace no prueba ausencia de contenido. Las anuladas se conservan como historia, sin respuesta correcta oficial.

## Contexto original del supuesto

**Modelo Único.** Texto extraído del banco; comprobar figuras o código con el PDF original.

<p>Se va a desarrollar un sistema que permitirá a una persona (interesado) otorgar permiso a otra (representante) para que actúe en su<br />
nombre ante la Administración en un determinado trámite. El sistema contará con los siguientes módulos:<br />
•<br />
Un frontal web (Punto de Acceso General) que recoge todos los trámites de la Administración y donde el interesado puede<br />
otorgar la representación.<br />
•<br />
Un proceso que tramita las peticiones de representación, envía notificaciones PUSH a los representantes y recaba los<br />
consentimientos producidos.<br />
•<br />
Un módulo de gestión para el personal funcionario de atención al público.<br />
Cuando el interesado pulse el botón Otorgar representación en un trámite, el sistema generará un enlace único con caducidad, que<br />
será enviado por notificación PUSH al representante.<br />
En el momento en que el representante acceda al enlace tendrá disponible la acción Obtener PIN y deberá usar la aplicación móvil<br />
Cl@ve PIN para obtener un PIN válido.<br />
El funcionario, en el módulo de gestión, podrá comparar el PIN generado para la operación con el que le ofrece el representante,<br />
permitiendo el trámite si estos coinciden.<br />
Un interesado podrá solicitar representación para tantos trámites como considere y cada trámite podrá ser solicitado por un número<br />
cualquiera de interesados, pero una representación solo es válida para un trámite a la vez. Asimismo, cada representante podrá obtener<br />
permisos en cualquier número de trámites.</p>

## Índice de preguntas

- [Único 1](doc:TAI.Examen.Y2023.S4#ref-q-9c38f1bc3d9f84251aa111cc1ce77868f85579e3667bd512ed4e857ae47388fc)
- [Único 2](doc:TAI.Examen.Y2023.S4#ref-q-98a9a6c4a146fb927b7e55011334d45602eba7aece79b53b5bb710b6bce14937)
- [Único 3](doc:TAI.Examen.Y2023.S4#ref-q-85143a511d2f208df25f55dbf4c414a52757278d8a671de3af064b3f38453e92)
- [Único 4](doc:TAI.Examen.Y2023.S4#ref-q-3aba4ed874745457be456da3ebc45e026e6a5f5d5e51898e3e0eaa2f93606115)
- [Único 5](doc:TAI.Examen.Y2023.S4#ref-q-0dd70a7b3009d98bd74a1ec70bbeec05cf71a9bc77ced109945d3ceb296853be)

## Lote 1 · grupos 1–5

<h3 id="ref-q-9c38f1bc3d9f84251aa111cc1ce77868f85579e3667bd512ed4e857ae47388fc">Modelo Único · Pregunta 1 · Anulada por CPS</h3>

<p>En JSON, ¿qué valor mostraría la consola si ejecutamos este código: console.log(4 * 3 ** 2)?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2023/2023Libre1.pdf</code>, página 10. UID: <code>q-9c38f1bc3d9f84251aa111cc1ce77868f85579e3667bd512ed4e857ae47388fc</code>. ID original: <code>Libre-2023-2023Libre1:supuesto i:1:1</code>.

**Histórica · anulada.** No se atribuye acierto oficial.

<p><strong>A) Alternativa histórica.</strong> 36</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.Programming.Languages#ref-kb-js-operators). Contexto sin acierto CPS: como JavaScript, 4 * (3 ** 2) produce 36; el enunciado dice JSON, formato de datos que no ejecuta console.log ni operadores.

<p><strong>B) Alternativa histórica.</strong> -1</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.Programming.Languages#ref-kb-js-operators). Contexto sin acierto CPS: -1 no resulta de las operaciones JavaScript dadas. JSON no es un lenguaje de ejecución.

<p><strong>C) Alternativa histórica.</strong> 24</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.Programming.Languages#ref-kb-js-operators). Contexto sin acierto CPS: 24 se obtendría al interpretar erróneamente la potencia como una multiplicación por 2; 3 ** 2 es 9.

<p><strong>D) Alternativa histórica.</strong> Null</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.Programming.Languages#ref-kb-js-operators). Contexto sin acierto CPS: la expresión no produce null. Null con mayúscula no es el literal JSON null; además JSON no evalúa expresiones.

[Volver al examen](doc:TAI.Examen.Y2023) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-98a9a6c4a146fb927b7e55011334d45602eba7aece79b53b5bb710b6bce14937">Modelo Único · Pregunta 2 · Definitiva CPS: B</h3>

<p>¿Qué característica o atributo de seguridad de las cookies, permite que el navegador solo envíe la cookie al servidor si<br />
ésta se originó en el mismo sitio web al que estamos intentando contactar?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2023/2023Libre1.pdf</code>, página 10. UID: <code>q-98a9a6c4a146fb927b7e55011334d45602eba7aece79b53b5bb710b6bce14937</code>. ID original: <code>Libre-2023-2023Libre1:supuesto i:1:2</code>.

<p><strong>A) Distractor.</strong> Domain</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.RFC9110#ref-kb-cookie-domain). Domain delimita los hosts de destino autorizados (dominio y subdominios si procede), no el contexto de la petición entre sitios. Si se omite, la cookie se limita al host de origen.

<p><strong>B) ✅ Respuesta oficial.</strong> SameSite</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.RFC9110#ref-cookie-2023-sir2). SameSite regula el contexto same-site/cross-site; solo Strict cumple la exclusión general descrita en la pregunta. Lax permite ciertas navegaciones superiores seguras y None permite cross-site con Secure, sujeto a políticas del navegador.

<p><strong>C) Distractor.</strong> Secure</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.RFC9110#ref-kb-cookie-secure). Secure limita el envío a canales seguros como HTTPS; no exige mismo sitio.

<p><strong>D) Distractor.</strong> HttpOnly</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.RFC9110#ref-kb-cookie-httponly). HttpOnly impide acceso a la cookie mediante APIs no HTTP como document.cookie; el navegador puede seguir enviándola en peticiones HTTP(S). No es control de mismo sitio.

[Volver al examen](doc:TAI.Examen.Y2023) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-85143a511d2f208df25f55dbf4c414a52757278d8a671de3af064b3f38453e92">Modelo Único · Pregunta 3 · Definitiva CPS: A</h3>

<p>En PHP, señale qué variable de entorno se puede usar para almacenar datos del inicio de sesión de un usuario:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2023/2023Libre1.pdf</code>, página 10. UID: <code>q-85143a511d2f208df25f55dbf4c414a52757278d8a671de3af064b3f38453e92</code>. ID original: <code>Libre-2023-2023Libre1:supuesto i:1:3</code>.

<p><strong>A) ✅ Respuesta oficial.</strong> $_SESSION</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.Programming.Languages#ref-php-2023-sir3). $_SESSION: array asociativo superglobal de sesión, accesible desde cualquier ámbito; session_start() inicia o reanuda sesión. No es una variable de entorno; $_ENV sí corresponde a entorno.

<p><strong>B) Distractor.</strong> $SESSION</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.Programming.Languages#ref-php-2023-sir3). $SESSION: variable de usuario si se declara; no superglobal predefinida de sesión.

<p><strong>C) Distractor.</strong> $_GLOBAL</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.Programming.Languages#ref-php-2023-sir3). $_GLOBAL: denominación alterada, no superglobal estándar; $GLOBALS existe y referencia variables en ámbito global, no sesión.

<p><strong>D) Distractor.</strong> $GLOBAL</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.Programming.Languages#ref-php-2023-sir3). $GLOBAL: denominación alterada, no superglobal estándar; distinguir $GLOBALS (plural) de $_SESSION.

[Volver al examen](doc:TAI.Examen.Y2023) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-3aba4ed874745457be456da3ebc45e026e6a5f5d5e51898e3e0eaa2f93606115">Modelo Único · Pregunta 4 · Definitiva CPS: C</h3>

<p>¿Qué conjunto de herramientas de presentación y comportamiento ofrece componentes para trabajar en la parte dinámica<br />
del frontal web HTML?</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2023/2023Libre1.pdf</code>, página 10. UID: <code>q-3aba4ed874745457be456da3ebc45e026e6a5f5d5e51898e3e0eaa2f93606115</code>. ID original: <code>Libre-2023-2023Libre1:supuesto i:1:4</code>.

<p><strong>A) Distractor.</strong> NumPy</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.Programming.Languages#ref-kb-numpy). NumPy: biblioteca Python de cálculo científico con ndarray multidimensional y operaciones vectorizadas; no toolkit frontend HTML.

<p><strong>B) Distractor.</strong> ActiveMQ</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.Desarrollo.Herramientas#ref-kb-activemq). Apache ActiveMQ: broker de mensajería multiprotocolo, con JMS y otras interfaces; no componentes de presentación web.

<p><strong>C) ✅ Respuesta oficial.</strong> Bootstrap</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.Desarrollo.Herramientas#ref-bootstrap-2023-sir4). Bootstrap es toolkit frontend CSS/JavaScript con rejilla responsive, clases de estilo y componentes interactivos como modales/desplegables.

<p><strong>D) Distractor.</strong> TensorFlow</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.Programming.Languages#ref-kb-python-tensorflow). TensorFlow: biblioteca de cálculo tensorial y ML (incluye APIs Keras); no conjunto de componentes HTML. Reutiliza la unidad histórica compartida con 2026 y prospectiva.

[Volver al examen](doc:TAI.Examen.Y2023) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-q-0dd70a7b3009d98bd74a1ec70bbeec05cf71a9bc77ced109945d3ceb296853be">Modelo Único · Pregunta 5 · Definitiva CPS: A</h3>

<p>¿Qué método estático usaría para convertir una cadena JSON en un valor u objeto javascript?:</p>

Procedencia: <code>00_ExamenesOficialesTAI/Libre/2023/2023Libre1.pdf</code>, página 10. UID: <code>q-0dd70a7b3009d98bd74a1ec70bbeec05cf71a9bc77ced109945d3ceb296853be</code>. ID original: <code>Libre-2023-2023Libre1:supuesto i:1:5</code>.

<p><strong>A) ✅ Respuesta oficial.</strong> JSON.parse()</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.RFC8259#ref-json-2023-sir5). JSON.parse(texto) interpreta texto JSON válido y devuelve un valor JavaScript; objeto, array, número, cadena, booleano o null; entrada incorrecta produce SyntaxError.

<p><strong>B) Distractor.</strong> JSON.stringify()</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.RFC8259#ref-kb-json-stringify). JSON.stringify(valor) serializa un valor hacia texto JSON (cuando representable), operación inversa conceptual, no analizador.

<p><strong>C) Distractor.</strong> let obj = JSON</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.RFC8259#ref-json-2023-sir5). let obj = JSON asigna al objeto JSON incorporado, no convierte un texto.

<p><strong>D) Distractor.</strong> let obj = New JSON</p>

Contraste de fuente primaria y plantilla definitiva CPS: [Consultar fuente exacta](doc:Fuentes.RFC8259#ref-json-2023-sir5). New no es palabra reservada new de JavaScript y la expresión es sintácticamente inválida; incluso new JSON() falla porque JSON no es constructor.

[Volver al examen](doc:TAI.Examen.Y2023) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


