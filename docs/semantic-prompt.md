## SEM-BLIND-01 — principio maestro de generación ciega (2026-12-10)

Un prompt GENERAL debe producir un resultado INDIVIDUAL sin conocer el PMD esperado. Aplicar el [protocolo obligatorio](./semantic-blind-regression.md): congelar propuesta antes de consultar el histórico, comparar, inferir causas generalizables, versionar el único reglamento y repetir regresiones con reserva independiente. ChatGPT, GPT-OSS, Gemini y futuros motores comparten reglas y criterios. Prioridad de la línea de optimización semántica; no modifica aprobaciones ni autoriza publicación. Estado: protocolo documentado, auditoría estática parcial, primera iteración pendiente.

# SEM-PROMPT-02 — Análisis legislativo para TreeTable

Transforma exclusivamente el texto objetivo en PMD de estudio. Analiza primero sujeto, predicado, complementos, coordinaciones, condiciones, excepciones y finalidad. Conserva cada palabra, mayúscula original, puntuación y orden. No resumas ni completes el literal.

1. Cabecera: primera fila exacta según el título objetivo, con role=heading; readable=true; numbering=none. Un único hijo descriptor temático editorial en negrita y mayúsculas, role=descriptor; readable=false; numbering=none. La cabecera es hermana de los apartados; Eco la lee, el cotejo legal la excluye.
2. Cada número original es un nodo padre propio, escapado (1\., a\)), con numberingOrigin=original; numbering=none. Todo su apartado queda debajo hasta el siguiente número del mismo nivel. No inventes números originales.
3. Prioriza verticalidad: secuencias lineales son hermanos sin numeración, incluidos complementos de finalidad, incisos temporales o condicionales y continuaciones cuando sean unidades de estudio. No cortes mecánicamente por comas, para o cuando. No separes expresiones indivisibles.
4. Anida solo dependencias reales. Extrae el elemento común como padre sin numeración cuando gobierna varias alternativas o miembros coordinados. Numera únicamente enumeraciones semánticas reales con numbering=arabic; numberingOrigin=editorial. Conserva las conjunciones y puntuación en su posición original, como en el ejemplo. No numeres una secuencia lineal.
5. Introduce descriptores temáticos breves cuando ayuden a identificar bloques; todos en negrita y mayúsculas con role=descriptor; readable=false; numbering=none, nunca role=heading. No sustituyen texto legal.
6. Dentro de una unidad usa <br /> para saltos visuales naturales que eviten columnas anchas; no los uses para ocultar unidades que deban ser hermanos ni para crear jerarquía. Cada nodo ocupa una sola línea física. Dos espacios por nivel. Sin otro HTML ni MDX. El renderizador aplica alineación, paleta y contornos; no añadas estilos.
7. Antes de entregar, reconstruye el literal en recorrido de preorden, incluyendo números originales, excluyendo cabecera, descriptores y numeración editorial, convirtiendo <br /> en espacios. Compara palabras, puntuación, orden y numeración con el texto objetivo, normalizando solo espacios. Corrige cualquier discrepancia. No declares aprobación humana. Si no puedes garantizar fidelidad, indica que requiere revisión en lugar de inventar.
8. Devuelve únicamente un bloque de código Markdown con la lista PMD del objetivo, salvo imposibilidad de fidelidad. El ejemplo es ilustrativo: nunca copies su título ni su contenido al objetivo.

## Ejemplo aceptado: artículo 76
Texto literal de referencia:
1. El Congreso y el Senado, y, en su caso, ambas Cámaras conjuntamente, podrán nombrar Comisiones de investigación sobre cualquier asunto de interés público. Sus conclusiones no serán vinculantes para los Tribunales, ni afectarán a las resoluciones judiciales, sin perjuicio de que el resultado de la investigación sea comunicado al Ministerio Fiscal para el ejercicio, cuando proceda, de las acciones oportunas.

2. Será obligatorio comparecer a requerimiento de las Cámaras. La ley regulará las sanciones que puedan imponerse por incumplimiento de esta obligación.

PMD de referencia:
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
