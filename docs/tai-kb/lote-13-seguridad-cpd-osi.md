# Lote 13 — Seguridad, CPD y comunicaciones
Convocatoria 2025, examen ordinario 23-05-2026, libre, primera parte, reserva=false. Borrador.

## kb-vulnerability-nvd
NVD (National Vulnerability Database) de NIST enriquece registros de vulnerabilidades CVE con datos como CVSS (severidad), CWE (tipo de debilidad) y CPE (productos/plataformas), cuando disponibles. CVE identifica vulnerabilidades; CVSS puntúa severidad, no riesgo contextual completo; CWE clasifica debilidades. SCAP es conjunto de especificaciones para automatizar gestión de seguridad, UTM integra funciones de seguridad. Fuente https://nvd.nist.gov/ y https://cve.org/. Relacionar kb-web-xss sin sumar frecuencia.

## kb-password-strength
Respuesta provisional del examen CCN-CERT: usar frases cortas sin sentido, frente a siete caracteres, datos personales o papel en cartera. No interpretar corta como longitud insuficiente: preferir frases largas de palabras aleatorias, únicas por servicio, gestor y MFA. Evitar datos personales, patrones previsibles y contraseñas comprometidas. No atribuir umbral concreto al CCN sin consultar documento original. Fuente de consulta https://www.ccn-cert.cni.es/ y https://pages.nist.gov/800-63-4/sp800-63b.html. Relación contextual kb-pharming.

## kb-cpd-tia942
ANSI/TIA-942-B: EDA Equipment Distribution Area aloja equipos finales como servidores y mainframes; MDA Main Distribution Area distribución principal; HDA Horizontal Distribution Area distribución horizontal; IDA Intermediate Distribution Area distribución intermedia; ZDA Zone Distribution Area punto opcional de consolidación. Distinguir distribución de cableado de clasificación de disponibilidad. Mantener edición B explícita; texto normativo no consultado. Fuente https://tiaonline.org/.

## kb-osi-layers
Modelo OSI: 7 aplicación (servicios de red a aplicaciones), 6 presentación (sintaxis de transferencia, representación, transformaciones como cifrado y compresión), 5 sesión (diálogo y sincronización), 4 transporte (comunicación extremo a extremo), 3 red (direccionamiento lógico y encaminamiento), 2 enlace (tramas y acceso al medio), 1 física (señales y bits). En protocolos reales las funciones no siempre corresponden a una sola capa OSI. Relacionar kb-tls13, kb-http-status, kb-vlan-8021q, kb-ipv4-cidr y kb-bus-termination como contexto, no nueva cobertura. Fuente https://www.itu.int/rec/T-REC-X.200/.

## kb-network-switching
Circuitos: establecimiento, comunicación con recursos dedicados físicos o lógicos, liberación; capacidad reservada aunque no haya datos. Paquetes: recursos compartidos, multiplexación estadística, colas y retardos variables; datagramas pueden seguir rutas distintas, circuitos virtuales pueden mantener ruta lógica sin reserva exclusiva. Almacenamiento y reenvío es técnica habitual, no universal. Relacionar kb-linux-routing y kb-bus-termination sin duplicar frecuencia.

## METADATA-01
| Unidad | ID A | ID B | Provisional A | Tema candidato |
|---|---|---|---|---|
| kb-vulnerability-nvd | Libre-2026-2026Libre1Mod1:primera parte:0:68 | Libre-2026-2026Libre1Mod2:primera parte:0:72 | a | IV.5 |
| kb-password-strength | Libre-2026-2026Libre1Mod1:primera parte:0:69 | Libre-2026-2026Libre1Mod2:primera parte:0:71 | c | IV.5 |
| kb-cpd-tia942 | Libre-2026-2026Libre1Mod1:primera parte:0:70 | Libre-2026-2026Libre1Mod2:primera parte:0:70 | b | IV.5 |
| kb-osi-layers | Libre-2026-2026Libre1Mod1:primera parte:0:71 | Libre-2026-2026Libre1Mod2:primera parte:0:74 | b | IV.7 |
| kb-network-switching | Libre-2026-2026Libre1Mod1:primera parte:0:72 | Libre-2026-2026Libre1Mod2:primera parte:0:73 | c | IV.6 |
- kb-vulnerability-nvd: UID A q-86943f3bc07778025235ec3786e8d747953a86bcf8f761ee222ee64f191af58d; UID B q-1bc968c27a362a92a9aff043a2ae38145b92780044062c60069e9f538978772e.
- kb-password-strength: UID A q-c424127c9e6e267f1a0d5c87a6c2044712a0c21af657ec59e64d99b8d9508ddf; UID B q-19de42fbeaec932e711935a5e24980d22c16f0c045169ca0feb98a6dccf3c92b.
- kb-cpd-tia942: UID A q-23a1de53868a0195f32bb1d0a3fbe565ca7c394c489ce1ac2e4916818d9e486b; UID B q-6319a36f409105707d1c62b1c477e987125d9c079775dbbd22e83742c9f9923b.
- kb-osi-layers: UID A q-67c02dd6159dc38e74abda94524c2f0be07b8b40ab176b8a5184d5c1b3b4290a; UID B q-58f68db8d05996dbb1f53afe803ba1eb83d438c4922bc27ddd8a6a5bacc533be.
- kb-network-switching: UID A q-b10947e147c5e48e164b85881910df62ccfcece32ef67427fe9ed831b039b7f9; UID B q-75aa4be8ab03c3eb811a9ef716218f48c5f53f49336f749ba6323baa2d3319be.
Cinco equivalencias por texto y alternativas recuperados, hashes coincidentes en banco. B sin plantilla; A provisional. Origen directo, frecuencia ordinaria 1, reserva 0, dos ocurrencias, un año, cero certificadas por unidad. Grupo provisional pareja IDs; código editorial pendiente. Recorridos global y anual candidatos. Fuentes técnicas no abiertas, no producción. Siguiente A62–67: hipervisor tipo 1, snapshot vs backup, Docker run, plano control Kubernetes, AD GPO, port security sticky; reutilizar Docker, backup y AD.

## CERT-04C — Identidad cotejada contra bank.json
Prevalece sobre estados pendientes anteriores. T=primera parte, II=supuesto II; 0=ordinaria, 1=reserva. Todas las parejas tienen content_hash y duplicate_group idénticos. A provisional, B missing en banco.

| Sección/reserva:A/B | UID A | UID B | A provisional |
|---|---|---|---|
| T0:68/72 | q-86943f3bc07778025235ec3786e8d747953a86bcf8f761ee222ee64f191af58d | q-1bc968c27a362a92a9aff043a2ae38145b92780044062c60069e9f538978772e | a |
| T0:69/71 | q-c424127c9e6e267f1a0d5c87a6c2044712a0c21af657ec59e64d99b8d9508ddf | q-19de42fbeaec932e711935a5e24980d22c16f0c045169ca0feb98a6dccf3c92b | c |
| T0:70/70 | q-23a1de53868a0195f32bb1d0a3fbe565ca7c394c489ce1ac2e4916818d9e486b | q-6319a36f409105707d1c62b1c477e987125d9c079775dbbd22e83742c9f9923b | b |
| T0:71/74 | q-67c02dd6159dc38e74abda94524c2f0be07b8b40ab176b8a5184d5c1b3b4290a | q-58f68db8d05996dbb1f53afe803ba1eb83d438c4922bc27ddd8a6a5bacc533be | b |
| T0:72/73 | q-b10947e147c5e48e164b85881910df62ccfcece32ef67427fe9ed831b039b7f9 | q-75aa4be8ab03c3eb811a9ef716218f48c5f53f49336f749ba6323baa2d3319be | c |
