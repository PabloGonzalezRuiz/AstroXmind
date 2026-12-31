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

✅ 2023 supuesto I P2 A. En **Java SE 17**, un atributo de clase declarado public permite el acceso directo si la clase/tipo es accesible; un módulo puede restringir exportaciones de paquetes. [JLS 17 §6.6.1](https://docs.oracle.com/javase/specs/jls/se17/html/jls-6.html#jls-6.6.1) y [§6.6.2](https://docs.oracle.com/javase/specs/jls/se17/html/jls-6.html#jls-6.6.2).

| Modificador del miembro de clase | Acceso |
| --- | --- |
| public | Desde código que pueda acceder al tipo que declara el miembro. |
| protected | Mismo paquete; fuera del paquete, solo conforme a las reglas de subclases y acceso protegido. |
| Sin modificador | Dentro del mismo paquete (package-private). |
| private | Dentro del cuerpo de la clase/interfaz de nivel superior que encierra la declaración, incluidas sus clases anidadas. |

No confundir visibilidad de campos con clases de nivel superior o miembros de interfaces. La respuesta identifica el modificador, no recomienda hacer públicos los atributos en un DAO: la encapsulación suele preferir acceso controlado. Programa III.2/III.5. [Volver a la pregunta 2](doc:TAI.Examen.Y2023.S3#ref-q-1ccdf699f5df635f8f0a33d3138caf6c82132f6cfef739050b56253a4ae31b02) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-java-2023-si3">Java SE: colecciones</h2>

✅ 2023 supuesto I P3 D. La interfaz java.util.Set representa un conjunto: no contiene elementos duplicados (contrato basado en igualdad); como máximo un null si la implementación lo permite. No garantiza por sí sola el orden de iteración. [Java SE 17 Set](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Set.html). Programa II.3/III.2. [Volver a la pregunta 3](doc:TAI.Examen.Y2023.S3#ref-q-4cbf7d25a6c5ca0ea7352f0f09919fb37a32cd28eaa8c5cd4567261d45104ce3) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-collection-list">List</h3>

⚠ 2023 supuesto I P3 A. Secuencia ordenada con acceso por posición; normalmente admite duplicados, p. ej., dos elementos iguales en índices distintos. [Java SE 17 List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html). [Volver a la pregunta 3](doc:TAI.Examen.Y2023.S3#ref-q-4cbf7d25a6c5ca0ea7352f0f09919fb37a32cd28eaa8c5cd4567261d45104ce3) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-stack">Stack</h3>

⚠ 2023 supuesto I P3 B. Pila LIFO (último en entrar, primero en salir). java.util.Stack extiende Vector, con push, pop y peek; puede almacenar repetidos. Deque se recomienda para nuevas implementaciones de pila. [Java SE 17 Stack](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Stack.html) · [Contraste general de TAD](doc:Fuentes.NIST.DADS#ref-kb-queue-contraste). [Volver a la pregunta 3](doc:TAI.Examen.Y2023.S3#ref-q-4cbf7d25a6c5ca0ea7352f0f09919fb37a32cd28eaa8c5cd4567261d45104ce3) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-java-collection">Collection</h3>

⚠ 2023 supuesto I P3 C. Interfaz raíz de la jerarquía de colecciones Java. List y Set son subinterfaces; el contrato general admite colecciones con o sin duplicados. [Java SE 17 Collection](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Collection.html). [Volver a la pregunta 3](doc:TAI.Examen.Y2023.S3#ref-q-4cbf7d25a6c5ca0ea7352f0f09919fb37a32cd28eaa8c5cd4567261d45104ce3) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
