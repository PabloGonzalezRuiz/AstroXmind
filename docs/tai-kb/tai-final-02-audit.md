# TAI-FINAL-02 · Auditoría parcial y bloqueo semántico

**Estado: BLOQUEADO para certificar y habilitar el material de estudio.**

TAI-FINAL-01 completó la incorporación física de 75 referencias (193/193) y ambos workflows del commit `43fd5ae7b6ba7dc343892841d23ba429090ac622` terminaron en verde. Esto NO acredita que cada destino responda de forma suficiente a cada pregunta, ni que cada perfil PMD/TreeTable esté certificado. Se conserva el borrador PR #257 y no se modifica producción.

## Contraste realizado

- 405 grupos de preguntas, 675 ocurrencias de las plantillas definitivas recuperadas, de las cuales 18 anuladas. Se conserva la copia CPS de 2023 (la URL original INAP no era accesible), además de las cuatro plantillas 2024/2026 A/B.
- 147 referencias históricas y 46 exclusivamente prospectivas. 331 relaciones: 208 directas, 120 de alternativa y 3 anuladas; ninguna pregunta oficial ausente ni contradicción explícita de letra en el catálogo contrastado.
- 19 relaciones directas de 2023 sin letra en el registro previo: se recuperó la letra definitiva, sin inferir por ello la validez semántica. En otros modelos se retienen las letras oficiales por ocurrencia y correspondencias solo por texto normalizado exacto; 4 mapeos no resueltos se dejan pendientes.
- Las claves, UID, letras, procedencias, hashes y destinos se conservan en [el registro JSON](tai-final-02-audit.json). No se da peso activo nuevo. Las 4 referencias apartadas por baja prioridad no se etiquetan automáticamente como obsoletas.

## Carencias concretas que impiden la aceptación

La relación oficial con una pregunta no garantiza que el contenido existente permita contestarla. Los siguientes son hallazgos de bloqueo, no un listado exhaustivo de todas las carencias. Los enlaces son fuentes de contraste o candidatos expresamente señalados; no constituyen una revisión completa del documento.

### kb-ad-ds
- Destino actual: [Active Directory Domain Services](../../src/content/docs/fuentes/tecnologia/microsoft-ad-ds.md).
- 2026 teoría 66 (a); supuesto II 18 (a), 19 (c), reserva 4 (c). La fuente general AD DS no cubre PSO, dsa.msc, instalación del rol mediante PowerShell ni repadmin /replsummary.
- Fuentes: https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/adac/fine-grained-password-policies, https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/deploy/install-active-directory-domain-services--level-100-.

### kb-arp
- Destino actual: [ARP](../../src/content/docs/fuentes/tecnologia/rfc-826.md).
- 2023 supuesto II 6 (b): falta explicar arp -d; RFC 826 cubre el protocolo, no la utilidad local. Verificar el entorno exacto del enunciado antes de especificar la sintaxis.
- Fuentes: https://learn.microsoft.com/windows-server/administration/windows-commands/arp.

### kb-osi-layers
- Destino actual: [Modelo OSI: siete capas y servicios](../../src/content/docs/fuentes/tecnologia/itu-x200.md).
- 2023 teoría 74 (c): faltan las cuatro primitivas del servicio confirmado; 2024 teoría 72 (b): falta precisar la edición de la norma.
- Fuentes: https://www.itu.int/rec/T-REC-X.200-199407-I/en.

### kb-kubernetes-control-plane
- Destino actual: [Kubernetes: plano de control](../../src/content/docs/fuentes/tecnologia/kubernetes-architecture.md).
- 2024 supuesto II 13 (a): protocolos de Service (TCP, UDP, SCTP); la página del plano de control no cubre esta respuesta. Conservar su relación histórica; revisar un destino específico de Service.
- Fuentes: https://kubernetes.io/docs/reference/networking/service-protocols/.

### kb-dhcp-relay
- Destino actual: [kb-dhcp-relay](../../src/content/docs/fuentes/tecnologia/rfc-1542.md).
- 2026 supuesto II 4 (a): falta el comando de Cisco ip helper-address 10.30.20.5; descripción del relay no equivale a sintaxis de configuración. Fuente del proveedor pendiente de contraste.

### kb-vlan-8021q
- Destino actual: [VLAN IEEE 802.1Q](../../src/content/docs/fuentes/tecnologia/ieee-8021q.md).
- 2023 supuesto II 17 (b), 2024 supuesto II 7 (a): falta explicar configuración de puerto de acceso y tráfico etiquetado/no etiquetado. Verificar fuente de fabricante.

### kb-snmp
- Destino actual: [SNMP y MIB](../../src/content/docs/fuentes/tecnologia/rfc-3411.md).
- 2023 teoría 68 (b): falta GetBulk; la arquitectura RFC 3411 no sustituye la definición de operaciones. RFC 3416 es candidato pendiente de contraste.
- Fuentes: https://www.rfc-editor.org/info/rfc3416.

### kb-network-attack-types
- Destino actual: [Tipos de ataques de red](../../src/content/docs/fuentes/tecnologia/nist-csrc-glossary.md).
- 2024 teoría 69 (d): falta el concepto examinado de escaneo de puertos en el destino de glosario general.

### kb-tls-certificate
- Destino actual: [TLS: certificados y claves](../../src/content/docs/fuentes/tecnologia/rfc-5280.md).
- 2023 teoría 76 (a): la respuesta oficial atribuye genéricamente al uso de la clave pública del certificado el descifrado de mensajes del servidor; no debe enseñarse así. Separar respuesta CPS de autenticación y claves de tráfico simétricas, con el contexto de la versión.
- Fuentes: https://www.rfc-editor.org/info/rfc8446, https://www.rfc-editor.org/info/rfc9846.

### kb-tls13
- Destino actual: [TLS 1.3](../../src/content/docs/fuentes/tecnologia/rfc-8446.md).
- 2026 teoría 75 (d): falta 1-RTT en el destino; RFC 8446 ha sido reemplazado por RFC 9846, sin implicar obsolescencia de TLS 1.3. Conservar referencia histórica.
- Fuentes: https://www.rfc-editor.org/info/rfc9846.

### kb-sftp-ftps
- Destino actual: [kb-sftp-ftps](../../src/content/docs/fuentes/tecnologia/rfc-4217.md).
- 2024 supuesto II 11 (b): la diferencia de método de autenticación en la respuesta oficial no es exclusiva; FTPS puede autenticar con certificado de cliente. Mantener separación entre respuesta CPS y conocimiento técnico.
- Fuentes: https://www.rfc-editor.org/info/rfc4217.

### kb-ens-compromiso
- Destino actual: [ENS: compromiso de la seguridad](../../src/content/docs/fuentes/legislacion/rd-311-2022.md).
- 2026 teoría 18 (c): el texto nuevo heredó una nota de falta de enunciado histórico, pero el bank recuperado contiene el original; corregir la nota tras confrontar la disposición y el enunciado.
- Fuentes: https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191.

## Decisión de control

La respuesta seleccionada por la CPS, los distractores, el conocimiento prospectivo y el contenido retirado del programa o superado técnicamente deben conservar estados distintos. Una alternativa no seleccionada puede ser un concepto real; una respuesta oficial a una pregunta negativa puede ser una afirmación falsa. No se convierte una letra oficial en garantía de verdad.

No se ha completado el contraste individual de las 193 fuentes con su evidencia primaria, el programa vigente y las preguntas, ni la verificación de anclas renderizadas o de representaciones PMD. Las nuevas páginas legislativas contienen resúmenes editoriales derivados del XMind previo, no transcripciones literales certificadas. No se promueve el recorrido ni se genera un XMind final con contenidos provisionalmente insuficientes.

**Siguiente:** TAI-FINAL-02-FIX, reparación mínima sobre fuentes canónicas y certificación individual. TAI-FINAL-03 y 04 quedan pendientes por la regla de parada solicitada. El [índice de inspección](tai-final-01-index.md) permite localizar borradores, no es el recorrido de estudio validado.
