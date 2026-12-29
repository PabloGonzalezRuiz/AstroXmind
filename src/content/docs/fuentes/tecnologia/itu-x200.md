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

✅ 2023 P71 A. Router: capa 3, encaminamiento de paquetes. Bridge y switch Ethernet convencional: capa 2, tramas; hub: capa 1, señales. Existen switches multicapa. [ITU X.200](https://www.itu.int/rec/T-REC-X.200).

<h2 id="ref-osi-2023-p74">Servicios y primitivas</h2>

✅ 2023 P74 C. Un servicio confirmado utiliza Request, Indication, Response y Confirm; uno no confirmado utiliza Request e Indication. La capa N ofrece servicios a N+1, no al revés. OSI tiene siete capas; TCP/IP no se reduce a los dos grupos propuestos. [ITU X.210](https://www.itu.int/rec/T-REC-X.210).
