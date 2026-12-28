---
navigation:
  id: Fuentes.Linux.Manuals
  parent: Fuentes
  order: 44040
title: "Linux — manuales de comandos"
slug: fuentes/tecnologia/linux-manuals
---

[Fuente candidata](https://man7.org/linux/man-pages/). Síntesis parcial ampliable; localizadores editoriales y contraste de examen pendientes.

## ss(8)

ss muestra sockets; -t selecciona TCP, -l escucha, -n evita resolución de nombres, -p muestra procesos cuando hay permisos. netstat es una alternativa histórica.

## fsck(8)

Comprueba y, según opciones y sistema de archivos, repara sistemas de archivos. Evitar reparación sobre sistemas montados en escritura.

## tar(1)

-c crea, -x extrae, -t lista, -f indica archivo, -z usa gzip. tar agrupa archivos; compresión es opcional.

## uname(1)

-a muestra información general, -r versión de lanzamiento del núcleo, -s nombre del núcleo, -m arquitectura.

## crontab(5)

Programación periódica: minuto, hora, día del mes, mes y día de la semana, seguidos del comando. En crontab del sistema puede existir un campo de usuario adicional. `crontab -e` edita la tabla del usuario. Referencia candidata: https://man7.org/linux/man-pages/man5/crontab.5.html.

## apt(8)

`apt update` actualiza índices; `apt upgrade` actualiza paquetes instalados; `apt install` instala paquetes. Referencia candidata: https://manpages.debian.org/apt.

## auditd(8)

Demonio que recibe eventos del subsistema de auditoría Linux y los registra; auditctl gestiona reglas y ausearch consulta eventos. Referencia candidata: https://man7.org/linux/man-pages/man8/auditd.8.html.

## systemctl(1)

start y stop controlan la ejecución; enable y disable configuran activación automática; status consulta estado; daemon-reload recarga definiciones de unidades. Referencia candidata: https://www.freedesktop.org/software/systemd/man/latest/systemctl.html.

## tail(1)

Muestra las últimas diez líneas por defecto; -n selecciona cantidad y -f sigue el crecimiento del archivo. Referencia candidata: https://www.gnu.org/software/coreutils/manual/html_node/tail-invocation.html.

## tcpdump(8)

Captura paquetes mediante filtros; -i selecciona interfaz, -n evita resolución, -w guarda captura y -r lee una captura. Referencia candidata: https://www.tcpdump.org/manpages/tcpdump.1.html.
