# AstroXmind · Hoja de ruta

**14 de diciembre de 2026** · Base verificada [7f0b321](https://github.com/PabloGonzalezRuiz/AstroXmind/commit/7f0b321725f3d5c0db362ab13f2207ee83d3eaa5).

**Próxima entrega propuesta · PMD-AI-01.** Cotejar los seis documentos de SEM-PROMPT-05 con sus originales y elaborar un inventario de diferencias. La fase 1 sigue sin iniciar. La etiqueta de la fase 0 es independiente de esta auditoría.

## Punto de partida

| Fase | Estado | Evidencia y pendiente |
|---|---|---|
| 0 · Consolidación | Cerrada con publicación de etiqueta aplazada | [#221](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/221) y [#222](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/222). STABLE-01 a 15 verificados. STABLE-16 cerrado por decisión del titular con una excepción documentada. Publicar y verificar la etiqueta anotada astroxmind-stable-00 sobre 33b41d8 queda aplazado sin bloquear la fase 1. |
| 0.5 · Rendimiento | Publicada | [#223](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/223), [CI](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49243168922), [Wiki](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49243476100) y [Pages](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/49243476209) correctos. FAST, STANDARD y FULL disponibles. |

El [registro de fase 0](stability/task-registry.json) conserva el detalle STABLE. El [cierre definitivo de la campaña documental](stability/close-00.md) amplía el [informe inicial](stability/final-report.md). El [histórico](03-roadmap.md) conserva las decisiones anteriores.

### Seguimiento sin abrir una campaña nueva

- Medir en las próximas PR reales el tiempo hasta la integración y el despliegue, los aciertos de caché y el coste de restauración. Entre #222 y #223 Wiki pasó de 92 a 13 s y CI de 98 a 101 s. Se eliminó una compilación redundante. La espera total aún no muestra una mejora sostenida. [Mediciones y reversión](performance.md).
- Consultar el [catálogo de rescate](stability/rescue-00.md) al tocar cada módulo. Evaluar los nueve scripts y las dependencias con varias versiones antes de retirar nada. Mantener la generación del artículo 56, los índices y las pruebas agrupadas por familias.

## 1 · PMD-AI — prioridad funcional

| Entrega | Trabajo | Criterio de cierre |
|---|---|---|
| PMD-AI-01 | Identificar originales, versiones, rutas, orden y hashes SHA-256 de los seis documentos. Comparar con [05](semantic-prompt-05.md), [03](semantic-prompt.md) y la petición que construye el laboratorio. | Matriz por documento con diferencias literales, reglas afectadas y procedencia. Una fuente ausente queda sin verificar. No sustituir contratos ni generar propuestas durante el cotejo. |
| PMD-AI-02 | Reconciliar cabecera temática, descriptores, numeración estructural y enumerativa, saltos, comas, conjunciones y lectura Eco. Separar defectos del consumidor de problemas del prompt. | Reglas versionadas con ejemplos positivos y negativos. Verificar jerarquía, identidad y literalidad exacta por separado del cotejo con espacios normalizados. |
| PMD-AI-03 | Evaluar manualmente en ChatGPT con [protocolo ciego](semantic-blind-regression.md) y [MET-01](met-01-ingenieria-experimental.md). Usar 13, 40 y 159 como desarrollo y reservar casos inéditos. | Congelar cada propuesta antes del cotejo, registrar fallos y demostrar generalización sin regresiones críticas. Sin proveedores externos ni lotes. |
| PMD-AI-04 | Vincular agente, versión, hash de fuente y hash PMD a cada revisión. | Impedir aprobar una propuesta obsoleta. Mantener la aprobación individual y preservar revisiones anteriores. |

## 2–6 · Secuencia propuesta

| Fase | Dependencia | Resultado verificable |
|---|---|---|
| 2 · Motor XMind compartido | Referencia [#215](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/215) y pruebas [#216](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/216). Evaluación técnica independiente de 1. | Revisar [#217](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/217), aún borrador. Demostrar equivalencia desde PMD hasta archivo en tres perfiles, incluidos IDs, estilos, numeración, recursos y restauración. Mantener el pin 0a9b5ec5 mientras se evalúa el candidato 9a64de8a. |
| 3 · Compatibilidad nativa | Candidato verificable de 2 | Abrir, editar, guardar, reabrir, copiar nodos entre documentos y reimportar en Desktop y Android. Comparar IDs, extensiones y estilos por plataforma. Registrar resultados físicos antes de decidir el cambio de pin. |
| 4 · Constitución | 1 validada y 2–3 aceptadas | Inventariar 169 artículos y disposiciones. Probar 13, 40, 69, 76, 149, 157, 159 y 169. Priorizar cabeceras antiguas de varias celdas. Exigir fuente BOE íntegra, elaboración personal preservada, reversibilidad y revisión individual antes de ampliar. |
| 5 · Experiencia de estudio | Tablas piloto estables para la regresión integrada | Resolver Eco en iPad, teclado pendiente y pantalla completa en iPhone. Comprobar navegación y persistencia. Repetir en TCL sólo lo afectado. |
| 6 · Circuito TAI | Flujo de estudio y fuentes validados | Completar TAI.LBR.2025 desde pregunta hasta temario, legislación, estudio y retorno a XMind. Integrar estadísticas y seguimiento tras validar el piloto. |

## Reanudación

Seguir [continuidad](09-continuation.md) y ejecutar `npm run dev:status`. Registrar el estado de cada entrega con su SHA, evidencia, bloqueos y próxima acción. Las fases propuestas requieren un encargo de ejecución. Se mantienen aplazadas las llamadas a proveedores externos, la fusión de #217 y la regeneración masiva.
