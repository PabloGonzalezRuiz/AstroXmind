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
