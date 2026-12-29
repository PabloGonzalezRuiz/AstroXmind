---
navigation:
  id: Fuentes.Desarrollo.Herramientas
  parent: Fuentes
  order: 45360
title: "Herramientas de control de versiones y pruebas — documentación de los proyectos"
slug: fuentes/tecnologia/control-versiones-pruebas
---

[Fuente de referencia](https://git-scm.com/about). Esqueleto documental parcial de laboratorio: recuperación de contenido de ACCEPT-01; no es transcripción literal ni certificación semántica. Los localizadores externos y la vigencia se revisan antes de aprobar el recorrido.

<h2 id="ref-kb-version-control-tools">Control de versiones y herramientas de pruebas</h2>

- Git y Mercurial
  - distribuidos
- Subversion
  - centralizado
- GitHub/GitLab
  - alojamiento y colaboración con Git.
- JMeter
  - pruebas de carga
- Selenium
  - automatización de navegador
- Cucumber
  - pruebas de comportamiento. No son sistemas de control de versiones.

[Referencia 1](https://git-scm.com/about) · Conocimiento histórico; relación con exámenes candidata.

<h2 id="ref-microprofile-2023-si12">MicroProfile y Jakarta EE</h2>

✅ 2023 supuesto I P12 C. **Eclipse MicroProfile** agrupa especificaciones abiertas para microservicios Java. MicroProfile 6.0 adoptó Jakarta EE 10 Core Profile como base en enero de 2023, añadiendo por ejemplo Config (configuración), Rest Client, OpenAPI (contrato de API), Fault Tolerance (resiliencia), Health (estado) y JWT Authentication. La pregunta apunta a ese conjunto y no a una especificación aislada de Jakarta. [MicroProfile 6.0](https://microprofile.io/releases/6-0/) · [anuncio 2023](https://microprofile.io/2023/01/10/microprofile-6-0-release/). No confundir la versión histórica con una aseveración de versión última. III.5/III.6. [Volver a la pregunta 12](doc:TAI.Examen.Y2023.S3#ref-q-3e42b0adaa5fdc725a4c67b3bef0e8c5a2685d4106d06c41d65372c27441deb1) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-jakarta-authentication">Jakarta Authentication</h3>

⚠ 2023 supuesto I P12 A. SPI de bajo nivel para mecanismos de autenticación que obtienen y validan credenciales y entregan identidad autenticada al contenedor. [Especificación oficial](https://jakarta.ee/specifications/authentication/). No es MicroProfile ni equivale a todo el tratamiento de seguridad de una aplicación. [Volver a la pregunta 12](doc:TAI.Examen.Y2023.S3#ref-q-3e42b0adaa5fdc725a4c67b3bef0e8c5a2685d4106d06c41d65372c27441deb1) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-jakarta-batch">Jakarta Batch</h3>

⚠ 2023 supuesto I P12 B. API Java de procesamiento por lotes y JSL, lenguaje XML para especificar trabajos/steps reutilizables y parametrizar ejecuciones. [Especificación oficial](https://jakarta.ee/specifications/batch/). [Volver a la pregunta 12](doc:TAI.Examen.Y2023.S3#ref-q-3e42b0adaa5fdc725a4c67b3bef0e8c5a2685d4106d06c41d65372c27441deb1) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-jakarta-connectors">Jakarta Connectors</h3>

⚠ 2023 supuesto I P12 D. Arquitectura de integración de componentes Jakarta EE con sistemas de información empresariales (EIS) mediante adaptadores de recursos. [Especificación oficial](https://jakarta.ee/specifications/connectors/). [Volver a la pregunta 12](doc:TAI.Examen.Y2023.S3#ref-q-3e42b0adaa5fdc725a4c67b3bef0e8c5a2685d4106d06c41d65372c27441deb1) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-selenium-2023-si13">Selenium WebDriver</h2>

✅ 2023 supuesto I P13 B. Selenium WebDriver automatiza interacciones en un navegador real local o remoto: navegación, localización de elementos, clicks, entrada de datos y comprobación de resultados. La recomendación [W3C WebDriver 2018](https://www.w3.org/TR/2018/REC-webdriver1-20180605/) define la interfaz de control de navegadores; [Selenium](https://www.selenium.dev/documentation/webdriver/) documenta su uso. Puede automatizar pruebas funcionales y de regresión.

| Alternativa | Contraste |
| --- | --- |
| A · Audio a partir de texto | Síntesis de voz (p. ej., [SpeechSynthesis](https://webaudio.github.io/web-speech-api/)); no es la función de WebDriver. Reutiliza [accesibilidad WCAG](doc:Fuentes.W3C.WCAG#ref-kb-wcag). |
| B · Pruebas en navegador | Automatización de interacciones y verificación de resultados. |
| C · Minimizar carga | Optimizar código, recursos y rendimiento requiere herramientas adecuadas. [Selenium desaconseja pruebas de rendimiento](https://www.selenium.dev/documentation/test_practices/discouraged/performance_testing/); [JMeter](doc:Fuentes.Desarrollo.Herramientas#ref-theory-2023-p60) mide carga, no optimiza por sí solo. |
| D · Diseño adaptable | CSS, layouts y [media queries](https://web.dev/articles/responsive-web-design-basics?hl=es); [Bootstrap](doc:Fuentes.Desarrollo.Herramientas#ref-bootstrap-2023-sir4) es un toolkit de interfaz. WebDriver puede verificar el resultado, no producir el diseño. |

III.7/III.8/III.9. [Volver a la pregunta 13](doc:TAI.Examen.Y2023.S3#ref-q-40110333845603024b7d47fc1ed2a2c5dcb5549f583b8e0f814043d2253dab3c) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-sonarqube-2023-si14">SonarQube</h2>

✅ 2023 supuesto I P14 A. SonarQube realiza análisis automatizado de código para identificar problemas de calidad y seguridad sin necesidad de ejecutar el programa analizado (análisis estático). Ofrece reglas para mantenibilidad, fiabilidad y seguridad; se integra con CI y permite definir quality gates sobre resultados. Reutiliza la definición de [SAST](doc:Fuentes.Desarrollo.Herramientas#ref-kb-sast), sin confundir toda la calidad de código con seguridad exclusivamente ni afirmar que detecte todos los defectos. [Documentación oficial actual](https://docs.sonarsource.com/sonarqube-server/) · [Documentación histórica 9.9](https://docs.sonarsource.com/sonarqube-server/9.9).

B (SonarCode), C (SonarCuality) y D (SonarSrc) no son denominaciones acreditadas de ese producto en el [historial oficial de nombres Sonar](https://www.sonarsource.com/company/history/). Los nombres históricamente reales incluyen SonarQube, SonarCloud y SonarLint (los dos últimos renombrados en 2024). No se declara inexistencia universal de nombres similares. III.9. [Volver a la pregunta 14](doc:TAI.Examen.Y2023.S3#ref-q-ddaed360851565e900f7c49c3765177f0f9e973b045feac7090fe59ba303e327) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-material-2023-si18">Material Design</h2>

✅ 2023 supuesto I P18 C. Material Design es un sistema de diseño abierto creado por Google, presentado en 2014: decisiones visuales y de interacción reutilizables (color, tipografía, formas), pautas, patrones y componentes respaldados por código (p. ej. botones, tarjetas, navegación, campos de texto). [Google I/O 2014](https://blog.google/products-and-platforms/platforms/android/google-io-2014-keynote/) · [Google: componentes Material](https://developer.android.com/design/ui/mobile/guides/components/material-overview?authuser=0).

No equivale a [WCAG 2.1](doc:Fuentes.W3C.WCAG#ref-kb-wcag-contraste) (criterios de accesibilidad), [WAI-ARIA](doc:Fuentes.W3C.WCAG#ref-kb-wai-aria) (semántica accesible) ni [diseño inclusivo](doc:Fuentes.W3C.WCAG#ref-kb-inclusive-design) (enfoque transversal); son complementarios. Aplicar un sistema de diseño no acredita automáticamente accesibilidad. III.7/III.8. [Volver a la pregunta 18](doc:TAI.Examen.Y2023.S3#ref-q-c5809c0ed5700bf4a738408a36bfc145c4173a3d6a6005ab3ca6b7e5756e708a) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-csrf-2023-si19">CSRF</h2>

✅ 2023 supuesto I P19 A. Cross-Site Request Forgery (CSRF), falsificación de peticiones entre sitios: una aplicación recibe una acción no deseada mediante el navegador de un usuario autenticado, que puede incluir automáticamente credenciales de sesión (cookies). No implica necesariamente robo de credenciales; aprovecha la confianza de la aplicación en ellas.

- Diferenciar de XSS: ejecución de script no confiable en un contexto web, capaz también de comprometer defensas CSRF.
- Prevención: usar protección del framework y validar tokens anti-CSRF adecuados en operaciones que cambian estado; comprobar origen y configurar cookies SameSite como medidas complementarias según arquitectura. Evitar operaciones con efectos mediante GET.
- B y C alteran Request por Repeat o Reduction; D altera Site por Send. No son expansiones acreditadas del acrónimo.

[OWASP definición](https://community.owasp.org/attacks/csrf) · [guía de prevención](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html). III.8/III.9, IV.12. [Volver a la pregunta 19](doc:TAI.Examen.Y2023.S3#ref-q-6330c41ecf18de389f405389ecedd98fae97040ae5d5d42af3a4ebb5c161bdfa) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-jenkins-2023-si20">Jenkins y pipelines</h2>

✅ 2023 supuesto I P20 A. Jenkins es herramienta de automatización CI/CD. Un pipeline expresa etapas (build, test, deploy); suele declararse como código en un fichero Jenkinsfile versionado. Jenkins coordina herramientas, p. ej. compilación con Maven o Gradle, pruebas y entrega/despliegue según condiciones. No sustituye a todos los compiladores ni a un sistema de control de versiones. [Jenkins Pipeline](https://www.jenkins.io/doc/pipeline/tour/hello-world/) · [Jenkinsfile](https://www.jenkins.io/doc/book/pipeline/jenkinsfile/).

Distinguir [RabbitMQ](doc:Fuentes.Desarrollo.Herramientas#ref-kb-rabbitmq) y [Kafka](doc:Fuentes.Desarrollo.Herramientas#ref-kb-apache-kafka) (mensajería y eventos) de [Subversion](doc:Fuentes.Desarrollo.Herramientas#ref-subversion) (versionado). III.9. [Volver a la pregunta 20](doc:TAI.Examen.Y2023.S3#ref-q-0c67b35721ed433321d2d270d5f8ab9ba804854c4fae5b94621755b8b0e7b37b) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

⚠ 2023 supuesto II P4 C. Jenkins automatiza pipelines; no es plataforma de monitorización de infraestructura como Checkmk, aunque pueda integrarse con ella. [Volver a la pregunta 4](doc:TAI.Examen.Y2023.S5#ref-q-3157e080bb305ac14bf305ca2ad311762eb159ac407463c8e6e7cb9bed33f986) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-bootstrap-2023-sir4">Bootstrap y herramientas</h2>

✅ 2023 supuesto I reserva 4 C. Bootstrap ofrece estilos CSS y componentes interactivos JavaScript para interfaces web. NumPy es cálculo numérico Python; ActiveMQ es mensajería; TensorFlow es aprendizaje automático. [Bootstrap](https://getbootstrap.com/docs/5.3/getting-started/introduction/).

⚠ 2023 P55 B. La documentación oficial lo identifica como toolkit frontend, con CSS y componentes JavaScript, no exclusivamente framework JavaScript. [Volver a la pregunta 55](doc:TAI.Examen.Y2023.S1#ref-q-c02e0929057bb5e1b50c4fc5edbc5246585041e521c4355c31a0b4bcd3ee4645) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

✅ 2023 supuesto I reserva 4 C. Bootstrap proporciona rejilla responsive y clases CSS, además de componentes interactivos JavaScript como dropdowns y modales. Es toolkit frontend, no toda la lógica de una aplicación. Distinguir [NumPy](doc:Fuentes.Programming.Languages#ref-kb-numpy), [ActiveMQ](doc:Fuentes.Desarrollo.Herramientas#ref-kb-activemq) y [TensorFlow](doc:Fuentes.Programming.Languages#ref-kb-python-tensorflow). [Documentación 5.3](https://getbootstrap.com/docs/5.3/getting-started/introduction/). III.7/III.8. [Volver a la pregunta 4](doc:TAI.Examen.Y2023.S4#ref-q-3aba4ed874745457be456da3ebc45e026e6a5f5d5e51898e3e0eaa2f93606115) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-theory-2023-p60">Control de versiones frente a pruebas</h2>

✅ 2023 P60 A (negativa). Apache JMeter es una aplicación Java de código abierto para someter aplicaciones o servicios a carga y medir su rendimiento, con comprobación del comportamiento funcional. No conserva el historial de versiones como función propia de un VCS. [Apache JMeter](https://jmeter.apache.org/). Reutiliza el [contraste de herramientas](doc:Fuentes.Desarrollo.Herramientas#ref-kb-version-control-tools). III.9. [Volver a la pregunta 60](doc:TAI.Examen.Y2023.S1#ref-q-69f708e04fd28c0d8d3bc3ceb4c4dce14174e1bb1e2632666e554b7bed5958a3) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-subversion">Apache Subversion (SVN)</h3>

⚠ P60 B. Sistema de control de versiones centralizado: repositorio central contiene revisiones; las copias de trabajo se actualizan desde él y los commits se registran normalmente en el servidor. [Proyecto Apache Subversion](https://subversion.apache.org/). [Volver a la pregunta 60](doc:TAI.Examen.Y2023.S1#ref-q-69f708e04fd28c0d8d3bc3ceb4c4dce14174e1bb1e2632666e554b7bed5958a3) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

⚠ 2023 supuesto I P20 D. SVN versiona código; Jenkins puede obtener código desde un repositorio, pero SVN no orquesta por sí solo construcción, pruebas y despliegue. [Volver a la pregunta 20](doc:TAI.Examen.Y2023.S3#ref-q-0c67b35721ed433321d2d270d5f8ab9ba804854c4fae5b94621755b8b0e7b37b) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h3 id="ref-mercurial">Mercurial (hg)</h3>

⚠ P60 C. Control de versiones distribuido: el repositorio local conserva historial y permite registrar cambios y trabajar con ramas sin conexión; los cambios se intercambian entre repositorios. [Mercurial: About](https://www.mercurial-scm.org/about). [Volver a la pregunta 60](doc:TAI.Examen.Y2023.S1#ref-q-69f708e04fd28c0d8d3bc3ceb4c4dce14174e1bb1e2632666e554b7bed5958a3) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-git-version-control">Git</h3>

⚠ P60 D. Control de versiones distribuido: historial local, commits, comparación y fusión de cambios, intercambio mediante repositorios remotos. Git no es el servicio GitHub, que aloja repositorios y ofrece colaboración. [Pro Git: About Version Control](https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control). [Volver a la pregunta 60](doc:TAI.Examen.Y2023.S1#ref-q-69f708e04fd28c0d8d3bc3ceb4c4dce14174e1bb1e2632666e554b7bed5958a3) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-theory-2023-p51">Estándares de servicios web</h2>

✅ 2023 P51 C. WS-SecureConversation (OASIS 1.4) permite establecer y compartir contextos de seguridad y obtener claves asociadas. Un token de contexto de seguridad identifica el contexto; las claves derivadas permiten proteger varios mensajes con base en el contexto compartido. Se apoya en mecanismos WS-Security/WS-Trust, no se confunde con direccionamiento, federación ni políticas. [OASIS Standard, §§1–2 y claves derivadas](https://docs.oasis-open.org/ws-sx/ws-secureconversation/v1.4/os/ws-secureconversation-1.4-spec-os.html). Programa III.6. [Volver a la pregunta 51](doc:TAI.Examen.Y2023.S1#ref-q-5b61a3125f13a2aa2a5fec8561ab2f56a4678283c0f58790af4449bad9a4870f) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-ws-addressing">WS-Addressing</h3>

⚠ P51 A. Referencias a extremos (endpoint references) y propiedades de direccionamiento de mensajes independientes del transporte, como destinatario y acción. [W3C WS-Addressing Core](https://www.w3.org/TR/2006/REC-ws-addr-core-20060509/). [Volver a la pregunta 51](doc:TAI.Examen.Y2023.S1#ref-q-5b61a3125f13a2aa2a5fec8561ab2f56a4678283c0f58790af4449bad9a4870f) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-ws-federation">WS-Federation</h3>

⚠ P51 B. Federación entre dominios de seguridad: permite compartir y gestionar declaraciones de identidad, autenticación y autorización entre dominios. [OASIS WS-Federation 1.2](https://docs.oasis-open.org/wsfed/federation/v1.2/os/ws-federation-1.2-spec-os.html). [Volver a la pregunta 51](doc:TAI.Examen.Y2023.S1#ref-q-5b61a3125f13a2aa2a5fec8561ab2f56a4678283c0f58790af4449bad9a4870f) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-ws-policy">WS-Policy</h3>

⚠ P51 D. Marco para expresar capacidades, requisitos y características de un servicio mediante aserciones y alternativas de política. Puede expresar requisitos de seguridad, pero no establece por sí mismo contextos ni deriva claves. [W3C WS-Policy 1.5](https://www.w3.org/TR/ws-policy/). [Volver a la pregunta 51](doc:TAI.Examen.Y2023.S1#ref-q-5b61a3125f13a2aa2a5fec8561ab2f56a4678283c0f58790af4449bad9a4870f) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-theory-2023-p52">Descubrimiento e interoperabilidad</h2>

✅ 2023 P52 A. WSIL (Web Services Inspection Language) describe mediante XML referencias a descripciones de servicios disponibles en un proveedor. Permite inspección distribuida, a diferencia del registro UDDI; puede enlazar descripciones WSDL y entradas UDDI. Se complementan. A debe entenderse como **alternativa al mecanismo de registro/descubrimiento UDDI**, pues WSIL es también descubrimiento. [Borrador original IBM–Microsoft](https://download.boulder.ibm.com/ibmdl/pub/software/dw/specs/ws-wsilspec/ws-wsilspec.pdf#page=1) · [IBM Redbook](https://www.redbooks.ibm.com/redbooks/pdfs/sg246461.pdf#page=183) · [Eclipse: comparación](https://help.eclipse.org/latest/topic/org.eclipse.jst.ws.doc.user/concepts/cwsilud.html). III.6. [Volver a la pregunta 52](doc:TAI.Examen.Y2023.S1#ref-q-dbe9d7d11c42452a004697231c21b9007c2c5349711f36049d1f8c715a9050fb) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-jsr109-web-services">JSR 109 — servicios web empresariales Java</h3>

⚠ P52 B. Especificación para el modelo de programación y ejecución de servicios web en contenedores Java EE, incluidos despliegue y localización. El enunciado coincide estrechamente con la descripción de Eclipse; JSR 109 se apoya en APIs Java de servicios web (inicialmente JAX-RPC), no es sinónimo de JAX-WS ni de WSIL. Se conserva kb-jaxws como clave histórica de la alternativa, con destino exacto corregido. [JCP JSR 109 §2.1](https://jcp.org/en/jsr/proposalDetails?id=109) · [Eclipse JSR 109](https://help.eclipse.org/latest/topic/org.eclipse.jst.ws.doc.user/concepts/cjsr109.html). [Volver a la pregunta 52](doc:TAI.Examen.Y2023.S1#ref-q-dbe9d7d11c42452a004697231c21b9007c2c5349711f36049d1f8c715a9050fb) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-uddi">UDDI — directorio de servicios</h3>

⚠ P52 C. Universal Description, Discovery, and Integration: registro para publicar y localizar información sobre proveedores y servicios, con interfaces de publicación y consulta. Tanto WSIL como UDDI permiten descubrimiento, pero UDDI se basa en registros; no generalizar que WSIL no permite encontrar información. [UDDI v3.0.2, borrador TC](https://www.oasis-open.org/committees/uddi-spec/doc/spec/v3/uddi-v3.0.2-20041019.htm) · [Eclipse comparación](https://help.eclipse.org/latest/topic/org.eclipse.jst.ws.doc.user/concepts/cwsilud.html). [Volver a la pregunta 52](doc:TAI.Examen.Y2023.S1#ref-q-dbe9d7d11c42452a004697231c21b9007c2c5349711f36049d1f8c715a9050fb) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-wsi">WS-I — interoperabilidad de servicios web (histórico)</h3>

⚠ P52 D. Web Services Interoperability fue una organización dedicada a promover interoperabilidad mediante perfiles de especificaciones y herramientas de verificación. OASIS anunció el cese de sus operaciones al terminar 2017. Conocimiento histórico del examen y de los perfiles, no presentar a WS-I como organización activa ni recomendar una tecnología por su sola antigüedad. [Anuncio oficial OASIS](https://www.oasis-open.org/2017/12/21/oasis-announces-successful-completion-of-web-services-interoperability-ws-i-member-section/). [Volver a la pregunta 52](doc:TAI.Examen.Y2023.S1#ref-q-dbe9d7d11c42452a004697231c21b9007c2c5349711f36049d1f8c715a9050fb) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-theory-2023-p53">Motores de navegador</h2>

✅ 2023 P53 C. Gecko es el motor de representación del proyecto Mozilla utilizado por Firefox; interpreta contenido web y permite su presentación. Un motor no es el producto navegador completo. [Mozilla MDN](https://developer.mozilla.org/en-US/docs/Glossary/Gecko). III.6. [Volver a la pregunta 53](doc:TAI.Examen.Y2023.S1#ref-q-bfd76a79a17787b15e02cf30a3e30c7aa088b2274320a97743d7a5094392e23c) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-webkit">WebKit</h3>

⚠ P53 A. Motor abierto de contenido web, utilizado por aplicaciones y navegadores (como Safari). Es un motor real, pero no el de Mozilla. [Proyecto WebKit](https://webkit.org/project/). [Volver a la pregunta 53](doc:TAI.Examen.Y2023.S1#ref-q-bfd76a79a17787b15e02cf30a3e30c7aa088b2274320a97743d7a5094392e23c) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-firefox">Firefox</h3>

⚠ P53 B. Navegador de Mozilla que emplea Gecko; distingue el navegador de su motor de representación. [MDN Gecko](https://developer.mozilla.org/en-US/docs/Glossary/Gecko). [Volver a la pregunta 53](doc:TAI.Examen.Y2023.S1#ref-q-bfd76a79a17787b15e02cf30a3e30c7aa088b2274320a97743d7a5094392e23c) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-edge">Microsoft Edge</h3>

⚠ P53 D. Navegador de Microsoft. El Edge moderno de escritorio se lanzó basado en Chromium en 2020; Chromium emplea Blink como motor de representación. No generalizar a todas las plataformas móviles. [Microsoft anuncio 2020](https://blogs.windows.com/windowsexperience/2020/01/15/new-year-new-browser-the-new-microsoft-edge-is-out-of-preview-and-now-available-for-download/) · [Chromium Blink](https://www.chromium.org/blink/). [Volver a la pregunta 53](doc:TAI.Examen.Y2023.S1#ref-q-bfd76a79a17787b15e02cf30a3e30c7aa088b2274320a97743d7a5094392e23c) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-theory-2023-p54">XOP</h2>

✅ 2023 P54 C (plantilla CPS). XOP (XML-binary Optimized Packaging) permite empaquetar un Infoset XML separando contenido binario seleccionado de su representación base64: el XOP Document incluye referencias xop:Include a partes con los octetos. El XOP Package contiene el documento y partes separadas; puede serializarse como MIME Multipart/Related. No es por sí mismo compresión ni cifrado. «XOP Header» y «Optimized Document» no son términos definidos en §1.1; sí aparecen XOP Document y Optimized Content. No se crea conocimiento ficticio para B/D. [W3C XOP §§1.1, 3.1–3.2](https://www.w3.org/TR/xop10/). III.6. [Volver a la pregunta 54](doc:TAI.Examen.Y2023.S1#ref-q-994c84b41db246110b3771c0392de502046e282a0ad8f1fe0d78940aff7c427d) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-xop-reconstituted-infoset">Reconstituted XML Infoset</h3>

⚠ P54 A: término **real** definido expresamente en §1.1. El receptor reconstruye el Infoset original sustituyendo las referencias a partes por caracteres de la representación base64 canónica del binario según §3.2. Por tanto A también está relacionada con XOP; el enunciado no distingue ambas y la CPS solo registra C. No inferir anulación o motivo del tribunal. [W3C XOP §§1.1 y 3.2](https://www.w3.org/TR/xop10/). [Volver a la pregunta 54](doc:TAI.Examen.Y2023.S1#ref-q-994c84b41db246110b3771c0392de502046e282a0ad8f1fe0d78940aff7c427d) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-theory-2023-p56">Análisis de seguridad de aplicaciones</h2>

✅ 2023 P56 B (negativa). *Secure Software Development Life Cycle* (S-SDLC, SSDLC o Secure SDLC) incorpora actividades de seguridad en los requisitos, diseño, implementación y verificación del ciclo de desarrollo, y también en operación y mejora. No es una prueba específica. La expansión «Secure Software Development Liability Control» de B es alterada y no está acreditada como tipo de análisis en la fuente; no se crea un concepto ficticio ni se afirma inexistencia universal. [OWASP Developer Guide: Secure development](https://devguide.owasp.org/en/02-foundations/02-secure-development/). III.8–9. [Volver a la pregunta 56](doc:TAI.Examen.Y2023.S1#ref-q-a77ef728f7a1991d18afcbcc8aca82ef904acff8a55f28e8dd29f9378c1a7bdd) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-sast">SAST — análisis estático de seguridad</h3>

⚠ P56 A. Examina código fuente o representaciones compiladas sin ejecutar la aplicación; identifica hallazgos de seguridad mediante reglas y modelos (p. ej., flujo de datos), que deben revisarse. Puede integrarse tempranamente en el ciclo de desarrollo y CI. [OWASP SAST](https://devguide.owasp.org/en/05-implementation/05-static-analysis/). [Volver a la pregunta 56](doc:TAI.Examen.Y2023.S1#ref-q-a77ef728f7a1991d18afcbcc8aca82ef904acff8a55f28e8dd29f9378c1a7bdd) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-dast">DAST — análisis dinámico de seguridad</h3>

⚠ P56 C. Evalúa una aplicación en ejecución mediante interacciones y observación de respuestas; típicamente caja negra, sin acceso al código fuente. Busca debilidades de comportamiento, no cubre automáticamente todo el código. [OWASP DAST](https://devguide.owasp.org/en/06-verification/02-tools/01-dast/). [Volver a la pregunta 56](doc:TAI.Examen.Y2023.S1#ref-q-a77ef728f7a1991d18afcbcc8aca82ef904acff8a55f28e8dd29f9378c1a7bdd) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-sca">SCA — análisis de composición del software</h3>

⚠ P56 D. Identifica bibliotecas y dependencias de terceros (directas y transitivas según alcance de la herramienta), sus versiones y riesgos conocidos; puede alimentar un inventario SBOM. No sustituye a las pruebas del código propio o del comportamiento. [OWASP dependencias](https://devguide.owasp.org/en/05-implementation/02-dependencies/). [Volver a la pregunta 56](doc:TAI.Examen.Y2023.S1#ref-q-a77ef728f7a1991d18afcbcc8aca82ef904acff8a55f28e8dd29f9378c1a7bdd) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-kb-js-frameworks">Tecnologías de interfaz web: framework, toolkit y biblioteca</h2>

✅ 2023 P55 D (negativa). Angular es framework; [Bootstrap](doc:Fuentes.Desarrollo.Herramientas#ref-bootstrap-2023-sir4) toolkit frontend; React biblioteca UI. JDBC es [API Java de acceso a datos](doc:Fuentes.Oracle.JDBC#ref-theory-2023-p55), ajena al conjunto frontend. La clasificación informal del examen no elimina la distinción estricta. [Volver a la pregunta 55](doc:TAI.Examen.Y2023.S1#ref-q-c02e0929057bb5e1b50c4fc5edbc5246585041e521c4355c31a0b4bcd3ee4645) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h3 id="ref-kb-angular">Angular</h3>

⚠ P55 A. Framework web para construir aplicaciones mediante componentes y herramientas integradas. [Documentación Angular](https://angular.dev/docs). [Volver a la pregunta 55](doc:TAI.Examen.Y2023.S1#ref-q-c02e0929057bb5e1b50c4fc5edbc5246585041e521c4355c31a0b4bcd3ee4645) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

⚠ 2023 R4 D · distractor también en reserva. Angular es un framework web; el renderizado en servidor (SSR) no lo convierte en un lenguaje de programación backend. [Descripción oficial](https://angular.dev/overview). [Volver a la pregunta 4](doc:TAI.Examen.Y2023.S2#ref-q-b2e730ae55b11b0a3d1e82f5f29928d18a48e497435bc80837ae1a0572c51fea) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-react">React</h3>

⚠ P55 C. Biblioteca JavaScript para construir y renderizar interfaces de usuario mediante componentes; no un framework completo según la propia documentación. [React: descripción de UI](https://react.dev/learn/describing-the-ui). [Volver a la pregunta 55](doc:TAI.Examen.Y2023.S1#ref-q-c02e0929057bb5e1b50c4fc5edbc5246585041e521c4355c31a0b4bcd3ee4645) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-rabbitmq">RabbitMQ</h2>

⚠ 2023 supuesto I P20 B. Broker de mensajes: un productor publica, el broker intercambia/enruta los mensajes a colas y los consumidores los reciben. Permite desacoplar componentes y procesamiento asíncrono; AMQP es uno de sus protocolos. No es un motor de construcción y despliegue CI/CD. [Tutorial oficial](https://www.rabbitmq.com/tutorials/tutorial-one-python). [Volver a la pregunta 20](doc:TAI.Examen.Y2023.S3#ref-q-0c67b35721ed433321d2d270d5f8ab9ba804854c4fae5b94621755b8b0e7b37b) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-apache-kafka">Apache Kafka</h2>

⚠ 2023 supuesto I P20 C. Plataforma distribuida de flujos de eventos: productores publican eventos en topics, almacenados durablemente en particiones; consumidores se suscriben y procesan los registros. La retención permite lectura posterior/reprocesamiento, según configuración. RabbitMQ también soporta streams; no reducir la distinción a una oposición absoluta cola frente a flujo. No es una herramienta de CI/CD. [Introducción oficial](https://kafka.apache.org/intro/). [Volver a la pregunta 20](doc:TAI.Examen.Y2023.S3#ref-q-0c67b35721ed433321d2d270d5f8ab9ba804854c4fae5b94621755b8b0e7b37b) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-activemq">Apache ActiveMQ</h2>

⚠ 2023 supuesto I reserva 4 B. Broker de mensajes de código abierto para integrar aplicaciones de modo desacoplado; soporta JMS y protocolos como AMQP, STOMP y MQTT. Puede participar en arquitectura distribuida o mensajería web, pero no es toolkit visual HTML. Reutilizar contraste con [RabbitMQ](doc:Fuentes.Desarrollo.Herramientas#ref-kb-rabbitmq) y [Kafka](doc:Fuentes.Desarrollo.Herramientas#ref-kb-apache-kafka), sin presumir igualdad de protocolos o semántica. [Proyecto oficial](https://activemq.apache.org/). [Volver a la pregunta 4](doc:TAI.Examen.Y2023.S4#ref-q-3aba4ed874745457be456da3ebc45e026e6a5f5d5e51898e3e0eaa2f93606115) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
