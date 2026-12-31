# AstroXmind · Hoja de ruta

> **Continuidad vigente desde el 30 de diciembre de 2026** · [Índice único de integración y pendientes](saneamiento/README.md). Las prioridades y las tareas siguientes de este documento se conservan como historial.

**Actualización operativa 30-12-2026:** [Cierre Enero 2027 por microtareas](tai-enero-microtareas.md). Base cdcaf20: 489 destinos de estudio + 1 auxiliar, 131 referencias adicionales frente a CHAIN-LITE-29, ninguna eliminada. CI aislada [52641425400](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/52641425400) SUCCESS; no equivale a exportación ni aceptación física. R01 PASS; siguiente R02–R04. W24 pendiente. Sin producción.


**Nueva siguiente prioridad (28-12-2026): [TAI · Aprobado estratégico en la wiki](tai-aprobado-estrategico-wiki.md).** Reutilizar ACCEPT-01: 193 referencias candidatas, cuatro históricas separadas; primero recorrido de estudio accesible desde la wiki, preservando el XMind y su aceptación física. Inventario inicial: siete identidades documentales CE verificadas; 186 por reconciliar (no necesariamente nuevas). Piloto aislado, sin nueva UI ni duplicación de contenido; después cerrar enlaces exactos de examen. Esta instrucción actualiza el orden operativo del punto anterior; se mantienen las restricciones y la validez pendiente.

**Prioridad exclusiva aprobada por Pablo el 28-12-2026 · Enero 2027 / TAI.** (1) Entregar y mantener un XMind único de temario mínimo estratégico, priorizando recuperación sobre generación: correcta, distractores reales, GSI pertinente, fuentes/patrones, novedades vigentes y evidencia histórica, sin garantía de aprobado. (2) Solo después, cerrar los recorridos especiales pregunta/opción ↔ nodo y navegación inversa, con UID, modelo, respuesta oficial, procedencia y explicación de las opciones alteradas. [Recuperación y auditoría](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/bc8913b4b1e7bd02a2601a50b8033c7280e7294f/docs/tai-kb/unify-2023-2024-2026/enero-2027-recovery/README.md): candidato guardado, 197 referencias estratégicas, 163 originales + 34 recuperadas, 405 grupos/675 ocurrencias y enunciados 2026 recuperados; no certificado/importable. Siguiente imprescindible: aceptación física XMind, definitivas 2026 y revisión de vínculos/identidades/vigencia pendientes. Aplazadas todas las otras líneas, especialmente planificador de estudio, convergencia importación/navegación, interfaces, refactorización e integración legislativa adicional. No alterar producción ni desarrollar motores paralelos; usar trabajo previo, sin API de pago y consumo mínimo de Codex. Las prioridades y estados anteriores de este documento quedan como historial y subordinados a esta instrucción.

**TAI-KB · Enero Lite (aprobado 26-12-2026):** [hoja de ruta de la base de conocimiento](tai-kb-roadmap.md). Primera prioridad de contenidos TAI: reanudar por TAI-KB-01 y 02, después 03; fuentes independientes de convocatorias, cobertura de exámenes y referencias por ID. Mantener las prioridades de importación legislativa acordadas.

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

### SANEAMIENTO-PR-02 · Inventario 21-12-2026 y disciplina de ramas

Base auditada `cea1a769642f966ac6a7024cb75333d32d1bdd09`: 54 ramas, 36 PR abiertas. Frente a la revisión anterior (41 ramas), volvieron a acumularse ramas tras fusiones squash y propuestas históricas abiertas. [Inventario exacto y decisión por rama](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/5536ff51c1c0df514cce4f662958f09e6033b4f0/auditoria-2026-12-21.json) · [SHA recuperables](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/5536ff51c1c0df514cce4f662958f09e6033b4f0/refs-2026-12-21.tsv). Archivo con ascendencia comprobada para los 42 HEAD candidatos; nunca fusionarlo en main. El inventario es previo al cierre y no representa un conteo en vivo.

- Nueve ramas recientes de PR fusionadas: #231, #234–239, #241 y #242; verificar que el HEAD coincide con el de la PR fusionada antes de retirarlo. #232 y #233 también se fusionaron, pero sus ramas tienen referencias de workflow.
- #5 y #74: recuperar únicamente sus 11 pruebas compatibles con el núcleo actual (5 Markdown + 6 Matrix), incluirlas en `test:catalog`; no recuperar workflows ni dependencias antiguas.
- #194–195 y #200–208: reserva cerrada y explícitamente NO FUSIONAR. Cerrar dependientes antes de bases; conservar SHA y conversaciones.
- #4, #10, #109, #139, #140 y #172: documentación histórica; usar los contratos y continuación vigentes. #196: objetivo híbrido conservado, con implementación parcial en #234–242 y trabajo activo #245. No declarar resuelto el contrato completo.
- #153, #168, #169, #185, #186 y #189: alternativas PMD-AI/laboratorio congeladas; no introducir proveedores ni motores paralelos. #11 y #24: contrastar metadatos/índice solo ante requisito pendiente reproducible. #110, #112, #134: conservar los cambios antiguos como evidencia de regresión; reproducir primero sobre main, no aplicar cambios completos ni reescribir artículos. #138: contrastar requisitos de almacenamiento y trazabilidad con persistencia atómica actual, sin reintroducir una persistencia separada. #217: escritor alternativo bloqueado; recuperar únicamente al superar equivalencia de ordinales. Estas retiradas son archivo, no aceptación funcional.
- Conservar exactamente las referencias de trabajo/servicio necesarias: main, backup/archivo-2026-12-15, automation/ci-run-index, editor/drafts, dev/nav-reconcile-01 (#245), security/ast-003-5-dependency-upgrade (#1), content/tai-practicos-fusion (#2, contenido exclusivo), feat/leg-mirror-01, feat/leg-mirror-03, publish/json-lab, lab/constitution-batch y lab/json05-gemini (trabajo exclusivo sin fusionar). Revisar los cuatro disparadores de rama integrados antes de retirarlos. Objetivo de esta campaña: 12 ramas y 3 PR de trabajo, sin contar la PR temporal de saneamiento; comprobar el número real al terminar.

**Regla de cierre (obligatoria):** abrir una sola rama nueva para cada objetivo activo desde origin/main; acumular entregas relacionadas en su misma PR y no encadenar nuevas PR sobre ramas experimentales. Al cerrar una entrega, verificar SHA de HEAD y base, CI/Wiki, fusión real o archivo recuperable, dependencias de PR y workflows y protección de datos. Retirar la referencia temporal si no tiene dependencias ni trabajo posterior; una fusión squash no acredita que el HEAD original sea ancestro. Para recuperar un requisito archivado, abrir rama desde main y trasladar únicamente el delta actual, con prueba reproducible; no reabrir cadenas antiguas por defecto. Registrar inventario real al cierre y explicar toda rama fuera de la lista operativa. Mantener el histórico, prohibir force y evitar repetir pruebas no afectadas. No activar borrado automático global sin retirar o proteger referencias de servicio.

## Aplazado

Cambio de motor, catálogo de copias y reconstrucción legislativa quedan pendientes. La [propuesta de fases 2–6](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/9b3799a6d791480aaa029708b102193c12111e2d/docs/ROADMAP.md) se conserva como histórico.


### XMIND-UNIVERSAL-01 · Generalización de RAMA-01–06

[Contrato de intercambio documental](44-tree-table-roundtrip.md#xmind-universal-01--intercambio-documental-21-12-2026): ramas anidadas, puntos de entrada por tabla, documentos con varias tablas y actualización atómica de tablas existentes. Mantener el índice como control de identidad y el BOE inalterado. Validación automática y aceptación física separadas.

**Siguiente: XMIND-RAMA-CREACION-01.** Diseñar la edición del árbol de navegación desde XMind, creación de nuevos documentos/hojas e inserción ordenada entre hermanos. Probar primero en datos sintéticos, con reserva de IDs, vista previa y commit atómico; no inventar artículos legales ni eliminar documentos implícitamente.

## DOC-IMPORT-CONVERGENCE-01 · Requisito diferido (28-12-2026)

Al retomar DOC-IMPORT-LAB, convergencia total entre árbol de importación y árbol lateral de la wiki: compartir modelo de nodos, identidad, edición y mecanismos de procesamiento. Tras importar, permitir desde la wiki seleccionar fragmentos, artículos o ramas, cambiar estructura semántica, prompt/perfil y representación, reprocesar y ajustar manualmente. Conservar fuente original, IDs, trazabilidad e historial; revisar cambios antes de persistir y reutilizar mecanismos existentes. No crear dos editores independientes ni iniciar implementación antes de cerrar las prioridades de Enero Lite.
