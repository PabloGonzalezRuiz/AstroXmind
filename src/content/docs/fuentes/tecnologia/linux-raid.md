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

✅ 2023 supuesto II P3 C. Thin provisioning (aprovisionamiento ligero): se presenta capacidad lógica a un volumen/sistema de archivos y se asigna capacidad física según se escriben datos. Alternativa a reserva completa del espacio físico al provisionar (*thick provisioning*). Ejemplo didáctico: volumen lógico de 100 GiB con 20 GiB de datos ocupa aproximadamente los bloques físicos escritos (más metadatos/efectos propios de implementación), no necesariamente 100 GiB de reserva. Puede existir sobreaprovisionamiento de un pool, con riesgo de quedarse sin espacio: controlar uso y alertas. [SNIA](https://www.snia.org/education/online-dictionary/term/thin-provisioning) · [Linux device-mapper](https://docs.kernel.org/admin-guide/device-mapper/thin-provisioning.html) · [RHEL 7, LVM §4.4.5](https://docs.redhat.com/en-us/documentation/red_hat_enterprise_linux/7/pdf/logical_volume_manager_administration/Red_Hat_Enterprise_Linux-7-Logical_Volume_Manager_Administration-en-US.pdf#page=64); el concepto no es un nivel RAID ni exige SAN.

- A: un [cliente ligero (IBM)](https://www.redbooks.ibm.com/redbooks/pdfs/sg246775.pdf#page=59) depende en mayor medida de servidores para procesar, sin relación definitoria con la reserva física del volumen.
- B: [SAN y conexión en caliente](doc:Fuentes.SNIA.Storage#ref-kb-storage-san-nas) no equivalen a aprovisionamiento.
- D: preasignar todo es thick provisioning. Métodos de descarte (discard/UNMAP según pila) pueden recuperar bloques físicos, sin reducir necesariamente el tamaño lógico; [RHEL 10](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10/html/configuring_and_managing_logical_volumes/basic-logical-volume-management) advierte del riesgo de no recuperar espacio si el descarte está mal gestionado.

Reutiliza [concepto previo](doc:Fuentes.Linux.Raid#ref-kb-thin-provisioning). II.2/IV.2. [Volver a la pregunta 3](doc:TAI.Examen.Y2023.S5#ref-q-eb1d19532e8090a21f504859326e9ae77ccdad89ead3ff6a65c79710ef042c65) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
