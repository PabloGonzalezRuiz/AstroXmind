---
navigation:
  id: Fuentes.Oracle.JVMS
  parent: Fuentes
  order: 45470
title: "Oracle — especificación JVM: bytecode y ejecución"
slug: fuentes/tecnologia/oracle-jvms
---

Fuente canónica parcial ampliable: [Java Virtual Machine Specification SE 18, capítulo 1](https://docs.oracle.com/javase/specs/jvms/se18/html/jvms-1.html). Programa III.2 y III.5.

<h2 id="ref-kb-java-bytecode">Bytecode y archivo class</h2>

⚠ 2023 P40 B (distractor ambiguo; CPS A). El compilador Java genera instrucciones de la máquina virtual (bytecode) contenidas en archivos binarios `.class` junto a metadatos. [Oracle, compilación Java](https://docs.oracle.com/cd/E26098_01/user.1112/e17455/prog_java.htm). El bytecode no equivale al código máquina nativo de la CPU: una JVM puede interpretarlo o compilarlo (por ejemplo JIT). El archivo binario incluye más que instrucciones. La expresión «código binario obtenido tras el proceso de compilación (Java)» admite una lectura técnicamente válida y no es falso que se obtenga bytecode al compilar Java. No consta una motivación oficial que resuelva la ambigüedad; no se cambia la letra A de la plantilla. [Volver a la pregunta 40](doc:TAI.Examen.Y2023.S1#ref-q-286d856155a6df564d14f666898fce76b44d7f02a04af88bb9ae973c0a8619f2) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-java-2023-si2">Java SE: acceso a miembros</h2>

✅ 2023 supuesto I P2 A. public permite acceso desde otros objetos cuando la clase y el módulo son accesibles; protected permite acceso en el paquete y bajo reglas de subclases; sin modificador, acceso de paquete; private restringe al ámbito de la clase envolvente. [JLS 17 §6.6](https://docs.oracle.com/javase/specs/jls/se17/html/jls-6.html#jls-6.6).

<h2 id="ref-java-2023-si3">Java SE: colecciones</h2>

✅ 2023 supuesto I P3 D. Set no admite duplicados según su contrato; List y Stack permiten duplicados; Collection es una interfaz general que no los prohíbe. [Java SE 17 Set](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Set.html).
