---
navigation:
  id: Fuentes.CPP.Language
  parent: Fuentes
  order: 45460
title: "C++ — funciones y arrays"
slug: fuentes/tecnologia/cpp-language
---

Fuente canónica parcial ampliable de C++: reglas del lenguaje, programa III.2 y III.4.

<h2 id="ref-kb-oop-overloading">Sobrecarga de funciones</h2>

✅ 2023 P39 C. En un mismo ámbito pueden coexistir funciones del mismo nombre con firmas diferenciables (por ejemplo, número o tipos de parámetros); la resolución de sobrecarga selecciona la función aplicable. No se distingue únicamente por tipo de retorno. No confundir con sobrescritura de métodos virtuales en herencia (*overriding*).

Ejemplo: `void f(int);` y `void f(double);`. Son sobrecargas; «funciones dobles» y «funciones repetidas» no son nombres técnicos de esta regla. [Microsoft Learn, Function Overloading](https://learn.microsoft.com/en-us/cpp/cpp/function-overloading). [Volver a la pregunta 39](doc:TAI.Examen.Y2023.S1#ref-q-0714f8d462500d24dcb19120a1d0f5164653402157a7e6e5339aab319d792409) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-collection-array">Declaración e inicialización de arrays</h2>

⚠ 2023 P40 D (alterada). En una definición de array con lista de inicialización no vacía, puede omitirse la dimensión. C++ deduce el número de elementos inicializados explícitamente. `int vector2[] = {1,2,3,4,10,9,80,70,19};` es válida y define nueve enteros (índices 0–8). Véase [arrays contiguos](doc:Fuentes.NIST.DADS#ref-kb-arrays), [borrador C++ dcl.init.aggr](https://eel.is/c%2B%2Bdraft/dcl.init.aggr) y [dcl.array](https://eel.is/c%2B%2Bdraft/dcl.array). [Volver a la pregunta 40](doc:TAI.Examen.Y2023.S1#ref-q-286d856155a6df564d14f666898fce76b44d7f02a04af88bb9ae973c0a8619f2) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
