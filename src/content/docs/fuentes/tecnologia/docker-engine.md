---
navigation:
  id: Fuentes.Docker.Engine
  parent: Fuentes
  order: 44110
title: "Docker Engine"
slug: fuentes/tecnologia/docker-engine
---

[Fuente candidata](https://docs.docker.com/reference/cli/docker/container/). Síntesis parcial ampliable; localizador editorial y contraste de examen pendientes.

## Ciclo de vida

create crea sin iniciar; run crea e inicia; start inicia un contenedor existente; stop detiene; rm elimina; ps lista activos y ps -a incluye detenidos.

<h2 id="ref-kb-docker-lifecycle-contraste">Contenedores: herramientas y operaciones Docker</h2>

Docker Engine gestiona contenedores; containerd es runtime de contenedores; Podman es un motor sin demonio central. Kubernetes orquesta, Nginx sirve/proxifica aplicaciones, Debian y Ubuntu son sistemas operativos. 
- `docker run`: crea e inicia, descarga la imagen si falta según política; `docker start` inicia contenedor existente; `docker exec` ejecuta en uno en marcha.
- `docker kill 3f7`: termina de inmediato por señal predeterminada SIGKILL; `docker stop` solicita parada ordenada antes de forzar.
- `docker rm 3f7`: elimina el contenedor detenido; `docker pull ImagenA`: descarga imagen del registro. No confundir imagen con contenedor.

Fuentes: [Referencia 1](https://docs.docker.com/reference/cli/docker/container/run) · [Referencia 2](https://docs.docker.com/reference/cli/docker/container/kill/) · [Referencia 3](https://docs.docker.com/reference/cli/docker/image/pull/) · [Referencia 4](https://containerd.io/) · [Referencia 5](https://podman.io/features).
