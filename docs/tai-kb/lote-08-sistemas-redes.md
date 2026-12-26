# Lote 08 — Sistemas y redes
Convocatoria 2025, ordinario 23-05-2026, turno libre, supuesto II, reserva=false. Borrador.

## kb-dhcp-relay
DHCP asigna parámetros IP; cliente y servidor usan UDP 68 y 67 respectivamente. Los broadcasts iniciales no atraviesan routers normalmente. Un relay reenvía solicitudes entre subredes; giaddr permite identificar subred cliente. Cisco IOS: interface Vlan10; ip helper-address 10.30.20.5. Configurar en interfaz de capa 3 que recibe solicitudes, no en servidor remoto. ip helper-address puede reenviar otros servicios UDP según configuración. Reutilizar kb-ipv4-cidr y kb-ipv4-limites como contexto. Fuente https://www.rfc-editor.org/rfc/rfc2131

## kb-linux-routing
ip route show muestra tabla de rutas IPv4 principal por defecto; ip -6 route show para IPv6; ip route show table all para todas. Ejemplo default via 10.30.16.1 dev eth0. ip route get DESTINO consulta decisión efectiva del kernel, incluyendo interfaz y siguiente salto cuando corresponde. route print es Windows; netstat -p tcp no es equivalente. Reutilizar conocimientos IPv4. Fuente https://man7.org/linux/man-pages/man8/ip-route.8.html

## kb-systemd-services
systemctl enable nginx habilita arranque automático mediante enlaces de instalación de unidad; no inicia necesariamente ahora. start inicia ahora; stop detiene; disable elimina habilitación; enable --now combina habilitación e inicio; status consulta estado; is-enabled consulta habilitación. mask impide activación. daemon-reload recarga definiciones de unidades. Fuente https://www.freedesktop.org/software/systemd/man/latest/systemctl.html

## kb-docker-lifecycle
Contenedor es instancia de imagen. docker kill 3f7 envía SIGKILL por defecto al proceso principal; docker stop solicita parada ordenada y fuerza tras timeout si necesario. docker rm 3f7 elimina contenedor detenido, no imagen; docker rm -f fuerza eliminación de contenedor activo, con riesgo de pérdida de datos no persistidos. docker ps lista activos, -a incluye detenidos. docker image rm elimina imágenes. Separar subapartados parada y eliminación con referencias individuales. Próximo lote podrá ampliar imágenes sin duplicar ciclo de vida. Fuente https://docs.docker.com/reference/cli/docker/container/kill/ y https://docs.docker.com/reference/cli/docker/container/rm/

## METADATA-01
| Unidad | Origen | ID A | ID B | Respuesta técnica / provisional A |
|---|---|---|---|---|
| kb-dhcp-relay | directo | Libre-2026-2026Libre1Mod1:supuesto ii:0:4 | Libre-2026-2026Libre1Mod2:supuesto ii:0:4 | a |
| kb-linux-routing | directo | Libre-2026-2026Libre1Mod1:supuesto ii:0:5 | Libre-2026-2026Libre1Mod2:supuesto ii:0:5 | c |
| kb-systemd-services | directo | Libre-2026-2026Libre1Mod1:supuesto ii:0:6 | Libre-2026-2026Libre1Mod2:supuesto ii:0:9 | a |
| kb-docker-lifecycle | directo | Libre-2026-2026Libre1Mod1:supuesto ii:0:7 | Libre-2026-2026Libre1Mod2:supuesto ii:0:7 | a |
| kb-docker-lifecycle | directo | Libre-2026-2026Libre1Mod1:supuesto ii:0:8 | Libre-2026-2026Libre1Mod2:supuesto ii:0:8 | b |
Frecuencia ordinaria: DHCP 1, rutas 1, systemd 1, Docker 2; reserva 0; un año cada unidad, cero certificadas. A5 texto completo pendiente (respuesta c visible en registro precedente a A6); B5 texto recuperado. A4/A6/A7/A8 y B4/B5/B7/B8/B9 recuperados; equivalencias candidatas por contenido e inventario. UID A4 q-8faac061c6f2d8968c4affe9315fd9d3daee5e364eb9a75ec793c5fca2d9ca67; A5 q-a60e01ef85934524d486343ea099ed6a6fc8d0b7337416f027b7c41ca70dc2ad; A6 q-24d1502b484f3db68779f1e1f675d7a38505ca32d31aa49b2dbad917c3fe9a04; A7 q-20c0e957070866f0eaa3d23d0ce3c1f324ba3f18f248ee153c4c9ada6d60ee52; A8 q-23b43d2345b87791fba3e52e18c053b94d58177bc44828907143270bb40fa5e5; B7 q-1a1cd4dc2b5756ea04dfe6bb1cdeae31fce346e5bcdbd85d7a83c6335d4f20e4; B8 q-b545ebfcdbbc5c24fa38fab968b81581c5a98beb627cea915af8d1c59ba7c2c9; B9 q-19f8413e74e2314ead8ea86aaf9c28b060dacf762be2adf12e5fec47f4b2212b. B4/B5 UID pendiente. Códigos editoriales pendientes; grupo provisional pareja IDs. Asociaciones candidatas IV.7, IV.1, IV.3. Fuentes técnicas no abiertas, comandos no ejecutados, definitivas no cotejadas. Siguiente lote II A9–13, incluyendo Docker pull A9/B6 y consulta ruta efectiva B10 (confirmar A); reutilizar unidades.

## Ampliación LOTE-09 — unidades existentes
### kb-docker-lifecycle
Imágenes: docker pull imagen[:tag] descarga desde registro (Docker Hub por defecto para nombres no cualificados); docker image ls lista imágenes locales; docker run crea e inicia contenedor, descargando imagen si falta según política. El nombre ImagenA del examen es esquemático: repositorios reales requieren minúsculas. Fuente de consulta https://docs.docker.com/reference/cli/docker/image/pull/
### kb-linux-routing
ip route get 10.30.20.30 consulta ruta efectiva del kernel, sin enviar una sonda de conectividad; puede mostrar dev, via y src. Diferenciar ip route show (tabla) de get (resolución de destino).
### METADATA-01 actualización acumulada (prevalece sobre recuentos anteriores)
| Unidad | A | B | Provisional A | Frecuencia ordinaria acumulada |
|---|---|---|---|---:|
| kb-docker-lifecycle | Libre-2026-2026Libre1Mod1:supuesto ii:0:9 | Libre-2026-2026Libre1Mod2:supuesto ii:0:6 | d | 3 |
| kb-linux-routing | Libre-2026-2026Libre1Mod1:supuesto ii:0:11 | Libre-2026-2026Libre1Mod2:supuesto ii:0:10 | b | 2 |
UID A9 q-0bb7567bd4297cb80a5740831528de05dc8ab14da32fde1efafcec0949287841; A11 q-68c0aede4ee86fff4e62b9c87c6195b0691e73fd52e7c59178adc66b6da542aa. B UID pendientes; B10 enunciado recuperado, opciones pendientes. Origen directo, convocatoria 2025, examen 23-05-2026, no reserva, un año, cero certificadas, código editorial pendiente. Ocurrencias acumuladas Docker 6, rutas 4. Véase lote 09 para resto.

LOTE-14: kb-docker-lifecycle incorpora docker run A64/B67 hash coincidente, frecuencia ordinaria 4, reserva 0. Véase [lote 14](lote-14-virtualizacion.md).

## CERT-04B — Identidad verificada contra bank.json
Prevalece sobre pendientes anteriores. Parejas A/B del supuesto II ordinario.

| A/B | UID A | UID B | A provisional |
|---|---|---|---|
| 4/4 | q-8faac061c6f2d8968c4affe9315fd9d3daee5e364eb9a75ec793c5fca2d9ca67 | q-2f330cb5aed3413ae7c2fe4f46d1a9d1266c09535b57d201d80b3c90600568d0 | a |
| 5/5 | q-a60e01ef85934524d486343ea099ed6a6fc8d0b7337416f027b7c41ca70dc2ad | q-cd5e67fed7ba881022d9542525fd1ddb66287f5657e1978f4e4cd7c42e3a2483 | c |
| 6/9 | q-24d1502b484f3db68779f1e1f675d7a38505ca32d31aa49b2dbad917c3fe9a04 | q-19f8413e74e2314ead8ea86aaf9c28b060dacf762be2adf12e5fec47f4b2212b | a |
| 7/7 | q-20c0e957070866f0eaa3d23d0ce3c1f324ba3f18f248ee153c4c9ada6d60ee52 | q-1a1cd4dc2b5756ea04dfe6bb1cdeae31fce346e5bcdbd85d7a83c6335d4f20e4 | a |
| 8/8 | q-23b43d2345b87791fba3e52e18c053b94d58177bc44828907143270bb40fa5e5 | q-b545ebfcdbbc5c24fa38fab968b81581c5a98beb627cea915af8d1c59ba7c2c9 | b |
Todas las parejas de esta tabla tienen duplicate_group idéntico.
