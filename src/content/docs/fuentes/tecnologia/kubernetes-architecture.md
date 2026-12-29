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

<h2 id="ref-kb-kubernetes-objects-contraste">Recursos básicos Kubernetes e identidad</h2>

Pod (unidad de ejecución), Service (acceso a cargas), Volume (almacenamiento asociado a un Pod) y Namespace (ámbito lógico) son los conceptos del ítem histórico que los denomina objetos básicos. Un volumen puede ser un campo del Pod; PersistentVolume es un objeto API independiente. En manifiestos, `apiVersion`, `kind`, `metadata` y normalmente `spec` describen el recurso; metadata incluye name, namespace cuando procede y UID asignado por el sistema. Los nombres se contextualizan por recurso y namespace.

Fuentes: [Referencia 1](https://kubernetes.io/docs/concepts/overview/working-with-objects/) · [Referencia 2](https://kubernetes.io/docs/concepts/storage/volumes/).

✅ Convocatoria 2023 · teoría ordinaria · pregunta 23 B. La clasificación didáctica histórica distingue **Pod, Service, Volume y Namespace** de controladores de nivel superior como Job y Deployment. Se conserva esa terminología: [copia histórica de la documentación de 2017, p. 355](https://leoh0.github.io/images/kubernetes-documents.pdf#page=355) (espejo, no publicación original autenticada); [documentación técnica Juniper](https://networkingdocs.hpe.com/documentation/en_US/day-one-books/topics/topic-map/kubernetes-basics.html). La API actual contiene más recursos: no interpretar la lista como exhaustiva ni «Volume» como recurso independiente en todos los casos.

| Concepto | Función |
| --- | --- |
| [Pod](https://kubernetes.io/docs/concepts/workloads/pods/) | Unidad mínima desplegable, uno o varios contenedores con recursos compartidos. |
| [Service](https://kubernetes.io/docs/concepts/services-networking/service/) | Acceso de red estable a la aplicación. |
| [Volume](https://kubernetes.io/docs/concepts/storage/volumes/) | Almacenamiento y acceso a ficheros para contenedores de un Pod. |
| [Namespace](https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/) | Ámbito lógico que agrupa y separa recursos dentro del clúster. |

«State» no figura como uno de los cuatro objetos de esa clasificación; el estado deseado/observado de los recursos es un concepto, no ese tipo básico. No confundir con StatefulSet, controlador distinto. IV.3. [Volver a la pregunta 23](doc:TAI.Examen.Y2023.S1#ref-q-b8b95b005ff83b77f8f0c56579d3e43495d3cc7b4fbf12ad9eb437c93a7dce08) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-k8s-job">Job</h2>

⚠ Distractor 2023 P23 C y D. Controlador de cargas que crea Pods para lograr un número especificado de terminaciones satisfactorias; la tarea acaba al conseguirlas. Es un objeto API real, no uno de los cuatro básicos de la clasificación histórica. [Job](https://kubernetes.io/docs/concepts/workloads/controllers/job/). [Volver a la pregunta 23](doc:TAI.Examen.Y2023.S1#ref-q-b8b95b005ff83b77f8f0c56579d3e43495d3cc7b4fbf12ad9eb437c93a7dce08) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-k8s-deployment">Deployment</h2>

⚠ Distractor 2023 P23 D. Controlador de cargas que mantiene el estado deseado de Pods mediante ReplicaSets y permite desplegar actualizaciones declarativas y escalar réplicas. Es un recurso real de nivel superior; no forma parte de aquella lista didáctica de cuatro. [Deployment](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/). [Volver a la pregunta 23](doc:TAI.Examen.Y2023.S1#ref-q-b8b95b005ff83b77f8f0c56579d3e43495d3cc7b4fbf12ad9eb437c93a7dce08) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-kubernetes-manifest-identity">Campos del manifiesto e identidad</h2>

✅ 2023 P65 D. El campo `metadata` contiene información de identidad: `name` (nombre), `namespace` cuando el recurso está en un ámbito y `uid` (identificador asignado por el servidor, único en el clúster). Kubernetes identifica por grupo API, tipo de recurso, namespace cuando procede y nombre; la versión API no distingue identidades. El nombre puede reutilizarse tras borrar el objeto; el UID de la nueva instancia es distinto. Labels y anotaciones no son identificadores necesariamente únicos. [Kubernetes: campos requeridos](https://kubernetes.io/docs/concepts/overview/working-with-objects/#required-fields) · [Object Names and IDs](https://kubernetes.io/docs/concepts/overview/working-with-objects/names/). [Recursos y manifiestos](doc:Fuentes.Kubernetes.Architecture#ref-kb-kubernetes-objects-contraste). IV.3. [Volver a la pregunta 65](doc:TAI.Examen.Y2023.S1#ref-q-b4bf32f1b76134c229c82df9b69754a77bf5f819c86c848637aa0fd7816238f4) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-k8s-kind">kind — tipo de objeto</h3>

⚠ P65 A. Indica el tipo de objeto a crear o gestionar, por ejemplo Pod o Deployment. Distingue la clase, no individualiza un objeto dentro de ella. [Kubernetes: Required fields](https://kubernetes.io/docs/concepts/overview/working-with-objects/#required-fields). [Volver a la pregunta 65](doc:TAI.Examen.Y2023.S1#ref-q-b4bf32f1b76134c229c82df9b69754a77bf5f819c86c848637aa0fd7816238f4) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-k8s-spec">spec — estado deseado</h3>

⚠ P65 B. Cuando el objeto dispone de spec, se describen las características y estado deseado de la carga: por ejemplo imagen de contenedor de un Pod o réplicas de un Deployment. status refleja estado observado cuando existe. No es el campo general de identificación. [Kubernetes: Required fields](https://kubernetes.io/docs/concepts/overview/working-with-objects/#required-fields). [Volver a la pregunta 65](doc:TAI.Examen.Y2023.S1#ref-q-b4bf32f1b76134c229c82df9b69754a77bf5f819c86c848637aa0fd7816238f4) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-k8s-api-version">apiVersion — grupo y versión de API</h3>

⚠ P65 C. Indica grupo y versión de API con los que se representa el recurso, por ejemplo apps/v1 (v1 para grupo principal). Distintas versiones de la API de un mismo recurso no crean identidades diferentes por sí solas. [Kubernetes: campos requeridos](https://kubernetes.io/docs/concepts/overview/working-with-objects/#required-fields) · [Object Names and IDs](https://kubernetes.io/docs/concepts/overview/working-with-objects/names/). [Volver a la pregunta 65](doc:TAI.Examen.Y2023.S1#ref-q-b4bf32f1b76134c229c82df9b69754a77bf5f819c86c848637aa0fd7816238f4) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
