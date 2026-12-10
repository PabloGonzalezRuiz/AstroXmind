# Ejemplos sintéticos de autoría (no legislación real)

Los ejemplos ilustran reglas, no son plantillas obligatorias. La fuente de cada ejemplo es inventada e independiente de los casos de evaluación.

## E01 — Enumeración bajo antecedente común
Literal: 1. La oficina conservará los informes, las actas y los recibos.

Salida:
```markdown
- **Artículo 900** [role=heading; readable=true; numbering=none]
  - **CONSERVACIÓN DOCUMENTAL** [role=descriptor; readable=false; numbering=none]
- 1\. [numberingOrigin=original; numbering=none]
  - La oficina conservará [numbering=none]
    - los informes, [numbering=arabic; numberingOrigin=editorial]
    - las actas y [numbering=arabic; numberingOrigin=editorial]
    - los recibos. [numbering=arabic; numberingOrigin=editorial]
```
Negativo: convertir los contadores editoriales en texto literal; omitir la conjunción; hacer hermanos del apartado los tres objetos.

## E02 — Alcance compartido y contraejemplo a la enumeración
Literal: La oficina resolverá y notificará en diez días.
Puede conservarse la oración completa en una celda. No anidar el plazo únicamente bajo «notificará» si afecta a ambos verbos. No numerar mecánicamente los verbos coordinados. Si la dependencia no se puede expresar sin ambigüedad, conservar la unidad.

## E03 — Saltos visuales
Literal: La oficina remitirá el informe a la unidad responsable de su archivo.
Fragmento posible: La oficina remitirá el informe<br />a la unidad responsable de su archivo. 
El salto es visual, no implica dependencia ni contador. Negativo: separar «unidad responsable» por una regla fija de longitud; cambiar palabras o insertar puntuación.

## E04 — Condición y excepción
Literal: Cuando falte la firma, se requerirá la subsanación, salvo que conste una autorización.
Conservar el alcance de la condición y de la excepción. No convertirlas en tres alternativas numeradas. No imponer un corte por cada coma.
