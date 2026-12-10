## SEM-BLIND-01 — principio maestro de generación ciega (2026-12-10)

Un prompt GENERAL debe producir un resultado INDIVIDUAL sin conocer el PMD esperado. Aplicar el [protocolo obligatorio](./semantic-blind-regression.md): congelar propuesta antes de consultar el histórico, comparar, inferir causas generalizables, versionar el único reglamento y repetir regresiones con reserva independiente. ChatGPT, GPT-OSS, Gemini y futuros motores comparten reglas y criterios. Prioridad de la línea de optimización semántica; no modifica aprobaciones ni autoriza publicación. Estado: protocolo documentado, auditoría estática parcial, primera iteración pendiente.

# SEM-SOURCE-01 — contrato fuente canónica / representación

Decisión de Pablo, 2026-12-10. Piloto Artículo 76; no habilita regeneración ni lotes.

- Identidad documental, padre, orden, slug, referencias y navegación pertenecen al catálogo y frontmatter, no a la extensión ni al agente. Una única página pública por identidad. Fuentes canónicas fuera de src/content/docs para no crear rutas ni resultados duplicados.
- Fuente MD canónica UTF-8 literal, sin título editorial, ni notas, ni PMD, sin salto final para compatibilidad con el hash semántico existente. Conservar versión y enlace BOE, commit y ruta de procedencia, SHA-256 de bytes. No reconstruir desde TreeTable ni inferir fuentes ambiguas. El piloto extrae el literal BOE explícito de la revisión de Git 749fcf492c311259a3774e56cb30917e5f28f918; no equivale a nueva comprobación externa del BOE.
- Una fuente por identidad y revisión legal; varias elaboraciones pueden referenciarla. MDX público permanece en su ruta actual, con copia BOE de consulta verificada durante la transición. PMD opcional de elaboración, no fuente legal. Nueva representación no sobrescribe una aprobada; aprobación vinculada a revisión, hash de fuente y cuerpo, con historial Git. Una modificación legal requiere revisión explícita y no revalida automáticamente.
- Mantener rutas, navegación, anclajes, buscador, Eco, editor y reversibilidad XMind; correspondencias explícitas para fragmentos reorganizados. Ninguna migración masiva antes de regresiones. No alterar Aurora.
- Reutilizar manifiesto constitucional, semantic-core y leg-approval; PR #138 (almacén PMD), #169 (lector determinista) y #168 (agente) deben consumir este contrato al reconciliarse. No fusionarlas indiscriminadamente. El campo filename histórico del manifiesto no resuelve la página publicada; se usa slug e identidad. PR #172 modifica documentación maestra: sincronizar allí tras reconciliar, sin pisar cambios.

Piloto: semantic/sources/constitucion-1978/articulo-076/original.md; SHA-256 918271893452a69ab5bd8e70ab44cc9bf098b9570e3495fbf07e9aa15617fcad. El MDX no se modifica, ni se concede aprobación persistente nueva. semantic:check verifica fuente, copia, identidad y hash incluso si no cambia el MDX. El catálogo de revisión sigue reservado a documentos sin elaboración. La protección del Artículo 76 se verifica con la aprobación persistida en 515020f. SEM-SOURCE-01B pendiente de CI y aceptación; después adaptar consumidores y pruebas de regresión, antes de cualquier migración. OBS diagnóstico no bloqueante.

El lector documental de solo lectura `constitutionPilot(root)`, en `scripts/semantic-document-sources.mjs`, devuelve el texto y los artículos ordenados. Para una fuente registrada verifica identidad, literal y hash antes de devolverla con su procedencia. En los artículos pendientes de incorporación conserva la lectura desde la sección legal del documento. Una discrepancia en una fuente registrada detiene la lectura.

## Laboratorio documental · fases 01 y 02

La ruta `/sem-document/` permite pegar texto plano, normalizar caracteres de transporte y dividir artículos con cabeceras independientes `Artículo N`. El piloto inicial usa la Constitución reconstruida con el lector canónico. Una entrada ambigua se rechaza y el resultado anterior permanece marcado. La recarga restaura el piloto.

Para probar otra ley en el laboratorio basta con pegar su texto. Incorporarla al catálogo publicado es un paso distinto: requiere registrar su fuente oficial y revisión, asociar las identidades y cotejar el literal. La incorporación automática al catálogo queda pendiente. Los controles del lector son reutilizables para las fuentes registradas que sigan el contrato.
