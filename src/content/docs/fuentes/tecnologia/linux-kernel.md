---
navigation:
  id: Fuentes.Linux.Kernel
  parent: Fuentes
  order: 44020
title: "Linux — documentación del núcleo"
slug: fuentes/tecnologia/linux-kernel
---

[Fuente candidata](https://docs.kernel.org/). Síntesis parcial ampliable; localizadores editoriales y contraste de examen pendientes.

<span id="ref-kb-os-kernel"></span>

## Núcleo

Gestiona CPU, memoria, dispositivos y llamadas al sistema; separa espacio de usuario y núcleo. Linux es un núcleo monolítico modular.

<span id="ref-kb-virtualization"></span>

## Virtualización

Un hipervisor permite ejecutar máquinas virtuales aisladas. KVM proporciona virtualización asistida por hardware en Linux; los contenedores comparten el núcleo del anfitrión.

<span id="ref-kb-hypervisor-types"></span>

## Tipos de hipervisor

Tipo 1: se ejecuta directamente sobre la plataforma; tipo 2: sobre un sistema operativo anfitrión. La clasificación de implementaciones híbridas requiere contexto. Referencia candidata: https://www.redhat.com/en/topics/virtualization/what-is-a-hypervisor.

<h2 id="ref-kb-os-threads">Procesos e hilos</h2>

- Proceso
  - espacio de direcciones y recursos propios
- hilos del mismo proceso comparten memoria y recursos, pero tienen pila y contexto de ejecución propios.
- Concurrencia no implica paralelismo físico
- sincronización para acceso compartido.

[Referencia 1](https://man7.org/linux/man-pages/man7/pthreads.7.html) | [Referencia 2](https://docs.kernel.org/) · Conocimiento histórico; relación con exámenes candidata.

<h2 id="ref-kb-unix-init">UNIX/Linux: init, UID y GID</h2>

- init (PID 1 tradicional) inicializa servicios y sistema
- systemd es una implementación moderna frecuente.
- UID identifica usuario, GID grupo
- root normalmente UID 0. init no equivale al inicio de sesión.

[Referencia 1](https://man7.org/linux/man-pages/man1/systemd.1.html) | [Referencia 2](https://docs.kernel.org/) · Conocimiento histórico; relación con exámenes candidata.
