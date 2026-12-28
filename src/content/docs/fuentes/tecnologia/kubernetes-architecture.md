---
navigation:
  id: Fuentes.Kubernetes.Architecture
  parent: Fuentes
  order: 44130
title: "Kubernetes — arquitectura"
slug: fuentes/tecnologia/kubernetes-architecture
---

[Fuente candidata](https://kubernetes.io/docs/concepts/architecture/). Síntesis parcial ampliable; localizador editorial y contraste de examen pendientes.

## Control plane

kube-apiserver expone la API; etcd almacena estado; kube-scheduler asigna pods a nodos; kube-controller-manager ejecuta controladores. kubelet opera en nodos.

## Objetos Kubernetes

Pod: unidad de ejecución; Deployment: gestión declarativa de réplicas y actualizaciones; Service: acceso estable a pods; ConfigMap y Secret: configuración y datos sensibles respectivamente. Referencia candidata: https://kubernetes.io/docs/concepts/overview/working-with-objects/.
