# AUDIT-DEV-01 — Simplificación del desarrollo (2026-12-08)
## Evidencia
PR #138 head 74e8d083d500deff746fbc33199557e6893af407; CI #932 success (183 s), Wiki Build #962 success (110 s). CI #928/#930 canceladas; #927 798 s, #929 171 s, #931 206 s. Pages #657 success sobre a9e77f9. No se demuestra una caída permanente ni falta de permisos; anteriores turnos sin commit no son fallos de la aplicación. La automatización y el chat pueden competir por la misma rama.
## Protocolo operativo inmediato
- Leer head y únicamente archivos necesarios para la entrega. Agrupar cambios relacionados, tests, evidencia y documentación en un árbol/commit. No crear commits vacíos ni concluir una ejecución de implementación con otra auditoría si se puede escribir código.
- Un escritor por rama por entrega; comprobar head antes de escribir y actualizar con expected_sha; ante conflicto recuperar el nuevo estado, nunca forzar. No fusionar hasta comprobar CI, Chromium, Wiki Build, OBS-GATE y los contratos de la entrega.
- Un checkpoint compacto con objetivo, archivos, SHA, controles, bloqueos y próximo paso. Evitar cargar documentación histórica completa. Conservar AGENTS y roadmap como normas; usar rangos pertinentes.
- No esperar repetidamente workflows mientras aún se desarrolla una misma entrega. Validar al final de lote, conservar los checkpoints necesarios. No confundir CI verde con aceptación física.
## Simplificación técnica propuesta (no implementada)
DEV-CI-01: medir pasos de CI y Wiki; activar caché npm basada en lockfile y versión Node, verificar instalación reproducible; medir antes/después. No cambiar protecciones.
DEV-CI-02: separar compilación Astro de pruebas renderizadas en scripts explícitos, mantener build como contrato compatible. Un artefacto validado por SHA, workflow y digest; investigar dependencias de Pages y checks requeridos antes de consolidar. No usar skips o variables como bypass. PR y main pueden tener SHA distintos.
DEV-SEM-01: una frontera de persistencia del editor: snapshot remoto inmutable, validación de original/PMD/metadatos, preparación de escritura, commit no forzado, confirmación integral; adaptadores legado y multifichero; no duplicar autoridad de guardado. Mantener proyección MDX hasta validar renderizado y reversibilidad. Separar prompt de datos. Proteger estados aprobados.
DEV-DOC-01: checkpoint operativo breve, historia en archivos de auditoría, no borrar registros. Actualizar con evidencia real.
## Orden
Terminar SEM-STORAGE-01.6, migración y gate integral antes de refactor mayor de CI. No modificar Aurora, PR #134 suspendida, TT-06.5 y SEM-PERSIST-01 abiertos. Este documento es diagnóstico y protocolo, no evidencia de implementación de mejoras técnicas.

## DEV-SEM-01 checkpoint
PAT session owns external snapshot and transaction; semantic editor submits revised PMD, preserves local draft on failure, legacy PUT retained. External generic MDX save blocked until full validation. Static wiring regression only; do not activate Art69 before gate, publication and browser acceptance. DEV-CI-01 follows storage migration.

## DEV-COST-01 — Minimizar dependencia de Work y Codex
Requisito de Pablo: optimizar no sólo duración CI sino consumo de sesiones avanzadas. No conocemos contadores exactos de producto; medir indicadores propios, no prometer ahorro de cuota.
- Nivel 0: GitHub Actions y scripts deterministas para validación, diagnóstico, generación repetitiva, migraciones y comprobación de publicación. Ningún agente necesario.
- Nivel 1: Chat ordinario para cambios acotados con archivos identificados, árbol Git, commit y actualización con lease; una entrega por turno cuando sea viable.
- Nivel 2: Work/Codex sólo para cambios transversales, exploración profunda, ejecución local compleja y fallos que no se resuelvan con el informe determinista. No usar para consultar CI, resumir estado ni repetir tests.
- DEV-CONTEXT-01: checkpoint operativo pequeño, manifiesto de archivos por subsistema y comandos de validación; cargar sólo fragmentos pertinentes. AGENTS y roadmap siguen canónicos. No eliminar historia.
- DEV-PREFLIGHT-01: comando local/CI único que clasifique diff, identifique contratos afectados, pruebas, evidencia y riesgos antes de publicar; nunca sustituir OBS-GATE ni omitir controles exigidos.
- DEV-REPORT-01: informe de fallo estructurado por SHA, paso, archivo, línea, código y prueba; sin secretos ni contenido privado. Proponer comando de reproducción. Reutilizar diagnósticos existentes.
- DEV-BATCH-01: automatizar migraciones, scaffolding y operaciones masivas con dry-run, diff, control de identidad y guardado atómico; no delegar transformaciones deterministas a IA.
- DEV-METRICS-01: registrar entregas, número de turnos, commits, cancelaciones, minutos CI, ejecuciones avanzadas declaradas y fallos repetidos; no inferir consumo de tokens, créditos o cuotas de ChatGPT.
- Evitar que automatizaciones ejecuten desarrollo concurrente sobre una rama activa; usar comprobaciones de estado y lease, registrar bloqueo y no generar bucles de reintento. No afirmar exclusión mutua efectiva hasta implementarla.
Orden: completar SEM-STORAGE-01 con gate integral; implementar checkpoint y preflight; mejorar diagnósticos; optimizar CI; automatizar tareas repetitivas. Mantener Aurora intacta, PR #134 suspendida y SEM-PERSIST-01/TT-06.5 abiertos. No cambiar automatizaciones existentes sin verificar su coordinación. Estas medidas son política y cola de implementación, no herramientas ya entregadas.
