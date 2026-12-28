---
navigation:
  id: Fuentes.Linux.Raid
  parent: Fuentes
  order: 44030
title: "Linux — administración RAID"
slug: fuentes/tecnologia/linux-raid
---

[Fuente candidata](https://docs.kernel.org/admin-guide/md.html). Síntesis parcial ampliable; localizadores editoriales y contraste de examen pendientes.

## Niveles RAID

RAID 0 distribuye sin redundancia; RAID 1 replica; RAID 5 usa paridad distribuida y tolera un fallo; RAID 10 combina espejo y distribución. RAID no sustituye una copia de seguridad.

## RAID 6

Doble paridad distribuida; tolera dos fallos de disco; mínimo cuatro discos, capacidad nominal (N−2) por tamaño del menor disco.

<span id="ref-kb-thin-provisioning"></span>

## Thin provisioning

Asigna capacidad física conforme se escribe, permitiendo capacidad lógica superior a la física disponible; requiere monitorización para evitar agotamiento. Referencia candidata: https://docs.kernel.org/admin-guide/device-mapper/thin-provisioning.html.

<h2 id="ref-kb-raid-levels-contraste">RAID: distribución, paridad y tolerancia</h2>

| Nivel | Distribución | Redundancia |
| --- | --- | --- |
| 0 | Por bloques | Ninguna |
| 1 | Espejo | Copias |
| 4 | Por bloques | Un disco de paridad dedicado |
| 5 | Por bloques | Una paridad distribuida; tolera un fallo |
| 6 | Por bloques | Doble paridad distribuida; tolera dos fallos |
| 10 | Striping sobre espejos | Depende de pares afectados |

La pregunta negativa CPS 2023 sobre RAID 4 seleccionó la afirmación de dos discos de paridad dedicados, que es incorrecta.

Fuentes: [Referencia 1](https://docs.kernel.org/admin-guide/md.html) · [Referencia 2](https://www.snia.org/education/online-dictionary).
