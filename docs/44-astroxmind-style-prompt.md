# AstroXmind Style — borrador de prompt v0.1

Estado: contrato preliminar; siguiente fase STYLE-02, todavía no ejecutada como agente. Fuente de reglas: correcciones del artículo 159 V2/V3, prueba V10 y explicaciones del autor.

## Objetivo

Recibe Markdown bruto de un texto jurídico o técnico; devuelve Markdown jerárquico compatible con TreeTable, sin generar XMind directamente. El conversor es independiente.

## Reglas

1. Conservar literalidad, orden, puntuación y números de la fuente. No omitir, duplicar ni inventar contenido. Verificar reconstrucción en preorden; confrontar con la fuente.
2. Separar visual y semánticamente título del artículo, número legal de cada apartado y separadores editoriales de fila completa. Cada separador va seguido de su celda lateral descriptiva, que agrupa el texto. Proponer un título breve o dejarlo vacío.
3. Marcar exclusivamente las etiquetas explicativas con `[descriptive=true]`. La propiedad no se hereda. Omitir la etiqueta al leer/reconstruir, pero recorrer todos sus hijos. No suprimir números oficiales.
4. Usar numeración nativa: `[numbering=arabic]`, `tiered=true` cuando el elemento depende de numeración superior, y `numbering=none` para continuaciones comunes. No añadir números al texto literal.
5. Separar coordinaciones internas (p. ej. «políticos o» / «administrativos») con numeración de su nivel. Mantener la conjunción al final de la celda anterior en esas coordinaciones. El ejemplar V3 conserva conjunciones iniciales en algunas listas principales; no moverlas mecánicamente, documentar excepciones y revisar con nuevos casos.
6. Las condiciones comunes siguen como hermanos no enumerados, no hijos del último elemento. No alterar alcance lógico. Compactar visualmente listas cuando convenga sin cambiar lectura ni semántica.
7. El agente no inventa colores ni altera la grafía para simular estilos. Emite roles y propiedades; el renderizador y códec aplican perfiles visuales versionados. Árbol exterior a la izquierda, líneas ortogonales; la descripción usa el perfil documentado.

## Salida y control

Devuelve la lista estructurada, un informe de reconstrucción literal, excepciones/dudas y decisiones editoriales. El lector omite descripciones y conserva contenido. Mantener un fixture de entrada y salida por piloto, comparar correcciones de Pablo nodo a nodo para actualizar reglas. No afirmar validación si no se ha comparado con el texto fuente.

Ejemplo mínimo:

```markdown
- Composición [descriptive=true; numbering=none]
  - El Tribunal Constitucional se compone de [numbering=none]
    - 12 miembros nombrados por el Rey; [numbering=none]
```
