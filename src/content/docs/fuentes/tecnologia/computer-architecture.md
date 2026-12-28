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

<h2 id="ref-kb-cisc-contraste">CISC frente a RISC: microprogramación</h2>

CISC se asocia históricamente a instrucciones complejas y, en muchos procesadores, a decodificación mediante microprogramas. RISC favorece un conjunto regular y sencillo de instrucciones. La microprogramación es la respuesta CPS 2023; es una característica típica histórica, no una condición necesaria de toda ISA CISC ni prueba de ausencia de microcódigo en RISC. Distinguir arquitectura de instrucciones e implementación.

Fuentes: [Referencia 1](https://cs.ucf.edu/courses/cda5106/summer02/papers/risc-patterson.pdf) · [Referencia 2](https://homepage.cs.uiowa.edu/~jones/arch/cisc/).

<h2 id="ref-kb-cpu-cache-contraste">Niveles de caché</h2>

L1 normalmente es la caché más pequeña y rápida, próxima a la ejecución de cada núcleo (a menudo separada para datos e instrucciones). L2 mayor y más lenta; L3 suele ser compartida y de mayor capacidad. La organización efectiva depende del procesador.

Fuentes: [Referencia 1](https://openstax.org/books/introduction-computer-science/pages/1-introduction).
