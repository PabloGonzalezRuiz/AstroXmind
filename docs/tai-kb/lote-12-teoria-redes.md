# Lote 12 — Teoría redes y seguridad
Convocatoria 2025, examen 23-05-2026, libre ordinario, primera parte, reserva=false.

## kb-tls13
TLS protege confidencialidad, integridad y autenticación del canal. TLS 1.3 permite handshake completo típico 1-RTT frente a 2-RTT habitual de TLS 1.2; HelloRetryRequest puede añadir viaje. Reanudación con 0-RTT opcional tiene riesgo de replay. TLS 1.3 elimina intercambio RSA estático y suites antiguas, usa AEAD; certificados siguen disponibles. RFC 8446 https://www.rfc-editor.org/rfc/rfc8446

## kb-pharming
Redirección a sitio fraudulento mediante alteración de resolución de nombres, incluso al introducir URL correcta. Distinguir phishing (engaño por mensajes), vishing (voz), smishing (SMS), keylogger (captura pulsaciones). Prevención: validar certificados, proteger resolución DNS y equipos, MFA resistente a phishing. DNSSEC autentica datos DNS firmados, no protege por sí solo fichero hosts ni garantiza legitimidad del sitio.

## kb-dmz
Segmento perimetral separado de red interna para servicios expuestos. Cortafuegos controlan flujos exterior-DMZ-interior; mínimo privilegio y denegación por defecto. Puede implementarse con firewall de tres interfaces o dos firewalls. No garantiza aislamiento si reglas permiten acceso excesivo. IDS detecta, VPN crea túnel, no sustituyen segmentación. Referencias contextuales kb-firewalld-zones y kb-windows-firewall.

## kb-bus-termination
Bus físico comparte medio lineal. Terminadores en extremos adaptan impedancia y reducen reflexiones; no amplifican señal. Ethernet coaxial clásico 10BASE2/10BASE5 usa terminación de 50 ohmios. Distinguir estrella con switch, anillo y malla. Fallo del medio compartido puede afectar múltiples nodos.

## kb-vlan-8021q
Etiqueta Ethernet 802.1Q de 4 bytes: TPID 16 bits (habitualmente 0x8100), TCI 16 bits: PCP 3 bits (8 prioridades 0–7), DEI 1 bit (elegibilidad de descarte, históricamente CFI), VID 12 bits (VLAN 1–4094; 0 prioridad sin VID, 4095 reservado). VLAN separa dominios de broadcast; enrutamiento entre VLAN requiere capa 3. Enlaces trunk transportan varias VLAN, puertos access suelen entregar tramas sin etiqueta. PCP marca prioridad, no garantiza ancho de banda. Referencia contextual kb-dhcp-relay y kb-ipv4-cidr.

## METADATA-01
| Unidad | ID A | ID B | Solución | Evidencia |
|---|---|---|---|---|
| kb-tls13 | Libre-2026-2026Libre1Mod1:primera parte:0:75 | Libre-2026-2026Libre1Mod2:primera parte:0:78 | d | hash coincide |
| kb-http-status | Libre-2026-2026Libre1Mod1:primera parte:0:76 | Libre-2026-2026Libre1Mod2:primera parte:0:77 | c | hash coincide |
| kb-pharming | Libre-2026-2026Libre1Mod1:primera parte:0:77 | Libre-2026-2026Libre1Mod2:primera parte:0:80 | a | B pendiente |
| kb-dmz | Libre-2026-2026Libre1Mod1:primera parte:0:78 | Libre-2026-2026Libre1Mod2:primera parte:0:79 | b | hash coincide |
| kb-bus-termination | Libre-2026-2026Libre1Mod1:primera parte:0:79 | Libre-2026-2026Libre1Mod2:primera parte:0:63 | b | B pendiente |
| kb-vlan-8021q | Libre-2026-2026Libre1Mod1:primera parte:0:80 | Libre-2026-2026Libre1Mod2:primera parte:0:62 | c | B y plantilla A pendientes |
A75–79 provisionales recuperadas, A80 técnica. B sin plantilla. UID A75 q-3c6f1b53d92004d90a083ccbf407dd6f9ebc000b077b8c36fb3684873e671fe3; A76 q-9e1eabc542c18b522519e30ebb791ef92cb579cb89098fb0415ed09f80aac97a; A77 q-f6de3e920c13bcbdc3c5e4141cfaffe3b56b942cf20747d02d3b8a49a54e0b50; A78 q-9dede3d1f22663f4de7f2ae97523219f379ea1f31b82764f0374a7e92d5cfa4d; A79 q-54d2306f55ffc079629827c8f19350b867c1bf8c41307cbe56c6726f4180523d; A80 q-54fc3c364d90b9d9c1e1c1932aaebf48e4758fda2e2dec4435280055680fd59a; B78 q-7e1a71b9faadfb0f759e6e06e8fc0b1c1b312191f5856692d1e53caa5a10dab2; B77 q-698c8ee920169a765582a4c98dc11ffc796d96a5c57a7a783b243c63a5726aab; B79 q-0b0c232b30b63532f3a4ef77b658a5299624e9e9ad6099f3c006de73838ef4b5. Resto pendiente. Origen directo, frecuencia ordinaria 1 cada nueva unidad; HTTP acumulada 2; reserva 0; un año; cero certificadas. Códigos editoriales pendientes. Asociaciones candidatas IV.7/IV.8. Fuentes técnicas no abiertas. Siguiente teoría A68–72, recuperar temas y equivalencias antes de redactar. No producción.

## CERT-04C — Identidad cotejada contra bank.json
Prevalece sobre estados pendientes anteriores. T=primera parte, II=supuesto II; 0=ordinaria, 1=reserva. Todas las parejas tienen content_hash y duplicate_group idénticos. A provisional, B missing en banco.

| Sección/reserva:A/B | UID A | UID B | A provisional |
|---|---|---|---|
| T0:75/78 | q-3c6f1b53d92004d90a083ccbf407dd6f9ebc000b077b8c36fb3684873e671fe3 | q-7e1a71b9faadfb0f759e6e06e8fc0b1c1b312191f5856692d1e53caa5a10dab2 | d |
| T0:76/77 | q-9e1eabc542c18b522519e30ebb791ef92cb579cb89098fb0415ed09f80aac97a | q-698c8ee920169a765582a4c98dc11ffc796d96a5c57a7a783b243c63a5726aab | c |
| T0:77/80 | q-f6de3e920c13bcbdc3c5e4141cfaffe3b56b942cf20747d02d3b8a49a54e0b50 | q-a8c5965a5bea138488cbe2fc3b1646e24c7c207ab862fece92777fa62e87da05 | a |
| T0:78/79 | q-9dede3d1f22663f4de7f2ae97523219f379ea1f31b82764f0374a7e92d5cfa4d | q-0b0c232b30b63532f3a4ef77b658a5299624e9e9ad6099f3c006de73838ef4b5 | b |
| T0:79/63 | q-54d2306f55ffc079629827c8f19350b867c1bf8c41307cbe56c6726f4180523d | q-696a9f83cd7786d58e6846e41222e4091155bc59783e6a55ce3f0b21f9933794 | b |
| T0:80/62 | q-54fc3c364d90b9d9c1e1c1932aaebf48e4758fda2e2dec4435280055680fd59a | q-f1169db9d7d506f1c5a86a4a146eb1e1936860aa0f5ea5af9a7f2899aab49c26 | c |
