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

<h2 id="ref-kb-kubernetes-service-protocols">Contraste de estudio y exámenes</h2>

### Protocolos de Service

- El recurso Service permite exponer de forma estable servicios de red de los Pods. Para el campo `protocol` de un puerto de Service, los valores válidos son TCP (predeterminado), UDP y SCTP. SCTP necesita soporte en la red del clúster y no está soportado en nodos Windows; los LoadBalancer dependen del proveedor.
- HTTP/HTTPS son protocolos de aplicación, no alternativas al campo de protocolo de transporte indicado.
- **Relación histórica:** la pregunta de protocolos del supuesto II de 2024 no trata del plano de control. Su destino preciso es esta sección de objetos; la relación anterior se conserva en auditoría. La pregunta de 2026 sobre asignar un Pod a un nodo pertenece a Control plane: kube-scheduler decide la asignación según recursos y restricciones, etcd almacena estado, kube-apiserver da acceso a la API, kube-controller-manager ejecuta controladores.

[Kubernetes — Protocols for Services](https://kubernetes.io/docs/reference/networking/service-protocols/) · [Arquitectura de clúster](https://kubernetes.io/docs/concepts/architecture/).
