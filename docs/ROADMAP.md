# AstroXmind · Hoja de ruta

La [PR #225](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/225) mantiene la fase 1 en laboratorio. Esta tabla fija las prioridades. La PR registra los SHA y controles. [Continuidad](09-continuation.md) explica cómo verificar el punto de partida.

| Línea | Resultado y evidencia | Condición para avanzar |
|---|---|---|
| 01A–B · evaluación ciega | [Reserva cerrada, resultado inconcluso](../experiments/phase1/reserve/work-01b.md). Faltan 5 de 480 estados. E2-R1 congelada. | Conservar el protocolo. No inferir respuestas ni promover la candidata. |
| 01C–D · ordinales | [Filtro corregido y pruebas del exportador](../experiments/phase1/reserve/work-01c.md). | Mantener cobertura al modificar la exportación. |
| 01E–F · fuente | [Recibo](../experiments/phase1/reserve/work-01e.md) e [inventario](../experiments/phase1/reserve/work-01f.md) incorporados a 01I. | Recuperación automática solo con original verificado y contenido idéntico. |
| 01G–H · traslado y copia | [A/D/L/DL](../experiments/phase1/reserve/work-01g.md) y [W0–W3](../experiments/phase1/reserve/work-01h.md). REUSE y FORK son propuestas. | Revisar conflictos y procedencia antes de aceptar. Catálogo intacto. |
| 01I · XMind moderno | [Sesión y devolución verificadas](../experiments/phase1/reserve/work-01i.md). 17/17 identidades en H-ModernV2. | Queda por acreditar el guardado Android con procedencia de cliente inequívoca. Reutilizar evidencia. |
| Alineación vertical | El retorno pierde 17/17 propiedades superiores. Incidencia independiente. | Contrastar solo una evidencia nueva de alineación nativa. No bloquea el laboratorio. |

## Mantenimiento transversal
[Equivalencia del escritor portátil XMind](xmind-writer-equivalence.md). La candidata original rechaza ordinales. La copia corregida pasa la comparación local de tres casos.

[WORK-CLEAN A–G](work-clean.md) consolida las rutas de Markdown, PMD y XMind y añade controles al catálogo. Mantener separada la creación histórica de TT-05 hasta demostrar equivalencia. Revisar la integridad y los resultados de CI en el SHA de la PR antes de dar por verificado cada cambio.

## Límites

El [registro 01–16](stability/task-registry.json) corresponde a la [fase 0](stability/close-00.md). Las [propuestas anteriores](03-roadmap.md) conservan contexto. Se mantienen pendientes la integración permanente, la aceptación de copias en catálogo y la reconstrucción legislativa. Sin cambio de pin, publicación, fusión, despliegue ni fase 2.
