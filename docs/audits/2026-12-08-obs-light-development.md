# OBS ligero

## P0 — Desarrollo ligero (2026-12-08; decisión expresa de Pablo)
Esta política prevalece sobre cualquier instrucción histórica incompatible. OBS-GATE es informativo respecto a evidencias y regresiones nuevas; la integridad semántica, compilación, seguridad y pruebas críticas siguen siendo obligatorias. No exigir evidencia OBS ni una prueba nueva por cada cambio. Conservar logs de ejecución Eco/Piper, captura de errores y exportación JSON. Pruebas de política OBS y cobertura exhaustiva quedan disponibles bajo demanda; no borrar sus archivos. Priorizar chat ordinario y scripts, no Work/Codex. No modificar Aurora ni las PR semánticas en esta entrega. Revisar posteriormente las duplicidades restantes.

Modo estricto opcional: `npm run obs:gate:strict` (shell POSIX). `npm run test:diagnostics:full` conserva la suite histórica. No se modifica el colector de ejecución. Las comprobaciones de integridad semántica siguen siendo bloqueantes. Pendiente: clasificación del resto de regresiones y reducción de builds duplicados.
