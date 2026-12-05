# TreeTable: celda descriptiva

Contrato del componente compartido. Añade al final de la línea:

```markdown
- Composición del Tribunal Constitucional [descriptive=true]
  - El Tribunal Constitucional se compone de
    - 12 miembros
- [descriptive=true]
  - Este texto sigue siendo literal.
```

La marca no se hereda. La descripción sigue visible, incluso cuando contiene un encabezado editorial; el estilo es estrecho, en negrita y blanco semitransparente. El lector omite el texto de la celda marcada, pero lee el contenido de las demás celdas que pertenecen a la rama. El componente acepta una etiqueta vacía marcada y la sintaxis se combina con las anotaciones existentes.

## Conversor XMind / PMD

La clave de catálogo es `procesamiento.Descriptivo` (D gris, fondo transparente). El códec debe resolver el marcador por identidad/recurso comprobado, conservar rol y texto lógico, emitir `[descriptive=true]` al importar XMind y aplicar marcador y perfil canónico al exportar. No deducir el rol de similitud de color. La normalización de formato nativo y la ida/vuelta completa requieren integración en el motor TS y validación con documentos de prueba; este cambio solo implementa el lado TreeTable/lector.

La edición inicial es manual en MDX; no se exige nueva interfaz visual.
