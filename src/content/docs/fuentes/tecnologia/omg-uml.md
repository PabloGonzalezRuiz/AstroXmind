---
navigation:
  id: Fuentes.OMG.UML
  parent: Fuentes
  order: 45350
title: "OMG — Unified Modeling Language"
slug: fuentes/tecnologia/omg-uml
---

[Fuente de referencia](https://www.omg.org/spec/UML/). Esqueleto documental parcial de laboratorio: recuperación de contenido de ACCEPT-01; no es transcripción literal ni certificación semántica. Los localizadores externos y la vigencia se revisan antes de aprobar el recorrido.

<h2 id="ref-kb-uml">UML y diagramas de interacción</h2>

- Modela estructura (clases, componentes) y comportamiento (actividades, estados, casos de uso, interacción).
- Interacción describe escenarios mediante mensajes entre participantes: secuencia y comunicación. En MÉTRICA v3 estudiar la terminología específica de diagramas de interacción.

[Referencia 1](https://www.omg.org/spec/UML/) · Conocimiento histórico; relación con exámenes candidata.

<h2 id="ref-kb-uml-contraste">UML: interacción y versión de referencia</h2>

- UML modela estructura y comportamiento, no solo estática. Diagramas de interacción incluyen secuencia (mensajes ordenados temporalmente) y comunicación.
- MÉTRICA v3: un diagrama de interacción desarrolla un escenario de un caso de uso; para representar la sucesión de autenticación, firma, persistencia, registro y justificante, el diagrama de secuencia es el adecuado.
- En la pregunta CPS 2023, supuesto I, 7, opción 2.5 era la familia seleccionada. La especificación formal vigente en el catálogo OMG es 2.5.1 (diciembre de 2017); no confundir versión histórica ofrecida y revisión publicada.

Fuentes: [Referencia 1](https://www.omg.org/spec/UML/) · [Referencia 2](https://administracionelectronica.gob.es/content/dam/pae/pae-home/documentos/documentacion/metodologias-y-guias/metricav3/METRICA_V3_Tecnicas.pdf).

✅ 2023 P46 A. [MÉTRICA v3, Diagrama de Interacción, p.47](https://administracionelectronica.gob.es/content/dam/pae/pae-home/documentos/documentacion/metodologias-y-guias/metricav3/METRICA_V3_Tecnicas.pdf#page=48) establece el concepto que ya consta arriba: los objetos cooperan intercambiando mensajes para realizar un escenario concreto del caso de uso (comportamiento dinámico). El diagrama de secuencia enfatiza el orden temporal; el de comunicación enfatiza vínculos y mensajes. No es lo mismo que [casos de uso](doc:Fuentes.OMG.UML#ref-kb-uml-use-case), [flujo de datos](doc:Fuentes.METRICA.V3.Tecnicas#ref-kb-dfd) ni [representación libre](doc:Fuentes.METRICA.V3.Tecnicas#ref-metrica-diagrama-representacion). III.4. [Volver a la pregunta 46](doc:TAI.Examen.Y2023.S1#ref-q-22209242996440d90b820ca8dfb0d8cd7b0a403c89b58d42c5d70125bd7d7a10) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-uml-use-case">Diagrama de casos de uso</h3>

⚠ 2023 P46 D. Modela las funcionalidades ofrecidas desde la perspectiva del usuario y los actores externos que participan, con sus relaciones. No detalla por sí solo todos los mensajes de un escenario concreto. Una descripción textual del caso de uso puede enumerar escenarios. Ejemplo: «Presentar solicitud» y el actor solicitante; la secuencia de mensajes para una presentación concreta pertenece a interacción. [MÉTRICA v3, pp. 7–10](https://administracionelectronica.gob.es/content/dam/pae/pae-home/documentos/documentacion/metodologias-y-guias/metricav3/METRICA_V3_Tecnicas.pdf#page=10). [Volver a la pregunta 46](doc:TAI.Examen.Y2023.S1#ref-q-22209242996440d90b820ca8dfb0d8cd7b0a403c89b58d42c5d70125bd7d7a10) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-uml-2023-si1">Supuesto I 2023: contraste</h2>

✅ 2023 supuesto I P1 C. En este caso cada solicitud corresponde a exactamente un trámite y un trámite puede recibir cero o muchas solicitudes. En una asociación binaria, la multiplicidad próxima a una clase indica cuántas instancias de esa clase pueden relacionarse con una instancia de la otra. [OMG UML 2.5.1](https://www.omg.org/spec/UML/2.5.1/PDF#page=77).

**Figura original comprobada:** [cuestionario 2022–TAI-L, página 8](https://academiairigoyen.com/wp-content/uploads/2023/12/Cuestionario-TAI-L_2023.pdf#page=8). El recuadro SR&gt;T está físicamente junto a Solicitud Representación y T&gt;SR junto a Trámite. No interpretar las etiquetas como flechas de navegabilidad.

| Recuadro | Significado | Multiplicidad |
| --- | --- | --- |
| SR&gt;T | Solicitudes por trámite | 0..N (en UML formal, 0..*) |
| T&gt;SR | Trámites por solicitud | 1 |

A impone una solicitud por trámite; B invierte los extremos; D impone al menos una solicitud por trámite y permite cero o varios trámites por solicitud. La asociación independiente con Notificación no determina la relación solicitada. Programa III.4. [Volver a la pregunta 1](doc:TAI.Examen.Y2023.S3#ref-q-c44036f7cc9fa7671926b9b77cecc96a9dd1c9309098ec09d7be1f250d0dc071) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-uml-2023-si7">Versiones UML</h2>

✅ 2023 supuesto I P7 A según CPS. **Matiz de versión:** 2.5 fue la alternativa más reciente ofrecida; la última revisión formal que muestra OMG es 2.5.1 (diciembre de 2017), ya publicada al celebrarse el examen. No memorizar que la última versión exacta sea 2.5.

| Versión | Adopción OMG |
| --- | --- |
| [2.4](https://www.omg.org/spec/UML/2.4) | Marzo de 2011 |
| 2.4.1 | Julio de 2011 |
| [2.5](https://www.omg.org/spec/UML/2.5) | Mayo de 2015 |
| 2.5.1 | Diciembre de 2017 |
| 3.0 | No figura como versión formal publicada en el catálogo consultado. |

[Catálogo oficial OMG](https://www.omg.org/spec/UML/). Reutiliza [contexto de UML e interacción](doc:Fuentes.OMG.UML#ref-kb-uml-contraste). Programa III.4. [Volver a la pregunta 7](doc:TAI.Examen.Y2023.S3#ref-q-dd615d16aba35691d6f12ab9f07c514179f70b8b562995045de105fd6a67f53c) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-uml-2023-si8">Diagramas estructurales</h2>

✅ 2023 supuesto I P8 B. El diagrama de componentes describe cómo se divide el software en módulos/componentes sustituibles, sus interfaces ofrecidas/requeridas y las dependencias entre ellos. Ejemplo: componente de notificaciones depende del de gestión de solicitudes mediante una interfaz. [OMG UML 2.5.1](https://www.omg.org/spec/UML/) · [IBM, diagramas de componentes](https://www.ibm.com/docs/en/dma?topic=diagrams-component). Programa III.4. [Volver a la pregunta 8](doc:TAI.Examen.Y2023.S3#ref-q-3ab37050ca6f90878ba822d89349c552b67b1af21e35af0bb9155b354cf434a3) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-uml-class">Diagrama de clases</h3>

⚠ 2023 supuesto I P8 A. Estructura estática: clases, atributos, operaciones y relaciones (asociación, generalización, etc.). [IBM](https://www.ibm.com/docs/en/dma?topic=diagrams-class). Véase [multiplicidades y asociación](doc:Fuentes.OMG.UML#ref-uml-2023-si1). [Volver a la pregunta 8](doc:TAI.Examen.Y2023.S3#ref-q-3ab37050ca6f90878ba822d89349c552b67b1af21e35af0bb9155b354cf434a3) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-uml-deployment">Diagrama de despliegue</h3>

⚠ 2023 supuesto I P8 C. Organización física/lógica de ejecución: nodos/dispositivos, entornos de ejecución, caminos de comunicación y artefactos desplegados. Los artefactos pueden manifestar componentes; no confundir estructura modular con infraestructura de ejecución. [IBM](https://www.ibm.com/docs/en/dma?topic=diagrams-creating-deployment). [Volver a la pregunta 8](doc:TAI.Examen.Y2023.S3#ref-q-3ab37050ca6f90878ba822d89349c552b67b1af21e35af0bb9155b354cf434a3) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-uml-object">Diagrama de objetos</h3>

⚠ 2023 supuesto I P8 D. Instantánea de instancias de clasificadores y de sus enlaces/valores en un momento determinado; una clase es el tipo, un objeto la instancia. [OMG InstanceSpecification](https://www.omg.org/spec/UML/2.5.1/PDF#page=169) · [IBM](https://www.ibm.com/docs/en/dma?topic=diagrams-object). [Volver a la pregunta 8](doc:TAI.Examen.Y2023.S3#ref-q-3ab37050ca6f90878ba822d89349c552b67b1af21e35af0bb9155b354cf434a3) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
