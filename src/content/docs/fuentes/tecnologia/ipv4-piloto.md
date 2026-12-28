---
title: IPv4 — piloto de conocimiento parcial
---

> Sandbox editorial. Síntesis didáctica parcial, no transcripción de una RFC ni fuente atribuida al tribunal. Identidades de bloque candidatas; no importar a producción.

## kb-ipv4-limites

En una subred IPv4 convencional, la dirección de red se obtiene mediante AND entre dirección y máscara; la de difusión dirigida, poniendo a uno los bits de host. Ejemplo: 192.0.2.70/26 pertenece a 192.0.2.64/26 y su broadcast es 192.0.2.127. RFC 1122 §3.2.1.3; RFC 1812 §4.2.3.1.

## kb-ipv4-cidr

Un prefijo /n indica n bits de red de los 32 de IPv4. /26 equivale a 255.255.255.192. RFC 1812 §2.2.5.2.

## kb-ipv4-capacidad

Un prefijo /n contiene 2^(32-n) direcciones; en una subred convencional se restan red y broadcast para obtener hosts utilizables. /26: 64 direcciones, 62 hosts. /31 punto a punto y /32 requieren tratamiento especial; pendiente de contraste específico.

## kb-linux-routing

El principio de encaminamiento es seleccionar el prefijo coincidente más largo (RFC 1812 §2.2.5.2). Comandos y particularidades de Linux pendientes de cotejo con documentación del producto; no se certifica cobertura de esta unidad.

## kb-network-gateway

Un destino fuera de la red conectada requiere un siguiente salto según la tabla de rutas. La ruta por defecto se utiliza cuando no hay coincidencia más específica. RFC 1122 §3.3.1.1–2; RFC 1812 §2.2.5.2.

## kb-arp

ARP resuelve una dirección IPv4 del siguiente salto en una dirección de enlace Ethernet. La solicitud normalmente se difunde y la respuesta suele ser unicast. RFC 826; RFC 1812 §3.3.2.

## Fuentes

- [RFC 1812](https://www.rfc-editor.org/rfc/rfc1812.html)
- [RFC 1122](https://www.rfc-editor.org/rfc/rfc1122.html)
- [RFC 826](https://www.rfc-editor.org/info/rfc826/)
