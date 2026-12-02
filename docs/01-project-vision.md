# Visión y alcance de AstroXmind

## Objetivo final ratificado por el usuario · 03-12-2026

AstroXmind es una herramienta de producción incremental de material de estudio para completar un temario incompleto, no un fin técnico ni una conversión masiva de DOCX. Ciclo diario: sesión de preparación asistida, seguida de estudio personal en XMind.

Flujo objetivo: seleccionar pregunta histórica con identidad estable y procedencia; localizar bloque/tema/apartado de destino y detectar laguna; recuperar únicamente el fragmento pertinente de fuentes DOCX u otro material disponible; depurar y verificar contenido (incluida vigencia normativa cuando corresponda); transformar al formato semántico adecuado al destino (árbol, TreeTable, Matrix, texto, etc.); aplicar automáticamente clases, colores, numeración y reglas del perfil; proponer inserción en posición correcta conservando IDs y material existente; vincular pregunta y contenido en ambos sentidos; registrar procedencia, cobertura y estado de revisión; exportar/sincronizar con XMind para estudiar. Evitar copiar formato bruto de Word. Una pregunta puede vincular varios fragmentos y viceversa. No confundir cobertura parcial con completa.

Diseñar pestaña de preguntas históricas en XMind y marcadores visibles para contenido relacionado, con navegación bidireccional mediante referencias nativas cuando sea viable; nombres, iconos y mecanismo exacto pendientes de definir y validar en Desktop. Mantener trazabilidad de año/modalidad/bloque/número de pregunta y destino editorial. La aprobación editorial y simulación preceden a escritura en catálogo aceptado. No procesar masivamente ni alterar originales.

Criterio de éxito del primer piloto integral: una pregunta real autorizada, un fragmento faltante recuperado y depurado, una inserción correctamente formateada en copia experimental de convocatoria, enlaces recíprocos comprobados y material listo para estudiar. MATRIX-02A sigue siendo punto de partida inmediato; este objetivo orienta prioridades posteriores, no declara implementadas capacidades ni reactiva importación masiva.


Referencia publicada y auditada: 2cdba36, 17-11-2026. [Arquitectura completa](02-architecture.md) e [historia](18-development-history.md).

Crear una wiki de estudio donde Markdown/MDX permita expresar estructuras y formatos que una persona y una IA entiendan con claridad. Hoy el sitio publica documentación técnica y artículos ficticios de prueba, no temario real. TreeTable aproxima una representación útil de tabla árbol sin depender del visor XMind en ejecución.

La organización lógica debe ser explícita: documentos con identidad estable, padre y orden, aunque compartan carpeta. Cada página conoce su ubicación. Mover una rama cambia un parent; referencias entre documentos no alteran esa pertenencia. Es la base futura para imprimir/descargar una rama entera.

Disponibles: componente de tabla con estilos/numeración/plegado/fullscreen, demos Resultado/Código, árbol y navegación contextual, referencias a apartados/nodos y revelado de destinos. Publicación estática GitHub Pages, dos paquetes npm, sin backend/login/editor persistente.

Pendientes: backlinks con contexto (NAV-04), retorno exacto, exportación/impresión autónoma, consulta lateral y grafo opcional. Summary/Boundary aplazados; exportación XMind y biblioteca separadas del producto actual. La biblioteca conserva el último lugar de la hoja de ruta. Inspirarse en patrones útiles de herramientas de notas sin clonar Obsidian ni asumir sus formatos exclusivos.

Prioridad inmediata: documentación y continuidad fieles al repositorio, después explicar NAV-04 y obtener autorización. Una planificación no implementa código ni concede permiso de publicación. Conservar la historia y los prototipos como referencia, con su estado explícito.
