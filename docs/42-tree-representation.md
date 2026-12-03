# TREE-VIEW-01 · Representación de árboles XMind

Decisión de Pablo, 03-12-2026. Entrega aplazada hasta estabilizar el circuito de producción de material de estudio.

## Dos usos del mismo árbol nativo

| Uso | Destino en la wiki |
|---|---|
| Árbol estructural de convocatoria, bloque, tema, apartado y subapartado | Índice lateral y documentos independientes según NODE-DOC-01; no duplicar el árbol entero como contenido. |
| Árbol de contenido dentro de un documento | Lista Markdown jerárquica accesible por defecto, con IDs y referencias; futuro componente Tree. |
| Tabla árbol o Matrix | Su componente específico, sin confundir estructura visual con tipo editorial. |

Todos los topics mantienen identidad nativa y orden. Los marcadores estructurales reconocidos determinan documentos; ni la profundidad ni structureClass por sí solos convierten un nodo en documento. Un árbol de contenido puede contener temas plegables, notas, marcadores y enlaces. El fallback Markdown debe conservar toda la jerarquía, sin pérdida de contenido ni referencias; los metadatos visuales y propiedades nativas se mantienen en el modelo reversible.

## NODE-DOC-02 · Niveles documentales genéricos

Decisión de Pablo (03-12-2026): admitir marcadores estructurales genéricos `N1`, `N2`, `N3` y sucesivos (`N` + entero positivo), que crean documentos independientes sin exigir una convocatoria. Son combinables con los tipos editoriales específicos usando esta equivalencia inicial:

| Nivel | Marcador genérico | Tipo específico equivalente |
|---|---|---|
| 1 | N1 | Convocatoria |
| 2 | N2 | Bloque |
| 3 | N3 | Tema |
| 4 | N4 | Apartado |
| 5 | N5 | Subapartado |
| 6+ | N6, N7… | Documento genérico de profundidad adicional |

Separar `documentLevel` (jerarquía) de `documentType` (semántica específica o genérica). N1 no convierte el documento en convocatoria ni exige sus metadatos; N5 puede ser hijo de un Apartado (nivel 4). Un marcador genérico y uno específico equivalentes en un mismo topic crean un solo documento, con tipo específico; si sus niveles discrepan, informar conflicto sin reclasificar. Un mapa genérico puede comenzar en N1 sin convocatoria. Los padres documentales se deducen del ancestro marcado real más próximo, conservando el orden nativo; los saltos o niveles incompatibles se diagnostican sin inventar documentos intermedios ni mover nodos. Un nodo sin marcador no constituye documento. Los marcadores documentales dentro de Matrix/TreeTable requieren una decisión explícita de extracción y no se separan automáticamente de su componente. IDs y referencias se conservan al cambiar marcador. Mostrar los documentos genéricos y específicos en el mismo árbol lateral y recorrido secuencial; no duplicar páginas ni aplicar validaciones de convocatoria a documentos genéricos. Pruebas: árbol exclusivamente N, mixto, conflicto, nivel omitido, reimportación y referencias. Pendiente implementación como extensión de NODE-DOC-01; no interrumpe MATRIX-03.

## Componente futuro Tree

Un componente opcional `Tree` permitirá mostrar gráficamente un árbol de contenido dentro de una página, con orientación y estilo configurables según evidencia nativa; plegado accesible, navegación por teclado, enlaces y relaciones, desplazamiento y pantalla completa. La lista jerárquica seguirá disponible como alternativa textual de lectura, búsqueda y accesibilidad. No construir otro sistema de navegación paralelo al lector NAV-XMIND-01.

## Entrega y aceptación

1. Definir proyección de contenido y fallback de lista sin duplicar documentos estructurales.
2. Comprobar preservación de IDs, orden, enlaces entre documentos y fragmentos de contenido.
3. Implementar componente e integrar únicamente cuando el piloto pregunta→temario sea funcional.
4. Probar árboles anidados, orientación, plegado, móvil y contenido combinado con Matrix/TreeTable.

Estado: diseño registrado; implementación aplazada por decisión del usuario.
