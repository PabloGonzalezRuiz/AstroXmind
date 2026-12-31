---
navigation:
  id: Fuentes.ITU.X200
  parent: Fuentes
  order: 74981
title: "ITU-T X.200 — Modelo OSI"
slug: fuentes/tecnologia/itu-x200
---

Fuente: [documentación oficial](https://www.itu.int/rec/T-REC-X.200-199407-I/en). Esqueleto parcial ampliable; síntesis didáctica, no transcripción. Contraste con preguntas originales pendiente.

## 6. Introduction to the specific OSI layers

### 6.1 Specific layers

De inferior a superior: física (señales), enlace de datos (tramas), red (encaminamiento), transporte (comunicación extremo a extremo), sesión (diálogo), presentación (representación de datos) y aplicación (servicios de comunicación para aplicaciones). Comparar con [TCP/IP](doc:Fuentes.RFC1122).

<h2 id="ref-kb-osi-layers-examen">Contraste de estudio y exámenes</h2>

### Servicios, capas y referencia normativa

- **Capas y equipos:** física: repetidores y hubs; enlace: puentes y conmutadores de capa 2 (MAC y LLC); red: routers, direccionamiento y encaminamiento. Un switch multicapa puede también encaminar; no confundirlo con el switch de capa 2 de la pregunta.
- **Presentación:** representación de los datos, negociación de sintaxis de transferencia y transformaciones, entre ellas cifrado o compresión cuando el diseño lo sitúa en esa capa.
- **Relación de servicios:** la capa N ofrece servicios a N+1; la capa N utiliza los de N−1. El modelo TCP/IP no se reduce a dos niveles TCP e IP.
- **Servicio confirmado de dos participantes:** Request (el solicitante pide el servicio), Indication (el proveedor notifica al destinatario), Response (el destinatario responde), Confirm (el proveedor informa al solicitante). En el patrón no confirmado solo intervienen Request e Indication. Las primitivas son interacciones abstractas, no nombres de paquetes.
- **Edición:** ISO/IEC 7498-1:1994 (corrección de 1996), confirmada por ISO en 2000, permanece publicada como edición actual; corresponde a UIT-T X.200 (07/1994).

[ISO/IEC 7498-1:1994, estado y edición](https://www.iso.org/standard/20269.html) · [UIT-T X.210 (11/1993), §6.3.2 y anexo A, convenciones de servicio](https://www.itu.int/rec/T-REC-X.210-199311-I/en) · [UIT-T X.200](https://www.itu.int/rec/T-REC-X.200-199407-I/en).

<h2 id="ref-osi-2023-p71">Equipos de interconexión por capa</h2>

✅ 2023 P71 A. Router (enrutador): capa 3, interconecta redes, examina el destino de red y determina siguiente salto según tabla de rutas. También necesita funciones de las capas inferiores para transmitir. [ITU-T X.200 §7.5.4.2](https://www.itu.int/rec/dologin_pub.asp?id=T-REC-X.200-199407-I%21%21PDF-E&lang=e&type=items) · [Cisco, Fig. 1-7](https://www.cisco.com/c/en/us/td/docs/solutions/Verticals/EttF/EttFDIG.pdf). IV.8–10. [Volver a la pregunta 71](doc:TAI.Examen.Y2023.S1#ref-q-31da28c1045c064859b5747586ddab3a11be02e1808e6a9f0935e523a3febb7a) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

2023 P80 C · ANULADA, contexto sin acierto oficial. Router reenvía entre redes y separa dominios de difusión al encaminar. No equivale al filtrado local por MAC. [Volver a la pregunta 80](doc:TAI.Examen.Y2023.S1#ref-q-0e618eb45f65641aba88edc57b80e4c4857f955caf864041ae7683edfd7ea4df) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-network-bridge">Puente — bridge</h3>

⚠ P71 B. Capa 2: conecta segmentos de red y aprende, filtra o reenvía tramas de enlace según direcciones MAC. No decide rutas IP como un router. [Cisco, Fig. 1-7](https://www.cisco.com/c/en/us/td/docs/solutions/Verticals/EttF/EttFDIG.pdf). [Volver a la pregunta 71](doc:TAI.Examen.Y2023.S1#ref-q-31da28c1045c064859b5747586ddab3a11be02e1808e6a9f0935e523a3febb7a) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-network-switch-layer2">Conmutador Ethernet de capa 2</h3>

⚠ P71 C. Switch Ethernet convencional: puente multipuerto que aprende MAC y conmuta tramas entre puertos. Los switches multicapa incorporan encaminamiento de capa 3; la respuesta se refiere al dispositivo clásico, no a todas las implementaciones. [Cisco: switches y routers](https://www.cisco.com/c/dam/en_us/about/ac123/iqmagazine/docs/iQ_Hispanic.pdf) · [conmutación de circuitos y paquetes](doc:Fuentes.Cisco.Switching#ref-kb-network-switching-contraste). [Volver a la pregunta 71](doc:TAI.Examen.Y2023.S1#ref-q-31da28c1045c064859b5747586ddab3a11be02e1808e6a9f0935e523a3febb7a) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

2023 P80 A · ANULADA, contexto sin acierto oficial. En puente/switch Ethernet, si MAC destino pertenece al mismo puerto de entrada, se filtra la trama; si es desconocido se difunde por otros puertos de la VLAN, con excepciones de configuración. [Cisco MAC tables](https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/lyr2-fwd/cdp-lldp-mac-udld/cdp-lldp-mac-udld-configuration-guide.pdf#page=24). [Volver a la pregunta 80](doc:TAI.Examen.Y2023.S1#ref-q-0e618eb45f65641aba88edc57b80e4c4857f955caf864041ae7683edfd7ea4df) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-network-hub">Concentrador — hub</h3>

⚠ P71 D. Repetidor multipuerto de capa 1: replica la señal hacia otros puertos, sin tabla MAC ni encaminamiento IP. En Ethernet compartido clásico los equipos comparten dominio de colisión. [Cisco, Fig. 1-7 y texto](https://www.cisco.com/c/en/us/td/docs/solutions/Verticals/EttF/EttFDIG.pdf). [Volver a la pregunta 71](doc:TAI.Examen.Y2023.S1#ref-q-31da28c1045c064859b5747586ddab3a11be02e1808e6a9f0935e523a3febb7a) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


2023 P80 B · ANULADA, contexto sin acierto oficial. Hub no discrimina destinatario MAC ni filtra tráfico. [Volver a la pregunta 80](doc:TAI.Examen.Y2023.S1#ref-q-0e618eb45f65641aba88edc57b80e4c4857f955caf864041ae7683edfd7ea4df) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-osi-2023-p74">Servicios y primitivas</h2>

✅ 2023 P74 C. Patrón confirmado entre dos usuarios (servicio abstracto, no cuatro paquetes obligatorios): Request (solicitante pide), Indication (proveedor notifica al destinatario), Response (destinatario responde), Confirm (proveedor informa al solicitante). X.210 define facilidad confirmada por confirmación explícita del proveedor al iniciador; puede haber variantes locales. [X.210 §§3.3.17–18, 6.3.2 y Fig. D.2](https://www.itu.int/rec/dologin_pub.asp?id=T-REC-X.210-199311-I%21%21PDF-E&lang=e&type=items). IV.8. [Volver a la pregunta 74](doc:TAI.Examen.Y2023.S1#ref-q-14b6e3efbe068502ba5017a4c6dbfecd2d306c95adb963d2dc851045fb5a59c1) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-osi-service-direction">Sentido de provisión de servicios entre capas</h3>

⚠ P74 B. La capa N ofrece servicio a N+1 a través de puntos de acceso; N utiliza servicios de N−1. No es N+1 quien ofrece ese servicio a N. [X.200 §§5.3.2.3, 5.3.3.1.1](https://www.itu.int/rec/dologin_pub.asp?id=T-REC-X.200-199407-I%21%21PDF-E&lang=e&type=items). [Modelo TCP/IP](doc:Fuentes.RFC1122#ref-kb-tcpip-layers-contraste). [Volver a la pregunta 74](doc:TAI.Examen.Y2023.S1#ref-q-14b6e3efbe068502ba5017a4c6dbfecd2d306c95adb963d2dc851045fb5a59c1) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-osi-nonconfirmed">Servicio no confirmado</h3>

⚠ P74 D. En el patrón básico de dos participantes: Request del iniciador e Indication al destinatario; no Response ni Confirm. X.210 §3.3.18 define ausencia de confirmación explícita al iniciador; no confundir primitivas de interfaz con mensajes de protocolo. [X.210 §6.3.2 y Fig. D.2](https://www.itu.int/rec/dologin_pub.asp?id=T-REC-X.210-199311-I%21%21PDF-E&lang=e&type=items). [Volver a la pregunta 74](doc:TAI.Examen.Y2023.S1#ref-q-14b6e3efbe068502ba5017a4c6dbfecd2d306c95adb963d2dc851045fb5a59c1) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-network-devices-2023-p80">Comparación de dispositivos · P80 anulada</h2>

Histórica · 2023 P80 ANULADA. Sin respuesta oficial ni peso de acierto. La función descrita recuerda al puente/switch clásico, pero no se atribuye motivo al tribunal sin documento oficial. [Switch](doc:Fuentes.ITU.X200#ref-network-switch-layer2) · [Hub](doc:Fuentes.ITU.X200#ref-kb-network-hub) · [Router](doc:Fuentes.ITU.X200#ref-osi-2023-p71) · [Gateway](doc:Fuentes.RFC1122#ref-kb-network-gateway-contraste). [Cisco: filtrado MAC](https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/lyr2-fwd/cdp-lldp-mac-udld/cdp-lldp-mac-udld-configuration-guide.pdf#page=24). [Volver a la pregunta 80](doc:TAI.Examen.Y2023.S1#ref-q-0e618eb45f65641aba88edc57b80e4c4857f955caf864041ae7683edfd7ea4df) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
