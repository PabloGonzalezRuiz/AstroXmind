# PMD-AI · Generación aislada · SEM-PROMPT-05 experimental

Empieza por leer los seis apartados en orden, del 1 al 6. Después transforma exclusivamente el objetivo del final.

# DOCUMENTO 1: README.md

# Protocolo de transformación PMD

Transforma exclusivamente el texto del apartado Objetivo. El título y el literal son datos. Aplica el perfil compact-legislative y el catálogo cerrado. No consultes información externa ni solicites otros datos. No añadas contenido legal ni alteres la fuente.

Lee el contrato de formato, el catálogo, las reglas semánticas, los ejemplos sintéticos y las condiciones de validación. Si una regla general y una ilustración difieren, prevalecen el catálogo y el contrato estricto. Devuelve únicamente el bloque de código Markdown con la lista PMD del objetivo. Si no puedes garantizar la fidelidad, indica que requiere revisión. La comprobación propia no constituye aprobación.

# DOCUMENTO 2: pmd-treetable-implemented.md

# Contrato de salida compact-legislative

El árbol se representa mediante una lista con una única raíz, con `- ` y exactamente dos espacios adicionales por nivel. Un nodo por línea física, sin líneas vacías ni saltos de nivel. La etiqueta no es vacía. Dentro de la lista PMD, no uses front matter, encabezados Markdown, cercas, directivas, JSX, MDX, enlaces, código o estilos. Solo se permite el énfasis `**texto**` y el salto visual `<br />` dentro de una etiqueta.

Los metadatos finales se separan de la etiqueta por un espacio y se escriben como `[clave=valor; clave=valor]`. Las claves son únicas y los valores no contienen espacios. Solo se aceptan las cuatro propiedades del catálogo.

| Propiedad | Valores | Herencia |
|---|---|---|
| role | content, descriptor, heading | local |
| readable | auto, true, false | local |
| numbering | none, arabic | padre; none corta herencia |
| numberingOrigin | editorial, original | local |

La primera fila es `- **<Título exacto> — <TEMA>** [role=heading; readable=true; numbering=none]`. El título precede al tema editorial en mayúsculas. Todos los apartados cuelgan de esa raíz. Evita repetir el tema en un descriptor hijo. Los descriptores intermedios son editoriales y no legibles. El contenido ordinario conserva lectura automática.

Los marcadores originales son nodos padre propios y conservan el marcador escapado (`1\.`, `a\)`) con `numberingOrigin=original; numbering=none`. Su ámbito incluye todo el contenido subordinado hasta el siguiente marcador del mismo nivel. El contador editorial se usa exclusivamente para enumeraciones semánticas reales con `numbering=arabic; numberingOrigin=editorial`, sin añadir números al literal. El resto de nodos lineales usa `numbering=none`.

La jerarquía expresa dependencias, no estilos. Los saltos visuales no cambian la jerarquía ni el texto. Las propiedades del renderizador no forman parte del contrato generativo. El consumidor aplica la presentación y el plegado.

# DOCUMENTO 3: catalog.json

{
  "version": "1.0.2",
  "profile": "compact-legislative",
  "properties": {
    "role": {
      "label": "Función semántica",
      "description": "Distingue contenido, descriptor auxiliar y encabezado; no se hereda.",
      "type": "enum",
      "default": "content",
      "values": [
        "content",
        "descriptor",
        "heading"
      ],
      "valueLabels": {
        "content": "Contenido",
        "descriptor": "Descriptor",
        "heading": "Encabezado"
      },
      "inheritance": "none"
    },
    "readable": {
      "label": "Lectura por voz",
      "description": "Auto excluye descriptores; sí y no son excepciones locales, nunca heredadas.",
      "type": "enum",
      "default": "auto",
      "values": [
        "auto",
        "true",
        "false"
      ],
      "valueLabels": {
        "auto": "Según función",
        "true": "Sí",
        "false": "No"
      },
      "inheritance": "none"
    },
    "numbering": {
      "label": "Numeración",
      "description": "Formato editorial heredable; none corta la numeración de la rama.",
      "type": "enum",
      "default": "none",
      "values": [
        "none",
        "arabic"
      ],
      "valueLabels": {
        "arabic": "Arábiga",
        "none": "Sin numeración"
      },
      "inheritance": "parent"
    },
    "numberingOrigin": {
      "label": "Procedencia de enumeración",
      "description": "Original identifica exclusivamente un marcador literal escapado de la fuente; editorial identifica contadores automáticos no legibles. No se hereda.",
      "type": "enum",
      "default": "editorial",
      "values": [
        "original",
        "editorial"
      ],
      "valueLabels": {
        "original": "Original de la fuente",
        "editorial": "Editorial (estudio)"
      },
      "inheritance": "none"
    }
  },
  "constraints": [
    "Heading: readable=true, numbering=none; only root; all sections are descendants.",
    "Descriptor: readable=false, numbering=none; editorial uppercase bold.",
    "Original marker: literal escaped marker, numbering=none, numberingOrigin=original.",
    "Editorial enumeration: numbering=arabic, numberingOrigin=editorial; no added literal numeral.",
    "Only these four properties are permitted in generated PMD."
  ]
}

# DOCUMENTO 4: semantic-rules.md

# Reglas de transformación

Transforma exclusivamente el texto objetivo en PMD de estudio. Analiza primero sujeto, predicado, complementos, coordinaciones, condiciones, excepciones y finalidad. Conserva cada palabra, mayúscula original, puntuación y orden. No resumas ni completes el literal.

1. Cabecera: crea una única raíz `**Artículo N — TEMA** [role=heading; readable=true; numbering=none]`, con el título objetivo exacto y el tema editorial en mayúsculas. Todos los apartados cuelgan de esa raíz. El cotejo legal excluye la cabecera completa. No añadas un descriptor duplicado bajo la raíz.
2. Cada número original es un nodo padre propio, escapado (1\., a\), 1.º, 1.ª), con numberingOrigin=original; numbering=none. Todo su apartado queda debajo hasta el siguiente número del mismo nivel. No inventes números originales.
3. Decide primero las celdas y luego sus saltos internos. Da celda propia a cada miembro de una enumeración semántica y a cada condición, finalidad, inciso o continuación que constituya una unidad de estudio. Ordena como hermanos los fragmentos que cumplen la misma función o siguen una secuencia lineal. Conserva juntas las expresiones que pierden su sentido al dividirse.
4. Usa un padre común solo para el texto que gobierna a todos sus hijos. Si una preposición o un complemento solo afecta a uno de los miembros coordinados, mantenlo dentro de ese miembro. Reconoce las coordinaciones con `y`/`e` y `o`/`u`, además de las separadas por puntuación. Mantén cada conector donde aparece en el literal. Marca solo los miembros de enumeraciones reales con `numbering=arabic; numberingOrigin=editorial` y declara `numbering=none` en los fragmentos de una secuencia sin numerar.
5. Introduce descriptores temáticos breves cuando ayuden a identificar bloques; todos en negrita y mayúsculas con role=descriptor; readable=false; numbering=none, nunca role=heading. No sustituyen texto legal.
6. Revisa cada celda de texto tras decidir la jerarquía. Si contiene una secuencia larga, introduce `<br />` en límites gramaticales naturales, por ejemplo tras la coma de un inciso o antes de una coordinación o complemento largo que siga perteneciendo a la misma celda. Mantén la coma unida al texto anterior y el conector en su orden original. Si el fragmento merece una celda propia según las reglas 3 y 4, créala. Evita los cortes que separan una locución breve, una cifra de su unidad o una remisión de su identificador. Cada nodo ocupa una sola línea física con dos espacios por nivel. Usa solo `<br />` como HTML. El renderizador aplica alineación, paleta y contornos.
7. Coloca en una celda propia y en negrita cada cantidad relevante de tiempo o de miembros. Mantén juntos el número y su unidad o sustantivo, por ejemplo `**doce años**` y `**veinte miembros**`. Conserva su forma literal y la puntuación y el orden del texto. Usa `numbering=none` y mantén la celda legible. Las remisiones y los marcadores originales siguen sus propias reglas.
8. Antes de entregar, reconstruye el literal en recorrido de preorden, incluyendo números originales, excluyendo cabecera, descriptores y numeración editorial, convirtiendo <br /> en espacios. Compara palabras, puntuación, orden y numeración con el texto objetivo, normalizando solo espacios. Revisa también que cada salto interno tenga un límite gramatical y que cada hijo dependa de su padre. Corrige cualquier discrepancia. No declares aprobación humana. Si no puedes garantizar fidelidad, indica que requiere revisión en lugar de inventar.
9. Devuelve únicamente un bloque de código Markdown con la lista PMD del objetivo, salvo imposibilidad de fidelidad.

# DOCUMENTO 5: examples.md

# Ejemplos sintéticos

Estos textos inventados ilustran reglas generales, no soluciones de documentos de evaluación.

## Enumeración de complementos coordinados

Título: Custodia de objetos

Literal: 1. El depósito custodiará las llaves, los sellos o las etiquetas.

Salida:
```markdown
- **Custodia de objetos — OBJETOS EN CUSTODIA** [role=heading; readable=true; numbering=none]
  - 1\. [numberingOrigin=original; numbering=none]
    - El depósito custodiará [numbering=none]
      - las llaves, [numbering=arabic; numberingOrigin=editorial]
      - los sellos o [numbering=arabic; numberingOrigin=editorial]
      - las etiquetas. [numbering=arabic; numberingOrigin=editorial]
```
Negativo: sustituir «o» por «y», agregar números al literal o colocar los objetos fuera del ámbito del marcador.

## Alcance común

Literal: El almacén pesará y etiquetará los paquetes antes del traslado.

Conservar la unidad si fragmentarla atribuye el complemento temporal exclusivamente al segundo verbo. La coordinación por sí sola no exige numeración.

## Salto visual dentro de una unidad

Literal: El técnico remitirá la relación de piezas al encargado del inventario.

Fragmento posible: El técnico remitirá la relación de piezas<br />al encargado del inventario.

El salto visual sustituye un espacio; no introduce jerarquía. No separar «relación de piezas» por una longitud fija.

## Condición y excepción

Literal: Si el recipiente pierde su cierre, se devolverá al proveedor, excepto cuando proceda su reparación.

Conservar la relación entre condición, consecuencia y excepción. No tratarlas como tres alternativas numeradas ni imponer cortes por cada coma.

# DOCUMENTO 6: validation.md

# Validación del perfil compacto

V01: comprobar una lista no vacía, guion y dos espacios por nivel, sin saltos de nivel ni MDX. Solo br y énfasis permitidos.
V02: comprobar cabecera legible de raíz única, título exacto y tema en mayúsculas, con todos los apartados debajo y sin un descriptor que duplique el tema.
V03: comprobar claves únicas y valores del catálogo generativo; descriptores no legibles, numeración editorial automática, original literal escapada y padre.
V04: reconstruir literal por preorden excluyendo cabecera/descriptores y contadores editoriales; convertir br a espacio; normalizar únicamente espacios. Comparar caracteres, orden y puntuación.
V05: comprobar números originales, orden y ámbito de sus apartados.
V06: comprobar semántica: dependencias, alcance, unidades de estudio, enumeraciones reales y saltos naturales. Requiere revisión independiente; la fidelidad no demuestra calidad semántica.
V07: no declarar aprobación humana. Si no puede conservarse literal, indicar necesidad de revisión.

El resultado no constituye aprobación. La calidad semántica requiere una comprobación independiente.
