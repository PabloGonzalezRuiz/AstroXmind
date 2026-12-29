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

✅ 2023 reserva 4 A. Go es un lenguaje de propósito general utilizado en servicios backend; incluye biblioteca estándar HTTP, concurrencia y compilación nativa. [Go: desarrollo web](https://go.dev/solutions/webdev). Programa III.2/III.8. [Volver a la pregunta 4](doc:TAI.Examen.Y2023.S2#ref-q-b2e730ae55b11b0a3d1e82f5f29928d18a48e497435bc80837ae1a0572c51fea) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-sass">Sass</h3>

⚠ 2023 R4 B. Lenguaje de hojas de estilo que se compila a CSS, con variables, anidación, mixins y funciones; aporta organización de estilos, no lógica de aplicación del servidor. [Sass](https://sass-lang.com/documentation/). [Volver a la pregunta 4](doc:TAI.Examen.Y2023.S2#ref-q-b2e730ae55b11b0a3d1e82f5f29928d18a48e497435bc80837ae1a0572c51fea) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-xml">XML</h3>

⚠ 2023 R4 C. Extensible Markup Language es un lenguaje de marcado de datos estructurados derivado de SGML, útil para intercambio de datos y documentos. Aunque se use en servidor, no es un lenguaje para programar lógica backend. [W3C XML](https://www.w3.org/XML/) · [Recomendación XML 1.0](https://www.w3.org/TR/xml/). [Volver a la pregunta 4](doc:TAI.Examen.Y2023.S2#ref-q-b2e730ae55b11b0a3d1e82f5f29928d18a48e497435bc80837ae1a0572c51fea) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

[Angular, framework web](doc:Fuentes.Desarrollo.Herramientas#ref-kb-angular).

⚠ 2023 supuesto I P17 A. XML estructura los datos; no es el lenguaje CSS que controla directamente la presentación del botón HTML. [XML 1.0, resumen](https://www.w3.org/TR/xml/). [Volver a la pregunta 17](doc:TAI.Examen.Y2023.S3#ref-q-fc954d55b7a2ceb314a18c2f1e718ebeadf46db51365d82286864248ee1d3c58) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-css-2023-si17">CSS y marcado</h2>

✅ 2023 supuesto I P17 D. Cascading Style Sheets (CSS) describe la presentación del documento web: color, tipografía, disposición y otros estilos. Para un botón HTML:

```css
button { color: white; background-color: navy; }
```

`color` fija el color de texto y `background-color` fija el fondo. Distinguir [XML](doc:Fuentes.Programming.Languages#ref-kb-xml) y [SGML](doc:Fuentes.Programming.Languages#ref-kb-sgml) (marcado), y [XSL](doc:Fuentes.Programming.Languages#ref-kb-xsl) (hojas de estilo para XML, no el mecanismo directo ordinario de presentación HTML). [W3C CSS Color 3 §3.1](https://www.w3.org/TR/2018/REC-css-color-3-20180619/) · [CSS2 §14](https://www.w3.org/TR/CSS2/colors.html). III.8. [Volver a la pregunta 17](doc:TAI.Examen.Y2023.S3#ref-q-fc954d55b7a2ceb314a18c2f1e718ebeadf46db51365d82286864248ee1d3c58) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-php-2023-sir3">PHP: sesión</h2>

✅ 2023 supuesto I reserva 3 A. `$_SESSION` es una variable superglobal de sesión, no una variable de entorno en sentido estricto. `$SESSION`, `$_GLOBAL` y `$GLOBAL` no son superglobales estándar; `$GLOBALS` sí existe con otra función. [PHP](https://www.php.net/manual/en/reserved.variables.session.php).

<h2 id="ref-kb-fortran">Fortran</h2>

⚠ 2023 supuesto I P5 C. Lenguaje de programación compilado, de uso destacado en cálculo científico, numérico e ingeniería; admite programación procedimental. No es el lenguaje procedimental específico de Oracle. [Fortran-lang](https://fortran-lang.org/es/). [Volver a la pregunta 5](doc:TAI.Examen.Y2023.S3#ref-q-d8b9592e66bf0ba72635a1330d86c0def5e436c89340a1aa69e8f297bbff8630) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-cobol">COBOL</h2>

⚠ 2023 supuesto I P5 D. Lenguaje de alto nivel compilado, orientado al procesamiento de datos empresariales y de uso histórico en sistemas centrales. No es PL/SQL; puede acceder a bases de datos mediante interfaces o SQL embebido. [IBM](https://www.ibm.com/es-es/think/topics/cobol). [Volver a la pregunta 5](doc:TAI.Examen.Y2023.S3#ref-q-d8b9592e66bf0ba72635a1330d86c0def5e436c89340a1aa69e8f297bbff8630) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-sgml">SGML</h2>

⚠ 2023 supuesto I P17 B. Standard Generalized Markup Language (ISO 8879): metalenguaje para definir marcado y tipos de documentos estructurados mediante reglas (DTD). XML es un subconjunto de SGML; HTML 4 era una aplicación de SGML, sin extrapolarlo a todo HTML moderno. [HTML2, relación con SGML](https://www.w3.org/MarkUp/html-spec/html-spec.html) · [XML 1.0](https://www.w3.org/TR/xml/). Contexto histórico del marcado; no es un lenguaje de estilo. [Volver a la pregunta 17](doc:TAI.Examen.Y2023.S3#ref-q-fc954d55b7a2ceb314a18c2f1e718ebeadf46db51365d82286864248ee1d3c58) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-xsl">XSL · transformación y formato XML</h2>

⚠ 2023 supuesto I P17 C. Extensible Stylesheet Language: familia de estilo XML; [XSL 1.1](https://www.w3.org/TR/2006/REC-xsl11-20061205/) distingue XSLT (transformar documentos XML) y un vocabulario XML de objetos de formato (XSL-FO, presentación/paginación). XSL puede transformar a HTML y generar estilos; CSS es el mecanismo habitual de presentación directa del frontal HTML. No confundir XSL con XSLT únicamente ni negar su carácter de lenguaje de estilo. [Volver a la pregunta 17](doc:TAI.Examen.Y2023.S3#ref-q-fc954d55b7a2ceb314a18c2f1e718ebeadf46db51365d82286864248ee1d3c58) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
