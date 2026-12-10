# PMD-AI — Protocolo maestro de generación y evaluación aislada

## Prioridad arquitectónica (decisión de Pablo, 2026-12-10)

El objetivo es inferir y validar reglas generales de elaboración PMD, no reproducir una respuesta histórica. Promptfoo es la referencia de organización de pruebas y aserciones; Harmony es el formato de roles nativo de GPT-OSS, no un formato universal ni texto de control que deba insertarse manualmente en APIs compatibles. JSON Schema define los contratos portables. GitHub Models queda fuera del camino crítico. Groq/GPT-OSS y Gemini se habilitan únicamente con acceso autorizado y pruebas reales.

## Paquete de conocimiento

El manifiesto fija el orden de lectura: este manual, especificación compacta, catálogo de propiedades, reglamento semántico, ejemplos sintéticos y protocolo de validación. Solo esos archivos son conocimiento de generación. La fuente literal e identidad del objetivo se entregan por separado. El paquete debe poder adjuntarse como documentos de texto a un chat temporal o serializarse como mensajes de aplicación y usuario para proveedores API. No exigir acceso al repositorio, enlaces externos, memoria previa o herramientas al modelo. El empaquetador verificará existencia, versiones y hashes. No incluir respuestas de evaluación, elaboraciones históricas, credenciales ni metadatos de evaluación en la entrada generativa.

## Ciclo experimental obligatorio

1. Congelar paquete, fuente, configuración del proveedor y versión de modelo.
2. Generar en sesión aislada; conservar respuesta sin editar.
3. Evaluar sintaxis, literalidad, numeración, lectura, estructura y utilidad semántica. Las primeras puertas son deterministas; la utilidad exige revisión independiente.
4. Clasificar cada defecto: regla existente incumplida, regla ambigua, regla ausente, conflicto entre reglas, limitación del modelo o limitación del motor.
5. Formular hipótesis general verificable. Prohibido introducir referencias específicas al artículo 159, posiciones de caracteres, palabras gatillo aisladas o saltos destinados a copiar una elaboración esperada. Si la regla ya existe, comprobar claridad y cumplimiento antes de añadir otra.
6. Crear ejemplos sintéticos positivos, negativos y contraejemplos con texto diferente; mantener separado un conjunto de control no incluido en el paquete.
7. Versionar cambio y repetir las mismas pruebas con entradas y parámetros comparables. Registrar cambios de modelo, muestras, fallos y regresiones. No confundir una ejecución exitosa con repetibilidad.
8. Conservar o revertir la revisión según evidencia. No aprobar ni publicar automáticamente.

## Primer caso

Art159 es calibración inicial. El experimento A (reglamento breve) se conserva intacto. El experimento B recibe el paquete completo y el mismo literal. No leer la elaboración histórica antes de congelar cada generación. Art159 no es evidencia de generalización: reservar otros artículos y ejemplos sintéticos inéditos para control. No habilitar lotes hasta demostrar resultados consistentes.

## Entregables y estado

El manifiesto es candidato. La existencia de este manual no acredita que el paquete completo, configuración Promptfoo, esquemas, adaptadores o llamadas reales estén terminados. Se requiere ejecución verificable antes de declarar cada capacidad. No mover el pin operativo, modificar aprobaciones ni publicar releases.
