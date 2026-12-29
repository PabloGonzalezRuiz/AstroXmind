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
| <span id="ref-kb-raid4"></span>4 | Por bloques | Un disco de paridad dedicado; tolera un fallo |
| <span id="ref-kb-raid5"></span>5 | Por bloques | Una paridad distribuida; tolera un fallo; mínimo convencional 3 discos |
| <span id="ref-kb-raid6"></span>6 | Por bloques | Doble paridad distribuida; tolera dos fallos; mínimo convencional 4 discos |
| <span id="ref-kb-raid10"></span>10 | Striping sobre espejos | Depende de pares afectados; mínimo clásico de 4 discos (dos pares) |

La pregunta negativa CPS 2023 sobre RAID 4 seleccionó la afirmación de dos discos de paridad dedicados, que es incorrecta.

✅ Convocatoria 2023 · teoría ordinaria · pregunta 26, D (seleccionar la INCORRECTA). RAID 4 usa un solo disco de paridad dedicado, no dos. RAID 6 añade una segunda paridad respecto de RAID 5; en la configuración común no son dos discos físicos exclusivamente dedicados. La configuración clásica de RAID 1+0 combina al menos dos pares en espejo distribuidos en bandas y requiere 4 discos; algunas implementaciones denominan también RAID 10 a una configuración degenerada de dos discos, equivalente a RAID 1, por lo que la afirmación A no es universal. No se altera la plantilla CPS. [SNIA RAID 4](https://www.snia.org/education/online-dictionary/term/raid-4) · [RAID 5](https://www.snia.org/education/online-dictionary/term/raid-5) · [RAID 6](https://www.snia.org/education/online-dictionary/term/raid-6) · [RAID 10](https://www.snia.org/education/online-dictionary/term/raid-10) · [IBM Cloud: mínimos](https://cloud.ibm.com/docs/bare-metal?locale=en&topic=bare-metal-bm-raid-levels) · [IBM: excepción 2 discos](https://www.ibm.com/docs/en/storage-scale-system/5147-092?topic=so-raid-level-summary-1). Programa II.2 y IV.2. [Volver a la pregunta 26](doc:TAI.Examen.Y2023.S1#ref-q-e931a35e64f117e5a691d35a2a0348bfd167b5ca18a4cb559920cbe349936009) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

Fuentes: [Referencia 1](https://docs.kernel.org/admin-guide/md.html) · [Referencia 2](https://www.snia.org/education/online-dictionary).

<h2 id="ref-thin-2023-sii3">Thin provisioning</h2>

✅ 2023 supuesto II P3 C. Asignación física bajo demanda de capacidad lógica; no equivale a clientes ligeros, conexión en caliente de discos ni asignación completa seguida de reducción. Debe vigilarse el agotamiento del espacio físico.
