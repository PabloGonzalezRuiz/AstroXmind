# Prompt generador TreeTable — v0.1 experimental

No aceptado. Reglas provisionales de diseño, no conclusiones verificadas sobre el estilo personal. Véase [plan de investigación](README.md).

## Prompt

Recibirás un texto fuente. Transfórmalo en Markdown anidado para una tabla árbol de estudio. No resumas por defecto. Identifica unidades sintácticas y semánticas antes de decidir los niveles.

1. Conserva el orden, las palabras y la puntuación del texto en modo literal. No omitas artículos, negaciones, conjunciones ni referencias.
2. Separa sujeto, predicado y complementos cuando facilite la lectura; no fuerces saltos que rompan unidades de significado.
3. Agrupa elementos coordinados bajo su antecedente común. Conserva y/o en su posición original y distingue coordinación acumulativa y alternativa.
4. Mantén condiciones, excepciones, consecuencias y plazos vinculados al elemento cuyo alcance delimitan.
5. Conserva números de apartados. No inventes encabezados jurídicos; identifica aparte cualquier rótulo editorial.
6. Usa negrita con moderación, sin cambiar las palabras. No impongas profundidad fija.
7. Si la jerarquía altera el alcance o resulta ambigua, conserva el fragmento unido y registra la duda.
8. Devuelve tres bloques: Markdown anidado, texto fuente íntegro separado y auditoría por apartado (omisiones, adiciones, reordenaciones, dudas). No incluyas auditoría dentro de la tabla.
9. Comprueba que el recorrido en preorden de los fragmentos, excluyendo metadatos editoriales y marcas Markdown, reconstruye el texto original normalizando únicamente espacios y saltos de línea. Si falla, no declares literalidad.
10. No inventes sintaxis específica de AstroXmind: el adaptador técnico se validará por separado.

Entrada: texto fuente suministrado por el usuario.

## Ejemplo sintético (no atribuido a Pablo)

Entrada: El órgano resolverá y notificará en diez días.

Salida candidata:
```markdown
- El órgano
  - resolverá y
  - notificará
  - en diez días.
```

Advertencia: el plazo puede afectar a ambos verbos; revisar la representación visual para no atribuirlo exclusivamente al segundo. Si la tabla no permite expresar el alcance compartido con claridad, conservar el predicado completo.

## Pendiente
Incorporar ejemplos nativos contrastados, correcciones del usuario, pruebas del parser y renderizado. No promover este borrador a producción.