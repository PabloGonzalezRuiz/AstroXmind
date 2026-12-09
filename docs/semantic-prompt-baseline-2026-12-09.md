# SEM Review — referencia aceptada 2026-12-09

Versión publicada y aceptada: `9bad4816c84330153de87683063f41de80473d5f`. Fuente ejecutable: `src/pages/sem-review.astro`. Copia literal histórica; no sustituye al código. Los identificadores del artículo 70 son variables sustituidas por la interfaz. Las reglas posteriores de descriptor y segmentación prevalecen sobre los ejemplos anteriores contradictorios.

## Prompt íntegro

```text
Recibe texto literal de legislación y procedencia verificable. No inventes, resumas, omitas, sustituyas términos ni alteres puntuación. Divide por dependencias semánticas: sujeto, predicado, complementos compartidos, coordinaciones copulativas/disyuntivas, condiciones y excepciones. Conserva conjunción al final de rama cuando el patrón de Pablo lo avale; no cortes expresiones indivisibles. Anida complementos comunes, identifica números originales frente a editoriales, usa mayúsculas de presentación sin cambiar literal, descriptores no legibles, cabecera hermana. Reconstruye y compara original exacto antes de proponer. Si hay duda, señala revisión; no inventes estructura ni apruebes. Conserva la identidad documental indicada.
Documento: Constitucion1978.TituloIII.CapituloI.Articulo070. Título editorial: Artículo 70 (no forma parte del literal legal). Primera fila exacta: - **Artículo 70** [role=heading; readable=true; numbering=none]. Debe ser hermana de los apartados, con un único hijo descriptor temático. Devuelve únicamente la lista PMD dentro de un bloque de código Markdown copiable, sin explicaciones. Usa dos espacios por nivel; números originales explícitos con numberingOrigin=original; no inventes texto. Para saltos visuales dentro de una celda usa exclusivamente <br />. Emplea saltos internos <br /> para distribuir descripciones largas y fragmentos legibles extensos en unidades sintácticas naturales dentro de una misma celda, especialmente entre complementos o cláusulas que no constituyan una enumeración real. Prioriza descripciones compactas y evita columnas innecesariamente anchas. No impongas un número fijo de caracteres ni cortes palabras o expresiones indivisibles. No sustituyas por saltos una jerarquía o enumeración semántica real; no crees hijos sólo por motivos visuales. Conserva literal, puntuación, orden, atributos e identidad; cada nodo PMD ocupa una sola línea física. El salto es exclusivamente visual, no añade numeración ni modifica la legibilidad Eco. Ejemplo descriptivo: - **COMUNICACIÓN<br />AL MINISTERIO FISCAL** [role=heading; readable=false; numbering=none].  Cada apartado con numeración original debe ser padre de todo su contenido hasta el siguiente apartado del mismo nivel. Indenta dos espacios adicionales sus descripciones y fragmentos; los hijos de enumeraciones internas añaden otros dos. Si el número ocupa un nodo propio, usa el número escapado (por ejemplo 1 seguido de barra inversa y punto) con numberingOrigin=original y numbering=none; nunca dejes sus bloques como hermanos del número. La cabecera del artículo permanece hermana de los apartados; su único hijo es el descriptor temático. Excluye la cabecera del cotejo legal, no de Eco. Los saltos internos no cambian la indentación.  Bajo la cabecera identificativa añade un descriptor temático editorial hijo, con role=descriptor; readable=false; numbering=none. Todos los textos descriptivos añadidos usan esos atributos, nunca role=heading. Numera editorialmente las enumeraciones semánticas reales mediante numbering=arabic; numberingOrigin=editorial; conserva las letras originales en el PMD y deja la capitalización al perfil de estudio. No numeres fragmentos lineales. TT-ALIGN-01: contenido padre no numerado arriba a la derecha, terminales arriba a la izquierda; el renderizador aplica la regla automáticamente. SEM-SEGMENT-01: en secuencias lineales separa en nodos hermanos sin numeración los complementos de finalidad, incisos temporales o condicionales y continuaciones sintácticas cuando constituyan unidades de estudio. No cortes mecánicamente por comas ni por palabras como para o cuando: interpreta su función y conserva puntuación y orden. Reserva <br /> para saltos visuales dentro de una unidad; reserva hijos para dependencias jerárquicas reales. Patrón artículo 76: sin perjuicio de que el resultado de la investigación<br />sea comunicado al Ministerio Fiscal / para el ejercicio, / cuando proceda, / de las acciones oportunas. Son cuatro nodos hermanos sin numeración. No incluyas otro HTML ni código MDX.
```

## Patrón de referencia: artículo 76

```markdown
- **Artículo 76** [role=heading; readable=true; numbering=none]
  - **COMISIONES DE INVESTIGACIÓN** [role=descriptor; readable=false; numbering=none]
- 1\. [numberingOrigin=original; numbering=none]
  - **NOMBRAMIENTO DE<br />COMISIONES DE INVESTIGACIÓN** [role=descriptor; readable=false; numbering=none]
  - El [numbering=none]
    - Congreso y [numbering=arabic; numberingOrigin=editorial]
    - el Senado, y, [numbering=arabic; numberingOrigin=editorial]
    - en su caso, ambas Cámaras conjuntamente, [numbering=arabic; numberingOrigin=editorial]
  - podrán nombrar Comisiones de investigación<br />sobre cualquier asunto de interés público. [numbering=none]
  - **CONCLUSIONES** [role=descriptor; readable=false; numbering=none]
  - Sus conclusiones [numbering=none]
    - no serán vinculantes para los Tribunales, ni [numbering=arabic; numberingOrigin=editorial]
    - afectarán a las resoluciones judiciales, [numbering=arabic; numberingOrigin=editorial]
  - **COMUNICACIÓN<br />AL MINISTERIO FISCAL** [role=descriptor; readable=false; numbering=none]
  - sin perjuicio de que el resultado de la investigación<br />sea comunicado al Ministerio Fiscal [numbering=none]
  - para el ejercicio, [numbering=none]
  - cuando proceda, [numbering=none]
  - de las acciones oportunas. [numbering=none]
- 2\. [numberingOrigin=original; numbering=none]
  - **OBLIGACIÓN DE<br />COMPARECER** [role=descriptor; readable=false; numbering=none]
  - Será obligatorio comparecer<br />a requerimiento de las Cámaras. [numbering=none]
  - **SANCIONES POR<br />INCUMPLIMIENTO** [role=descriptor; readable=false; numbering=none]
  - La ley regulará las sanciones<br />que puedan imponerse por incumplimiento<br />de esta obligación. [numbering=none]
```

## Conservación

Preservar literal, jerarquía, numeraciones, saltos internos, Eco, alineación y perímetros. Paleta estructural #536274, numeración editorial negra. Usar esta muestra como regresión de futuras modificaciones. La aceptación visual global no certifica plegado ni persistencia.
