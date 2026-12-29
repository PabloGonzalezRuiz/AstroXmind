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

⚠ 2023 P61 A. El núcleo software gestiona recursos físicos: planificación de CPU, asignación de memoria, dispositivos de E/S mediante controladores y acceso controlado desde procesos. No es el núcleo físico de la CPU. [Red Hat: Linux kernel](https://www.redhat.com/en/topics/linux/what-is-the-linux-kernel). [Volver a la pregunta 61](doc:TAI.Examen.Y2023.S1#ref-q-cde623622b4773d2ff84610dead253aea78aa07d61824dead8b7a9e161986fd0) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<span id="ref-kb-virtualization"></span>

## Virtualización

Un hipervisor permite ejecutar máquinas virtuales aisladas. KVM proporciona virtualización asistida por hardware en Linux; los contenedores comparten el núcleo del anfitrión.

⚠ 2023 P63 C. Cada máquina virtual puede ejecutar su propio sistema operativo invitado sobre hardware virtualizado; el hipervisor reparte los recursos físicos y permite varios invitados en un anfitrión. No confundir con contenedores, que comparten núcleo del sistema anfitrión. [NIST SP 800-125 §2](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-125.pdf#page=10). [Volver a la pregunta 63](doc:TAI.Examen.Y2023.S1#ref-q-928c19223e717e566c19c1720406ff2b7f330ef0630b276545f8cab8044f5d45) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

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

⚠ 2023 P61 B. Multitarea: el planificador reparte tiempo de CPU entre tareas ejecutables. En una CPU de un solo núcleo, alternancia de tareas (concurrencia); varios núcleos pueden ejecutar tareas simultáneamente (paralelismo físico). No son sinónimos estrictos. [Documentación Linux: ejemplo histórico CFS §1](https://docs.kernel.org/scheduler/sched-design-CFS.html). [Volver a la pregunta 61](doc:TAI.Examen.Y2023.S1#ref-q-cde623622b4773d2ff84610dead253aea78aa07d61824dead8b7a9e161986fd0) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-unix-init">UNIX/Linux: init, UID y GID</h2>

- init (PID 1 tradicional) inicializa servicios y sistema
- systemd es una implementación moderna frecuente.
- UID identifica usuario, GID grupo
- root normalmente UID 0. init no equivale al inicio de sesión.

[Referencia 1](https://man7.org/linux/man-pages/man1/systemd.1.html) | [Referencia 2](https://docs.kernel.org/) · Conocimiento histórico; relación con exámenes candidata.

<h2 id="ref-kernel-2023-p61">Funciones del núcleo</h2>

✅ 2023 P61 C (INCORRECTA). El kernel es el núcleo **del sistema operativo**, software ejecutado por la CPU; el núcleo de procesador es hardware que ejecuta instrucciones. Véase [recursos del núcleo](doc:Fuentes.Linux.Kernel#ref-kb-os-kernel), [procesos, hilos y multitarea](doc:Fuentes.Linux.Kernel#ref-kb-os-threads). B emplea «paralelo» informalmente: multitarea no requiere simultaneidad física, aunque puede aprovechar varios núcleos. Se conserva C como respuesta CPS. [Red Hat: capas del SO](https://www.redhat.com/en/topics/linux/what-is-the-linux-kernel) · [Linux CFS](https://docs.kernel.org/scheduler/sched-design-CFS.html). IV.1. [Volver a la pregunta 61](doc:TAI.Examen.Y2023.S1#ref-q-cde623622b4773d2ff84610dead253aea78aa07d61824dead8b7a9e161986fd0) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kernel-system-calls">Llamadas al sistema y mediación</h3>

⚠ P61 D. Los procesos en espacio de usuario solicitan operaciones al núcleo con llamadas al sistema (p. ej., abrir o leer ficheros); el núcleo valida permisos, ejecuta el servicio y coordina acceso a recursos mediante sus controladores. No toda llamada implica E/S física inmediata. [Red Hat: funciones del kernel](https://www.redhat.com/en/topics/linux/what-is-the-linux-kernel) · [Linux syscall(2)](https://man7.org/linux/man-pages/man2/syscall.2.html). [Volver a la pregunta 61](doc:TAI.Examen.Y2023.S1#ref-q-cde623622b4773d2ff84610dead253aea78aa07d61824dead8b7a9e161986fd0) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-unix-2023-p62">Identidades y arranque</h2>

✅ 2023 P62 D (INCORRECTA). En UNIX/Linux, el proceso init tradicional (PID 1) inicializa el sistema, inicia y mantiene servicios del espacio de usuario. En muchos Linux modernos systemd actúa como init. Las instancias de gestor de servicios por usuario son distintas de la instancia de sistema; init no significa arranque de un usuario. [Documentación original systemd, descripción](https://www.freedesktop.org/software/systemd/man/latest/systemd.html). [Conceptos UNIX/Linux](doc:Fuentes.Linux.Kernel#ref-kb-unix-init). IV.1. [Volver a la pregunta 62](doc:TAI.Examen.Y2023.S1#ref-q-aead37b8e2ec1ac122dd1c7a64cec00ee56d863f174bf3ea83b32eb39fa2da67) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-unix-gid">GID — identificador de grupo</h3>

⚠ P62 A. Número que identifica un grupo. Un proceso dispone de identificadores de grupo reales y efectivos y puede pertenecer a grupos suplementarios; participan en decisiones de permisos. [Linux credentials(7)](https://man7.org/linux/man-pages/man7/credentials.7.html). [Volver a la pregunta 62](doc:TAI.Examen.Y2023.S1#ref-q-aead37b8e2ec1ac122dd1c7a64cec00ee56d863f174bf3ea83b32eb39fa2da67) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-unix-uid">UID — identificador de usuario</h3>

⚠ P62 B. Número que identifica un usuario. El UID real se refiere a la pertenencia del proceso; el UID efectivo influye en verificaciones de acceso. No es el identificador de proceso (PID). [Linux credentials(7)](https://man7.org/linux/man-pages/man7/credentials.7.html). [Volver a la pregunta 62](doc:TAI.Examen.Y2023.S1#ref-q-aead37b8e2ec1ac122dd1c7a64cec00ee56d863f174bf3ea83b32eb39fa2da67) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-unix-root">root — superusuario</h3>

⚠ P62 C. Cuenta administrativa privilegiada tradicional con UID 0; no toda actividad de administración exige iniciar sesión como root. Linux divide privilegios en capacidades, que pueden limitar o delegar operaciones. [Linux capabilities(7)](https://man7.org/linux/man-pages/man7/capabilities.7.html). [Volver a la pregunta 62](doc:TAI.Examen.Y2023.S1#ref-q-aead37b8e2ec1ac122dd1c7a64cec00ee56d863f174bf3ea83b32eb39fa2da67) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-virtualization-2023-p63">Ventajas de virtualización</h2>

✅ 2023 P63 B (FALSA). No existe una exigencia general de **aumentar inversión en hardware específico** para virtualizar. Se puede reutilizar hardware existente compatible y aprovechar mejor sus recursos. Sí hay requisitos del hipervisor (arquitectura, extensiones de virtualización si proceden, RAM, CPU, almacenamiento), y cargas concretas pueden requerir ampliación. [NIST SP 800-125 §2.1](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-125.pdf#page=10) · [RHEL 9, requisitos del anfitrión](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/configuring_and_managing_virtualization/assembly_enabling-virtualization-in-rhel-9_configuring-and-managing-virtualization). IV.2. [Volver a la pregunta 63](doc:TAI.Examen.Y2023.S1#ref-q-928c19223e717e566c19c1720406ff2b7f330ef0630b276545f8cab8044f5d45) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-virtualization-deployment">Despliegue de entornos</h3>

⚠ P63 A. Una VM puede prepararse como plantilla con configuración y sistema invitados; crear instancias a partir de ella facilita despliegues repetibles, pruebas y recuperación de entornos. Ejemplo histórico: [Red Hat Virtualization, plantillas](https://docs.redhat.com/en/documentation/red_hat_virtualization/4.2/html/virtual_machine_management_guide/chap-templates). No implica recomendar esa versión. [Volver a la pregunta 63](doc:TAI.Examen.Y2023.S1#ref-q-928c19223e717e566c19c1720406ff2b7f330ef0630b276545f8cab8044f5d45) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-virtualization-consolidation">Consolidación y aprovechamiento de hardware</h3>

⚠ P63 D. Distribuir CPU, memoria, almacenamiento y red entre distintas VM permite consolidar cargas y reducir capacidad ociosa. No garantiza una mejora en toda situación: existe sobrecarga y concentración de riesgo, y hay que dimensionar recursos. [NIST SP 800-125 §2.1](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-125.pdf#page=10). [Volver a la pregunta 63](doc:TAI.Examen.Y2023.S1#ref-q-928c19223e717e566c19c1720406ff2b7f330ef0630b276545f8cab8044f5d45) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
