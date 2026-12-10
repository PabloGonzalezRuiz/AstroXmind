# Legislación a TreeTable · versión 1

El [prompt operativo](prompt.md) contiene las instrucciones completas que se adjuntan al literal en el revisor web y en el agente automático. Parte de SEM-PROMPT-02, que incluye el artículo 76 como ejemplo aceptado. El literal objetivo procede de la sección BOE del documento seleccionado mediante el lector existente.

Para una transformación manual, lee el prompt completo desde Git y registra su ruta y el commit de la revisión junto con la procedencia del literal. Una decisión editorial sin respaldo en el contrato se devuelve para revisión.

## Caso histórico del artículo 159

El resultado validado en FrameEjemplo está fijado en [articulo-159.mdx](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/b6f8a75/src/examples/tree-table/articulo-159.mdx#L3), blob `0b225301d61baef51cb6f3256d4cb6bab9e7fe50`. El [literal del artículo 159](https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229#a159) se conserva también en el MDX legislativo del repositorio.

El piloto histórico anida los cinco apartados bajo la cabecera y combina el número original con el texto de algunos padres. La versión operativa usa una cabecera hermana y un nodo propio para cada número original. El piloto también conserva «de ellos,» como padre de las cuatro propuestas de nombramiento y decide en qué elemento quedan «y» y las comas.

La reproducción histórica requiere recuperar y verificar las reglas que produjeron esas decisiones. El bloque fijado da el resultado esperado para esa futura prueba. La versión 1 conserva la estructura operativa del artículo 76.
