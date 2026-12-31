---
navigation:
  id: Fuentes.Computer.Architecture
  parent: Fuentes
  order: 44520
title: "Arquitectura informática — síntesis editorial"
slug: fuentes/tecnologia/computer-architecture
---

[Fuente candidata](https://openstax.org/books/introduction-computer-science/pages/1-introduction). Síntesis parcial ampliable; localizadores editoriales y contraste de examen pendientes.

## CISC

Conjunto de instrucciones complejo, típicamente con instrucciones de longitud variable; distinguir ISA de microarquitectura.

<span id="ref-kb-cpu-alu"></span>

## ALU

Unidad aritmético-lógica: operaciones aritméticas y lógicas sobre operandos.

✅ Convocatoria 2023 · teoría ordinaria · pregunta 24 B. La ALU forma parte de la **CPU**: ejecuta operaciones aritméticas y lógicas; la unidad de control decodifica y coordina las operaciones, los registros mantienen operandos/resultados. No confundir almacenamiento, transferencia y selección de señales. [OpenStax, §5.1, figura 5.4](https://openstax.org/books/introduction-computer-science/pages/5-1-computer-systems-organization). II.1. [Volver a la pregunta 24](doc:TAI.Examen.Y2023.S1#ref-q-dea37fc634a7750ba608c5b44a8e4ba97c5046e5026b9dc464add10663c85959) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-memory">Memoria principal</h2>

⚠ Distractor 2023 P24 A. RAM conserva temporalmente instrucciones y datos en uso para que la CPU pueda acceder a ellos. No es el componente que contiene la ALU dentro del procesador. [OpenStax §5.1](https://openstax.org/books/introduction-computer-science/pages/5-1-computer-systems-organization).

<h2 id="ref-kb-multiplexer">Multiplexor de entrada</h2>

⚠ Distractor 2023 P24 D. Circuito que selecciona una de varias entradas y dirige ese valor a una salida, según señales de selección; puede alimentar unidades funcionales, pero seleccionar operandos no equivale a operar aritmética/lógicamente ni convierte a la ALU en una parte del multiplexor. [Georgia Tech ECE 2020](https://www.ece2020.ece.gatech.edu/new/topics/buildingblocks.php). [Volver a la pregunta 24](doc:TAI.Examen.Y2023.S1#ref-q-dea37fc634a7750ba608c5b44a8e4ba97c5046e5026b9dc464add10663c85959) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

## Caché

Memoria rápida que explota localidad temporal y espacial; niveles L1, L2 y L3 según diseño.

<span id="ref-kb-flynn"></span>

## Taxonomía de Flynn

SISD, SIMD, MISD y MIMD según flujos de instrucciones y datos.

<h2 id="ref-kb-hexadecimal">Numeración hexadecimal</h2>

- Base 16
  - 0–9 y A–F (10–15)
- un dígito hexadecimal equivale a cuatro bits.
- Conversiones binarias, decimales y hexadecimales: 0xFF = 255
- 0x10 = 16.

[Referencia 1](https://openstax.org/books/introduction-computer-science/pages/1-introduction) · Conocimiento histórico; relación con exámenes candidata.

<h2 id="ref-kb-system-bus">Bus del sistema</h2>

- Datos
  - Transporta valores
- Direcciones
  - Identifica posiciones/dispositivos
- Control
  - Señales de coordinación
- Conexión
  - CPU, memoria y periféricos

[Referencia 1](https://openstax.org/books/introduction-computer-science/pages/1-introduction) · Conocimiento histórico; relación con exámenes candidata.

⚠ Distractor 2023 P24 C. El bus/interconexión transporta datos y señales entre componentes; «bus de operaciones» es la formulación del examen, no el componente que contiene la ALU. [OpenStax §5.1](https://openstax.org/books/introduction-computer-science/pages/5-1-computer-systems-organization). [Volver a la pregunta 24](doc:TAI.Examen.Y2023.S1#ref-q-dea37fc634a7750ba608c5b44a8e4ba97c5046e5026b9dc464add10663c85959) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-cisc-contraste">CISC frente a RISC: microprogramación</h2>

CISC se asocia históricamente a instrucciones complejas y, en muchos procesadores, a decodificación mediante microprogramas. RISC favorece un conjunto regular y sencillo de instrucciones. La microprogramación es la respuesta CPS 2023; es una característica típica histórica, no una condición necesaria de toda ISA CISC ni prueba de ausencia de microcódigo en RISC. Distinguir arquitectura de instrucciones e implementación.

Fuentes: [Referencia 1](https://cs.ucf.edu/courses/cda5106/summer02/papers/risc-patterson.pdf) · [Referencia 2](https://homepage.cs.uiowa.edu/~jones/arch/cisc/).

✅ Convocatoria 2023 · teoría ordinaria · pregunta 25 A. Respuesta CPS en el contraste clásico CISC/RISC. En el control microprogramado, la unidad de control recurre a una memoria de control cuyas microinstrucciones coordinan la ejecución de instrucciones de máquina. [Patterson, Communications of the ACM, enero 1985, pp. 8 y 11](https://cs.ucf.edu/courses/cda5106/summer02/papers/risc-patterson.pdf). La formulación «esencial» es histórica/didáctica: la ISA no obliga a una microarquitectura determinada. II.1. [Volver a la pregunta 25](doc:TAI.Examen.Y2023.S1#ref-q-74e83ea5ad311f63adc12ba2712538bca8d138a2fe0d85f31c16116cbccf38c9) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-risc">RISC (Reduced Instruction Set Computer)</h2>

⚠ Distractores 2023 P25 B, C y D: rasgos típicos de RISC frente a CISC.

| Aspecto | Contraste didáctico |
| --- | --- |
| Instrucciones | Conjunto regular y simplificado, con operaciones sencillas; facilita decodificación y segmentación. |
| Ejecución | Diseño histórico orientado a reducir tiempo/ciclos por instrucción; no garantiza un ciclo para toda instrucción. |
| Unidad de control | Control cableado (hardwired) frente al microprogramado en el contraste clásico. Ambos son hardware; no son requisitos universales de las ISA. |
| Uso | Arquitecturas RISC como Arm extendidas en teléfonos y tabletas; la eficiencia energética depende también de la implementación. |

[Patterson, 1985](https://cs.ucf.edu/courses/cda5106/summer02/papers/risc-patterson.pdf) · [Arm, What is RISC?](https://www.arm.com/glossary/risc). No deducir que CISC no pueda usar lógica cableada o que RISC no pueda usar microcódigo. [Volver a la pregunta 25](doc:TAI.Examen.Y2023.S1#ref-q-74e83ea5ad311f63adc12ba2712538bca8d138a2fe0d85f31c16116cbccf38c9) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-cpu-cache-contraste">Niveles de caché</h2>

L1 normalmente es la caché más pequeña y rápida, próxima a la ejecución de cada núcleo (a menudo separada para datos e instrucciones). L2 mayor y más lenta; L3 suele ser compartida y de mayor capacidad. La organización efectiva depende del procesador.

Fuentes: [Referencia 1](https://openstax.org/books/introduction-computer-science/pages/1-introduction).
