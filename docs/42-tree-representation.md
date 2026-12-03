# TREE-VIEW-01 · Representación de árboles XMind

Decisión de Pablo, 03-12-2026. Entrega aplazada hasta estabilizar el circuito de producción de material de estudio.

## Dos usos del mismo árbol nativo

| Uso | Destino en la wiki |
|---|---|
| Árbol estructural de convocatoria, bloque, tema, apartado y subapartado | Índice lateral y documentos independientes según NODE-DOC-01; no duplicar el árbol entero como contenido. |
| Árbol de contenido dentro de un documento | Lista Markdown jerárquica accesible por defecto, con IDs y referencias; futuro componente Tree. |
| Tabla árbol o Matrix | Su componente específico, sin confundir estructura visual con tipo editorial. |

Todos los topics mantienen identidad nativa y orden. Los marcadores estructurales reconocidos determinan documentos; ni la profundidad ni structureClass por sí solos convierten un nodo en documento. Un árbol de contenido puede contener temas plegables, notas, marcadores y enlaces. El fallback Markdown debe conservar toda la jerarquía, sin pérdida de contenido ni referencias; los metadatos visuales y propiedades nativas se mantienen en el modelo reversible.

## Componente futuro Tree

Un componente opcional `Tree` permitirá mostrar gráficamente un árbol de contenido dentro de una página, con orientación y estilo configurables según evidencia nativa; plegado accesible, navegación por teclado, enlaces y relaciones, desplazamiento y pantalla completa. La lista jerárquica seguirá disponible como alternativa textual de lectura, búsqueda y accesibilidad. No construir otro sistema de navegación paralelo al lector NAV-XMIND-01.

## Entrega y aceptación

1. Definir proyección de contenido y fallback de lista sin duplicar documentos estructurales.
2. Comprobar preservación de IDs, orden, enlaces entre documentos y fragmentos de contenido.
3. Implementar componente e integrar únicamente cuando el piloto pregunta→temario sea funcional.
4. Probar árboles anidados, orientación, plegado, móvil y contenido combinado con Matrix/TreeTable.

Estado: diseño registrado; implementación aplazada por decisión del usuario.
