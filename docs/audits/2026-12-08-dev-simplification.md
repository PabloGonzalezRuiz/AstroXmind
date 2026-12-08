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
