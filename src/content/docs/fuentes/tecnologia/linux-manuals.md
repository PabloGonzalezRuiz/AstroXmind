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

<span id="ref-kb-linux-tar"></span>

## tar(1)

-c crea, -x extrae, -t lista, -f indica archivo, -z usa gzip. tar agrupa archivos; compresión es opcional.

<span id="ref-kb-linux-uname"></span>

## uname(1)

-a muestra información general, -r versión de lanzamiento del núcleo, -s nombre del núcleo, -m arquitectura.

<span id="ref-kb-linux-cron"></span>

## crontab(5)

Programación periódica: minuto, hora, día del mes, mes y día de la semana, seguidos del comando. En crontab del sistema puede existir un campo de usuario adicional. `crontab -e` edita la tabla del usuario. Referencia candidata: https://man7.org/linux/man-pages/man5/crontab.5.html.

## apt(8)

`apt update` actualiza índices; `apt upgrade` actualiza paquetes instalados; `apt install` instala paquetes. Referencia candidata: https://manpages.debian.org/apt. La referencia histórica `kb-apt` del examen de 2024 alude en realidad a [amenaza avanzada persistente](doc:Fuentes.CCN.Soluciones#ref-kb-apt-contraste), no a esta herramienta.

<span id="ref-kb-linux-audit"></span>

## auditd(8)

Demonio que recibe eventos del subsistema de auditoría Linux y los registra; auditctl gestiona reglas y ausearch consulta eventos. Referencia candidata: https://man7.org/linux/man-pages/man8/auditd.8.html.

<span id="ref-kb-systemd-services"></span>

## systemctl(1)

start y stop controlan la ejecución; enable y disable configuran activación automática; status consulta estado; daemon-reload recarga definiciones de unidades. Referencia candidata: https://www.freedesktop.org/software/systemd/man/latest/systemctl.html.

<span id="ref-kb-linux-tail"></span>

## tail(1)

Muestra las últimas diez líneas por defecto; -n selecciona cantidad y -f sigue el crecimiento del archivo. Referencia candidata: https://www.gnu.org/software/coreutils/manual/html_node/tail-invocation.html.

<span id="ref-kb-tcpdump"></span>

## tcpdump(8)

Captura paquetes mediante filtros; -i selecciona interfaz, -n evita resolución, -w guarda captura y -r lee una captura. Referencia candidata: https://www.tcpdump.org/manpages/tcpdump.1.html.

<h2 id="ref-kb-linux-tcp-diagnostics-contraste">Sondas de TCP y sockets en escucha</h2>

- `ss -ltn`: sockets TCP que escuchan, números sin resolución de nombre; `-p` muestra procesos cuando permitido.
- `nc -vz 10.30.20.30 3306`: prueba conexión TCP (Ncat/Netcat; modo sin transferencia de aplicación, verbose) a un destino autorizado. No necesita cliente MySQL; ICMP ping no prueba el puerto TCP.
- `route -n` consulta rutas; `arp -an` consulta caché ARP; `hostnamectl` describe/configura hostname, no lista sockets.

Fuentes: [Referencia 1](https://nmap.org/book/ncat-man.html) · [Referencia 2](https://man7.org/linux/man-pages/man8/ss.8.html).

<h2 id="ref-kb-linux-fsck-contraste">fsck: reparación automática</h2>

En la situación de examen de 2023, partición /dev/sda8 no montada, `fsck -y /dev/sda8` expresa aceptar automáticamente las reparaciones si el comprobador del sistema de archivos admite la opción. No aplicar indiscriminadamente: confirmar dispositivo, tipo de sistema de archivos, estado desmontado y copia de seguridad antes de reparar.

Fuentes: [Referencia 1](https://man7.org/linux/man-pages/man8/fsck.8.html).

<h2 id="ref-tcpdump-2023-sii15">Captura de paquetes</h2>

✅ 2023 supuesto II P15 C. tcpdump -i eth1 -w fichero.out captura en eth1 y escribe el archivo. -i any selecciona múltiples interfaces y -o no es la opción de escritura. snoop es una herramienta real de Solaris; usa -o para salida, no -w. [tcpdump](https://www.tcpdump.org/manpages/tcpdump.1.html).

En Linux `tcpdump -i eth1 -w fichero.out`: -i interfaz específica, -w escribe paquetes sin representación textual, -r permite leer captura después. `-i any` captura en pseudo-interfaz de varias interfaces y no restringe a eth1. [tcpdump(8)](https://man7.org/linux/man-pages/man8/tcpdump.8.html). Snoop es real en Solaris, no la herramienta Linux del supuesto; sintaxis `snoop -d dispositivo -o archivo` ([Oracle](https://docs.oracle.com/cd/E88353_01/html/E72487/snoop-8.html)), -w no documentado y any no equivale a eth1. Oracle marca snoop obsoleto; no confundir sus opciones con las de tcpdump. No ejecutar captura sobre redes ajenas. IV.1/IV.8–9. [Volver a la pregunta 15](doc:TAI.Examen.Y2023.S5#ref-q-4f9b58ecf9d2af7324ad6db4fa121a30492350267c8faac1a3b63fbbad6679fc) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
