# TAI · Aprobado estratégico — recorrido de estudio en la wiki

> **Continuidad vigente desde el 30 de diciembre de 2026** · [Índice único de integración y pendientes](saneamiento/README.md). Las prioridades y las tareas siguientes de este documento se conservan como historial.

**Actualización operativa 30-12-2026:** [Cierre Enero 2027 por microtareas](tai-enero-microtareas.md). Base cdcaf20: 489 destinos de estudio + 1 auxiliar, 131 referencias adicionales frente a CHAIN-LITE-29, ninguna eliminada. CI aislada [52641425400](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/52641425400) SUCCESS; no equivale a exportación ni aceptación física. R01 PASS; siguiente R02–R04. W24 pendiente. Sin producción.


**TAI-WIKI-ESTRATEGICO · aprobado en conversación el 28-12-2026.** Nombre visible propuesto: «TAI · Aprobado estratégico», subtítulo «Temario mínimo prioritario». No es garantía de aprobado. Objetivo: estudiar desde la wiki en enero de 2027, no desarrollar funcionalidades adicionales. Mantener el XMind ACCEPT-01 como referencia y realizar su aceptación física independientemente. La wiki no debe esperar al cierre de todas las relaciones pregunta/opción pendientes si los destinos de la ruta están verificados.

## Fuente y alcance

- [ACCEPT-01](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/12b6c063112e20d08a6cb40b985de7d2c3e52b39/docs/tai-kb/unify-2023-2024-2026/enero-2027-recovery/accept-01/README.md): XMind estratégico SHA-256 `a407de6f98502e1f54c40b673002bb5fee449f63c602655da22303656893786f`; 197 referencias = 193 candidatas para estudiar + 4 históricas/baja prioridad separadas. Plantillas definitivas disponibles. 193 = 147 históricas + 48 novedades obligatorias − 2 coincidencias.
- Una sola fuente de contenido por identidad. Las rutas son listas de enlaces por identificador permanente y, cuando exista, ancla explícita; no cambiar el padre canónico, crear copias ni confundir identificadores XMind con IDs de wiki.
- No recalcular pesos históricos activos ni prometer aprobar. Los nodos dudosos, obsoletos y distractores falsos se mantienen fuera del recorrido de estudio.
- La selección base y orden editorial provienen de `aprobado-01.json` (ruta recommended) y el filtro de ACCEPT-01; [auditoría derivada](tai-kb/wiki-estrategico-01-audit.json) no es un segundo catálogo ni formato de importación.

## Recorrido inicial (orden editorial recuperado, deduplicado)

| Etapa | Referencias distintas |
| --- | ---: |
| 0. Diagnóstico y orientación de novedades | 0 |
| Redes y comunicaciones | 48 |
| Administración real de sistemas | 45 |
| Base tecnológica y datos | 71 |
| Normativa y administración; novedades | 23 |
| Seis refuerzos baratos y simulacros | 6 |
| Total | 193 |

Prioridad por defecto: supuesto práctico Sistemas; Desarrollo como opción B. Los nueve módulos de novedades se incorporan en el orden existente; si reaparecen, solo se enlazan, no se cuentan dos veces.

## Hoja de ruta ejecutable

| Tarea | Resultado y aceptación | Estado |
| --- | --- | --- |
| TAI-WIKI-ESTRATEGICO-01 | Recuperar 193 claves/4 excluidas, cotejar navegación real y preparar piloto de índice. Identidades existentes verificadas sin inventar destinos. | Inventario ejecutado; piloto aislado preparado a continuación |
| TAI-WIKI-ESTRATEGICO-02 | Verificar piloto en build de wiki: resolver 7 enlaces a artículos CE, retorno/citas entrantes, navegación móvil y lectura existente. Corregir solo incompatibilidades del mecanismo existente. | Pendiente |
| TAI-WIKI-ESTRATEGICO-03 | Reconciliar las 186 claves restantes contra wiki, AstroXmind-Datos y ramas/PR previas; reutilizar nodo exacto si existe, importar únicamente contenido faltante del XMind/registro recuperado y fuentes. Lotes por etapa, conservando IDs, originales, perfiles y vigencia. No regenerar contenido. | Pendiente |
| TAI-WIKI-ESTRATEGICO-04 | Materializar las 193 referencias únicas mediante página/índice estándar, enlaces `doc:ID` o `doc:ID#ref-ancla`. Verificar ausencia de duplicados, destinos rotos, revisión destacada y comportamiento en Desktop/TCL. Publicar solo tras build y verificación; entregar enlace real y lista de pendientes. | Pendiente |
| TAI-WIKI-ESTRATEGICO-05 | Después de acceso al temario: cerrar recorridos de exámenes, alternativas y navegación inversa exacta. Reutilizar NAV-03/04 y referencias del catálogo. | Aplazado tras recorrido de estudio |

## Evidencia inicial y piloto

Auditados AstroXmind main `15cf170462259773c76f94c93b06c159950ce805`, AstroXmind-Datos `23fe29a5f34c4b08064990e2e6c6248f975fb370` y la rama ACCEPT-01. En el catálogo 7 claves tienen coincidencia exacta de candidato canónico con el ID reservado de un artículo CE presente en main: artículos 54, 66, 68, 71, 77, 78 y 159. La wiki conserva el texto legal consolidado; elaboración marcada pendiente de revisión humana. Solo se valida identidad documental, no todos los nodos/afirmaciones. Resto: 186 pendientes de reconciliar (no equivalen a 186 documentos faltantes). 159 claves de estudio en unit-map V3 y 34 recuperadas. Las 7 páginas se enlazan, no se copian.

Reutilizar [NAV-01](14-navigation-contract.md), [NAV-03](16-document-references.md), [NAV-04](23-reference-relations.md) y [runtime](24-navigation-runtime.md). Página normal en rama aislada, no interfaz nueva. ID semántico de página `TAI.AprobadoEstrategico` propuesto, admitido por el patrón actual; registrado en ledger solo en rama piloto. Los destinos usan sus IDs existentes. No establecer anchor sin evidencia. Si es necesario reservar/reconciliar identidad en integración, usar registro existente. Ruta propuesta: `tai/aprobado-estrategico/`. No afirmar publicación antes de validar build y desplegar.

Criterio de éxito: abrir la wiki y encontrar «TAI · Aprobado estratégico», navegar por el conjunto de referencias del temario desde un único punto y aprovechar los modos existentes. No planificador, convergencia de árboles, nuevas UI, refactorización, API de pago ni cambios innecesarios de producción.
