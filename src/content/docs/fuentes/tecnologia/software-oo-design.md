---
navigation:
  id: Fuentes.Software.OODesign
  parent: Fuentes
  order: 45490
title: "Diseño orientado a objetos — responsabilidades y métricas"
slug: fuentes/tecnologia/software-oo-design
---

Fuente canónica didáctica parcial ampliable · III.4. Diferenciar las técnicas y patrones de diseño de las métricas de estructura.

<h2 id="ref-kb-oop-design">OOD — diseño orientado a objetos</h2>

⚠ 2023 P44 A. Object-Oriented Design: actividad de diseñar la solución en términos de objetos, clases, responsabilidades y colaboraciones. Es el ámbito general donde se aplican los patrones GRASP; no el nombre de ese conjunto específico. [Craig Larman, diseño y responsabilidades](https://www.informit.com/articles/article.aspx?p=360440&seqNum=2). [Volver a la pregunta 44](doc:TAI.Examen.Y2023.S1#ref-q-3375f3523d2d4476fd045ff5536dd1c55638fc0e9b4f65b35a104ec6f4f311e6) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-grasp">GRASP — asignación de responsabilidades</h2>

✅ 2023 P44 B. General Responsibility Assignment Software Patterns (también Principles según Larman): principios/patrones generales que orientan qué objeto debe asumir cada responsabilidad de una solución OO. Por ejemplo, Information Expert asigna una responsabilidad al objeto que dispone de la información necesaria; Creator orienta la elección de qué objeto crea a otro según sus relaciones. No confundir con una metodología completa de desarrollo ni con medición de dependencias. [Larman, Applying UML and Patterns, §16.4](https://www.oreilly.com/library/view/applying-uml-and/0130925691/0130925691_ch16lev1sec5.html) · [extracto 3.ª edición](https://www.informit.com/articles/article.aspx?p=360440&seqNum=2) · [índice original y expansión](https://www.oreilly.com/library/view/applying-uml-and/0131489062/apa.html). [Volver a la pregunta 44](doc:TAI.Examen.Y2023.S1#ref-q-3375f3523d2d4476fd045ff5536dd1c55638fc0e9b4f65b35a104ec6f4f311e6) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-booch">Método Booch</h2>

⚠ 2023 P44 C. Método de análisis y diseño orientado a objetos de Grady Booch, con proceso y notación propios. Con OMT (Rumbaugh) y OOSE (Jacobson) contribuyó a la unificación de UML, adoptado por OMG en 1997. No es el nombre de los patrones de asignación de responsabilidades de Larman. [Historia oficial de UML, OMG](https://www.omg.org/uml/why-uml-is-important.htm). [Volver a la pregunta 44](doc:TAI.Examen.Y2023.S1#ref-q-3375f3523d2d4476fd045ff5536dd1c55638fc0e9b4f65b35a104ec6f4f311e6) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-fanin-fanout">Fan-in y fan-out</h2>

⚠ 2023 P44 D. Métricas de estructura/acoplamiento basadas en entradas y salidas de información o dependencias respecto a un componente. Fan-in mide entradas; fan-out mide salidas. En la variante de grafo de llamadas se cuentan llamadores y llamados, respectivamente; en el modelo de flujo de Henry y Kafura también se cuentan los flujos locales y las estructuras globales leídas o escritas, respectivamente. Ejemplo de grafo: dos módulos llaman a M y M llama a tres módulos distintos: fan-in 2, fan-out 3 con ese criterio de recuento. No son el nombre de un conjunto de patrones de asignación de responsabilidades. [Wake y Henry, TR 88-8, p.5](https://eprints.cs.vt.edu/archive/00000093/01/TR-88-08.pdf#page=9). [Volver a la pregunta 44](doc:TAI.Examen.Y2023.S1#ref-q-3375f3523d2d4476fd045ff5536dd1c55638fc0e9b4f65b35a104ec6f4f311e6) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-pattern-2023-si6">Patrones de diseño</h2>

✅ 2023 supuesto I P6 A. Adapter es un patrón **estructural** del catálogo GoF: hace compatible la interfaz de un componente existente con la que espera el cliente. Por ejemplo, una clase adaptadora implementa la interfaz de comprobación que usa el nuevo sistema y delega en la librería heredada, transformando llamadas y parámetros si hace falta. Se reutiliza el componente sin cambiar su implementación; si la interfaz ya fuera compatible, no haría falta un adaptador. [GoF, catálogo original](https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780321770462) · [capítulo 4](https://www.oreilly.com/library/view/design-patterns-elements/0201633612/ch04.html). III.4. [Volver a la pregunta 6](doc:TAI.Examen.Y2023.S3#ref-q-6040767f8c7790cad86dace556be194184d00df0a97564a6e696c786d9d4c7a1) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-pattern-singleton">Singleton</h3>

⚠ 2023 supuesto I P6 B. Patrón creacional que controla la creación de una única instancia en el ámbito previsto y proporciona un punto de acceso. No garantiza unicidad global distribuida ni convierte interfaces. [GoF, p.127](https://www.oreilly.com/library/view/design-patterns-elements/0201633612/front.html). [Volver a la pregunta 6](doc:TAI.Examen.Y2023.S3#ref-q-6040767f8c7790cad86dace556be194184d00df0a97564a6e696c786d9d4c7a1) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-pattern-chain">Chain of Responsibility</h3>

⚠ 2023 supuesto I P6 C. Patrón de comportamiento: desacopla emisor y receptor mediante una cadena de manejadores que pueden tratar o reenviar la petición. No es el patrón destinado a reutilizar una API con interfaz incompatible. [Definición GoF reproducida en referencia editorial](https://www.oreilly.com/library/view/spring-5-design/9781788299459/08ca6a35-e102-41bb-8fff-f600d2e61111.xhtml). [Volver a la pregunta 6](doc:TAI.Examen.Y2023.S3#ref-q-6040767f8c7790cad86dace556be194184d00df0a97564a6e696c786d9d4c7a1) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-pattern-iterator">Iterator</h3>

⚠ 2023 supuesto I P6 D. Patrón de comportamiento que facilita el recorrido de elementos de un agregado sin revelar su estructura interna; separa traversal y representación. [Definición GoF reproducida en referencia editorial](https://www.oreilly.com/library/view/spring-5-design/9781788299459/1f899b35-c18c-4007-8308-cd3c8dfc49f8.xhtml). [Volver a la pregunta 6](doc:TAI.Examen.Y2023.S3#ref-q-6040767f8c7790cad86dace556be194184d00df0a97564a6e696c786d9d4c7a1) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
