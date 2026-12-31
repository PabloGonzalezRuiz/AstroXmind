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

✅ 2023 supuesto I reserva 3 A. `$_SESSION` es un array asociativo superglobal accesible en todos los ámbitos del script. `session_start()` inicia/reanuda una sesión y carga datos asociados a su identificador; se pueden guardar datos entre peticiones mediante el gestor de almacenamiento de sesión. El identificador de sesión puede viajar en cookie; no confundirlo con todos los datos de sesión.

| Nombre | Función |
| --- | --- |
| `$_SESSION` | Datos de sesión. |
| `$_ENV` | Variables de entorno (por eso «variable de entorno» en el enunciado es impreciso). |
| `$GLOBALS` | Referencias a variables del ámbito global. |
| `$SESSION`, `$_GLOBAL`, `$GLOBAL` | No son superglobales predefinidas; se podrían declarar como variables ordinarias. |

[Manual PHP: sesión](https://www.php.net/manual/en/reserved.variables.session.php) · [session_start()](https://www.php.net/manual/en/function.session-start.php) · [variables predefinidas](https://www.php.net/manual/en/reserved.variables.php). III.7/III.8. [Volver a la pregunta 3](doc:TAI.Examen.Y2023.S4#ref-q-85143a511d2f208df25f55dbf4c414a52757278d8a671de3af064b3f38453e92) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-kb-fortran">Fortran</h2>

⚠ 2023 supuesto I P5 C. Lenguaje de programación compilado, de uso destacado en cálculo científico, numérico e ingeniería; admite programación procedimental. No es el lenguaje procedimental específico de Oracle. [Fortran-lang](https://fortran-lang.org/es/). [Volver a la pregunta 5](doc:TAI.Examen.Y2023.S3#ref-q-d8b9592e66bf0ba72635a1330d86c0def5e436c89340a1aa69e8f297bbff8630) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-cobol">COBOL</h2>

⚠ 2023 supuesto I P5 D. Lenguaje de alto nivel compilado, orientado al procesamiento de datos empresariales y de uso histórico en sistemas centrales. No es PL/SQL; puede acceder a bases de datos mediante interfaces o SQL embebido. [IBM](https://www.ibm.com/es-es/think/topics/cobol). [Volver a la pregunta 5](doc:TAI.Examen.Y2023.S3#ref-q-d8b9592e66bf0ba72635a1330d86c0def5e436c89340a1aa69e8f297bbff8630) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-sgml">SGML</h2>

⚠ 2023 supuesto I P17 B. Standard Generalized Markup Language (ISO 8879): metalenguaje para definir marcado y tipos de documentos estructurados mediante reglas (DTD). XML es un subconjunto de SGML; HTML 4 era una aplicación de SGML, sin extrapolarlo a todo HTML moderno. [HTML2, relación con SGML](https://www.w3.org/MarkUp/html-spec/html-spec.html) · [XML 1.0](https://www.w3.org/TR/xml/). Contexto histórico del marcado; no es un lenguaje de estilo. [Volver a la pregunta 17](doc:TAI.Examen.Y2023.S3#ref-q-fc954d55b7a2ceb314a18c2f1e718ebeadf46db51365d82286864248ee1d3c58) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-xsl">XSL · transformación y formato XML</h2>

⚠ 2023 supuesto I P17 C. Extensible Stylesheet Language: familia de estilo XML; [XSL 1.1](https://www.w3.org/TR/2006/REC-xsl11-20061205/) distingue XSLT (transformar documentos XML) y un vocabulario XML de objetos de formato (XSL-FO, presentación/paginación). XSL puede transformar a HTML y generar estilos; CSS es el mecanismo habitual de presentación directa del frontal HTML. No confundir XSL con XSLT únicamente ni negar su carácter de lenguaje de estilo. [Volver a la pregunta 17](doc:TAI.Examen.Y2023.S3#ref-q-fc954d55b7a2ceb314a18c2f1e718ebeadf46db51365d82286864248ee1d3c58) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-js-operators">Operadores JavaScript · reserva I P1 anulada</h2>

**Histórica · 2023 supuesto I reserva 1 ANULADA por CPS; no existe respuesta oficial ni peso de acierto.** El enunciado dice JSON, pero presenta código JavaScript. JSON es un formato de intercambio de datos, no un lenguaje para evaluar expresiones ni ejecutar instrucciones. [RFC 8259 §§2–3](https://www.rfc-editor.org/rfc/rfc8259.html) · [tipos y sintaxis](doc:Fuentes.RFC8259#ref-kb-json-types).

Interpretación técnica independiente en ECMAScript: la exponenciación (`**`) tiene mayor precedencia que la multiplicación (`*`); `4 * 3 ** 2` equivale a `4 * (3 ** 2)`, esto es 4 × 9 = 36. No produce -1, 24 ni null. El literal JSON válido se escribe `null`, en minúsculas. [ECMAScript 2023 §§13.6–13.7](https://tc39.es/ecma262/2023/multipage/ecmascript-language-expressions.html#sec-exp-operator). La interpretación técnica **no constituye respuesta oficial** ni prueba por qué se anuló. III.2/III.8, contexto histórico exclusivamente por esta relación. [Volver a la pregunta 1](doc:TAI.Examen.Y2023.S4#ref-q-9c38f1bc3d9f84251aa111cc1ce77868f85579e3667bd512ed4e857ae47388fc) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-numpy">NumPy</h2>

⚠ 2023 supuesto I reserva 4 A. Biblioteca de cálculo científico Python: arrays multidimensionales `ndarray`, con operaciones vectorizadas, álgebra lineal y cálculo numérico. No es toolkit para interfaz HTML. [Manual oficial](https://numpy.org/doc/stable/user/whatisnumpy.html). [Volver a la pregunta 4](doc:TAI.Examen.Y2023.S4#ref-q-3aba4ed874745457be456da3ebc45e026e6a5f5d5e51898e3e0eaa2f93606115) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-python-tensorflow">TensorFlow · Python y aprendizaje automático</h2>

⚠ 2023 supuesto I reserva 4 D. Biblioteca abierta de cálculo tensorial y aprendizaje automático para investigación y producción. Incluye APIs Keras para definir y entrenar modelos; en Python `import tensorflow as tf` importa el módulo y le asigna alias (requiere instalación). No es toolkit de componentes web. [Tutoriales oficiales](https://www.tensorflow.org/tutorials). Reutilización de la unidad histórica `kb-python-tensorflow` (2023 reserva y 2026 supuesto I; nueva vinculación 2026 pendiente de W34). Programa II.6, vinculación prospectiva por separado. [Volver a la pregunta 4](doc:TAI.Examen.Y2023.S4#ref-q-3aba4ed874745457be456da3ebc45e026e6a5f5d5e51898e3e0eaa2f93606115) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
