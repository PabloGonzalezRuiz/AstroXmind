---
navigation:
  id: Fuentes.IEEE8021Q
  parent: Fuentes
  order: 80210
title: "IEEE 802.1Q — VLAN"
slug: fuentes/tecnologia/ieee-8021q
---

Fuente: [documentación oficial](https://www.ieee802.org/1/pages/802.1Q.html). Esqueleto parcial ampliable; síntesis didáctica, no transcripción. Contraste con preguntas originales pendiente.

## Etiquetado VLAN — localizador editorial provisional

La etiqueta ocupa cuatro octetos: TPID 0x8100, PCP de 3 bits, DEI de 1 bit y VID de 12 bits. VID 0 indica etiquetado de prioridad; 1–4094 identifican VLAN y 4095 está reservado. [Material público IEEE de 2009](https://www.ieee802.org/1/files/public/docs2009/ba-cgunther-vlan-tagging-0309.pdf) usa la denominación histórica CFI; edición normativa y apartado exacto pendientes.

<h2 id="ref-kb-vlan-8021q-examen">Contraste de estudio y exámenes</h2>

### VLAN etiquetada, sin etiqueta y puerto de acceso

- **Tagged:** la trama Ethernet transporta la etiqueta 802.1Q con el VID. En una VLAN untagged la trama transmitida no incluye esa etiqueta; la pertenencia se determina por la configuración del puerto. Un trunk transporta varias VLAN; normalmente usa etiquetas, pero la VLAN nativa puede ir sin etiqueta.
- **Cisco:** en modo configuración de la interfaz, `switchport access vlan 1` selecciona la VLAN 1 para ese puerto de acceso, no el puerto número 1, ni cambia todos los puertos. El modo access se configura mediante `switchport mode access` cuando procede.
- **Prioridad:** PCP tiene tres bits (ocho valores); VID identifica la VLAN, TPID identifica la etiqueta y DEI indica elegibilidad de descarte (CFI es la denominación histórica del bit).

[IEEE 802.1Q](https://www.ieee802.org/1/pages/802.1Q.html) · [Cisco — VLAN commands, switchport access vlan](https://www.cisco.com/c/en/us/td/docs/switches/campus-lan-switches-access/Catalyst-1200-and-1300-Switches/cli/C1300-cli/vlan-commands.html).

<h2 id="ref-vlan-2023-sii17">Etiquetado VLAN</h2>

✅ 2023 supuesto II P17 B. tagged incorpora etiqueta 802.1Q con VLAN ID; untagged no lleva etiqueta; id identifica la VLAN; trunk suele transportar varias VLAN etiquetadas, con posibles excepciones para VLAN nativa.

El [contraste de etiqueta y campos](doc:Fuentes.IEEE8021Q#ref-kb-vlan-8021q-examen) distingue VID (identificador de 12 bits dentro de la etiqueta) de modo tagged (trama que sí lleva etiqueta). A untagged no transporta etiqueta, C id solo identifica, D trunk puede transportar varias VLAN pero no garantiza etiqueta en todas: [Cisco](https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/lyr2-fwd/vlan/vlan-configuration-guide/configure-vlan-trunks.html) documenta tráfico sin etiqueta propio de VLAN nativa. IV.8–9. [Volver a la pregunta 17](doc:TAI.Examen.Y2023.S5#ref-q-df5c179a0a320ce245c9c105552e3461fd847f273ebeac875e83d39f9781b17b) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
