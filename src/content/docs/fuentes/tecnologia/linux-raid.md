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

## Thin provisioning

Asigna capacidad física conforme se escribe, permitiendo capacidad lógica superior a la física disponible; requiere monitorización para evitar agotamiento. Referencia candidata: https://docs.kernel.org/admin-guide/device-mapper/thin-provisioning.html.
