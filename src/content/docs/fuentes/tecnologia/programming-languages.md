---
navigation:
  id: Fuentes.Programming.Languages
  parent: Fuentes
  order: 45450
title: "Lenguajes de programación — traducción, ejecución y generaciones"
slug: fuentes/tecnologia/programming-languages
---

Fuente canónica didáctica parcial ampliable, programa III.2. Diferenciar el lenguaje del mecanismo concreto de implementación.

<h2 id="ref-kb-interpreter">Intérprete</h2>

⚠ 2023 P38 A: definición didáctica real. Ejecuta las instrucciones de un programa mediante interpretación, sin exigir al usuario producir primero un ejecutable nativo separado. Puede interpretar una representación intermedia; no implica que nunca haya compilación. CPython convierte el código a bytecode antes de interpretarlo. [Glosario de Python](https://docs.python.org/3/glossary.html#term-interpreted). [Volver a la pregunta 38](doc:TAI.Examen.Y2023.S1#ref-q-29f99052bfeb25fdf0911d02bd59fa624ef02bf7a65088cc30831e7865542ae4) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-compiler">Compilador</h2>

⚠ P38 B: definición convencional simplificada. Traduce del lenguaje de entrada a código de destino equivalente según la semántica del programa. Habitualmente produce código de menor nivel (ensamblador, código máquina o bytecode), pero también puede generar otro lenguaje de nivel similar: [transpilador](doc:Fuentes.Programming.Languages#ref-kb-transpiler). [IBM, lenguajes y compilación](https://www.ibm.com/docs/zosbasics/com.ibm.zos.zappldev/zappldev_book.pdf#page=26). [Volver a la pregunta 38](doc:TAI.Examen.Y2023.S1#ref-q-29f99052bfeb25fdf0911d02bd59fa624ef02bf7a65088cc30831e7865542ae4) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-transpiler">Transpilador (compilador fuente a fuente)</h2>

✅ 2023 P38 C (seleccionar la FALSA). Traduce código fuente a otro código fuente de nivel de abstracción comparable. No se define por combinar intérprete y compilador. Ejemplo: TypeScript convertido en JavaScript; o JavaScript de sintaxis reciente transformado a sintaxis compatible con motores anteriores. El código resultante se ejecuta después con su entorno. [TypeScript Playground Handbook](https://www.typescriptlang.org/_playground-handbook/js---dts-sidebars.html). [Volver a la pregunta 38](doc:TAI.Examen.Y2023.S1#ref-q-29f99052bfeb25fdf0911d02bd59fa624ef02bf7a65088cc30831e7865542ae4) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-cross-compiler">Compilador cruzado</h2>

⚠ P38 D: concepto real. El programa de compilación se ejecuta en una plataforma anfitriona (*host*) y genera código para una plataforma objetivo (*target*) diferente. Distinguir *build*, plataforma donde se construye el compilador, de *host* y *target*. Ejemplo: GCC en x86-64 que genera código ARM. No implica ejecutar ese código en el host sin emulación. [GCC, Host/Build/Target](https://gcc.gnu.org/install/configure.html). [Volver a la pregunta 38](doc:TAI.Examen.Y2023.S1#ref-q-29f99052bfeb25fdf0911d02bd59fa624ef02bf7a65088cc30831e7865542ae4) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-language-generations">Generaciones de lenguajes</h2>

⚠ 2023 P40 C (falsa). En la clasificación habitual:
- 1GL: código máquina.
- 2GL: ensamblador.
- 3GL: lenguajes de alto nivel de propósito general (C, C++ en la clasificación convencional, Pascal).
- 4GL: lenguajes de más alto nivel orientados a tareas o dominios, clasificación variable.
C++ es de alto nivel y multiparadigma; no es ensamblador. La clasificación de IBM separa lenguajes orientados a objetos en una categoría propia, no una generación numérica; no inferir de esa lista que C++ sea de séptima generación. [IBM, clasificación](https://www.ibm.com/docs/zosbasics/com.ibm.zos.zappldev/zappldev_book.pdf#page=26). [Volver a la pregunta 40](doc:TAI.Examen.Y2023.S1#ref-q-286d856155a6df564d14f666898fce76b44d7f02a04af88bb9ae973c0a8619f2) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-backend-2023-r4">Contraste de reserva 2023</h2>

2023 reserva 4 A. Go es un lenguaje de propósito general usado en servicios backend. Sass es un lenguaje de hojas de estilo que compila a CSS; XML es un lenguaje de marcado; Angular es un framework web, no un lenguaje. [Go](https://go.dev/) · [Sass](https://sass-lang.com/) · [Angular](https://angular.dev/) · [XML](https://www.w3.org/TR/xml/).

<h2 id="ref-css-2023-si17">CSS y marcado</h2>

✅ 2023 supuesto I P17 D. CSS define la presentación de documentos web, incluido el color de botones. XML y SGML son lenguajes de marcado; XSL permite transformar o presentar XML, no es la opción habitual para estilizar un botón HTML. [W3C CSS](https://www.w3.org/Style/CSS/).

<h2 id="ref-php-2023-sir3">PHP: sesión</h2>

✅ 2023 supuesto I reserva 3 A. `$_SESSION` es una variable superglobal de sesión, no una variable de entorno en sentido estricto. `$SESSION`, `$_GLOBAL` y `$GLOBAL` no son superglobales estándar; `$GLOBALS` sí existe con otra función. [PHP](https://www.php.net/manual/en/reserved.variables.session.php).
