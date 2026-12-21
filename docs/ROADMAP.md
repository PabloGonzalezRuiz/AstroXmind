# AstroXmind · Hoja de ruta

**main es la única base mantenida.** [Continuidad](09-continuation.md) y [mediciones](performance.md). Fase 0 cerrada en [astroxmind-stable-00](stability/close-00.md). Fase 1 en mantenimiento.

**PMD-AI congelado.** Conservar [05](semantic-prompt-05.md) con sus seis documentos como selección predeterminada del laboratorio y [03](semantic-prompt.md) por compatibilidad. [Hashes](../experiments/phase1/inventory.json). Sin promover anexos, generar variantes ni abrir la reserva. Reabrir solo por defecto reproducible con entrada, salida, resultado esperado y regresión.

**Mantenimiento documental · [05-RC1](semantic-prompt-05-rc1.md) inactiva** ([SHA-256](semantic-prompt-05-rc1.json), secciones según `experiments/phase1/audit.py`). SEM-FIX-01–05 y AUD-01–04 precisan entrada y error, cotejo, numeración, raíz, conectores y cantidades. No hay evidencia suficiente de equivalencia semántica para sustituir 05.

Usar como referencia el contrato del laboratorio con título y `explicitHeading:false`. TreeTable reconoce el ordinal tras decodificar Markdown (`1\.º` → `1.º`, también admite el punto sin escape). RC1 prescribe el punto escapado. El aviso en texto plano queda fuera del PMD. El laboratorio rechaza su estructura y el agente conserva la respuesta como error `invalid-envelope`, sin motivo tipado. El revisor antiguo exige otra cabecera y sigue fuera del alcance de RC1.

| Línea | Resultado y evidencia | Condición para avanzar |
|---|---|---|
| 01A–B · evaluación ciega | [Reserva cerrada, resultado inconcluso](../experiments/phase1/reserve/work-01b.md). Faltan 5 de 480 estados. E2-R1 congelada. | Conservar el protocolo. No inferir respuestas ni promover la candidata. |
| 01C–D · ordinales | [Filtro corregido y pruebas del exportador](../experiments/phase1/reserve/work-01c.md). | Mantener cobertura al modificar la exportación. |
| 01E–F · fuente | [Recibo](../experiments/phase1/reserve/work-01e.md) e [inventario](../experiments/phase1/reserve/work-01f.md) incorporados a 01I. | Recuperación automática solo con original verificado y contenido idéntico. |
| 01G–H · traslado y copia | [A/D/L/DL](../experiments/phase1/reserve/work-01g.md) y [W0–W3](../experiments/phase1/reserve/work-01h.md). REUSE y FORK son propuestas. | Revisar conflictos y procedencia antes de aceptar. Catálogo intacto. |
| 01I · XMind moderno | [Sesión y devolución verificadas](../experiments/phase1/reserve/work-01i.md). 17/17 identidades en H-ModernV2. | Queda por acreditar el guardado Android con procedencia de cliente inequívoca. Reutilizar evidencia. |
| Alineación vertical | El retorno pierde 17/17 propiedades superiores. Incidencia independiente. | Contrastar solo una evidencia nueva de alineación nativa. No bloquea el laboratorio. |

## Mantenimiento

[Conversión XMind ↔ PMD](xmind-writer-equivalence.md) compartida en AstroXmind. El escritor alternativo sigue bloqueado por los ordinales originales.

Revisión en b86ef46 de 41 ramas. Las 35 con PR abierta contienen diferencias que requieren revisión. Resolver primero las bases #194 y #200 antes de sus nueve dependientes (#195 y #201–208). Conservar main, archivo, índice CI y borradores. Las dos ramas legislativas integradas siguen referenciadas por automatismos. Revisar esas referencias antes de retirarlas.

### SANEAMIENTO-PR-01 · Pendiente

Auditoría del 16-12-2026: #194–195 (8 commits exclusivos, 128 de retraso, 4 archivos) y #200–208 (44 exclusivos, 120 de retraso, 24 archivos). Ambas bases presentan conflictos. No se realizaron fusiones ni cierres; la ejecución integral quedó limitada. Comparar las cadenas acumuladas con main, recuperar solo aportaciones útiles, preservar históricos, verificar CI y Wiki antes de integrar y cerrar PR redundantes. Continuar con las restantes PR. No reabrir PMD-AI ni repetir pruebas físicas sin necesidad.

## Aplazado

Cambio de motor, catálogo de copias y reconstrucción legislativa quedan pendientes. La [propuesta de fases 2–6](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/9b3799a6d791480aaa029708b102193c12111e2d/docs/ROADMAP.md) se conserva como histórico.


### XMIND-UNIVERSAL-01 · Generalización de RAMA-01–06

[Contrato de intercambio documental](44-tree-table-roundtrip.md#xmind-universal-01--intercambio-documental-21-12-2026): ramas anidadas, puntos de entrada por tabla, documentos con varias tablas y actualización atómica de tablas existentes. Mantener el índice como control de identidad y el BOE inalterado. Validación automática y aceptación física separadas.

**Siguiente: XMIND-RAMA-CREACION-01.** Diseñar la edición del árbol de navegación desde XMind, creación de nuevos documentos/hojas e inserción ordenada entre hermanos. Probar primero en datos sintéticos, con reserva de IDs, vista previa y commit atómico; no inventar artículos legales ni eliminar documentos implícitamente.

### NAV-TRANSACTION-02 / XMIND-RAMA-CREACION-01 · PR #245 (experimental)

[Contrato y puntos de entrada](14-navigation-contract.md#nav-transaction-02--xmind-rama-creacion-01-experimental-21-12-2026). Asignador/ledger compartidos, instantánea Git completa, altas y traslados por identidad, copia de ramas documentales Markdown simples, referencias provisionales entre altas, transporte atómico reutilizado y formato XMind monohoja editable separado de RAMA v1/v2. CLI de revisión local habilitada; persistencia experimental solo dev/*, menú lateral opt-in PUBLIC_AX_NAV_EXPERIMENT=1 para dev/nav-sandbox-*. Pruebas contra fixture y Git simulado, sin alterar fuentes reales.

**Siguiente:** CI/Wiki de la rama; prueba física con el fixture, aceptar físicamente la vista previa y el transporte experimental en una rama de ensayo. Completar referencias con fragmentos y transferencia de ramas/celdas entre documentos PMD preservando sus ámbitos, representaciones e historial. No fusionar, publicar ni cambiar pin sin autorización.

### DOC-IMPORT-01 · Asistente de documentos nuevos (PR #245, experimental)

[Contrato, recorrido, límites y aceptación](document-import-01.md). Importación individual/masiva con originales verificables, selección de jerarquía y posición, ramas provisionales, propuestas de bloques e iconos Eco editables, revisión renderizada y guardado atómico por la transacción existente. Sin proveedores ni modificación de contenidos reales. Mantener el acceso opt-in y el destino sandbox hasta aceptación. Continuar #243/#244 para el intercambio XMind heterogéneo bidireccional de documentos existentes; no equivale a ese cierre.
